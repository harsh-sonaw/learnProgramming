// JavaScript full curriculum (data-driven), Phase 2. Same shape as pythonCurriculum.ts.
// The JS runner executes code natively, so classes/generators/closures all run.
// Network, real DOM and timers are unavailable in the sandbox — taught in lessonNotes.
import { Exercise, CourseModule } from '../types';

const XP: Record<string, number> = { Beginner: 35, Intermediate: 55, Advanced: 75 };

function ex(
  modId: string, modTitle: string, id: string, title: string,
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced',
  desc: string, steps: string[], starter: string, sol: string, hint: string,
  tests: [string, string, any, boolean?][]
): Exercise {
  return {
    id, trackId: 'javascript', moduleId: modId, moduleTitle: modTitle, title, difficulty,
    xpReward: XP[difficulty],
    description: desc,
    instructions: steps,
    examples: [{ input: tests[0][1], output: JSON.stringify(tests[0][2]) }],
    starterCode: starter,
    solutionCode: sol,
    hints: [hint],
    testCases: tests.map((t, i) => ({
      id: id + '-tc' + (i + 1), description: t[0], inputDescription: '',
      expectedOutputDescription: '', testFunctionCall: t[1], expectedValue: t[2],
      isHidden: t[3] === true
    }))
  };
}

function mod(
  id: string,
  title: string,
  iconName: string,
  level: 'Beginner' | 'Intermediate' | 'Advanced',
  description: string,
  lessonNotes: string[],
  exercises: Exercise[]
): CourseModule {
  const firstExample = exercises[0]?.examples[0];
  return {
    id,
    trackId: 'javascript',
    title,
    description,
    iconName,
    exercises,
    difficulty: level,
    estimatedMinutes: 20,
    prerequisites: JS_MODULES.length ? [JS_MODULES[JS_MODULES.length - 1].id] : [],
    explanation: description,
    lessonExample: firstExample ? `${firstExample.input} => ${firstExample.output}` : undefined,
    keyTakeaways: lessonNotes,
    quiz: lessonNotes.length > 1
      ? { question: `In ${title}, what is one important rule?`, answer: lessonNotes[1] }
      : undefined,
    topicTags: title.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  };
}

const JS_MODULES: CourseModule[] = [];

// ---------------- 1. Variables, types & casting ----------------
JS_MODULES.push(mod('js-topic-fund', 'Variables, Types & Casting', 'Braces', 'Beginner',
  'let/const, primitives, typeof, template literals, casting, == vs ===.',
  [
    'Declare with `let` (reassignable) or `const` (binding cannot be reassigned). Avoid legacy `var` and its hoisting surprises.',
    'Primitives: string, number, boolean, null, undefined, symbol, bigint. Everything else is an object (including arrays and functions).',
    '`typeof` is unreliable for null (returns "object"); use `x === null`. Arrays are detected with Array.isArray(x).',
    'Template literals `Hello ${name}` interpolate and span lines. Always prefer `===` over `==` to avoid coercion bugs.',
    'Casting: Number("42"), String(42), Boolean(0). Number("abc") is NaN — check with Number.isNaN.',
  ],
  [
    ex('js-topic-fund', 'Variables, Types & Casting', 'js-fund-e', 'Template Greeting', 'Beginner',
      'Implement `greet(name)` that returns "Hello, <name>!" using a template literal.',
      ['Use backticks and ${name} interpolation.', 'End with an exclamation mark.'],
      'function greet(name) {\n  return "";\n}',
      'function greet(name) {\n  return `Hello, ${name}!`;\n}',
      'Hint: `Hello, ${name}!` interpolates the variable.',
      [['Greets a person', 'greet("Ada")', 'Hello, Ada!'], ['Empty name', 'greet("")', 'Hello, !'], ['Hidden: keeps spaces', 'greet(" Bob ")', 'Hello,  Bob !', true]]
    ),
    ex('js-topic-fund', 'Variables, Types & Casting', 'js-fund-m', 'Runtime Type Reporter', 'Intermediate',
      'Implement `type_name(x)` that returns "number", "string", "boolean", "array", "null", "undefined", "object" or "function".',
      ['Handle null before the generic object branch.', 'Detect arrays with Array.isArray.', 'Everything else falls through to typeof.'],
      'function type_name(x) {\n  return "";\n}',
      'function type_name(x) {\n  if (x === null) return "null";\n  if (x === undefined) return "undefined";\n  if (Array.isArray(x)) return "array";\n  if (typeof x === "function") return "function";\n  return typeof x;\n}',
      'Hint: order matters — check null and arrays before returning typeof.',
      [['A number', 'type_name(7)', 'number'], ['An array', 'type_name([1])', 'array'], ['Null', 'type_name(null)', 'null'], ['Hidden: function', 'type_name(() => 1)', 'function', true]]
    ),
    ex('js-topic-fund', 'Variables, Types & Casting', 'js-fund-h', 'Safe Number Cast', 'Advanced',
      'Implement `to_number(v)` that converts to a number, returning `null` when the result would be NaN.',
      ['Convert with Number(v).', 'Guard NaN with Number.isNaN.'],
      'function to_number(v) {\n  return null;\n}',
      'function to_number(v) {\n  const n = Number(v);\n  return Number.isNaN(n) ? null : n;\n}',
      'Hint: Number("12px") is NaN, but Number("") is 0 — empty string counts as 0.',
      [['Numeric string', 'to_number("42")', 42], ['Float string', 'to_number("3.5")', 3.5], ['Not a number', 'to_number("abc")', null], ['Hidden: bool', 'to_number(true)', 1, true]]
    )
  ]
));

// ---------------- 2. Strings, operators & conditionals ----------------
JS_MODULES.push(mod('js-topic-str', 'Strings, Operators & Conditionals', 'Type', 'Beginner',
  'String methods, comparison/logical operators, if/else, switch, truthiness.',
  [
    'Strings are immutable: every method returns a new string. slice(a, b), substring, toUpperCase, includes, split are the workhorses.',
    'Comparison: === compares value AND type. || and && return operands, not booleans — used for defaults and guards.',
    'Truthy: everything except false, 0, "", null, undefined, NaN. switch compares with ===.',
    'Ternary cond ? a : b is an expression — chainable but keep it readable.',
  ],
  [
    ex('js-topic-str', 'Strings, Operators & Conditionals', 'js-str-e', 'Letter Grader', 'Beginner',
      'Implement `grade(score)`: >=90 "A", >=80 "B", >=70 "C", >=60 "D", else "F".',
      ['Chain if/else if/else from highest to lowest.'],
      'function grade(score) {\n  return "F";\n}',
      'function grade(score) {\n  if (score >= 90) return "A";\n  if (score >= 80) return "B";\n  if (score >= 70) return "C";\n  if (score >= 60) return "D";\n  return "F";\n}',
      'Hint: check thresholds from highest down so ranges do not overlap.',
      [['An A student', 'grade(95)', 'A'], ['Boundary B', 'grade(80)', 'B'], ['A fail', 'grade(59)', 'F'], ['Hidden: C', 'grade(71)', 'C', true]]
    ),
    ex('js-topic-str', 'Strings, Operators & Conditionals', 'js-str-m', 'Vowel Counter', 'Intermediate',
      'Implement `count_vowels(s)` counting a/e/i/o/u case-insensitively.',
      ['Lowercase the input first.', 'Loop with for...of and test membership against "aeiou".'],
      'function count_vowels(s) {\n  return 0;\n}',
      'function count_vowels(s) {\n  let n = 0;\n  for (const ch of s.toLowerCase()) {\n    if ("aeiou".includes(ch)) n++;\n  }\n  return n;\n}',
      'Hint: "aeiou".includes(ch) is the cheapest membership test.',
      [['Classic sentence', 'count_vowels("Hello World")', 3], ['All vowels', 'count_vowels("AEIOU")', 5], ['No vowels', 'count_vowels("rhythm")', 0], ['Hidden: mixed case', 'count_vowels("AbEcIdO")', 4, true]]
    ),
    ex('js-topic-str', 'Strings, Operators & Conditionals', 'js-str-h', 'Run-Length Compressor', 'Advanced',
      'Implement `compress(s)`: "aabcccccaaa" -> "a2b1c5a3". If the compressed string is not shorter than the original, return the original.',
      ['Walk the string tracking runs of equal characters.', 'Compare lengths at the end and return whichever is shorter.'],
      'function compress(s) {\n  return s;\n}',
      'function compress(s) {\n  let out = "";\n  let i = 0;\n  while (i < s.length) {\n    let j = i;\n    while (j < s.length && s[j] === s[i]) j++;\n    out += s[i] + (j - i);\n    i = j;\n  }\n  return out.length < s.length ? out : s;\n}',
      'Hint: the inner while scans the whole run before appending count.',
      [['Compresses', 'compress("aabcccccaaa")', 'a2b1c5a3'], ['Already short', 'compress("abc")', 'abc'], ['Empty string', 'compress("")', ''], ['Hidden: tie length', 'compress("aabb")', 'aabb', true]]
    )
  ]
));

// ---------------- 3. Loops, arrays & functional basics ----------------
JS_MODULES.push(mod('js-topic-loops', 'Loops, Arrays & Reduce', 'List', 'Beginner',
  'for/while, break/continue, map/filter/reduce, sorting arrays.',
  [
    'for (let i = 0; i < n; i++) counts; for...of iterates values; for...in iterates keys (rarely what you want on arrays).',
    'break exits a loop, continue skips to the next iteration.',
    'map transforms, filter selects, reduce folds to a single value. They never mutate the source array.',
    'Array.sort mutates and sorts lexicographically by default — pass (a, b) => a - b for numbers, and sort a copy with [...arr].',
  ],
  [
    ex('js-topic-loops', 'Loops, Arrays & Reduce', 'js-loop-e', 'Sum With Reduce', 'Beginner',
      'Implement `sum_list(nums)` returning the total of all numbers.',
      ['reduce takes (accumulator, current) and an initial value 0.'],
      'function sum_list(nums) {\n  return 0;\n}',
      'function sum_list(nums) {\n  return nums.reduce((acc, n) => acc + n, 0);\n}',
      'Hint: reduce((acc, n) => acc + n, 0) folds left to right.',
      [['Mixed numbers', 'sum_list([1, 2, 3, 4])', 10], ['Negatives', 'sum_list([-1, 5, -2])', 2], ['Empty array', 'sum_list([])', 0], ['Hidden: floats', 'sum_list([0.5, 0.25])', 0.75, true]]
    ),
    ex('js-topic-loops', 'Loops, Arrays & Reduce', 'js-loop-m', 'Chunk an Array', 'Intermediate',
      'Implement `chunk_array(arr, size)` splitting arr into consecutive groups of at most `size` elements.',
      ['Walk the array with a stride of size.', 'The final chunk may be shorter.'],
      'function chunk_array(arr, size) {\n  return [];\n}',
      'function chunk_array(arr, size) {\n  const out = [];\n  for (let i = 0; i < arr.length; i += size) {\n    out.push(arr.slice(i, i + size));\n  }\n  return out;\n}',
      'Hint: slice(i, i + size) automatically clamps past the end.',
      [['Even split', 'chunk_array([1, 2, 3, 4], 2)', [[1, 2], [3, 4]]], ['Short tail', 'chunk_array([1, 2, 3], 2)', [[1, 2], [3]]], ['Size bigger than array', 'chunk_array([1], 3)', [[1]]], ['Hidden: empty input', 'chunk_array([], 2)', [], true]]
    ),
    ex('js-topic-loops', 'Loops, Arrays & Reduce', 'js-loop-h', 'Second Largest Value', 'Advanced',
      'Implement `second_largest(nums)` returning the second-largest DISTINCT value, or null when there is none.',
      ['One pass tracking best and second — no sorting needed.', 'Duplicates collapse: [2, 2] has no second value.'],
      'function second_largest(nums) {\n  return null;\n}',
      'function second_largest(nums) {\n  let best = -Infinity, second = null;\n  for (const n of nums) {\n    if (n > best) { second = best === -Infinity ? null : best; best = n; }\n    else if (n < best && (second === null || n > second)) second = n;\n  }\n  return second;\n}',
      'Hint: only numbers strictly smaller than the current best can become second.',
      [['Normal case', 'second_largest([1, 5, 3])', 3], ['Duplicate max collapses', 'second_largest([1, 5, 5, 3])', 3], ['Single element', 'second_largest([7])', null], ['Hidden: all equal', 'second_largest([2, 2, 2])', null, true]]
    )
  ]
));

// ---------------- 4. Functions, scope & closures ----------------
JS_MODULES.push(mod('js-topic-func', 'Functions, Scope & Closures', 'Sigma', 'Intermediate',
  'Parameters, arrow functions, lexical scope, closures, higher-order functions.',
  [
    'Functions are values: they can be assigned, passed as arguments and returned from other functions.',
    'A closure is a function bundled with the variables it captured from its defining scope. Each call that creates a closure creates a private, persistent state.',
    'Arrow functions inherit `this` lexically; regular functions get it from the caller (or undefined in strict mode).',
    'Default parameters and rest params (`...args`) make signatures flexible.',
  ],
  [
    ex('js-topic-func', 'Functions, Scope & Closures', 'js-fn-e', 'Counter Factory', 'Beginner',
      'Implement `make_counter()` returning an object with `increment()` and `value()`. State must be private.',
      ['Create a hidden variable in the factory scope.', 'Increment and read it via closure — never expose it.'],
      'function make_counter() {\n  return { increment: () => 0, value: () => 0 };\n}',
      'function make_counter() {\n  let n = 0;\n  return {\n    increment() { return ++n; },\n    value() { return n; }\n  };\n}',
      'Hint: the closure keeps `n` alive between calls.',
      [['Counts up', '((() => { const c = make_counter(); c.increment(); c.increment(); return c.increment(); })())', 3], ['Fresh per factory call', '((() => { make_counter(); const c = make_counter(); return c.value(); })())', 0], ['Hidden: value only', '((() => { const c = make_counter(); c.increment(); return c.value(); })())', 1, true]]
    ),
    ex('js-topic-func', 'Functions, Scope & Closures', 'js-fn-m', 'Memoization Cache', 'Intermediate',
      'Implement `memoize(fn)` returning a wrapped function that caches results by argument.',
      ['Store computed results in a Map keyed by the argument.', 'Return the cached value on repeat calls.'],
      'function memoize(fn) {\n  return fn;\n}',
      'function memoize(fn) {\n  const cache = new Map();\n  return (x) => {\n    if (cache.has(x)) return cache.get(x);\n    const r = fn(x);\n    cache.set(x, r);\n    return r;\n  };\n}',
      'Hint: Map.has is the cache-miss check; only call fn on a miss.',
      [['Caches results', '((() => { let calls = 0; const slow = (x) => { calls++; return x * 2; }; const fast = memoize(slow); fast(4); fast(4); return calls; })())', 1], ['Different args recompute', '((() => { let calls = 0; const slow = (x) => { calls++; return x * 2; }; const fast = memoize(slow); fast(1); fast(2); return calls; })())', 2], ['Hidden: value passthrough', '((() => { const fast = memoize((x) => x + 1); return fast(9); })())', 10, true]]
    ),
    ex('js-topic-func', 'Functions, Scope & Closures', 'js-fn-h', 'Compose Pipeline', 'Advanced',
      'Implement `compose(...fns)` returning a function that applies the composed chain left-to-right to a value.',
      ['Return a closure over the function array.', 'Reduce the arguments through each function in order.'],
      'function compose(...fns) {\n  return (x) => x;\n}',
      'function compose(...fns) {\n  return (x) => fns.reduce((acc, f) => f(acc), x);\n}',
      'Hint: reduce((acc, f) => f(acc), x) is the whole pipeline.',
      [['Chains two', 'compose((x) => x + 1, (x) => x * 10)(3)', 40], ['Empty pipeline is identity', 'compose()(5)', 5], ['Hidden: three steps', 'compose((x) => x + 1, (x) => x + 1, (x) => x + 1)(0)', 3, true]]
    )
  ]
));

// ---------------- 5. Objects, destructuring, spread, prototypes ----------------
JS_MODULES.push(mod('js-topic-obj', 'Objects, Spread & Prototypes', 'Boxes', 'Intermediate',
  'Object literals, destructuring, spread/rest, prototypes and method sharing.',
  [
    'Destructuring pulls values: const { name, age = 18 } = user. Rename with { name: fullName }.',
    'Spread {...a, ...b} shallow-copies; later keys win. Rest gathers leftovers: const { id, ...rest } = obj.',
    'Every object has a prototype. Methods stored on a prototype are shared by all instances instead of copied onto each one.',
    'Object.keys / values / entries convert objects into iterable arrays for loops.',
  ],
  [
    ex('js-topic-obj', 'Objects, Spread & Prototypes', 'js-obj-e', 'Merge Configs', 'Beginner',
      'Implement `merge(base, overrides)` returning a NEW object where overrides win. Neither input may be mutated.',
      ['Use spread to build a fresh object.'],
      'function merge(base, overrides) {\n  return base;\n}',
      'function merge(base, overrides) {\n  return { ...base, ...overrides };\n}',
      'Hint: {...base, ...overrides} — the rightmost spread wins on conflicts.',
      [['Overrides win', 'merge({ a: 1, b: 2 }, { b: 9 })', { a: 1, b: 9 }], ['Original untouched', '((() => { const b = { a: 1 }; merge(b, { a: 5 }); return b.a; })())', 1], ['Hidden: adds new keys', 'merge({}, { z: 3 })', { z: 3 }, true]]
    ),
    ex('js-topic-obj', 'Objects, Spread & Prototypes', 'js-obj-m', 'Deep Clone', 'Intermediate',
      'Implement `deep_clone(obj)` producing a full copy of nested objects/arrays with no shared references.',
      ['Recursively copy arrays and plain objects.', 'Primitive values can be returned as-is.'],
      'function deep_clone(obj) {\n  return obj;\n}',
      'function deep_clone(obj) {\n  if (Array.isArray(obj)) return obj.map(deep_clone);\n  if (obj !== null && typeof obj === "object") {\n    const out = {};\n    for (const k of Object.keys(obj)) out[k] = deep_clone(obj[k]);\n    return out;\n  }\n  return obj;\n}',
      'Hint: structuredClone exists too, but writing it teaches the recursion.',
      [['Nested object copies', '((() => { const a = deep_clone({ x: { y: 1 } }); a.x.y = 9; return a.x.y; })())', 9], ['Source not affected', '((() => { const src = { x: { y: 1 } }; deep_clone(src).x.y = 9; return src.x.y; })())', 1], ['Arrays clone too', '((() => { const a = deep_clone([1, [2]]); a[1][0] = 9; return a[1][0]; })())', 9], ['Hidden: primitives pass through', 'deep_clone(42)', 42, true]]
    ),
    ex('js-topic-obj', 'Objects, Spread & Prototypes', 'js-obj-h', 'Prototype Method Sharing', 'Advanced',
      'Implement `make_greeter(name)` using Object.create so both instances share ONE `speak` function stored on a shared prototype object.',
      ['Build a shared proto object containing speak().', 'Create instances with Object.create(proto) and set their own name.', 'speak() must read `this.name`.'],
      'const greeterPrototype = { speak() { return ""; } };\nfunction make_greeter(name) {\n  const obj = Object.create(greeterPrototype);\n  obj.name = name;\n  return obj;\n}',
      'const greeterPrototype = { speak() { return "Hi, I am " + this.name; } };\nfunction make_greeter(name) {\n  const obj = Object.create(greeterPrototype);\n  obj.name = name;\n  return obj;\n}',
      'Hint: Object.create links obj to proto — speak lives ONCE on proto and reads this.',
      [['Shared prototype speaks', 'make_greeter("Ada").speak()', 'Hi, I am Ada'], ['Another instance works', 'make_greeter("Bob").speak()', 'Hi, I am Bob'], ['Hidden: prototype is shared', '((() => { return make_greeter("a").speak === make_greeter("b").speak; })())', true, true]]
    )
  ]
));

// ---------------- 6. Classes, getters & Symbol.iterator ----------------
JS_MODULES.push(mod('js-topic-oop', 'Classes & Iterators', 'Shapes', 'Intermediate',
  'class syntax, getters, instanceof, Symbol.iterator and generator functions.',
  [
    'class Shape { constructor() {} area() {} } is syntactic sugar over prototypes; methods live on the shared prototype.',
    'getters (get area()) read like properties. instanceof checks the constructor chain.',
    'Custom iteration: implement [Symbol.iterator]() { yield ... } or write a generator function* — great for lazy sequences.',
    'Generators (function*) pause at each yield and resume on demand — a lazy infinite sequence is trivial.',
  ],
  [
    ex('js-topic-oop', 'Classes & Iterators', 'js-oop-e', 'Rectangle Class', 'Beginner',
      'Implement class Rectangle(w, h) with an `area()` method.',
      ['Store width and height in the constructor.', 'Multiply them in area().'],
      'class Rectangle {\n  area() {\n    return 0;\n  }\n}',
      'class Rectangle {\n  constructor(w, h) { this.w = w; this.h = h; }\n  area() { return this.w * this.h; }\n}',
      'Hint: constructor assigns this.w / this.h.',
      [['Basic area', 'new Rectangle(3, 4).area()', 12], ['Square', 'new Rectangle(5, 5).area()', 25], ['Hidden: fractional', 'new Rectangle(1.5, 2).area()', 3, true]]
    ),
    ex('js-topic-oop', 'Classes & Iterators', 'js-oop-m', 'Shape Polymorphism', 'Intermediate',
      'Given two classes Rectangle(w,h) and Circle(r), implement `total_area(shapes)` summing .area() of any mix.',
      ['Duck typing: just call shape.area() on each element.'],
      'function total_area(shapes) {\n  return 0;\n}',
      'function total_area(shapes) {\n  return shapes.reduce((acc, s) => acc + s.area(), 0);\n}',
      'Hint: every shape exposes area(), so no type checks are needed.',
      [['Rect only', '((() => { class Rectangle { constructor(w, h) { this.w = w; this.h = h; } area() { return this.w * this.h; } } return total_area([new Rectangle(2, 3)]); })())', 6], ['Mixed shapes', '((() => { class Rectangle { constructor(w, h) { this.w = w; this.h = h; } area() { return this.w * this.h; } } class Circle { constructor(r) { this.r = r; } area() { return Math.PI * this.r * this.r; } } return Math.round(total_area([new Rectangle(2, 2), new Circle(1)]) * 100) / 100; })())', 7.14], ['Hidden: empty list', 'total_area([])', 0, true]]
    ),
    ex('js-topic-oop', 'Classes & Iterators', 'js-oop-h', 'Generator Sequence', 'Advanced',
      'Implement generator function `fib_gen()` yielding the Fibonacci sequence forever, and `nth_fib(n)` returning the n-th value via the generator.',
      ['function* with yield; loop forever updating a, b.', 'Consume with for...of and break after n iterations.'],
      'function* fib_gen() {\n  yield 0;\n}\nfunction nth_fib(n) {\n  return 0;\n}',
      'function* fib_gen() {\n  let a = 0, b = 1;\n  while (true) { yield a; const t = a + b; a = b; b = t; }\n}\nfunction nth_fib(n) {\n  let i = 0;\n  for (const v of fib_gen()) { if (i === n) return v; i++; }\n  return 0;\n}',
      'Hint: yield a BEFORE advancing the pair.',
      [['Fifth fib', 'nth_fib(5)', 5], ['Zeroth', 'nth_fib(0)', 0], ['Hidden: tenth', 'nth_fib(10)', 55, true]]
    )
  ]
));

// ---------------- 7. Promises & async/await ----------------
JS_MODULES.push(mod('js-topic-async', 'Promises & async/await', 'Zap', 'Advanced',
  'Promise states, then/catch, async/await, Promise.all vs allSettled. Event loop and fetch API in lesson notes.',
  [
    'A promise is pending, then fulfilled or rejected. then registers handlers; catch catches rejections anywhere upstream.',
    'async functions always return a promise; await unwraps one and pauses the function without blocking the thread.',
    'The event loop processes the microtask queue (promise callbacks) before the next macrotask (timers) — that is why await feels synchronous.',
    'fetch(url) returns a promise resolving to a Response; response.json() is another promise. Run inside the sandbox only with stubbed fetch.',
  ],
  [
    ex('js-topic-async', 'Promises & async/await', 'js-async-e', 'Resolve a Value', 'Beginner',
      'Implement `promise_value()` returning a promise that resolves to 42. The test awaits it.',
      ['Return Promise.resolve(42) or an async function call.'],
      'function promise_value() {\n  return Promise.resolve(0);\n}',
      'function promise_value() {\n  return Promise.resolve(42);\n}',
      'Hint: Promise.resolve wraps any value in a fulfilled promise.',
      [['Resolves 42', 'promise_value()', 42], ['Same promise type', '((async () => (await promise_value()) === 42)())', true], ['Hidden: reusable', '((async () => { const [a, b] = await Promise.all([promise_value(), promise_value()]); return a + b; })())', 84, true]]
    ),
    ex('js-topic-async', 'Promises & async/await', 'js-async-m', 'Async Chain', 'Intermediate',
      'Implement `async double_async(n)` returning a promise of n * 2, using async/await internally.',
      ['Mark the function async.', 'Await anything you need, then return n * 2.'],
      'async function double_async(n) {\n  return n;\n}',
      'async function double_async(n) {\n  await Promise.resolve();\n  return n * 2;\n}',
      'Hint: awaiting Promise.resolve() marks the async hop without real I/O.',
      [['Doubles', 'double_async(21)', 42], ['Handles negatives', 'double_async(-5)', -10], ['Hidden: zero', 'double_async(0)', 0, true]]
    ),
    ex('js-topic-async', 'Promises & async/await', 'js-async-h', 'Promise.all Collector', 'Advanced',
      'Implement `collect_all(promises)` resolving to the array of fulfilled values, or rejecting with the first error.',
      ['Promise.all does exactly this semantics — return it directly.', 'The test verifies both success and failure paths.'],
      'function collect_all(promises) {\n  return Promise.resolve([]);\n}',
      'function collect_all(promises) {\n  return Promise.all(promises);\n}',
      'Hint: Promise.all resolves when every input resolves; rejects on the first rejection.',
      [['All fulfill', '((async () => (await collect_all([Promise.resolve(1), Promise.resolve(2)]))[1])())', 2], ['First rejection wins', '((async () => { try { await collect_all([Promise.resolve(1), Promise.reject(new Error("boom"))]); return "no-error"; } catch (e) { return e.message; } })())', 'boom'], ['Hidden: order preserved', '((async () => { const r = await collect_all([Promise.resolve("a"), Promise.resolve("b"), Promise.resolve("c")]); return r.join(""); })())', 'abc', true]]
    )
  ]
));

// ---------------- 8. Data structures ----------------
JS_MODULES.push(mod('js-topic-ds', 'Maps, Sets, Stacks & Queues', 'Database', 'Intermediate',
  'Map vs object, Set, stack and queue patterns, linked lists, trees, graphs.',
  [
    'Map keys can be any value and insertion order is remembered; plain objects coerce keys to strings.',
    'Set stores unique values — the fastest duplicate remover. WeakMap/WeakSet hold keys without preventing garbage collection.',
    'Stack (LIFO) = array push/pop. Queue (FIFO) = push/shift. Both are just discipline over one array.',
    'Linked lists chain { value, next } nodes; binary trees recurse on { value, left, right }.',
  ],
  [
    ex('js-topic-ds', 'Maps, Sets, Stacks & Queues', 'js-ds-e', 'Valid Parentheses', 'Beginner',
      'Implement `is_balanced(s)`: true when every bracket closes correctly.',
      ['Push openers, pop and compare on closers.', 'Empty stack at the end means balanced.'],
      'function is_balanced(s) {\n  return false;\n}',
      'function is_balanced(s) {\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  const stack = [];\n  for (const ch of s) {\n    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);\n    else if (pairs[ch]) { if (stack.pop() !== pairs[ch]) return false; }\n  }\n  return stack.length === 0;\n}',
      'Hint: a mismatch on pop is an instant false.',
      [['All matched', 'is_balanced("()[]{}")', true], ['Wrong closer', 'is_balanced("(]")', false], ['Hidden: deeply nested', 'is_balanced("([{}])")', true, true]]
    ),
    ex('js-topic-ds', 'Maps, Sets, Stacks & Queues', 'js-ds-m', 'Frequency Map', 'Intermediate',
      'Implement `frequency(items)` returning a Map of value -> count.',
      ['Build with map.set(key, (map.get(key) || 0) + 1).'],
      'function frequency(items) {\n  return new Map();\n}',
      'function frequency(items) {\n  const m = new Map();\n  for (const x of items) m.set(x, (m.get(x) || 0) + 1);\n  return m;\n}',
      'Hint: Map.get returns undefined for misses — default with || 0.',
      [['Counts strings', '((() => { const m = frequency(["a", "b", "a"]); return m.get("a"); })())', 2], ['Numbers too', '((() => { const m = frequency([1, 1, 1]); return m.get(1); })())', 3], ['Hidden: empty input', '((() => frequency([]).size)())', 0, true]]
    ),
    ex('js-topic-ds', 'Maps, Sets, Stacks & Queues', 'js-ds-h', 'Binary Tree Max Depth', 'Advanced',
      'Nodes are { value, left, right }. Implement `max_depth(root)` returning the longest root-to-leaf edge count (empty tree = 0).',
      ['Recurse into left and right, add one for the current level.'],
      'function max_depth(root) {\n  return 0;\n}',
      'function max_depth(root) {\n  if (!root) return 0;\n  return 1 + Math.max(max_depth(root.left), max_depth(root.right));\n}',
      'Hint: depth(node) = 1 + max(depth(left), depth(right)).',
      [['Single node', 'max_depth({ value: 1, left: null, right: null })', 1], ['Balanced depth 2', 'max_depth({ value: 1, left: { value: 2, left: null, right: null }, right: null })', 2], ['Hidden: skewed tree', '((() => { const n = (v, r) => ({ value: v, left: null, right: r }); return max_depth(n(1, n(2, n(3, null)))); })())', 3, true]]
    )
  ]
));

// ---------------- 9. JSON, error handling & debugging ----------------
JS_MODULES.push(mod('js-topic-errors', 'JSON, Errors & Debugging', 'Bug', 'Intermediate',
  'JSON.stringify/parse, try/catch/finally, custom errors, defensive debugging.',
  [
    'JSON.stringify(obj, null, 2) pretty-prints; JSON.parse(text) rebuilds. parse throws SyntaxError on bad input — wrap it.',
    'throw new Error("msg") creates a caught-able exception with a stack trace. Custom classes extend Error.',
    'try/catch/finally: finally runs even when the catch rethrows. Catch specific types by instanceof inside the catch block.',
    'Debugging workflow: reproduce, isolate with breakpoints/console.table, fix, then write the regression test.',
  ],
  [
    ex('js-topic-errors', 'JSON, Errors & Debugging', 'js-err-e', 'Round-Trip JSON', 'Beginner',
      'Implement `clone_via_json(obj)` returning a deep copy via stringify + parse.',
      ['JSON.parse(JSON.stringify(obj)) — limitations with functions/undefined are the lesson point.'],
      'function clone_via_json(obj) {\n  return obj;\n}',
      'function clone_via_json(obj) {\n  return JSON.parse(JSON.stringify(obj));\n}',
      'Hint: stringify serializes the whole tree; parse rebuilds fresh objects.',
      [['Clones nested', '((() => { const a = clone_via_json({ x: { y: 1 } }); a.x.y = 9; return a.x.y; })())', 9], ['Arrays work', '((() => { const a = clone_via_json([1, [2]]); a[1][0] = 9; return a[1][0]; })())', 9], ['Hidden: source intact', '((() => { const src = { n: { v: 1 } }; clone_via_json(src).n.v = 2; return src.n.v; })())', 1, true]]
    ),
    ex('js-topic-errors', 'JSON, Errors & Debugging', 'js-err-m', 'Safe JSON Parse', 'Intermediate',
      'Implement `safe_parse(text)` returning parsed JSON, or null when the text is invalid — without letting the exception escape.',
      ['Wrap JSON.parse in try/catch.', 'Return null in the catch branch.'],
      'function safe_parse(text) {\n  return null;\n}',
      'function safe_parse(text) {\n  try { return JSON.parse(text); } catch (e) { return null; }\n}',
      'Hint: catch the SyntaxError and degrade gracefully.',
      [['Valid object', 'safe_parse(\'{"a":1}\')', { a: 1 }], ['Invalid text', 'safe_parse("{oops}")', null], ['Hidden: number passthrough', 'safe_parse("7")', 7, true]]
    ),
    ex('js-topic-errors', 'JSON, Errors & Debugging', 'js-err-h', 'Custom Validation Error', 'Advanced',
      'Implement class ValidationError extending Error, and `validate_age(age)` that THROWS ValidationError for age < 0 and returns age otherwise.',
      ['class ValidationError extends Error with super(message).', 'validate_age throws or returns the age.'],
      'class ValidationError extends Error {}\nfunction validate_age(age) {\n  return age;\n}',
      'class ValidationError extends Error {\n  constructor(msg) { super(msg); this.name = "ValidationError"; }\n}\nfunction validate_age(age) {\n  if (age < 0) throw new ValidationError("age must be >= 0");\n  return age;\n}',
      'Hint: catch (e) { return e instanceof ValidationError; } distinguishes your error type.',
      [['Accepts adults', 'validate_age(30)', 30], ['Rejects negative', '((() => { try { validate_age(-1); return "no-throw"; } catch (e) { return e.name; } })())', 'ValidationError'], ['Hidden: zero is valid', 'validate_age(0)', 0, true]]
    )
  ]
));

// ---------------- 10. Regex & string parsing ----------------
JS_MODULES.push(mod('js-topic-regex', 'Regular Expressions', 'Slash', 'Advanced',
  'Literal vs RegExp constructor, flags, groups, replace/match/test, email and slug patterns.',
  [
    '/pattern/flags is a literal; new RegExp("pattern", "flags") when built at runtime. Flags: g global, i ignore-case, m multiline.',
    'test() answers yes/no; match() extracts; replace(sub, "x") substitutes — with /g to replace every occurrence.',
    'Groups (...) capture for reuse: $1 in the replacement string, or m[1] in match results.',
    'Character classes [a-z], quantifiers + * ?, anchors ^ $ and \\d \\w \\s cover most daily needs.',
  ],
  [
    ex('js-topic-regex', 'Regular Expressions', 'js-re-e', 'Email Finder', 'Beginner',
      'Implement `find_emails(text)` returning all simple emails (word chars, dots, @, domain).',
      ['Use a global regex with match().', 'Return [] when nothing matches.'],
      'function find_emails(text) {\n  return [];\n}',
      'function find_emails(text) {\n  return text.match(/[\\w.]+@[\\w.]+\\.\\w+/g) || [];\n}',
      'Hint: the /g flag makes match() return every occurrence.',
      [['Finds two', 'find_emails("mail bob@x.com and a@b.org")', ['bob@x.com', 'a@b.org']], ['None found', 'find_emails("no emails")', []], ['Hidden: single', 'find_emails("x@y.z only")', ['x@y.z'], true]]
    ),
    ex('js-topic-regex', 'Regular Expressions', 'js-re-m', 'Slugify', 'Intermediate',
      'Implement `slugify(title)`: lowercase, non-alphanumerics collapse to one "-", trimmed at both ends.',
      ['Replace runs of invalid chars with -, then trim the edges.'],
      'function slugify(title) {\n  return "";\n}',
      'function slugify(title) {\n  return title.toLowerCase()\n    .replace(/[^a-z0-9]+/g, "-")\n    .replace(/^-+|-+$/g, "");\n}',
      'Hint: [^a-z0-9]+ after toLowerCase() matches every junk run at once.',
      [['Spaces and punctuation', 'slugify("Hello World!")', 'hello-world'], ['Leading/trailing junk', 'slugify("  A  B  ")', 'a-b'], ['Hidden: symbols', 'slugify("C++ & C#")', 'c-c', true]]
    ),
    ex('js-topic-regex', 'Regular Expressions', 'js-re-h', 'Mask Digits', 'Advanced',
      'Implement `mask_digits(text)`: every digit run longer than 3 chars becomes "#". Runs of 1-3 digits stay.',
      ['Use a replace callback checking the matched length.'],
      'function mask_digits(text) {\n  return text;\n}',
      'function mask_digits(text) {\n  return text.replace(/\\d+/g, (m) => (m.length > 3 ? "#" : m));\n}',
      'Hint: replace with /\\d+/g and a predicate callback decides per run.',
      [['Long runs masked', 'mask_digits("call 1234567")', 'call #'], ['Short runs kept', 'mask_digits("room 402")', 'room 402'], ['Hidden: mixed', 'mask_digits("a1 b22 c333 d4444")', 'a1 b22 c333 d#', true]]
    )
  ]
));

// ---------------- 11. Algorithms ----------------
JS_MODULES.push(mod('js-topic-algos', 'Sorting, Searching & Interview Patterns', 'Target', 'Advanced',
  'Custom sorts, binary search, two pointers, sliding window, Big-O basics.',
  [
    'sort((a, b) => a - b) asc; b - a desc. Comparator returns negative/zero/positive.',
    'Binary search halves the range each step: O(log n) on sorted data.',
    'Two pointers converge from both ends; sliding window grows/shrinks a contiguous range — both turn O(n²) into O(n).',
    'Big-O: nested loops over n are O(n²); halving is O(log n); constant work is O(1).',
  ],
  [
    ex('js-topic-algos', 'Sorting, Searching & Interview Patterns', 'js-algo-e', 'Sort Scores Descending', 'Beginner',
      'Implement `sort_desc(nums)` returning a NEW array sorted descending (input untouched).',
      ['Copy first: [...nums], then sort with comparator.'],
      'function sort_desc(nums) {\n  return nums;\n}',
      'function sort_desc(nums) {\n  return [...nums].sort((a, b) => b - a);\n}',
      'Hint: b - a flips the default ascending order.',
      [['Unsorted input', 'sort_desc([3, 1, 2])', [3, 2, 1]], ['Original untouched', '((() => { const a = [2, 1]; sort_desc(a); return a[0]; })())', 2], ['Hidden: single', 'sort_desc([9])', [9], true]]
    ),
    ex('js-topic-algos', 'Sorting, Searching & Interview Patterns', 'js-algo-m', 'Binary Search', 'Intermediate',
      'Implement `binary_search(sorted, target)` returning the index or -1.',
      ['Maintain lo/hi, compare midpoint, halve the range.'],
      'function binary_search(sorted, target) {\n  return -1;\n}',
      'function binary_search(sorted, target) {\n  let lo = 0, hi = sorted.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (sorted[mid] === target) return mid;\n    if (sorted[mid] < target) lo = mid + 1; else hi = mid - 1;\n  }\n  return -1;\n}',
      'Hint: when sorted[mid] < target the answer is strictly right of mid.',
      [['Found in middle', 'binary_search([1, 3, 5, 7, 9], 5)', 2], ['Missing value', 'binary_search([1, 3, 5], 4)', -1], ['Hidden: last element', 'binary_search([2, 4, 6, 8], 8)', 3, true]]
    ),
    ex('js-topic-algos', 'Sorting, Searching & Interview Patterns', 'js-algo-h', 'Longest Unique Substring', 'Advanced',
      'Implement `longest_unique(s)`: length of the longest substring without repeating characters.',
      ['Sliding window with a Map of last seen indexes.', 'On a repeat, jump the window start past the previous occurrence.'],
      'function longest_unique(s) {\n  return 0;\n}',
      'function longest_unique(s) {\n  const seen = new Map();\n  let best = 0, start = 0;\n  for (let i = 0; i < s.length; i++) {\n    const ch = s[i];\n    if (seen.has(ch) && seen.get(ch) >= start) start = seen.get(ch) + 1;\n    seen.set(ch, i);\n    best = Math.max(best, i - start + 1);\n  }\n  return best;\n}',
      'Hint: only move start FORWARD — compare seen index against the current window.',
      [['Classic', 'longest_unique("abcabcbb")', 3], ['Single char repeats', 'longest_unique("bbbb")', 1], ['Hidden: mixed', 'longest_unique("pwwkew")', 3, true]]
    )
  ]
));

// ---------------- 12. Recursion, DP & greedy ----------------
JS_MODULES.push(mod('js-topic-dp', 'Recursion, DP & Greedy', 'Brain', 'Advanced',
  'Backtracking, memoized DP, tabulation, greedy exchange arguments.',
  [
    'Recursion needs a base case and a shrinking subproblem. Overlapping subproblems? Memoize.',
    'DP bottom-up fills a table; top-down memoizes recursion. Both trade memory for time.',
    'Greedy: prove the locally-best choice is globally safe (interval scheduling, coin systems with canonical denominations).',
    'Backtracking explores candidates then undoes the choice — subsets, permutations, N-queens.',
  ],
  [
    ex('js-topic-dp', 'Recursion, DP & Greedy', 'js-dp-e', 'Climbing Stairs', 'Beginner',
      'Implement `climb_stairs(n)`: ways to reach step n taking 1 or 2 steps.',
      ['ways(n) = ways(n-1) + ways(n-2); seed ways(0)=1, ways(1)=1.'],
      'function climb_stairs(n) {\n  return 0;\n}',
      'function climb_stairs(n) {\n  let a = 1, b = 1;\n  for (let i = 2; i <= n; i++) { const t = a + b; a = b; b = t; }\n  return b;\n}',
      'Hint: iterative Fibonacci with shifted seeds.',
      [['Two steps', 'climb_stairs(2)', 2], ['Three steps', 'climb_stairs(3)', 3], ['Hidden: ten steps', 'climb_stairs(10)', 89, true]]
    ),
    ex('js-topic-dp', 'Recursion, DP & Greedy', 'js-dp-m', 'Coin Change', 'Intermediate',
      'Implement `coin_change(coins, amount)`: fewest coins to reach amount, or -1 when impossible.',
      ['dp[0] = 0; dp[a] = 1 + min(dp[a - coin]) over valid coins.', 'Unreachable amounts stay Infinity — map to -1 at the end.'],
      'function coin_change(coins, amount) {\n  return -1;\n}',
      'function coin_change(coins, amount) {\n  const dp = Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let a = 1; a <= amount; a++) {\n    for (const c of coins) {\n      if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}',
      'Hint: dp[a - c] is the best way to build the remainder.',
      [['Standard case', 'coin_change([1, 2, 5], 11)', 3], ['Impossible', 'coin_change([2], 3)', -1], ['Hidden: tricky set', 'coin_change([1, 5, 6, 9], 11)', 2, true]]
    ),
    ex('js-topic-dp', 'Recursion, DP & Greedy', 'js-dp-h', 'Longest Common Subsequence', 'Advanced',
      'Implement `lcs(a, b)` returning the length of the longest common subsequence.',
      ['Table dp[i][j]: match -> 1 + diagonal; else max of neighbors.'],
      'function lcs(a, b) {\n  return 0;\n}',
      'function lcs(a, b) {\n  const m = a.length, n = b.length;\n  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);\n    }\n  }\n  return dp[m][n];\n}',
      'Hint: the first table row/column stays zero.',
      [['Classic', 'lcs("abcde", "ace")', 3], ['Identical', 'lcs("abc", "abc")', 3], ['Hidden: sparse match', 'lcs("bl", "yby")', 1, true]]
    )
  ]
));

// ---------------- 13. Testing & Node basics (lesson-heavy, runnable core) ----------------
JS_MODULES.push(mod('js-topic-testing', 'Testing, Modules & Node Basics', 'FlaskConical', 'Advanced',
  'Unit tests, assertions, mocking seams, ES modules, Node runtime. Build tools in lesson notes.',
  [
    'A unit test: arrange inputs, act on one function, assert the result. Assertions throw on failure — a test framework just reports them.',
    'Deterministic seams: inject the clock/randomness/api client instead of calling globals directly; mock those seams in tests.',
    'ES modules: export const / export default, import { x } from "./file.js". Node runs the same syntax with node file.mjs.',
    'Package managers: npm/pnpm resolve node_modules from package.json; scripts automate build/test/deploy.',
    'JavaScript has no static tuple, interface, or generic-type syntax; use arrays and runtime object contracts, or study TypeScript for compile-time types. Native pattern-matching syntax is not part of this track; use switch and guarded conditions. Decorator syntax requires compatible tooling, so these lessons use portable factories and reflection.',
  ],
  [
    ex('js-topic-testing', 'Testing, Modules & Node Basics', 'js-test-e', 'Tiny Assert Helper', 'Beginner',
      'Implement `assert_equal(actual, expected)` returning "PASS" or "FAIL: got X" strings.',
      ['Compare with ===.', 'Template the actual value into the failure message.'],
      'function assert_equal(actual, expected) {\n  return "";\n}',
      'function assert_equal(actual, expected) {\n  return actual === expected ? "PASS" : "FAIL: got " + JSON.stringify(actual);\n}',
      'Hint: JSON.stringify makes the failure message useful for objects too.',
      [['Matching values', 'assert_equal(2 + 2, 4)', 'PASS'], ['Mismatch reports got', 'assert_equal(5, 4)', 'FAIL: got 5'], ['Hidden: string compare', 'assert_equal("a", "a")', 'PASS', true]]
    ),
    ex('js-topic-testing', 'Testing, Modules & Node Basics', 'js-test-m', 'Test Runner Counts', 'Intermediate',
      'Implement `run_suite(cases)` where each case is { name, pass } — returning { total, passed, failed }. A suite throws if `cases` is not an array.',
      ['Validate input first (trust boundary).', 'Fold results with reduce into a stats object.'],
      'function run_suite(cases) {\n  return { total: 0, passed: 0, failed: 0 };\n}',
      'function run_suite(cases) {\n  if (!Array.isArray(cases)) throw new Error("cases must be an array");\n  const passed = cases.filter((c) => c.pass).length;\n  return { total: cases.length, passed, failed: cases.length - passed };\n}',
      'Hint: total = passed + failed; guard the non-array input before folding.',
      [['Summarizes', 'run_suite([{ name: "a", pass: true }, { name: "b", pass: false }])', { total: 2, passed: 1, failed: 1 }], ['Rejects garbage', '((() => { try { run_suite("nope"); return "no-throw"; } catch { return "throws"; } })())', 'throws'], ['Hidden: all pass', '((() => { const r = run_suite([{ name: "x", pass: true }]); return r.failed; })())', 0, true]]
    ),
    ex('js-topic-testing', 'Testing, Modules & Node Basics', 'js-test-h', 'Mock the Clock', 'Advanced',
      'Implement `schedule_next(now, times)` returning the first time strictly greater than now, or null. Dependent code must accept time as a PARAMETER — the seam that makes testing possible.',
      ['Scan times for the earliest candidate > now.', 'Return null when nothing qualifies.'],
      'function schedule_next(now, times) {\n  return null;\n}',
      'function schedule_next(now, times) {\n  let best = null;\n  for (const t of times) if (t > now && (best === null || t < best)) best = t;\n  return best;\n}',
      'Hint: pass `now` in — a mockable seam — and never call Date.now inside the logic.',
      [['Next morning', 'schedule_next(3, [1, 4, 9])', 4], ['Nothing upcoming', 'schedule_next(10, [1, 4])', null], ['Hidden: earliest wins', 'schedule_next(0, [5, 2, 8])', 2, true]]
    )
  ]
));

// Browser and Node APIs are injected in challenges so tests remain isolated
// while exercising the same dependency-injection patterns used in applications.
JS_MODULES.push(mod('js-topic-dom-events', 'DOM Manipulation & Events', 'MousePointer2', 'Intermediate',
  'Work with DOM-like elements and event handlers through injected browser interfaces.',
  [
    'The DOM represents a document as nodes. Common operations read or update properties such as textContent, classList, and attributes.',
    'Register handlers with addEventListener and keep handlers small. Prefer event delegation for many similar child elements.',
    'These exercises inject a small DOM interface so they run deterministically without changing the learner page.',
  ],
  [
    ex('js-topic-dom-events', 'DOM Manipulation & Events', 'js-dom-e', 'Set Element Text', 'Beginner',
      'Implement `set_text(element, text)` to update an element textContent and return the new value.',
      ['Set textContent; do not use innerHTML for plain text.', 'Return the updated textContent.'],
      'function set_text(element, text) {\n  return "";\n}',
      'function set_text(element, text) {\n  element.textContent = text;\n  return element.textContent;\n}',
      'Hint: textContent treats the input as text, not markup.',
      [['Updates text', '((() => { const e = { textContent: "" }; set_text(e, "Hello"); return e.textContent; })())', 'Hello'], ['Returns new value', 'set_text({ textContent: "" }, "Ready")', 'Ready'], ['Hidden: clears text', 'set_text({ textContent: "old" }, "")', '', true]]
    ),
    ex('js-topic-dom-events', 'DOM Manipulation & Events', 'js-dom-m', 'Register a Click Handler', 'Intermediate',
      'Implement `on_click(button, handler)` to register a click listener and return the button.',
      ['Use addEventListener("click", handler).', 'Return the same button to support composition.'],
      'function on_click(button, handler) {\n  return button;\n}',
      'function on_click(button, handler) {\n  button.addEventListener("click", handler);\n  return button;\n}',
      'Hint: do not call the handler during registration.',
      [['Registers click event', '((() => { let type = ""; const b = { addEventListener(t) { type = t; } }; on_click(b, () => {}); return type; })())', 'click'], ['Returns button', '((() => { const b = { addEventListener() {} }; return on_click(b, () => {}) === b; })())', true], ['Hidden: handler runs on dispatch', '((() => { let n = 0, fn; const b = { addEventListener(t, h) { if (t === "click") fn = h; } }; on_click(b, () => n++); fn(); return n; })())', 1, true]]
    ),
    ex('js-topic-dom-events', 'DOM Manipulation & Events', 'js-dom-h', 'Delegate a Matching Event', 'Advanced',
      'Implement `delegate(root, selector, callback)` so a click invokes callback with the closest matching target, if one exists.',
      ['Register one click listener on root.', 'Use event.target.closest(selector) and ignore a missing match.'],
      'function delegate(root, selector, callback) {\n  return () => {};\n}',
      'function delegate(root, selector, callback) {\n  const listener = (event) => {\n    const match = event.target.closest(selector);\n    if (match) callback(match, event);\n  };\n  root.addEventListener("click", listener);\n  return listener;\n}',
      'Hint: closest walks from the event target toward its ancestors.',
      [['Calls matching target', '((() => { let got = ""; const target = { closest: s => s === ".item" ? "item-node" : null }; delegate({ addEventListener: (t, h) => h({ target }) }, ".item", x => got = x); return got; })())', 'item-node'], ['Ignores no match', '((() => { let n = 0; const target = { closest: () => null }; delegate({ addEventListener: (t, h) => h({ target }) }, ".item", () => n++); return n; })())', 0], ['Hidden: passes event', '((() => { let got; const ev = { target: { closest: () => "node" } }; delegate({ addEventListener: (t, h) => h(ev) }, "x", (n, e) => got = e); return got === ev; })())', true, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-fetch', 'Fetch API & HTTP', 'Globe', 'Advanced',
  'Make HTTP requests with the Fetch API, handle response status, and decode JSON asynchronously.',
  [
    'fetch returns a promise for a Response; response.json() is a second asynchronous operation.',
    'Check response.ok before trusting the body. Network failures and non-2xx HTTP responses are distinct error paths.',
    'The runner supplies a fake fetch function to each challenge; never make real network requests from a lesson test.',
  ],
  [
    ex('js-topic-fetch', 'Fetch API & HTTP', 'js-fetch-e', 'Fetch JSON', 'Beginner',
      'Implement async `fetch_json(fetcher, url)` to request a URL, reject non-OK responses, and return decoded JSON.',
      ['Await the fetch result.', 'Throw an Error when response.ok is false.', 'Return the awaited response.json().'],
      'async function fetch_json(fetcher, url) {\n  return null;\n}',
      'async function fetch_json(fetcher, url) {\n  const response = await fetcher(url);\n  if (!response.ok) throw new Error("HTTP error");\n  return response.json();\n}',
      'Hint: async functions let you return response.json() and adopt its promise.',
      [['Decodes body', '((async () => await fetch_json(async u => ({ ok: true, json: async () => ({ url: u }) }), "/api"))())', { url: '/api' }], ['Rejects bad status', '((async () => { try { await fetch_json(async () => ({ ok: false }), "/"); return "no-error"; } catch { return "error"; } })())', 'error'], ['Hidden: requests supplied URL', '((async () => await fetch_json(async u => ({ ok: true, json: async () => u }), "/items"))())', '/items', true]]
    ),
    ex('js-topic-fetch', 'Fetch API & HTTP', 'js-fetch-m', 'Fallback on Request Failure', 'Intermediate',
      'Implement async `fetch_or(fetcher, url, fallback)` returning decoded JSON or fallback for any request/HTTP/JSON error.',
      ['Check response.ok, then parse JSON.', 'Catch failures and return fallback.'],
      'async function fetch_or(fetcher, url, fallback) {\n  return fallback;\n}',
      'async function fetch_or(fetcher, url, fallback) {\n  try {\n    const response = await fetcher(url);\n    if (!response.ok) return fallback;\n    return await response.json();\n  } catch {\n    return fallback;\n  }\n}',
      'Hint: keep the try block around both fetch and JSON decoding.',
      [['Returns JSON', '((async () => await fetch_or(async () => ({ ok: true, json: async () => 7 }), "/", 0))())', 7], ['HTTP failure uses fallback', '((async () => await fetch_or(async () => ({ ok: false }), "/", "offline"))())', 'offline'], ['Hidden: network rejection', '((async () => (await fetch_or(async () => { throw Error("offline"); }, "/", [])).length)())', 0, true]]
    ),
    ex('js-topic-fetch', 'Fetch API & HTTP', 'js-fetch-h', 'Fetch Multiple JSON Resources', 'Advanced',
      'Implement async `fetch_all(fetcher, urls)` to fetch and decode every URL concurrently, preserving input order and rejecting on failure.',
      ['Map URLs to fetch-and-decode promises.', 'Use Promise.all to preserve order and propagate rejection.'],
      'async function fetch_all(fetcher, urls) {\n  return [];\n}',
      'async function fetch_all(fetcher, urls) {\n  return Promise.all(urls.map(async url => {\n    const response = await fetcher(url);\n    if (!response.ok) throw new Error("HTTP error");\n    return response.json();\n  }));\n}',
      'Hint: Promise.all resolves to values in the original input order.',
      [['Preserves order', '((async () => await fetch_all(async u => ({ ok: true, json: async () => u }), ["/a", "/b"]))())', ['/a', '/b']], ['Empty list', '((async () => (await fetch_all(async () => ({}), [])).length)())', 0], ['Hidden: one error rejects', '((async () => { try { await fetch_all(async u => ({ ok: u !== "/bad", json: async () => u }), ["/ok", "/bad"]); return false; } catch { return true; } })())', true, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-iterators', 'Iterators & Generators', 'Repeat', 'Intermediate',
  'Consume iterables with for...of and create lazy sequences with generator functions.',
  [
    'An iterable exposes Symbol.iterator; for...of repeatedly calls its iterator until done is true.',
    'A generator function uses function* and yield. It suspends between values, so large or infinite sequences can be consumed lazily.',
    'Use spread or Array.from only when a finite sequence should be materialized.',
  ],
  [
    ex('js-topic-iterators', 'Iterators & Generators', 'js-iter-e', 'Take from an Iterable', 'Beginner',
      'Implement `take(iterable, count)` returning at most count values from any iterable.',
      ['Use for...of so arrays and generators both work.', 'Stop as soon as count values have been collected.'],
      'function take(iterable, count) {\n  return [];\n}',
      'function take(iterable, count) {\n  const result = [];\n  for (const value of iterable) {\n    if (result.length >= count) break;\n    result.push(value);\n  }\n  return result;\n}',
      'Hint: a for...of loop works with any iterable, not only arrays.',
      [['Takes prefix', 'take([1, 2, 3], 2)', [1, 2]], ['Count beyond length', 'take([4], 5)', [4]], ['Hidden: zero count', 'take([1, 2], 0)', [], true]]
    ),
    ex('js-topic-iterators', 'Iterators & Generators', 'js-iter-m', 'Generate a Range', 'Intermediate',
      'Implement generator `range(start, end)` yielding integers from start up to but not including end.',
      ['Declare `function* range(start, end)`.', 'Yield each successive value without building an array.'],
      'function* range(start, end) {\n}',
      'function* range(start, end) {\n  for (let value = start; value < end; value++) yield value;\n}',
      'Hint: generators pause at each yield and resume on the next iterator call.',
      [['Three values', '[...range(2, 5)]', [2, 3, 4]], ['Empty range', '[...range(3, 3)]', []], ['Hidden: negative start', '[...range(-2, 1)]', [-2, -1, 0], true]]
    ),
    ex('js-topic-iterators', 'Iterators & Generators', 'js-iter-h', 'Flatten Nested Iterables', 'Advanced',
      'Implement generator `flatten(items)` to recursively yield values from nested arrays in order.',
      ['When the value is an array, yield* its flattened values.', 'Otherwise yield the value itself.'],
      'function* flatten(items) {\n}',
      'function* flatten(items) {\n  for (const item of items) {\n    if (Array.isArray(item)) yield* flatten(item);\n    else yield item;\n  }\n}',
      'Hint: yield* delegates to another iterable, including a recursive generator.',
      [['Nested values', '[...flatten([1, [2, [3]]])]', [1, 2, 3]], ['Empty arrays', '[...flatten([[], 4])]', [4]], ['Hidden: preserves order', '[...flatten([[2, 1], 3])]', [2, 1, 3], true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-node-io', 'Node.js File I/O & Packages', 'Files', 'Advanced',
  'Use Node concepts and asynchronous file APIs through injected adapters in deterministic challenges.',
  [
    'Node.js provides filesystem APIs such as node:fs/promises. Async methods return promises and should be awaited.',
    'Keep filesystem access at the application boundary: pass an adapter into reusable code so tests do not touch real files.',
    'ES modules use import/export; package.json declares package metadata, dependencies, and scripts run by npm or another package manager.',
  ],
  [
    ex('js-topic-node-io', 'Node.js File I/O & Packages', 'js-node-e', 'Read Text through an Adapter', 'Beginner',
      'Implement async `read_text(fs, path)` using the injected filesystem adapter.',
      ['Call and await fs.readFile(path, "utf8").', 'Return the resulting string.'],
      'async function read_text(fs, path) {\n  return "";\n}',
      'async function read_text(fs, path) {\n  return await fs.readFile(path, "utf8");\n}',
      'Hint: injecting fs makes this function testable without disk access.',
      [['Reads supplied path', '((async () => await read_text({ readFile: async (p, e) => p + ":" + e }, "/a"))())', '/a:utf8'], ['Returns file contents', '((async () => await read_text({ readFile: async () => "hello" }, "x"))())', 'hello'], ['Hidden: awaits adapter', '((async () => await read_text({ readFile: async () => Promise.resolve("done") }, "x"))())', 'done', true]]
    ),
    ex('js-topic-node-io', 'Node.js File I/O & Packages', 'js-node-m', 'Write JSON through an Adapter', 'Intermediate',
      'Implement async `write_json(fs, path, value)` writing compact JSON as UTF-8 and returning the adapter result.',
      ['Serialize with JSON.stringify.', 'Await fs.writeFile(path, text, "utf8").'],
      'async function write_json(fs, path, value) {\n  return undefined;\n}',
      'async function write_json(fs, path, value) {\n  return await fs.writeFile(path, JSON.stringify(value), "utf8");\n}',
      'Hint: filesystem adapters commonly accept path, data, and encoding.',
      [['Serializes object', '((async () => { let saved; await write_json({ writeFile: async (...args) => saved = args }, "/x", { a: 1 }); return saved; })())', ['/x', '{"a":1}', 'utf8']], ['Serializes array', '((async () => { let saved; await write_json({ writeFile: async (p, d) => saved = d }, "x", [1, 2]); return saved; })())', '[1,2]'], ['Hidden: returns adapter value', '((async () => await write_json({ writeFile: async () => "written" }, "x", null))())', 'written', true]]
    ),
    ex('js-topic-node-io', 'Node.js File I/O & Packages', 'js-node-h', 'Copy a Text File', 'Advanced',
      'Implement async `copy_text(fs, source, destination)` by reading UTF-8 text and writing it to the destination.',
      ['Read the source with readFile.', 'Write the same text to destination with writeFile.', 'Return the destination write result.'],
      'async function copy_text(fs, source, destination) {\n  return undefined;\n}',
      'async function copy_text(fs, source, destination) {\n  const text = await fs.readFile(source, "utf8");\n  return await fs.writeFile(destination, text, "utf8");\n}',
      'Hint: await the read before starting the write.',
      [['Copies content', '((async () => { let written; const fs = { readFile: async () => "abc", writeFile: async (p, t) => written = [p, t] }; await copy_text(fs, "a", "b"); return written; })())', ['b', 'abc']], ['Returns write result', '((async () => await copy_text({ readFile: async () => "", writeFile: async () => 12 }, "a", "b"))())', 12], ['Hidden: reads source', '((async () => { let path; await copy_text({ readFile: async p => (path = p, "x"), writeFile: async () => 0 }, "from", "to"); return path; })())', 'from', true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-dates', 'Date & Time', 'CalendarDays', 'Intermediate',
  'Represent timestamps with Date, compare instants, and format date-only values consistently.',
  [
    'A Date stores an instant as milliseconds from the Unix epoch. Use ISO strings for unambiguous UTC interchange.',
    'Local time depends on environment settings; UTC methods avoid timezone-dependent results in data pipelines and tests.',
    'Inject a reference timestamp into date calculations rather than reading the system clock inside the function.',
  ],
  [
    ex('js-topic-dates', 'Date & Time', 'js-date-e', 'Format a UTC Date', 'Beginner',
      'Implement `date_only(value)` returning the YYYY-MM-DD part of a valid date in UTC.',
      ['Construct a Date from value.', 'Use toISOString and keep the first 10 characters.'],
      'function date_only(value) {\n  return "";\n}',
      'function date_only(value) {\n  return new Date(value).toISOString().slice(0, 10);\n}',
      'Hint: toISOString always formats in UTC.',
      [['Date timestamp', 'date_only("2024-02-03T22:00:00Z")', '2024-02-03'], ['UTC boundary', 'date_only("2024-01-01T00:30:00+02:00")', '2023-12-31'], ['Hidden: leap day', 'date_only("2024-02-29T12:00:00Z")', '2024-02-29', true]]
    ),
    ex('js-topic-dates', 'Date & Time', 'js-date-m', 'Whole Days Between Dates', 'Intermediate',
      'Implement `days_between(a, b)` returning the absolute whole-day distance between two timestamps.',
      ['Convert both timestamps to milliseconds.', 'Divide the absolute difference by milliseconds per day and floor.'],
      'function days_between(a, b) {\n  return 0;\n}',
      'function days_between(a, b) {\n  const day = 24 * 60 * 60 * 1000;\n  return Math.floor(Math.abs(new Date(a) - new Date(b)) / day);\n}',
      'Hint: the numeric value of a Date is its epoch time in milliseconds.',
      [['Three days', 'days_between("2024-01-01", "2024-01-04")', 3], ['Order independent', 'days_between("2024-01-04", "2024-01-01")', 3], ['Hidden: partial day', 'days_between("2024-01-01T00:00:00Z", "2024-01-02T23:00:00Z")', 1, true]]
    ),
    ex('js-topic-dates', 'Date & Time', 'js-date-h', 'Find the Next UTC Hour', 'Advanced',
      'Implement `next_hour(timestamp)` returning the ISO timestamp at the next UTC hour boundary (strictly later).',
      ['Round milliseconds down to the current hour.', 'Add one hour and return the ISO string.'],
      'function next_hour(timestamp) {\n  return "";\n}',
      'function next_hour(timestamp) {\n  const hour = 60 * 60 * 1000;\n  const time = new Date(timestamp).getTime();\n  return new Date(Math.floor(time / hour) * hour + hour).toISOString();\n}',
      'Hint: floor epoch milliseconds divided by one hour, then add one hour.',
      [['Rounds within hour', 'next_hour("2024-01-01T10:20:00Z")', '2024-01-01T11:00:00.000Z'], ['Exact boundary advances', 'next_hour("2024-01-01T10:00:00Z")', '2024-01-01T11:00:00.000Z'], ['Hidden: day rollover', 'next_hour("2024-01-01T23:59:00Z")', '2024-01-02T00:00:00.000Z', true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-linked-list', 'Linked Lists', 'Link', 'Intermediate',
  'Traverse, measure, and reverse singly linked lists represented by value/next nodes.',
  [
    'A singly linked list stores a value and a reference to the next node; the final node points to null.',
    'Traversal follows next pointers until null. Keep track of previous/current/next when reversing links.',
    'Unlike arrays, indexed access is linear time; insertion after a known node can be constant time.',
  ],
  [
    ex('js-topic-linked-list', 'Linked Lists', 'js-list-e', 'Collect List Values', 'Beginner',
      'Implement `list_values(head)` returning node values in order.',
      ['Start at head.', 'Follow next until null and append each value.'],
      'function list_values(head) {\n  return [];\n}',
      'function list_values(head) {\n  const values = [];\n  for (let node = head; node; node = node.next) values.push(node.value);\n  return values;\n}',
      'Hint: advance with node = node.next on every loop iteration.',
      [['Three nodes', 'list_values({ value: 1, next: { value: 2, next: { value: 3, next: null } } })', [1, 2, 3]], ['Empty list', 'list_values(null)', []], ['Hidden: one node', 'list_values({ value: "x", next: null })', ['x'], true]]
    ),
    ex('js-topic-linked-list', 'Linked Lists', 'js-list-m', 'Count List Nodes', 'Intermediate',
      'Implement `list_length(head)` returning the number of nodes without modifying the list.',
      ['Walk each node once and increment a counter.'],
      'function list_length(head) {\n  return 0;\n}',
      'function list_length(head) {\n  let count = 0;\n  for (let node = head; node; node = node.next) count++;\n  return count;\n}',
      'Hint: the traversal condition can be `node !== null`.',
      [['Two nodes', 'list_length({ value: 1, next: { value: 2, next: null } })', 2], ['Empty list', 'list_length(null)', 0], ['Hidden: four nodes', 'list_length({ value: 1, next: { value: 2, next: { value: 3, next: { value: 4, next: null } } } })', 4, true]]
    ),
    ex('js-topic-linked-list', 'Linked Lists', 'js-list-h', 'Reverse a List', 'Advanced',
      'Implement `reverse_list(head)` returning a new reversed linked list without mutating the input.',
      ['Walk the original list.', 'Prepend a new node for each value to the result.'],
      'function reverse_list(head) {\n  return null;\n}',
      'function reverse_list(head) {\n  let result = null;\n  for (let node = head; node; node = node.next) result = { value: node.value, next: result };\n  return result;\n}',
      'Hint: each new node points to the result built so far.',
      [['Reverses order', '((() => { let n = reverse_list({ value: 1, next: { value: 2, next: { value: 3, next: null } } }), a = []; for (; n; n = n.next) a.push(n.value); return a; })())', [3, 2, 1]], ['Empty list', 'reverse_list(null)', null], ['Hidden: source unchanged', '((() => { const h = { value: 1, next: null }; reverse_list(h); return h.value; })())', 1, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-graphs', 'Graphs & Traversal', 'Share2', 'Advanced',
  'Represent graphs with adjacency lists and traverse them with breadth-first search.',
  [
    'An adjacency list maps each vertex to its neighbors. It stores sparse graphs efficiently.',
    'BFS uses a queue and a visited set to explore by distance; marking visited when enqueuing prevents duplicates.',
    'Reachability and shortest unweighted paths are common BFS applications. A visited set also prevents infinite loops.',
  ],
  [
    ex('js-topic-graphs', 'Graphs & Traversal', 'js-graph-e', 'List Reachable Vertices', 'Beginner',
      'Implement `reachable(graph, start)` returning vertices in BFS order.',
      ['Initialize a queue and visited set with start.', 'Visit neighbors in adjacency-list order.'],
      'function reachable(graph, start) {\n  return [];\n}',
      'function reachable(graph, start) {\n  const queue = [start], seen = new Set([start]), order = [];\n  for (let i = 0; i < queue.length; i++) {\n    const node = queue[i];\n    order.push(node);\n    for (const next of graph[node] || []) if (!seen.has(next)) { seen.add(next); queue.push(next); }\n  }\n  return order;\n}',
      'Hint: using a queue index avoids repeatedly shifting the array.',
      [['Visits breadth first', 'reachable({ a: ["b", "c"], b: ["d"], c: [], d: [] }, "a")', ['a', 'b', 'c', 'd']], ['Isolated vertex', 'reachable({ x: [] }, "x")', ['x']], ['Hidden: cycle is safe', 'reachable({ a: ["b"], b: ["a"] }, "a")', ['a', 'b'], true]]
    ),
    ex('js-topic-graphs', 'Graphs & Traversal', 'js-graph-m', 'Check Graph Reachability', 'Intermediate',
      'Implement `has_path(graph, start, target)` for a directed graph.',
      ['Traverse with a visited set.', 'Return true as soon as target is visited.'],
      'function has_path(graph, start, target) {\n  return false;\n}',
      'function has_path(graph, start, target) {\n  const queue = [start], seen = new Set([start]);\n  for (let i = 0; i < queue.length; i++) {\n    const node = queue[i];\n    if (node === target) return true;\n    for (const next of graph[node] || []) if (!seen.has(next)) { seen.add(next); queue.push(next); }\n  }\n  return false;\n}',
      'Hint: compare each dequeued vertex with target before adding its neighbors.',
      [['Direct path', 'has_path({ a: ["b"], b: [] }, "a", "b")', true], ['No path', 'has_path({ a: [], b: [] }, "a", "b")', false], ['Hidden: path through cycle', 'has_path({ a: ["b"], b: ["a", "c"], c: [] }, "a", "c")', true, true]]
    ),
    ex('js-topic-graphs', 'Graphs & Traversal', 'js-graph-h', 'Shortest Unweighted Path Length', 'Advanced',
      'Implement `shortest_path(graph, start, target)` returning edge count for the shortest path, or -1 if unreachable.',
      ['Queue pairs of node and distance.', 'Mark nodes visited when enqueued.'],
      'function shortest_path(graph, start, target) {\n  return -1;\n}',
      'function shortest_path(graph, start, target) {\n  const queue = [[start, 0]], seen = new Set([start]);\n  for (let i = 0; i < queue.length; i++) {\n    const [node, distance] = queue[i];\n    if (node === target) return distance;\n    for (const next of graph[node] || []) if (!seen.has(next)) { seen.add(next); queue.push([next, distance + 1]); }\n  }\n  return -1;\n}',
      'Hint: BFS first reaches a vertex by a shortest path in an unweighted graph.',
      [['Two-edge path', 'shortest_path({ a: ["b", "c"], b: ["d"], c: [], d: [] }, "a", "d")', 2], ['Same start and target', 'shortest_path({ a: [] }, "a", "a")', 0], ['Hidden: unreachable', 'shortest_path({ a: [], b: [] }, "a", "b")', -1, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-oop-principles', 'Inheritance, Polymorphism & Encapsulation', 'Boxes', 'Intermediate',
  'Use class inheritance, shared interfaces by convention, and private fields for encapsulated state.',
  [
    'A subclass extends a base class and calls super() before using this in its constructor.',
    'JavaScript is dynamically typed: polymorphism commonly means different objects implement the same method contract.',
    'Private class fields prefixed with # are inaccessible outside their declaring class; expose behavior through methods.',
  ],
  [
    ex('js-topic-oop-principles', 'Inheritance, Polymorphism & Encapsulation', 'js-oop-principle-e', 'Extend a Base Class', 'Beginner',
      'Implement `class Dog extends Animal`; Dog should call the base constructor with its name and `speak()` should return "<name> says woof".',
      ['Call super(name) in the constructor.', 'Read the inherited name property in speak().'],
      'class Animal { constructor(name) { this.name = name; } }\nclass Dog extends Animal {\n  speak() { return ""; }\n}',
      'class Animal { constructor(name) { this.name = name; } }\nclass Dog extends Animal {\n  speak() { return `${this.name} says woof`; }\n}',
      'Hint: this.name is initialized by the base constructor.',
      [['Dog speaks', 'new Dog("Milo").speak()', 'Milo says woof'], ['Inherits base', 'new Dog("Rex") instanceof Animal', true], ['Hidden: preserves name', 'new Dog("Pip").name', 'Pip', true]]
    ),
    ex('js-topic-oop-principles', 'Inheritance, Polymorphism & Encapsulation', 'js-oop-principle-m', 'Polymorphic Total Area', 'Intermediate',
      'Implement `total_area(shapes)` by calling `area()` on each shape without checking its class.',
      ['Use the shared area() contract.', 'Sum the returned numbers.'],
      'function total_area(shapes) {\n  return 0;\n}',
      'function total_area(shapes) {\n  return shapes.reduce((sum, shape) => sum + shape.area(), 0);\n}',
      'Hint: this is duck typing — behavior matters, not constructor identity.',
      [['Mixes shape classes', 'total_area([{ area: () => 6 }, { area: () => 4 }])', 10], ['Empty list', 'total_area([])', 0], ['Hidden: negative adjustment', 'total_area([{ area: () => 2.5 }, { area: () => 1.5 }])', 4, true]]
    ),
    ex('js-topic-oop-principles', 'Inheritance, Polymorphism & Encapsulation', 'js-oop-principle-h', 'Encapsulate a Balance', 'Advanced',
      'Implement `class BankBalance` with a private #amount field, deposit(amount), and getBalance(). Reject negative deposits.',
      ['Use #amount so callers cannot mutate the balance directly.', 'Throw RangeError for a negative deposit.'],
      'class BankBalance {\n  #amount = 0;\n  deposit(amount) {}\n  getBalance() { return 0; }\n}',
      'class BankBalance {\n  #amount = 0;\n  deposit(amount) { if (amount < 0) throw new RangeError("amount must be non-negative"); this.#amount += amount; }\n  getBalance() { return this.#amount; }\n}',
      'Hint: private fields can only be read or changed inside the class body.',
      [['Deposits accumulate', '((() => { const b = new BankBalance(); b.deposit(5); b.deposit(3); return b.getBalance(); })())', 8], ['Zero is valid', '((() => { const b = new BankBalance(); b.deposit(0); return b.getBalance(); })())', 0], ['Hidden: rejects negative', '((() => { try { new BankBalance().deposit(-1); return false; } catch (e) { return e instanceof RangeError; } })())', true, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-design-patterns', 'Design Patterns & Metaprogramming', 'Workflow', 'Advanced',
  'Apply small design patterns and inspect JavaScript objects with reflection and property descriptors.',
  [
    'Patterns are reusable design vocabulary, not code to copy blindly. Factory functions centralize construction; observers notify subscribers.',
    'JavaScript reflection includes Object.keys, Reflect.ownKeys, and Object.getOwnPropertyDescriptor.',
    'Metaprogramming changes how objects behave; property descriptors and proxies should be used sparingly and documented.',
  ],
  [
    ex('js-topic-design-patterns', 'Design Patterns & Metaprogramming', 'js-pattern-e', 'Create a Config Factory', 'Beginner',
      'Implement `create_config(defaults, overrides)` returning a fresh object with override values taking precedence.',
      ['Use a factory function that returns a new object.', 'Do not mutate either argument.'],
      'function create_config(defaults, overrides) {\n  return {};\n}',
      'function create_config(defaults, overrides) {\n  return { ...defaults, ...overrides };\n}',
      'Hint: spread defaults first and overrides last.',
      [['Overrides default', 'create_config({ theme: "light" }, { theme: "dark" })', { theme: 'dark' }], ['Keeps defaults', 'create_config({ a: 1 }, { b: 2 })', { a: 1, b: 2 }], ['Hidden: inputs unchanged', '((() => { const d = { a: 1 }; create_config(d, { a: 2 }); return d.a; })())', 1, true]]
    ),
    ex('js-topic-design-patterns', 'Design Patterns & Metaprogramming', 'js-pattern-m', 'Notify Subscribers', 'Intermediate',
      'Implement `create_emitter()` returning subscribe(listener) and emit(value); emit calls listeners in registration order.',
      ['Keep listeners in a private closure array.', 'subscribe returns an unsubscribe function.'],
      'function create_emitter() {\n  return { subscribe() {}, emit() {} };\n}',
      'function create_emitter() {\n  const listeners = new Set();\n  return {\n    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },\n    emit(value) { for (const listener of listeners) listener(value); }\n  };\n}',
      'Hint: a Set prevents duplicate listener registrations and supports delete.',
      [['Notifies in order', '((() => { const e = create_emitter(), out = []; e.subscribe(x => out.push(x)); e.subscribe(x => out.push(x * 2)); e.emit(3); return out; })())', [3, 6]], ['Unsubscribe stops calls', '((() => { const e = create_emitter(); let n = 0; const off = e.subscribe(() => n++); off(); e.emit(1); return n; })())', 0], ['Hidden: no subscribers', '((() => { create_emitter().emit(1); return "ok"; })())', 'ok', true]]
    ),
    ex('js-topic-design-patterns', 'Design Patterns & Metaprogramming', 'js-pattern-h', 'Inspect Own Property Names', 'Advanced',
      'Implement `own_keys(value)` returning all own string and symbol keys, including non-enumerable keys.',
      ['Use Reflect.ownKeys instead of Object.keys.'],
      'function own_keys(value) {\n  return [];\n}',
      'function own_keys(value) {\n  return Reflect.ownKeys(value);\n}',
      'Hint: Reflect.ownKeys includes symbols and non-enumerable properties.',
      [['String keys', 'own_keys({ a: 1 })', ['a']], ['Non-enumerable key', '((() => { const x = {}; Object.defineProperty(x, "hidden", { value: 1 }); return own_keys(x); })())', ['hidden']], ['Hidden: symbol key', '((() => { const s = Symbol("id"), x = { [s]: 1 }; return own_keys(x)[0] === s; })())', true, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-security', 'JavaScript Security Basics', 'ShieldCheck', 'Advanced',
  'Treat input as untrusted, encode output for its context, and validate URL protocols.',
  [
    'Validation checks whether input meets an application rule; output encoding prevents data from being interpreted as executable markup.',
    'Never insert untrusted strings with innerHTML. For plain text, use textContent; for HTML, use a well-reviewed contextual encoder.',
    'Before opening a user-supplied URL, parse it and allow only expected protocols such as https:.',
  ],
  [
    ex('js-topic-security', 'JavaScript Security Basics', 'js-sec-e', 'Escape HTML Text', 'Beginner',
      'Implement `escape_html(text)` escaping &, <, >, double quote, and single quote for HTML text.',
      ['Escape ampersand first so generated entities are not escaped again.', 'Replace each remaining special character with its entity.'],
      'function escape_html(text) {\n  return text;\n}',
      'function escape_html(text) {\n  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\\x27/g, "&#x27;");\n}',
      'Hint: ordering matters; escape & before inserting entity strings.',
      [['Escapes tag brackets', 'escape_html("<b>")', '&lt;b&gt;'], ['Escapes ampersand once', 'escape_html("A & B")', 'A &amp; B'], ['Hidden: quote characters', 'escape_html("\\"x\\"")', '&quot;x&quot;', true]]
    ),
    ex('js-topic-security', 'JavaScript Security Basics', 'js-sec-m', 'Allow Only HTTPS URLs', 'Intermediate',
      'Implement `safe_https_url(value)` returning the normalized URL string only for valid HTTPS URLs, otherwise null.',
      ['Construct a URL inside try/catch.', 'Check protocol exactly against "https:".'],
      'function safe_https_url(value) {\n  return null;\n}',
      'function safe_https_url(value) {\n  try {\n    const url = new URL(value);\n    return url.protocol === "https:" ? url.href : null;\n  } catch {\n    return null;\n  }\n}',
      'Hint: URL.protocol includes the trailing colon.',
      [['HTTPS allowed', 'safe_https_url("https://example.test/a")', 'https://example.test/a'], ['HTTP rejected', 'safe_https_url("http://example.test")', null], ['Hidden: malformed URL', 'safe_https_url("not a url")', null, true]]
    ),
    ex('js-topic-security', 'JavaScript Security Basics', 'js-sec-h', 'Validate a Safe Identifier', 'Advanced',
      'Implement `valid_identifier(value)` accepting 1–32 ASCII letters, digits, underscores, or hyphens; reject other values.',
      ['Check the type and length before matching.', 'Anchor the regular expression at both ends.'],
      'function valid_identifier(value) {\n  return false;\n}',
      'function valid_identifier(value) {\n  return typeof value === "string" && value.length >= 1 && value.length <= 32 && /^[A-Za-z0-9_-]+$/.test(value);\n}',
      'Hint: anchors prevent a valid substring from hiding unsafe characters.',
      [['Letters and digits', 'valid_identifier("user_42")', true], ['Rejects spaces', 'valid_identifier("user name")', false], ['Hidden: max length enforced', 'valid_identifier("a".repeat(33))', false, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-heaps', 'Binary Heaps', 'Layers3', 'Advanced',
  'Maintain a min-heap in an array and implement insertion and removal in logarithmic time.',
  [
    'A binary heap is a complete binary tree stored compactly in an array. For index i, children are 2i+1 and 2i+2.',
    'A min-heap keeps each parent no larger than its children; the smallest value is always at index 0.',
    'Bubble up after insertion and sift down after removing the root; each operation takes O(log n).',
  ],
  [
    ex('js-topic-heaps', 'Binary Heaps', 'js-heap-e', 'Read the Minimum', 'Beginner',
      'Implement `heap_min(heap)` returning the smallest heap value, or null for an empty heap.',
      ['The root of a min-heap is at index 0.', 'Do not mutate the heap.'],
      'function heap_min(heap) {\n  return null;\n}',
      'function heap_min(heap) {\n  return heap.length ? heap[0] : null;\n}',
      'Hint: a min-heap stores its minimum at the root.',
      [['Root value', 'heap_min([1, 4, 3])', 1], ['Empty heap', 'heap_min([])', null], ['Hidden: single value', 'heap_min([7])', 7, true]]
    ),
    ex('js-topic-heaps', 'Binary Heaps', 'js-heap-m', 'Insert into a Min-Heap', 'Intermediate',
      'Implement `heap_push(heap, value)` mutating the array to insert a value while preserving min-heap order.',
      ['Append the value.', 'Bubble it toward its parent while it is smaller.'],
      'function heap_push(heap, value) {\n  return heap;\n}',
      'function heap_push(heap, value) {\n  heap.push(value);\n  let i = heap.length - 1;\n  while (i > 0) {\n    const parent = Math.floor((i - 1) / 2);\n    if (heap[parent] <= heap[i]) break;\n    [heap[parent], heap[i]] = [heap[i], heap[parent]];\n    i = parent;\n  }\n  return heap;\n}',
      'Hint: the parent index is floor((i - 1) / 2).',
      [['Bubbles new minimum', 'heap_push([2, 5, 3], 1)', [1, 2, 3, 5]], ['Appends larger value', 'heap_push([1, 3, 2], 4)', [1, 3, 2, 4]], ['Hidden: empty heap', 'heap_push([], 6)', [6], true]]
    ),
    ex('js-topic-heaps', 'Binary Heaps', 'js-heap-h', 'Remove the Minimum', 'Advanced',
      'Implement `heap_pop(heap)` removing and returning the root while preserving min-heap order; return null if empty.',
      ['Save the root, move the last value to index 0.', 'Sift down by swapping with the smaller child.'],
      'function heap_pop(heap) {\n  return null;\n}',
      'function heap_pop(heap) {\n  if (!heap.length) return null;\n  const min = heap[0], last = heap.pop();\n  if (heap.length) {\n    heap[0] = last;\n    let i = 0;\n    while (true) {\n      const left = 2 * i + 1, right = left + 1;\n      let smallest = i;\n      if (left < heap.length && heap[left] < heap[smallest]) smallest = left;\n      if (right < heap.length && heap[right] < heap[smallest]) smallest = right;\n      if (smallest === i) break;\n      [heap[i], heap[smallest]] = [heap[smallest], heap[i]];\n      i = smallest;\n    }\n  }\n  return min;\n}',
      'Hint: after moving the last item to the root, compare it with both children.',
      [['Pops root and repairs heap', '((() => { const h = [1, 3, 2, 7, 5]; const v = heap_pop(h); return [v, h[0]]; })())', [1, 2]], ['Single element', '((() => { const h = [4]; return [heap_pop(h), h.length]; })())', [4, 0]], ['Hidden: empty input', 'heap_pop([])', null, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-hash-tables', 'Hash Tables & Maps', 'Database', 'Intermediate',
  'Use JavaScript Map for key-value storage without relying on property-key coercion.',
  [
    'Map is a hash-table-backed collection with arbitrary key types and predictable insertion order.',
    'Use has() to distinguish a missing key from a key explicitly mapped to undefined.',
    'The language provides Map; its internal hash function and collision strategy are implementation details, not user-defined JavaScript topics.',
  ],
  [
    ex('js-topic-hash-tables', 'Hash Tables & Maps', 'js-hash-e', 'Count Values', 'Beginner',
      'Implement `count_values(items)` returning a Map from each value to its frequency.',
      ['For each value, increment its current count or start at zero.'],
      'function count_values(items) {\n  return new Map();\n}',
      'function count_values(items) {\n  const counts = new Map();\n  for (const item of items) counts.set(item, (counts.get(item) || 0) + 1);\n  return counts;\n}',
      'Hint: Map.get returns undefined for a missing key.',
      [['Counts repeats', 'count_values(["a", "b", "a"]).get("a")', 2], ['Counts zero', 'count_values([0, 0, 1]).get(0)', 2], ['Hidden: empty input', 'count_values([]).size', 0, true]]
    ),
    ex('js-topic-hash-tables', 'Hash Tables & Maps', 'js-hash-m', 'Index Records by ID', 'Intermediate',
      'Implement `index_by_id(records)` returning a Map from record.id to the record; later duplicates replace earlier ones.',
      ['Iterate once and call Map.set(id, record).'],
      'function index_by_id(records) {\n  return new Map();\n}',
      'function index_by_id(records) {\n  const index = new Map();\n  for (const record of records) index.set(record.id, record);\n  return index;\n}',
      'Hint: Map keys can be numbers without converting them to strings.',
      [['Numeric key', 'index_by_id([{ id: 2, n: "x" }]).get(2).n', 'x'], ['Last duplicate wins', 'index_by_id([{ id: 1, n: "a" }, { id: 1, n: "b" }]).get(1).n', 'b'], ['Hidden: distinct key types', 'index_by_id([{ id: 1 }, { id: "1" }]).size', 2, true]]
    ),
    ex('js-topic-hash-tables', 'Hash Tables & Maps', 'js-hash-h', 'Find the First Repeated Value', 'Advanced',
      'Implement `first_repeat(items)` returning the first item encountered a second time, or null.',
      ['Track seen values in a Set.', 'Return immediately when a value has already been seen.'],
      'function first_repeat(items) {\n  return null;\n}',
      'function first_repeat(items) {\n  const seen = new Set();\n  for (const item of items) {\n    if (seen.has(item)) return item;\n    seen.add(item);\n  }\n  return null;\n}',
      'Hint: Set.has gives average O(1) membership checks.',
      [['Repeated string', 'first_repeat(["a", "b", "a"])', 'a'], ['No duplicates', 'first_repeat([1, 2, 3])', null], ['Hidden: zero is a value', 'first_repeat([0, 1, 0])', 0, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-event-loop', 'Promises & the Event Loop', 'Zap', 'Advanced',
  'Understand synchronous execution, promise microtasks, and the non-blocking JavaScript event loop.',
  [
    'JavaScript executes one call stack at a time. Promise callbacks are queued as microtasks and run after the current stack empties.',
    'Async/await pauses only the current async function; it does not block the main thread while awaiting a promise.',
    'CPU-heavy work still blocks the event loop; move suitable work to Web Workers or Node worker_threads for parallel execution.',
  ],
  [
    ex('js-topic-event-loop', 'Promises & the Event Loop', 'js-looporder-e', 'Observe a Microtask', 'Beginner',
      'Implement async `microtask_order()` returning ["sync", "microtask"] by appending after awaiting a resolved promise.',
      ['Push "sync" before awaiting.', 'Push "microtask" after the await.'],
      'async function microtask_order() {\n  return [];\n}',
      'async function microtask_order() {\n  const events = ["sync"];\n  await Promise.resolve();\n  events.push("microtask");\n  return events;\n}',
      'Hint: await Promise.resolve() yields until the current synchronous work is done.',
      [['Sync precedes continuation', 'microtask_order()', ['sync', 'microtask']], ['Returns an array', '((async () => Array.isArray(await microtask_order()))())', true], ['Hidden: correct final event', '((async () => (await microtask_order()).at(-1))())', 'microtask', true]]
    ),
    ex('js-topic-event-loop', 'Promises & the Event Loop', 'js-looporder-m', 'Sequence Async Work', 'Intermediate',
      'Implement async `sequence(first, second)` awaiting first then second and returning their results in order.',
      ['Await each function call in sequence.', 'Do not start second until first resolves.'],
      'async function sequence(first, second) {\n  return [];\n}',
      'async function sequence(first, second) {\n  const a = await first();\n  const b = await second();\n  return [a, b];\n}',
      'Hint: await means the second function call occurs after first settles.',
      [['Sequential values', 'sequence(async () => 2, async () => 3)', [2, 3]], ['Propagates first value', 'sequence(async () => "a", async () => "b")', ['a', 'b']], ['Hidden: second observes first completion', '((async () => { const log = []; await sequence(async () => (log.push("first"), 1), async () => (log.push("second"), 2)); return log; })())', ['first', 'second'], true]]
    ),
    ex('js-topic-event-loop', 'Promises & the Event Loop', 'js-looporder-h', 'Limit Concurrent Tasks', 'Advanced',
      'Implement async `map_limit(items, limit, worker)` applying worker to items with no more than limit active tasks and returning results in input order.',
      ['Start at most limit workers at once.', 'Store each result at its input index.', 'Start the next item whenever a worker settles.'],
      'async function map_limit(items, limit, worker) {\n  return [];\n}',
      'async function map_limit(items, limit, worker) {\n  const results = new Array(items.length);\n  let next = 0;\n  async function run() {\n    while (next < items.length) {\n      const index = next++;\n      results[index] = await worker(items[index], index);\n    }\n  }\n  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));\n  return results;\n}',
      'Hint: each worker loop claims one index at a time; JavaScript advances that claim synchronously before awaiting.',
      [['Keeps input order', 'map_limit([1, 2, 3], 2, async n => n * 2)', [2, 4, 6]], ['Empty input', 'map_limit([], 2, async n => n)', []], ['Hidden: honors concurrency cap', '((async () => { let active = 0, max = 0; await map_limit([1, 2, 3, 4], 2, async n => { active++; max = Math.max(max, active); await Promise.resolve(); active--; return n; }); return max; })())', 2, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-setup', 'JavaScript Setup, Syntax & Console', 'Terminal', 'Beginner',
  'Run JavaScript in the browser or Node.js, use basic syntax, and inspect output with console methods.',
  [
    'JavaScript runs in browsers and in Node.js. A first program can be `console.log("Hello, world!")`.',
    'Statements, braces, operators, and expressions form the syntax; whitespace is usually insignificant but indentation improves readability.',
    'Comments use // for one line and /* ... */ for blocks. Console output is for diagnostics, not a substitute for returning values from reusable functions.',
  ],
  [
    ex('js-topic-setup', 'JavaScript Setup, Syntax & Console', 'js-setup-e', 'Hello by Name', 'Beginner',
      'Implement `hello(name)` returning "Hello, <name>!" as a string.',
      ['Use a template literal or string concatenation.', 'Keep the function pure by returning the greeting.'],
      'function hello(name) {\n  return "";\n}',
      'function hello(name) {\n  return `Hello, ${name}!`;\n}',
      'Hint: return a value so the caller can decide whether to log it.',
      [['Greets a name', 'hello("Ada")', 'Hello, Ada!'], ['Empty name', 'hello("")', 'Hello, !'], ['Hidden: unicode name', 'hello("Zoë")', 'Hello, Zoë!', true]]
    ),
    ex('js-topic-setup', 'JavaScript Setup, Syntax & Console', 'js-setup-m', 'Format Console Output', 'Intermediate',
      'Implement `format_output(label, value)` returning one readable line: "label: value".',
      ['Convert the value with String(value).', 'Return text rather than writing to the global console.'],
      'function format_output(label, value) {\n  return "";\n}',
      'function format_output(label, value) {\n  return `${label}: ${String(value)}`;\n}',
      'Hint: explicit conversion makes number and boolean output predictable.',
      [['Number output', 'format_output("count", 3)', 'count: 3'], ['Boolean output', 'format_output("ready", false)', 'ready: false'], ['Hidden: empty label', 'format_output("", "ok")', ': ok', true]]
    ),
    ex('js-topic-setup', 'JavaScript Setup, Syntax & Console', 'js-setup-h', 'Validate a Parsed Number', 'Advanced',
      'Implement `parse_count(text)` returning a non-negative integer, or null for invalid, fractional, or negative input.',
      ['Convert with Number.', 'Require a finite integer greater than or equal to zero.'],
      'function parse_count(text) {\n  return null;\n}',
      'function parse_count(text) {\n  const value = Number(text);\n  return Number.isInteger(value) && value >= 0 ? value : null;\n}',
      'Hint: Number.isInteger rejects both NaN and fractional values.',
      [['Integer text', 'parse_count("12")', 12], ['Fraction rejected', 'parse_count("1.5")', null], ['Hidden: negative rejected', 'parse_count("-1")', null, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-debug-profile', 'Debugging, Testing & Profiling', 'Bug', 'Advanced',
  'Use assertions and injected clocks to verify behavior and measure code without flaky tests.',
  [
    'Debug by reproducing a failure, inspecting values with a debugger or console.table, and reducing the case to the smallest failing example.',
    'Unit tests assert observable results. Mock external dependencies through injected functions; avoid patching global state.',
    'Profiling compares representative workloads. Inject a clock for deterministic duration calculations; do not make tests depend on wall-clock timing.',
  ],
  [
    ex('js-topic-debug-profile', 'Debugging, Testing & Profiling', 'js-debug-e', 'Assert an Expected Value', 'Beginner',
      'Implement `assert_equal(actual, expected)` returning true when deeply equal for arrays and plain objects, otherwise false.',
      ['Compare primitives directly.', 'Recursively compare array entries and object keys.'],
      'function assert_equal(actual, expected) {\n  return false;\n}',
      'function assert_equal(actual, expected) {\n  if (actual === expected) return true;\n  if (actual === null || expected === null || typeof actual !== "object" || typeof expected !== "object") return false;\n  const a = Object.keys(actual), b = Object.keys(expected);\n  return a.length === b.length && a.every(key => Object.prototype.hasOwnProperty.call(expected, key) && assert_equal(actual[key], expected[key]));\n}',
      'Hint: checking own keys avoids accepting a missing property as undefined.',
      [['Equal objects', 'assert_equal({ a: 1 }, { a: 1 })', true], ['Different arrays', 'assert_equal([1], [2])', false], ['Hidden: extra key differs', 'assert_equal({ a: 1 }, { a: 1, b: 2 })', false, true]]
    ),
    ex('js-topic-debug-profile', 'Debugging, Testing & Profiling', 'js-debug-m', 'Measure with an Injected Clock', 'Intermediate',
      'Implement `measure(fn, now)` returning { value, elapsed }, where now() is called before and after fn().',
      ['Call the injected clock before execution and after it.', 'Return the function result and elapsed difference.'],
      'function measure(fn, now) {\n  return { value: undefined, elapsed: 0 };\n}',
      'function measure(fn, now) {\n  const start = now();\n  const value = fn();\n  return { value, elapsed: now() - start };\n}',
      'Hint: injected time makes the result deterministic and easy to test.',
      [['Returns result and duration', '((() => { const t = [10, 14]; return measure(() => 7, () => t.shift()); })())', { value: 7, elapsed: 4 }], ['Handles zero time', '((() => { const t = [5, 5]; return measure(() => "x", () => t.shift()).elapsed; })())', 0], ['Hidden: function called once', '((() => { let calls = 0, t = [0, 1]; measure(() => calls++, () => t.shift()); return calls; })())', 1, true]]
    ),
    ex('js-topic-debug-profile', 'Debugging, Testing & Profiling', 'js-debug-h', 'Collect Benchmark Samples', 'Advanced',
      'Implement `benchmark(fn, now, runs)` returning an array of elapsed durations, one per invocation.',
      ['Record start and end around each run.', 'Call fn exactly runs times.'],
      'function benchmark(fn, now, runs) {\n  return [];\n}',
      'function benchmark(fn, now, runs) {\n  const samples = [];\n  for (let i = 0; i < runs; i++) {\n    const start = now();\n    fn();\n    samples.push(now() - start);\n  }\n  return samples;\n}',
      'Hint: take a fresh pair of clock readings for each sample.',
      [['Two durations', '((() => { const t = [0, 2, 5, 9]; return benchmark(() => {}, () => t.shift(), 2); })())', [2, 4]], ['No runs', 'benchmark(() => {}, () => 0, 0)', []], ['Hidden: exact run count', '((() => { let calls = 0; benchmark(() => calls++, () => 0, 3); return calls; })())', 3, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-database', 'Working with Databases', 'Database', 'Advanced',
  'Call database adapters with parameterized values and handle asynchronous results without embedding user input in query strings.',
  [
    'Database clients are external dependencies. Pass the client into a function so unit tests can substitute a deterministic fake.',
    'Use parameterized queries or a query builder; never concatenate untrusted input into SQL text.',
    'Await asynchronous client results and handle errors at the layer that can meaningfully report or recover from them.',
  ],
  [
    ex('js-topic-database', 'Working with Databases', 'js-db-e', 'Find a Record by ID', 'Beginner',
      'Implement async `find_by_id(db, id)` calling the injected db.findById(id) and returning its result.',
      ['Pass the ID as a value, not as part of a query string.', 'Await and return the database result.'],
      'async function find_by_id(db, id) {\n  return null;\n}',
      'async function find_by_id(db, id) {\n  return await db.findById(id);\n}',
      'Hint: await the adapter method so both direct values and promises work.',
      [['Returns matching row', 'find_by_id({ findById: async id => ({ id }) }, 4)', { id: 4 }], ['Missing row', 'find_by_id({ findById: async () => null }, 9)', null], ['Hidden: preserves string ID', 'find_by_id({ findById: async id => typeof id }, "004")', 'string', true]]
    ),
    ex('js-topic-database', 'Working with Databases', 'js-db-m', 'Use a Parameterized Query', 'Intermediate',
      'Implement `load_user(db, id)` by calling db.query(sql, [id]) with the fixed SQL "SELECT * FROM users WHERE id = ?".',
      ['Keep query text constant.', 'Pass id as the parameters array.'],
      'function load_user(db, id) {\n  return null;\n}',
      'function load_user(db, id) {\n  return db.query("SELECT * FROM users WHERE id = ?", [id]);\n}',
      'Hint: the placeholder and parameter value are separate arguments.',
      [['Sends parameter separately', '((() => { let got; load_user({ query: (sql, params) => got = [sql, params] }, 8); return got; })())', ['SELECT * FROM users WHERE id = ?', [8]]], ['Empty string remains data', '((() => { let got; load_user({ query: (sql, params) => got = params[0] }, ""); return got; })())', ''], ['Hidden: query is not interpolated', '((() => { let got; load_user({ query: (sql, params) => got = sql.includes("999") }, "999"); return got; })())', false, true]]
    ),
    ex('js-topic-database', 'Working with Databases', 'js-db-h', 'Run a Transaction Callback', 'Advanced',
      'Implement async `in_transaction(db, work)` using db.transaction(callback) and pass work the provided transaction object.',
      ['Delegate transaction boundaries to the adapter.', 'Return or await the callback result.'],
      'async function in_transaction(db, work) {\n  return null;\n}',
      'async function in_transaction(db, work) {\n  return await db.transaction(tx => work(tx));\n}',
      'Hint: the database adapter owns commit and rollback behavior.',
      [['Passes transaction context', 'in_transaction({ transaction: fn => fn({ id: 1 }) }, async tx => tx.id)', 1], ['Returns callback result', 'in_transaction({ transaction: fn => fn({}) }, async () => "ok")', 'ok'], ['Hidden: propagates rejection', '((async () => { try { await in_transaction({ transaction: fn => fn({}) }, async () => { throw Error("failed"); }); return false; } catch { return true; } })())', true, true]]
    )
  ]
));

JS_MODULES.push(mod('js-topic-performance-memory', 'Memory Management & Optimization', 'Gauge', 'Advanced',
  'Avoid accidental retention, use bounded caches, and choose algorithms with appropriate time and space complexity.',
  [
    'JavaScript memory is garbage-collected, but references held by closures, global collections, and listeners can keep objects alive.',
    'WeakMap and WeakSet are useful for object-associated metadata that should not keep keys alive; they are not enumerable caches.',
    'Profile before optimizing. Prefer clear algorithms and bounded data structures; measure both runtime and memory on representative inputs.',
  ],
  [
    ex('js-topic-performance-memory', 'Memory Management & Optimization', 'js-memory-e', 'Deduplicate Values', 'Beginner',
      'Implement `unique_values(items)` returning values once each in first-seen order.',
      ['A Set preserves insertion order.', 'Convert the set back to an array.'],
      'function unique_values(items) {\n  return [];\n}',
      'function unique_values(items) {\n  return [...new Set(items)];\n}',
      'Hint: Set both removes duplicates and keeps insertion order.',
      [['Keeps first-seen order', 'unique_values([2, 1, 2, 3])', [2, 1, 3]], ['Empty input', 'unique_values([])', []], ['Hidden: zero and false distinct', 'unique_values([0, false, 0])', [0, false], true]]
    ),
    ex('js-topic-performance-memory', 'Memory Management & Optimization', 'js-memory-m', 'Create a Bounded Cache', 'Intermediate',
      'Implement `remember(limit)` returning { get(key), set(key, value) }; evict the oldest key when a new key exceeds limit.',
      ['Use Map insertion order.', 'Refresh existing keys on set so they become newest.'],
      'function remember(limit) {\n  const cache = new Map();\n  return { get() {}, set() {} };\n}',
      'function remember(limit) {\n  const cache = new Map();\n  return {\n    get(key) { return cache.get(key); },\n    set(key, value) {\n      if (cache.has(key)) cache.delete(key);\n      cache.set(key, value);\n      if (cache.size > limit) cache.delete(cache.keys().next().value);\n    }\n  };\n}',
      'Hint: deleting and re-adding a key moves it to the end of Map iteration order.',
      [['Evicts oldest', '((() => { const c = remember(2); c.set("a", 1); c.set("b", 2); c.set("c", 3); return [c.get("a"), c.get("c")]; })())', [undefined, 3]], ['Refreshes existing key', '((() => { const c = remember(2); c.set("a", 1); c.set("b", 2); c.set("a", 3); c.set("c", 4); return c.get("a"); })())', 3], ['Hidden: retains within limit', '((() => { const c = remember(2); c.set("a", 1); c.set("b", 2); return c.get("a"); })())', 1, true]]
    ),
    ex('js-topic-performance-memory', 'Memory Management & Optimization', 'js-memory-h', 'Compute a Running Average', 'Advanced',
      'Implement `running_average(values)` returning averages for every prefix using O(n) time.',
      ['Maintain one running sum.', 'Append sum / prefix length after each value.'],
      'function running_average(values) {\n  return [];\n}',
      'function running_average(values) {\n  const result = [];\n  let sum = 0;\n  for (let i = 0; i < values.length; i++) { sum += values[i]; result.push(sum / (i + 1)); }\n  return result;\n}',
      'Hint: do not re-sum every prefix; update the running sum once per value.',
      [['Three prefixes', 'running_average([2, 4, 6])', [2, 3, 4]], ['Empty input', 'running_average([])', []], ['Hidden: negative values', 'running_average([-2, 2])', [-2, 0], true]]
    )
  ]
));

JS_MODULES.forEach((module, index) => {
  module.nextTopicId = JS_MODULES[index + 1]?.id;
});

export const JS_EXTRA_MODULES: CourseModule[] = JS_MODULES;
