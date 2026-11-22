function splitTopLevel(value: string): string[] {
  const parts: string[] = [];
  let start = 0;
  let depth = 0;

  for (let index = 0; index < value.length; index++) {
    const character = value[index];
    if (character === '[' || character === '(' || character === '{') depth++;
    if (character === ']' || character === ')' || character === '}') depth--;
    if (character === ',' && depth === 0) {
      parts.push(value.slice(start, index).trim());
      start = index + 1;
    }
  }

  if (value.slice(start).trim()) parts.push(value.slice(start).trim());
  return parts;
}

function goParameters(parameters: string, receiver?: string): string {
  const names: string[] = receiver ? [receiver] : [];
  let pending: string[] = [];

  for (const part of splitTopLevel(parameters)) {
    const variadic = part.match(/^([A-Za-z_]\w*)\s+\.\.\./);
    if (variadic) {
      names.push(...pending, `...${variadic[1]}`);
      pending = [];
      continue;
    }

    const match = part.match(/^((?:[A-Za-z_]\w*\s*,\s*)*[A-Za-z_]\w*)\s+(.+)$/);
    if (match) {
      names.push(...pending, ...match[1].split(',').map(name => name.trim()));
      pending = [];
      continue;
    }

    if (/^[A-Za-z_]\w*$/.test(part)) {
      pending.push(part);
      continue;
    }

    if (part.startsWith('...')) {
      names.push(...pending, '...' + part.slice(3).split(/\s+/)[0]);
      pending = [];
    }
  }

  names.push(...pending);
  return names.join(', ');
}

function goStringParameters(parameters: string): string[] {
  return splitTopLevel(parameters).flatMap(part => {
    const match = part.match(/^((?:[A-Za-z_]\w*\s*,\s*)*[A-Za-z_]\w*)\s+string$/);
    return match ? match[1].split(',').map(name => name.trim()) : [];
  });
}

export function goToJavaScript(goCode: string): string {
  const stringVariables = [...goCode.matchAll(/\bfunc\s+(?:\([^)]*\)\s*)?\w+(?:\[[^\]]+\])?\s*\(([^)]*)\)/g)]
    .flatMap(match => goStringParameters(match[1]));
  const mapDefaults = new Map<string, string>();
  const zeroForMapType = (type: string): string => {
    if (type === 'bool') return 'false';
    if (type === 'string') return '""';
    if (type.startsWith('[]') || type.startsWith('map[') || type.startsWith('*')) return 'null';
    return '0';
  };
  for (const match of goCode.matchAll(/\bfunc\s+(?:\([^)]*\)\s*)?\w+(?:\[[^\]]+\])?\s*\(([^)]*)\)/g)) {
    for (const parameter of splitTopLevel(match[1])) {
      const mapParameter = parameter.match(/^([A-Za-z_]\w*)\s+map\[[^\]]+\](.+)$/);
      if (mapParameter) mapDefaults.set(mapParameter[1], zeroForMapType(mapParameter[2]));
    }
  }
  for (const match of goCode.matchAll(/\b([A-Za-z_]\w*)\s*:=\s*make\(map\[[^\]]+\]([\w.[\]]+)\)/g)) {
    mapDefaults.set(match[1], zeroForMapType(match[2]));
  }
  let code = goCode;
  for (const name of stringVariables) {
    code = code.replace(new RegExp(`\\b${name}\\[([^\\]]+)\\]`, 'g'), `${name}.charCodeAt($1)`);
  }
  for (const [name, defaultValue] of mapDefaults) {
    code = code.replace(
      new RegExp(`\\b${name}\\[([^\\]]+)\\](?!\\s*(?:\\+\\+|--|\\+=|-=|=))`, 'g'),
      `__goMapGet(${name}, $1, ${defaultValue})`
    );
  }

  code = code
    .replace(/^\s*package\s+\w+\s*$/gm, '')
    .replace(/^\s*import\s+\([\s\S]*?\)\s*/gm, '')
    .replace(/^\s*import\s+"[^"]+"\s*$/gm, '')
    .replace(/^\s*type\s+\w+(?:\[[^\]]+\])?\s+(?:struct|interface)\s*\{[^{}]*\}\s*/gm, '')
    .replace(/^\s*type\s+\w+(?:\[[^\]]+\])?\s+[\w*]+\s*$/gm, '')
    .replace(/\bfunc\s+\((\w+)\s+\*?[\w.]+\)\s+(\w+)(?:\[[^\]]+\])?\s*\(([^)]*)\)\s*(?:\([^)]*\)|[\w\[\]*.{}]+)?\s*\{/g,
      (_match, receiver: string, name: string, parameters: string) =>
        `function ${name}(${goParameters(parameters, receiver)}) {`)
    .replace(/\bfunc\s+(\w+)(?:\[[^\]]+\])?\s*\(([^)]*)\)\s*(?:\([^)]*\)|[\w\[\]*.{}]+)?\s*\{/g,
      (_match, name: string, parameters: string) =>
        `function ${name}(${goParameters(parameters)}) {`);

  code = code
    .replace(/\bfor\s+(\w+)\s*,\s*(\w+)\s*:=\s*range\s+([A-Za-z_]\w*(?:\[[^\]]+\])*|__goMapGet\([^{}\n]*\))\s*\{/g,
      'for (const [$1, $2] of __goEntries($3)) {')
    .replace(/\bfor\s+_\s*,\s*(\w+)\s*:=\s*range\s+([A-Za-z_]\w*(?:\[[^\]]+\])*|__goMapGet\([^{}\n]*\))\s*\{/g,
      'for (const $1 of Object.values($2)) {')
    .replace(/\bfor\s+(\w+)\s*:=\s*range\s+([A-Za-z_]\w*(?:\[[^\]]+\])*|__goMapGet\([^{}\n]*\))\s*\{/g,
      'for (const $1 of Object.keys($2)) {')
    .replace(/\bfor\s+range\s+([A-Za-z_]\w*)\s*\{/g,
      'for (const _ of Object.values($1)) {')
    .replace(/\bmake\s*\(\s*map\[[^\]]+\][\w.]+(?:\s*,[^)]*)?\)/g, '({})')
    .replace(/\bmake\s*\(\s*chan\s+[\w*]+\s*(?:,\s*\d+)?\s*\)/g, '([])')
    .replace(/\bmake\s*\(\s*\[\][\w.]+\s*,\s*len\(([^()]*)\)\s*\)/g, 'Array(__goLen($1)).fill(0)')
    .replace(/\bmake\s*\(\s*\[\][\w.]+\s*,\s*([^,)]+)(?:,\s*[^)]*)?\)/g, 'Array($1).fill(0)')
    .replace(/\bmap\[[^\]]+\][\w.]+\s*\{([^{}]*)\}/g, '({ $1 })')
    .replace(/\[\d+\][\w.]+\s*\{([^{}]*)\}/g, '[$1]')
    .replace(/(?:\[\][\w.]+|chan\s+[\w*]+)\s*\{([^{}]*)\}/g, '[$1]')
    .replace(/\b([A-Z]\w*)\s*\{\s*([^{}]*)\}/g, '({ $2 })')
    .replace(/\bswitch\s*\{/, 'switch (true) {')
    .replace(/\bswitch\s+([^{\n]+)\s*\{/, 'switch ($1) {')
    .replace(/case\s+([^:\n,]+)\s*,\s*([^:\n]+):/g, 'case $1:\ncase $2:')
    .replace(/\bvar\s+([A-Za-z_]\w*)\s+(?:\[\][\w.]+|map\[[^\]]+\][\w.]+|[*]?[\w.]+)\s*=/g, 'let $1 =')
    .replace(/\bvar\s+([A-Za-z_]\w*)\s+\[\][\w.]+\b/g, 'let $1 = []')
    .replace(/\bvar\s+([A-Za-z_]\w*)\s+map\[[^\]]+\][\w.]+\b/g, 'let $1 = ({})')
    .replace(/\bvar\s+([A-Za-z_]\w*)\s+(?:int|float\d*|byte|rune)\b/g, 'let $1 = 0')
    .replace(/\bvar\s+([A-Za-z_]\w*)\s+string\b/g, 'let $1 = ""')
    .replace(/\bvar\s+([A-Za-z_]\w*)\s+bool\b/g, 'let $1 = false')
    .replace(/\b([A-Za-z_]\w*)\s*:=\s*/g, 'let $1 = ')
    .replace(/\bappend\s*\(\s*([A-Za-z_]\w*)\s*,\s*([\s\S]*?)\s*\)/g, '[...($1 ?? []), $2]')
    .replace(/([A-Za-z_]\w*)\[([^\]]+)\]\s*\+\+/g, '$1[$2] = ($1[$2] || 0) + 1')
    .replace(/([A-Za-z_]\w*)\[([^\]]+)\]\s*\+=\s*([^;\n]+)/g, '$1[$2] = ($1[$2] || 0) + ($3)')
    .replace(/\blen\s*\(\s*([^()]+)\s*\)/g, '__goLen($1)')
    .replace(/\bcap\s*\(\s*([^()]+)\s*\)/g, '($1).length')
    .replace(/\bstring\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, 'String.fromCharCode($1)')
    .replace(/\b(?:int|int8|int16|int32|int64|uint|uint8|uint16|uint32|uint64|float32|float64)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, 'Number($1)')
    .replace(/\bfmt\.Print(?:ln|f)\s*\(/g, 'console.log(')
    .replace(/\bdelete\s*\(\s*([A-Za-z_]\w*)\s*,\s*([^)]+)\)/g, 'delete $1[$2]')
    .replace(/\bpanic\s*\(([^)]*)\)/g, 'throw new Error(String($1))')
    .replace(/\bdefer\s+/g, '')
    .replace(/\*new\([A-Za-z_]\w*\)/g, 'undefined')
    .replace(/\bnil\b/g, 'null')
    .replace(/&([A-Za-z_]\w*)\b/g, '$1');

  code = code
    .replace(/(\w+\[[^\]]+\])\s*,\s*(\w+\[[^\]]+\])\s*=\s*(\w+\[[^\]]+\])\s*,\s*(\w+\[[^\]]+\])/g, '[$1, $2] = [$3, $4]')
    .replace(/\b(\w+)\s*,\s*(\w+)\s*=\s*(\w+)\s*,\s*([^\n]+)/g, '[$1, $2] = [$3, $4]')
    .replace(/([A-Za-z_]\w*)\[([^:\]]*):([^\]]*)\]/g, (_match, name: string, start: string, end: string) =>
      `${name}.slice(${start.trim() || '0'}${end.trim() ? `, ${end.trim()}` : ''})`)
    .replace(/\b([A-Za-z_]\w*)\s*([+-])\s*\(([^()]+)\)\s*\/\s*(__goLen\([^()]*\)|\([^()]+\)|[A-Za-z_]\w*|\d+)/g, '$1 $2 __goDiv(($3), $4)')
    .replace(/\b([A-Za-z_]\w*)\s*\/=\s*(\d+|[A-Za-z_]\w*)/g, '$1 = __goDiv($1, $2)')
    .replace(/((?:__goLen\([^()]*\)|\([^()]+\)|[A-Za-z_]\w*(?:\[[^\]]+\])?|\d+)(?:\s*(?:\*|%|\+|-)\s*(?:__goLen\([^()]*\)|\([^()]+\)|[A-Za-z_]\w*(?:\[[^\]]+\])?|\d+))*)\s*\/\s*(__goLen\([^()]*\)|\([^()]+\)|[A-Za-z_]\w*|\d+)/g, '__goDiv($1, $2)')
    .replace(/\bfor\s+(let\s+[^;{}]+);\s*([^;{}]+);\s*([^{]+)\s*\{/g, 'for ($1; $2; $3) {')
    .replace(/\bfor\s+(?!\()([^;{}]+)\s*\{/g, 'while ($1) {')
    .replace(/\bif\s+([^{\n]+)\s*\{/g, 'if ($1) {')
    .replace(/\bfor\s*\{/g, 'while (true) {')
    .replace(/([A-Za-z_]\w*)\s*<-\s*([^;{}\n]+)/g, '$1.push($2)')
    .replace(/<-\s*([A-Za-z_]\w*)/g, '$1.shift()');

  return `function __goEntries(value) {
    if (value == null) return [];
    return Array.isArray(value) ? value.map((item, index) => [index, item]) : Object.entries(value);
  }
  function __goLen(value) {
    return value == null ? 0 : (typeof value === "object" && !Array.isArray(value) ? Object.keys(value).length : value.length);
  }
  function __goDiv(left, right) {
    return Math.trunc(left / right);
  }
  function __goMapGet(map, key, zero) {
    return map == null || map[key] == null ? zero : map[key];
  }
  ${code}`;
}

export function goTestCallToJavaScript(call: string): string {
  const typedLiteral = /\bmap\[[^\]]+\](?:\[\][\w.]+|[\w.]+)\s*\{|\[\d+\][\w.]+\s*\{|\[\][\w.]+\s*\{/g;
  let result = '';
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = typedLiteral.exec(call))) {
    let depth = 1;
    let end = typedLiteral.lastIndex;
    while (end < call.length && depth > 0) {
      if (call[end] === '{') depth++;
      if (call[end] === '}') depth--;
      end++;
    }

    if (depth !== 0) break;
    const isMap = match[0].startsWith('map[');
    result += call.slice(cursor, match.index) + (isMap ? '({' : '[');
    result += goTestCallToJavaScript(call.slice(typedLiteral.lastIndex, end - 1));
    result += isMap ? '})' : ']';
    cursor = end;
    typedLiteral.lastIndex = end;
  }

  return (result + call.slice(cursor)).replace(/\bnil\b/g, 'null');
}
