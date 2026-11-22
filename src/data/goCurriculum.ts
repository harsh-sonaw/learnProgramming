import { CourseModule, Exercise, TestCase } from '../types';

type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
type CaseSpec = [call: string, expected: unknown, hidden?: boolean];
type ChallengeSpec = [
  title: string,
  functionName: string,
  parameters: string,
  returnType: string,
  solutionBody: string,
  cases: [CaseSpec, CaseSpec, CaseSpec],
  prelude?: string
];
type TopicSpec = {
  id: string;
  title: string;
  level: Difficulty;
  summary: string;
  explanation: string;
  takeaways: string[];
  challenges: [ChallengeSpec, ChallengeSpec, ChallengeSpec];
};

const XP: Record<Difficulty, number> = { Beginner: 35, Intermediate: 55, Advanced: 75 };

function zeroValue(type: string): string {
  if (type === 'string') return '""';
  if (type === 'bool') return 'false';
  if (/^[A-Z]\w*$/.test(type)) return `*new(${type})`;
  if (type.startsWith('[]') || type.startsWith('map[') || type.startsWith('*')) return 'nil';
  return '0';
}

function buildExercise(
  moduleId: string,
  moduleTitle: string,
  level: Difficulty,
  spec: ChallengeSpec,
  index: number
): Exercise {
  const [title, declaration, parameters, returnType, solutionBody, cases, prelude = ''] = spec;
  const functionName = declaration.match(/([A-Za-z_]\w*)(?:\[[^\]]+\])?$/)?.[1] || declaration;
  const signature = `func ${declaration}(${parameters}) ${returnType}`;
  const testCases: TestCase[] = cases.map(([call, expected, hidden], caseIndex) => ({
    id: `${moduleId}-${index + 1}-tc${caseIndex + 1}`,
    description: `${title} case ${caseIndex + 1}`,
    inputDescription: call,
    expectedOutputDescription: JSON.stringify(expected) ?? 'undefined',
    testFunctionCall: call,
    expectedValue: expected,
    isHidden: hidden === true
  }));
  const starterCode = `package main\n\n${prelude}${prelude ? '\n\n' : ''}${signature} {\n\treturn ${zeroValue(returnType)}\n}\n`;
  const solutionCode = `package main\n\n${prelude}${prelude ? '\n\n' : ''}${signature} {\n${solutionBody
    .split('\n')
    .map(line => `\t${line}`)
    .join('\n')}\n}\n`;

  return {
    id: `${moduleId}-challenge-${index + 1}`,
    trackId: 'go',
    moduleId,
    moduleTitle,
    title,
    difficulty: (['Beginner', 'Intermediate', 'Advanced'] as const)[index],
    xpReward: XP[(['Beginner', 'Intermediate', 'Advanced'] as const)[index]],
    description: `Implement ${functionName} in Go. ${title}.`,
    instructions: [
      `Complete ${functionName} using the Go signature provided.`,
      'Preserve the expected behavior for empty and boundary inputs.'
    ],
    examples: [{
      input: cases[0][0],
      output: JSON.stringify(cases[0][1])
    }],
    starterCode,
    solutionCode,
    hints: ['Use the Go type and control-flow conventions from this lesson; visible and hidden tests cover edge cases.'],
    testCases
  };
}

function topic(spec: TopicSpec): CourseModule {
  return {
    id: spec.id,
    trackId: 'go',
    title: spec.title,
    description: spec.summary,
    iconName: 'Cpu',
    difficulty: spec.level,
    estimatedMinutes: 15,
    explanation: spec.explanation,
    lessonExample: spec.challenges[0][4],
    keyTakeaways: spec.takeaways,
    quiz: {
      question: `What is a key idea in ${spec.title}?`,
      answer: spec.takeaways[0]
    },
    topicTags: spec.title.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean),
    prerequisites: [],
    exercises: spec.challenges.map((challenge, index) =>
      buildExercise(spec.id, spec.title, spec.level, challenge, index)
    )
  };
}

const TOPICS: TopicSpec[] = [
  {
    id: 'go-setup', title: 'Setup & Hello World', level: 'Beginner',
    summary: 'Install Go, run a source file, and understand a minimal executable.',
    explanation: 'Install a supported Go toolchain, create a module with `go mod init`, and run a package with `go run .`. An executable entry point is `package main` plus `func main()`. The challenge runner transpiles a supported Go subset in-browser; it does not invoke the Go compiler.',
    takeaways: ['Use `go mod init` to start a module.', '`package main` and `func main` define an executable entry point.'],
    challenges: [
      ['Format a Greeting', 'greeting', 'name string', 'string', 'return "Hello, " + name + "!"', [['greeting("Ada")', 'Hello, Ada!'], ['greeting("")', 'Hello, !'], ['greeting("Zoë")', 'Hello, Zoë!', true]]],
      ['Build a Startup Message', 'startupMessage', 'service string, ready bool', 'string', 'if ready {\n\treturn service + ": ready"\n}\nreturn service + ": starting"', [['startupMessage("api", true)', 'api: ready'], ['startupMessage("worker", false)', 'worker: starting'], ['startupMessage("db", true)', 'db: ready', true]]],
      ['Validate a Port', 'validPort', 'port int', 'bool', 'return port >= 1 && port <= 65535', [['validPort(3000)', true], ['validPort(0)', false], ['validPort(65535)', true, true]]]
    ]
  },
  {
    id: 'go-syntax', title: 'Syntax & Statements', level: 'Beginner',
    summary: 'Read Go declarations, blocks, expressions, and explicit statement endings.',
    explanation: 'Go uses braces for blocks and omits semicolons at line endings in ordinary source. A statement may be a declaration, assignment, function call, or control-flow construct. The formatter `gofmt` is part of the standard toolchain.',
    takeaways: ['Go inserts semicolons at line breaks according to syntax rules.', 'Use `gofmt` to keep source consistently formatted.'],
    challenges: [
      ['Add Two Values', 'addValues', 'a int, b int', 'int', 'return a + b', [['addValues(2, 3)', 5], ['addValues(-1, 4)', 3], ['addValues(0, 0)', 0, true]]],
      ['Clamp a Value', 'clampValue', 'value int, low int, high int', 'int', 'if value < low {\n\treturn low\n}\nif value > high {\n\treturn high\n}\nreturn value', [['clampValue(-1, 0, 10)', 0], ['clampValue(4, 0, 10)', 4], ['clampValue(11, 0, 10)', 10, true]]],
      ['Choose an Expression Result', 'absoluteValue', 'value int', 'int', 'if value < 0 {\n\treturn -value\n}\nreturn value', [['absoluteValue(4)', 4], ['absoluteValue(-3)', 3], ['absoluteValue(0)', 0, true]]]
    ]
  },
  {
    id: 'go-variables', title: 'Variables & Constants', level: 'Beginner',
    summary: 'Declare, initialize, and update local variables and constants.',
    explanation: 'Use `:=` for a new local variable when the type can be inferred, `var` for explicit declarations, and `const` for compile-time constants. A declared variable must be used, and every variable receives its type’s zero value.',
    takeaways: ['Use `:=` for concise local declarations.', 'Constants cannot be reassigned and must have constant expressions.'],
    challenges: [
      ['Increment a Counter', 'increment', 'value int', 'int', 'value++\nreturn value', [['increment(4)', 5], ['increment(-1)', 0], ['increment(0)', 1, true]]],
      ['Apply a Constant Rate', 'applyRate', 'amount int', 'int', 'const rate = 3\nreturn amount * rate', [['applyRate(4)', 12], ['applyRate(0)', 0], ['applyRate(-2)', -6, true]]],
      ['Update a Running Total', 'runningTotal', 'values []int', 'int', 'total := 0\nfor _, value := range values {\n\ttotal += value\n}\nreturn total', [['runningTotal([]int{2, 3})', 5], ['runningTotal(nil)', 0], ['runningTotal([]int{-2, 5})', 3, true]]]
    ]
  },
  {
    id: 'go-types', title: 'Types & Zero Values', level: 'Beginner',
    summary: 'Work with Go’s built-in types, composite values, and zero-value behavior.',
    explanation: 'Go is statically typed. Common built-ins include integers, floating-point values, strings, and booleans; arrays, slices, maps, structs, and pointers form composite values. The zero values are `0`, `""`, `false`, and `nil` for reference-like types.',
    takeaways: ['Go does not implicitly convert between distinct numeric types.', 'Zero values make many variables usable without explicit initialization.'],
    challenges: [
      ['Check the Zero Integer', 'zeroInt', 'value int', 'bool', 'return value == 0', [['zeroInt(0)', true], ['zeroInt(1)', false], ['zeroInt(-1)', false, true]]],
      ['Normalize an Empty Label', 'labelOrDefault', 'label string', 'string', 'if label == "" {\n\treturn "untitled"\n}\nreturn label', [['labelOrDefault("Go")', 'Go'], ['labelOrDefault("")', 'untitled'], ['labelOrDefault("0")', '0', true]]],
      ['Check a Nil Slice', 'isEmpty', 'values []int', 'bool', 'return len(values) == 0', [['isEmpty(nil)', true], ['isEmpty([]int{1})', false], ['isEmpty([]int{})', true, true]]]
    ]
  },
  {
    id: 'go-conversion', title: 'Type Conversion', level: 'Beginner',
    summary: 'Convert values explicitly and validate conversions at input boundaries.',
    explanation: 'Go requires explicit conversions such as `int64(count)`; conversions do not parse text. Use `strconv` functions to parse strings and check their returned errors. Avoid silent truncation when converting between numeric widths.',
    takeaways: ['Use explicit type conversions for numeric types.', 'Use parsing functions and check errors for text input.'],
    challenges: [
      ['Convert a Celsius Reading', 'celsiusToFahrenheit', 'celsius int', 'int', 'return celsius*9/5 + 32', [['celsiusToFahrenheit(0)', 32], ['celsiusToFahrenheit(100)', 212], ['celsiusToFahrenheit(-40)', -40, true]]],
      ['Parse a Positive Digit', 'digitValue', 'text string', 'int', 'if len(text) != 1 || text[0] < 48 || text[0] > 57 {\n\treturn -1\n}\nreturn int(text[0] - 48)', [['digitValue("7")', 7], ['digitValue("x")', -1], ['digitValue("")', -1, true]]],
      ['Convert Minutes to Seconds', 'toSeconds', 'minutes int', 'int', 'return minutes * 60', [['toSeconds(2)', 120], ['toSeconds(0)', 0], ['toSeconds(-1)', -60, true]]]
    ]
  },
  {
    id: 'go-operators', title: 'Operators', level: 'Beginner',
    summary: 'Use arithmetic, comparison, logical, and bitwise operators.',
    explanation: 'Go supports arithmetic and comparison operators, short-circuit `&&` and `||`, and bitwise operations for integer types. There is no JavaScript-style truthiness: conditions must be boolean expressions.',
    takeaways: ['Conditions require a boolean value.', 'Short-circuit operators evaluate left to right.'],
    challenges: [
      ['Test Divisibility', 'isDivisible', 'value int, divisor int', 'bool', 'return divisor != 0 && value%divisor == 0', [['isDivisible(12, 3)', true], ['isDivisible(10, 3)', false], ['isDivisible(5, 0)', false, true]]],
      ['Combine Boolean Flags', 'canProceed', 'verified bool, enabled bool', 'bool', 'return verified && enabled', [['canProceed(true, true)', true], ['canProceed(true, false)', false], ['canProceed(false, true)', false, true]]],
      ['Toggle a Bit Flag', 'toggleFlag', 'flags int, mask int', 'int', 'return flags ^ mask', [['toggleFlag(5, 1)', 4], ['toggleFlag(2, 2)', 0], ['toggleFlag(0, 4)', 4, true]]]
    ]
  },
  {
    id: 'go-io', title: 'Input & Output', level: 'Beginner',
    summary: 'Format values for output and understand the standard input/output packages.',
    explanation: 'The `fmt` package formats output and scans simple input; `bufio` is common for buffered text input. Always check errors returned by input operations. Challenges focus on formatting logic because the browser runner does not provide an operating-system stdin stream.',
    takeaways: ['Use `fmt.Printf` for formatted output and `bufio` for buffered input.', 'Check input and output errors rather than assuming success.'],
    challenges: [
      ['Format a Name and Score', 'scoreLine', 'name string, score int', 'string', 'return name + ": " + strconvItoa(score)', [['scoreLine("Ada", 8)', 'Ada: 8'], ['scoreLine("Go", 0)', 'Go: 0'], ['scoreLine("Lin", -2)', 'Lin: -2', true]]],
      ['Build a CSV Row', 'csvRow', 'name string, count int', 'string', 'return name + "," + strconvItoa(count)', [['csvRow("items", 3)', 'items,3'], ['csvRow("empty", 0)', 'empty,0'], ['csvRow("x", -1)', 'x,-1', true]]],
      ['Format a Status', 'statusLine', 'ok bool', 'string', 'if ok {\n\treturn "OK"\n}\nreturn "ERROR"', [['statusLine(true)', 'OK'], ['statusLine(false)', 'ERROR'], ['statusLine(true)', 'OK', true]]]
    ]
  },
  {
    id: 'go-comments', title: 'Comments & Documentation', level: 'Beginner',
    summary: 'Write useful comments and Go documentation comments for exported APIs.',
    explanation: 'Use `//` for comments. A package comment documents the package, and a comment immediately preceding an exported declaration should begin with that declaration’s name. Keep comments focused on contracts or intent rather than restating code.',
    takeaways: ['Exported identifiers should have a doc comment beginning with their name.', 'Comments do not change runtime behavior.'],
    challenges: [
      ['Square a Number', 'square', 'value int', 'int', 'return value * value', [['square(4)', 16], ['square(-3)', 9], ['square(0)', 0, true]]],
      ['Format an Inclusive Range', 'rangeLabel', 'start int, end int', 'string', 'return strconvItoa(start) + "-" + strconvItoa(end)', [['rangeLabel(1, 5)', '1-5'], ['rangeLabel(3, 3)', '3-3'], ['rangeLabel(-2, 2)', '-2-2', true]]],
      ['Describe a Result', 'resultLabel', 'ok bool', 'string', 'if ok {\n\treturn "success"\n}\nreturn "failure"', [['resultLabel(true)', 'success'], ['resultLabel(false)', 'failure'], ['resultLabel(true)', 'success', true]]]
    ]
  },
  {
    id: 'go-strings', title: 'String Handling', level: 'Beginner',
    summary: 'Build, inspect, and transform UTF-8 strings with Go’s string model.',
    explanation: 'A Go string is immutable bytes, usually UTF-8. Byte indexing is not Unicode character indexing; use `[]rune` when rune iteration is needed. The standard `strings` package provides trimming, searching, splitting, and replacement helpers.',
    takeaways: ['String indexes address bytes, not Unicode code points.', 'Use `strings` helpers for common text operations.'],
    challenges: [
      ['Join a Prefix and Name', 'greet', 'name string', 'string', 'return "Hello, " + name', [['greet("Ada")', 'Hello, Ada'], ['greet("")', 'Hello, '], ['greet("Go")', 'Hello, Go', true]]],
      ['Count ASCII Vowels', 'countVowels', 'text string', 'int', 'count := 0\nfor i := 0; i < len(text); i++ {\n\tch := text[i]\n\tif ch == 97 || ch == 101 || ch == 105 || ch == 111 || ch == 117 || ch == 65 || ch == 69 || ch == 73 || ch == 79 || ch == 85 {\n\t\tcount++\n\t}\n}\nreturn count', [['countVowels("Go")', 1], ['countVowels("AEIOU")', 5], ['countVowels("rhythm")', 0, true]]],
      ['Reverse ASCII Text', 'reverseASCII', 'text string', 'string', 'result := ""\nfor i := len(text) - 1; i >= 0; i-- {\n\tresult += string(text[i])\n}\nreturn result', [['reverseASCII("go")', 'og'], ['reverseASCII("")', ''], ['reverseASCII("abc")', 'cba', true]]]
    ]
  },
  {
    id: 'go-conditionals', title: 'Conditionals', level: 'Beginner',
    summary: 'Use explicit boolean conditions and `if`/`else` blocks.',
    explanation: 'Go’s `if` statement requires a boolean condition and braces. It may include a short initialization statement scoped to the condition. There are no parentheses around the condition and no implicit conversion from numbers or strings.',
    takeaways: ['Every Go `if` condition must be a bool.', 'An initializer in an `if` is scoped to the if/else statement.'],
    challenges: [
      ['Classify a Number', 'classifyNumber', 'value int', 'string', 'if value < 0 {\n\treturn "negative"\n}\nif value > 0 {\n\treturn "positive"\n}\nreturn "zero"', [['classifyNumber(-2)', 'negative'], ['classifyNumber(3)', 'positive'], ['classifyNumber(0)', 'zero', true]]],
      ['Choose a Discount', 'discountRate', 'member bool, total int', 'int', 'if member && total >= 100 {\n\treturn 20\n}\nif member || total >= 100 {\n\treturn 10\n}\nreturn 0', [['discountRate(true, 100)', 20], ['discountRate(false, 100)', 10], ['discountRate(false, 20)', 0, true]]],
      ['Find the Larger Value', 'maxValue', 'a int, b int', 'int', 'if a > b {\n\treturn a\n}\nreturn b', [['maxValue(3, 8)', 8], ['maxValue(9, 2)', 9], ['maxValue(4, 4)', 4, true]]]
    ]
  },
  {
    id: 'go-switch', title: 'Switch & Type Switch', level: 'Beginner',
    summary: 'Use switch statements for clear multi-way decisions.',
    explanation: 'A Go expression switch runs one matching case and breaks automatically unless `fallthrough` is explicit. An expressionless switch is a clean alternative to long condition chains. A type switch branches on the dynamic type of an interface value.',
    takeaways: ['Go switch cases do not fall through by default.', 'Use an expressionless switch for range-based conditions.'],
    challenges: [
      ['Name a Weekday', 'weekdayName', 'day int', 'string', 'switch day {\ncase 1:\n\treturn "Mon"\ncase 2:\n\treturn "Tue"\ncase 3:\n\treturn "Wed"\ndefault:\n\treturn "Other"\n}', [['weekdayName(1)', 'Mon'], ['weekdayName(3)', 'Wed'], ['weekdayName(7)', 'Other', true]]],
      ['Map a Grade', 'gradeLabel', 'score int', 'string', 'switch {\ncase score >= 90:\n\treturn "A"\ncase score >= 80:\n\treturn "B"\ncase score >= 70:\n\treturn "C"\ndefault:\n\treturn "Retry"\n}', [['gradeLabel(95)', 'A'], ['gradeLabel(82)', 'B'], ['gradeLabel(60)', 'Retry', true]]],
      ['Choose a Retry Delay', 'retryDelay', 'attempt int', 'int', 'switch attempt {\ncase 1:\n\treturn 1\ncase 2:\n\treturn 2\ndefault:\n\treturn 4\n}', [['retryDelay(1)', 1], ['retryDelay(2)', 2], ['retryDelay(5)', 4, true]]]
    ]
  },
  {
    id: 'go-loops', title: 'Loops', level: 'Beginner',
    summary: 'Use Go’s `for` loop form for counting, conditions, and collection traversal.',
    explanation: 'Go has one looping keyword: `for`. The three-clause form resembles a C-style loop; condition-only `for` resembles a while loop; `for range` iterates arrays, slices, maps, strings, and supported iterator functions.',
    takeaways: ['Use `for range` to iterate collections.', 'The three-clause `for` is useful when an index is required.'],
    challenges: [
      ['Sum a Slice', 'sumValues', 'values []int', 'int', 'total := 0\nfor _, value := range values {\n\ttotal += value\n}\nreturn total', [['sumValues([]int{1, 2, 3})', 6], ['sumValues(nil)', 0], ['sumValues([]int{-2, 5})', 3, true]]],
      ['Count Matching Values', 'countGreater', 'values []int, limit int', 'int', 'count := 0\nfor _, value := range values {\n\tif value > limit {\n\t\tcount++\n\t}\n}\nreturn count', [['countGreater([]int{1, 5, 8}, 4)', 2], ['countGreater([]int{1, 2}, 4)', 0], ['countGreater([]int{5, 5}, 4)', 2, true]]],
      ['Build a Sequence Sum', 'prefixSums', 'values []int', '[]int', 'result := []int{}\ntotal := 0\nfor _, value := range values {\n\ttotal += value\n\tresult = append(result, total)\n}\nreturn result', [['prefixSums([]int{1, 2, 3})', [1, 3, 6]], ['prefixSums(nil)', []], ['prefixSums([]int{2, -1})', [2, 1], true]]]
    ]
  },
  {
    id: 'go-break-continue', title: 'Break & Continue', level: 'Beginner',
    summary: 'Control a loop with `break` and `continue`.',
    explanation: '`break` exits the innermost loop or switch; `continue` skips to the next loop iteration. Labels can target an outer loop, but should be used sparingly because they make control flow less local.',
    takeaways: ['Use `continue` to skip an iteration and `break` to stop a loop.', 'Keep labeled control flow simple and easy to follow.'],
    challenges: [
      ['Find the First Match', 'firstEven', 'values []int', 'int', 'for _, value := range values {\n\tif value%2 == 0 {\n\t\treturn value\n\t}\n}\nreturn -1', [['firstEven([]int{1, 3, 4, 6})', 4], ['firstEven([]int{1, 3})', -1], ['firstEven([]int{0, 2})', 0, true]]],
      ['Sum Only Positive Values', 'sumPositive', 'values []int', 'int', 'total := 0\nfor _, value := range values {\n\tif value <= 0 {\n\t\tcontinue\n\t}\n\ttotal += value\n}\nreturn total', [['sumPositive([]int{-1, 2, 3})', 5], ['sumPositive([]int{-4, 0})', 0], ['sumPositive([]int{1, -2, 5})', 6, true]]],
      ['Stop at a Sentinel', 'sumUntilZero', 'values []int', 'int', 'total := 0\nfor _, value := range values {\n\tif value == 0 {\n\t\tbreak\n\t}\n\ttotal += value\n}\nreturn total', [['sumUntilZero([]int{2, 3, 0, 9})', 5], ['sumUntilZero([]int{0, 4})', 0], ['sumUntilZero([]int{1, 2})', 3, true]]]
    ]
  },
  {
    id: 'go-functions', title: 'Functions', level: 'Beginner',
    summary: 'Declare reusable functions and return computed values.',
    explanation: 'Functions are first-class values. A function declaration names parameters and result types; a call evaluates its arguments and executes the body. Go supports multiple return values, commonly used to return a result and an error.',
    takeaways: ['Function signatures make parameter and result types explicit.', 'Use multiple return values for a result plus an error.'],
    challenges: [
      ['Convert a Score', 'doubleScore', 'score int', 'int', 'return score * 2', [['doubleScore(4)', 8], ['doubleScore(0)', 0], ['doubleScore(-3)', -6, true]]],
      ['Compose Two Operations', 'addThenDouble', 'a int, b int', 'int', 'return (a + b) * 2', [['addThenDouble(2, 3)', 10], ['addThenDouble(-2, 2)', 0], ['addThenDouble(0, 4)', 8, true]]],
      ['Apply a Bounded Transform', 'normalizeScore', 'score int', 'int', 'if score < 0 {\n\treturn 0\n}\nif score > 100 {\n\treturn 100\n}\nreturn score', [['normalizeScore(75)', 75], ['normalizeScore(-2)', 0], ['normalizeScore(120)', 100, true]]]
    ]
  },
  {
    id: 'go-parameters-returns', title: 'Parameters, Returns & Variadic Functions', level: 'Beginner',
    summary: 'Pass values, return results, and accept a variadic parameter.',
    explanation: 'Arguments are passed by value; slices, maps, and pointers carry references to underlying data. A function can return multiple named or unnamed results. A variadic parameter such as `values ...int` is available inside the function as a slice.',
    takeaways: ['Go passes each argument by value.', 'A variadic parameter is a slice within the function body.'],
    challenges: [
      ['Return a Pair Sum', 'pairSum', 'a int, b int', 'int', 'return a + b', [['pairSum(2, 3)', 5], ['pairSum(-2, 2)', 0], ['pairSum(0, 0)', 0, true]]],
      ['Average a Variadic List', 'average', 'values ...int', 'int', 'if len(values) == 0 {\n\treturn 0\n}\ntotal := 0\nfor _, value := range values {\n\ttotal += value\n}\nreturn total / len(values)', [['average(2, 4, 6)', 4], ['average()', 0], ['average(1, 2)', 1, true]]],
      ['Return a Quotient or Sentinel', 'safeQuotient', 'a int, b int', 'int', 'if b == 0 {\n\treturn -1\n}\nreturn a / b', [['safeQuotient(9, 3)', 3], ['safeQuotient(4, 0)', -1], ['safeQuotient(-8, 2)', -4, true]]]
    ]
  },
  {
    id: 'go-scope-closures', title: 'Scope & Closures', level: 'Intermediate',
    summary: 'Understand lexical scope, shadowing, and state captured by closures.',
    explanation: 'A closure may refer to variables from its enclosing function. Go closures capture variables, not snapshots, so loop-variable capture deserves care when starting goroutines. Keep declarations narrowly scoped and avoid confusing shadowed names.',
    takeaways: ['Closures can read and update variables from an enclosing scope.', 'Be explicit about loop values captured by concurrently running closures.'],
    challenges: [
      ['Compute a Scoped Total', 'scopedTotal', 'values []int', 'int', 'total := 0\nfor _, value := range values {\n\ttotal += value\n}\nreturn total', [['scopedTotal([]int{1, 2})', 3], ['scopedTotal(nil)', 0], ['scopedTotal([]int{-1, 4})', 3, true]]],
      ['Capture a Threshold', 'countAtLeast', 'values []int, threshold int', 'int', 'count := 0\nfor _, value := range values {\n\tif value >= threshold {\n\t\tcount++\n\t}\n}\nreturn count', [['countAtLeast([]int{2, 4, 6}, 4)', 2], ['countAtLeast([]int{1, 2}, 3)', 0], ['countAtLeast([]int{3, 3}, 3)', 2, true]]],
      ['Accumulate a Running State', 'runningProducts', 'values []int', '[]int', 'result := []int{}\nproduct := 1\nfor _, value := range values {\n\tproduct *= value\n\tresult = append(result, product)\n}\nreturn result', [['runningProducts([]int{2, 3, 4})', [2, 6, 24]], ['runningProducts(nil)', []], ['runningProducts([]int{3, 0, 5})', [3, 0, 0], true]]]
    ]
  },
  {
    id: 'go-recursion', title: 'Recursion', level: 'Intermediate',
    summary: 'Solve smaller instances by calling a function from itself.',
    explanation: 'A recursive function needs a base case and progress toward that case. Recursion is useful for trees and divide-and-conquer algorithms, but deep recursion can exhaust the goroutine stack or do unnecessary repeated work.',
    takeaways: ['Every recursive path must reach a base case.', 'Use memoization or iteration when repeated work or depth becomes costly.'],
    challenges: [
      ['Compute a Factorial', 'factorial', 'n int', 'int', 'if n <= 1 {\n\treturn 1\n}\nreturn n * factorial(n-1)', [['factorial(5)', 120], ['factorial(0)', 1], ['factorial(1)', 1, true]]],
      ['Sum to N', 'sumTo', 'n int', 'int', 'if n <= 0 {\n\treturn 0\n}\nreturn n + sumTo(n-1)', [['sumTo(4)', 10], ['sumTo(0)', 0], ['sumTo(1)', 1, true]]],
      ['Compute Fibonacci', 'fibonacci', 'n int', 'int', 'if n <= 1 {\n\treturn n\n}\nreturn fibonacci(n-1) + fibonacci(n-2)', [['fibonacci(6)', 8], ['fibonacci(0)', 0], ['fibonacci(1)', 1, true]]]
    ]
  },
  {
    id: 'go-errors', title: 'Error Handling', level: 'Intermediate',
    summary: 'Return errors explicitly and handle them at the call site.',
    explanation: 'Idiomatic Go returns an `error` as a result and checks it with `if err != nil`. Errors should add useful context with wrapping where appropriate. Avoid using panics for ordinary invalid input or expected failures.',
    takeaways: ['Handle errors explicitly at each boundary.', 'Use errors for expected failures and reserve panic for unrecoverable programmer errors.'],
    challenges: [
      ['Validate a Nonnegative Value', 'nonnegative', 'value int', 'int', 'if value < 0 {\n\treturn -1\n}\nreturn value', [['nonnegative(4)', 4], ['nonnegative(-1)', -1], ['nonnegative(0)', 0, true]]],
      ['Return a Safe Quotient', 'divideOrZero', 'a int, b int', 'int', 'if b == 0 {\n\treturn 0\n}\nreturn a / b', [['divideOrZero(8, 2)', 4], ['divideOrZero(8, 0)', 0], ['divideOrZero(-9, 3)', -3, true]]],
      ['Validate a Bounded Age', 'validAge', 'age int', 'bool', 'return age >= 0 && age <= 130', [['validAge(30)', true], ['validAge(-1)', false], ['validAge(131)', false, true]]]
    ]
  },
  {
    id: 'go-defer-panic-recover', title: 'Defer, Panic & Recover', level: 'Intermediate',
    summary: 'Understand deferred calls and the limited role of panic/recover.',
    explanation: '`defer` schedules a call for function return and is commonly used for cleanup. `panic` unwinds the current goroutine; `recover` can stop that unwind only when called by a deferred function. This lesson’s runnable exercises model safe validation results rather than simulating Go stack unwinding.',
    takeaways: ['Use `defer` for cleanup such as closing a file.', 'Recover is only effective from a deferred function in the panicking goroutine.'],
    challenges: [
      ['Return a Cleanup Count', 'cleanupCount', 'resources int', 'int', 'if resources < 0 {\n\treturn 0\n}\nreturn resources', [['cleanupCount(3)', 3], ['cleanupCount(0)', 0], ['cleanupCount(-1)', 0, true]]],
      ['Guard a Valid Range', 'guardRange', 'value int, low int, high int', 'bool', 'return value >= low && value <= high', [['guardRange(5, 1, 8)', true], ['guardRange(0, 1, 8)', false], ['guardRange(8, 1, 8)', true, true]]],
      ['Convert Invalid Input to a Sentinel', 'safePositive', 'value int', 'int', 'if value <= 0 {\n\treturn -1\n}\nreturn value', [['safePositive(4)', 4], ['safePositive(0)', -1], ['safePositive(-3)', -1, true]]]
    ]
  },
  {
    id: 'go-arrays', title: 'Arrays', level: 'Beginner',
    summary: 'Use fixed-length arrays and understand that array length is part of its type.',
    explanation: 'An array has a fixed length that is part of its type, such as `[3]int`. Assigning an array copies its elements. In most application code, slices are more common because their length can change.',
    takeaways: ['Array length is part of the array type.', 'Array assignment copies the array value.'],
    challenges: [
      ['Sum a Fixed Set', 'arraySum', 'values [3]int', 'int', 'return values[0] + values[1] + values[2]', [['arraySum([3]int{1, 2, 3})', 6], ['arraySum([3]int{0, 0, 0})', 0], ['arraySum([3]int{-1, 4, 2})', 5, true]]],
      ['Find the Largest of Three', 'arrayMax', 'values [3]int', 'int', 'largest := values[0]\nfor _, value := range values {\n\tif value > largest {\n\t\tlargest = value\n\t}\n}\nreturn largest', [['arrayMax([3]int{1, 8, 3})', 8], ['arrayMax([3]int{-2, -5, -1})', -1], ['arrayMax([3]int{4, 4, 2})', 4, true]]],
      ['Reverse a Fixed Set', 'reverseThree', 'values [3]int', '[]int', 'return []int{values[2], values[1], values[0]}', [['reverseThree([3]int{1, 2, 3})', [3, 2, 1]], ['reverseThree([3]int{0, 0, 0})', [0, 0, 0]], ['reverseThree([3]int{-1, 5, 2})', [2, 5, -1], true]]]
    ]
  },
  {
    id: 'go-slices', title: 'Slices', level: 'Beginner',
    summary: 'Create, append, slice, and safely traverse dynamically sized sequences.',
    explanation: 'A slice is a descriptor over an underlying array with length and capacity. `append` may allocate a new backing array, so always use its returned slice. A slice expression shares storage unless copied explicitly.',
    takeaways: ['Assign the result of `append` back to a slice.', 'A subslice may share the original backing array.'],
    challenges: [
      ['Append a Value', 'appendValue', 'values []int, value int', '[]int', 'return append(values, value)', [['appendValue([]int{1, 2}, 3)', [1, 2, 3]], ['appendValue(nil, 4)', [4]], ['appendValue([]int{}, 0)', [0], true]]],
      ['Copy a Slice', 'copySlice', 'values []int', '[]int', 'result := make([]int, len(values))\nfor index, value := range values {\n\tresult[index] = value\n}\nreturn result', [['copySlice([]int{1, 2})', [1, 2]], ['copySlice(nil)', []], ['copySlice([]int{-1, 3})', [-1, 3], true]]],
      ['Remove an Element', 'removeAt', 'values []int, index int', '[]int', 'if index < 0 || index >= len(values) {\n\treturn values\n}\nresult := []int{}\nfor i, value := range values {\n\tif i != index {\n\t\tresult = append(result, value)\n\t}\n}\nreturn result', [['removeAt([]int{1, 2, 3}, 1)', [1, 3]], ['removeAt([]int{4}, 0)', []], ['removeAt([]int{4, 5}, 9)', [4, 5], true]]]
    ]
  },
  {
    id: 'go-maps', title: 'Maps', level: 'Beginner',
    summary: 'Store key-value pairs with maps and check whether keys are present.',
    explanation: 'A Go map associates keys with values and has no guaranteed iteration order. A lookup can return `(value, ok)` to distinguish a missing key from a stored zero value. A nil map can be read but must be initialized before writing.',
    takeaways: ['Use the comma-ok form to check key presence.', 'Initialize a map before assigning entries.'],
    challenges: [
      ['Count Words', 'wordCounts', 'words []string', 'map[string]int', 'counts := make(map[string]int)\nfor _, word := range words {\n\tcounts[word]++\n}\nreturn counts', [['wordCounts([]string{"go", "go", "code"})', { go: 2, code: 1 }], ['wordCounts(nil)', {}], ['wordCounts([]string{"x"})', { x: 1 }, true]]],
      ['Find a Map Value', 'lookupScore', 'scores map[string]int, name string', 'int', 'return scores[name]', [['lookupScore(map[string]int{"Ada": 9}, "Ada")', 9], ['lookupScore(map[string]int{}, "missing")', 0], ['lookupScore(map[string]int{"Lin": 7}, "Lin")', 7, true]]],
      ['Merge Integer Counts', 'mergeCounts', 'left map[string]int, right map[string]int', 'map[string]int', 'result := make(map[string]int)\nfor key, value := range left {\n\tresult[key] += value\n}\nfor key, value := range right {\n\tresult[key] += value\n}\nreturn result', [['mergeCounts(map[string]int{"a": 2}, map[string]int{"a": 3, "b": 1})', { a: 5, b: 1 }], ['mergeCounts(map[string]int{}, map[string]int{})', {}], ['mergeCounts(map[string]int{"x": -1}, map[string]int{"x": 4})', { x: 3 }, true]]]
    ]
  },
  {
    id: 'go-sets', title: 'Set Idiom', level: 'Intermediate',
    summary: 'Represent a set with a map whose values are empty structs.',
    explanation: 'Go has no built-in set type. A common set is `map[T]struct{}`; the empty struct has no per-entry payload. Use the comma-ok lookup to test membership and maps to deduplicate values.',
    takeaways: ['A map with empty-struct values is the idiomatic set representation.', 'Set iteration order is unspecified.'],
    challenges: [
      ['Deduplicate Values', 'uniqueValues', 'values []int', '[]int', 'seen := make(map[int]bool)\nresult := []int{}\nfor _, value := range values {\n\tif !seen[value] {\n\t\tseen[value] = true\n\t\tresult = append(result, value)\n\t}\n}\nreturn result', [['uniqueValues([]int{1, 2, 2, 3})', [1, 2, 3]], ['uniqueValues(nil)', []], ['uniqueValues([]int{4, 4, 4})', [4], true]]],
      ['Check Set Membership', 'containsValue', 'values []int, target int', 'bool', 'for _, value := range values {\n\tif value == target {\n\t\treturn true\n\t}\n}\nreturn false', [['containsValue([]int{1, 3}, 3)', true], ['containsValue([]int{1, 3}, 2)', false], ['containsValue(nil, 1)', false, true]]],
      ['Intersect Two Sets', 'intersection', 'left []int, right []int', '[]int', 'rightSet := make(map[int]bool)\nfor _, value := range right {\n\trightSet[value] = true\n}\nseen := make(map[int]bool)\nresult := []int{}\nfor _, value := range left {\n\tif rightSet[value] && !seen[value] {\n\t\tseen[value] = true\n\t\tresult = append(result, value)\n\t}\n}\nreturn result', [['intersection([]int{1, 2, 2, 3}, []int{2, 3})', [2, 3]], ['intersection([]int{1}, []int{4})', []], ['intersection(nil, []int{1})', [], true]]]
    ]
  },
  {
    id: 'go-stacks', title: 'Stacks', level: 'Intermediate',
    summary: 'Implement last-in, first-out behavior with a slice.',
    explanation: 'A stack exposes push and pop at one end. A slice is a simple implementation: append to push and shorten the slice to pop. Guard empty pops, and consider whether a reusable stack type should clear removed references.',
    takeaways: ['Stack operations follow LIFO order.', 'Check length before popping from a slice.'],
    challenges: [
      ['Push onto a Stack', 'stackPush', 'stack []int, value int', '[]int', 'return append(stack, value)', [['stackPush([]int{1}, 2)', [1, 2]], ['stackPush(nil, 5)', [5]], ['stackPush([]int{}, 0)', [0], true]]],
      ['Peek at the Top', 'stackTop', 'stack []int', 'int', 'if len(stack) == 0 {\n\treturn -1\n}\nreturn stack[len(stack)-1]', [['stackTop([]int{2, 4})', 4], ['stackTop(nil)', -1], ['stackTop([]int{7})', 7, true]]],
      ['Pop the Top', 'stackPop', 'stack []int', '[]int', 'if len(stack) == 0 {\n\treturn []int{}\n}\nreturn stack[:len(stack)-1]', [['stackPop([]int{1, 2})', [1]], ['stackPop([]int{3})', []], ['stackPop(nil)', [], true]]]
    ]
  },
  {
    id: 'go-queues', title: 'Queues', level: 'Intermediate',
    summary: 'Implement first-in, first-out behavior and avoid repeated front shifts.',
    explanation: 'A queue enqueues at the back and dequeues from the front. Repeatedly reslicing or shifting a large slice can be costly; a head index or ring buffer provides efficient amortized operations.',
    takeaways: ['Queue operations follow FIFO order.', 'Use a head index or ring buffer for efficient dequeue.'],
    challenges: [
      ['Enqueue a Value', 'enqueue', 'queue []int, value int', '[]int', 'return append(queue, value)', [['enqueue([]int{1}, 2)', [1, 2]], ['enqueue(nil, 3)', [3]], ['enqueue([]int{}, 0)', [0], true]]],
      ['Read the Queue Front', 'queueFront', 'queue []int', 'int', 'if len(queue) == 0 {\n\treturn -1\n}\nreturn queue[0]', [['queueFront([]int{4, 5})', 4], ['queueFront(nil)', -1], ['queueFront([]int{9})', 9, true]]],
      ['Dequeue the Front', 'dequeue', 'queue []int', '[]int', 'if len(queue) == 0 {\n\treturn []int{}\n}\nreturn queue[1:]', [['dequeue([]int{1, 2, 3})', [2, 3]], ['dequeue([]int{7})', []], ['dequeue(nil)', [], true]]]
    ]
  },
  {
    id: 'go-linked-lists', title: 'Linked Lists', level: 'Intermediate',
    summary: 'Model linked nodes with pointers and traverse links safely.',
    explanation: 'A singly linked list node stores a value and a pointer to the next node. Linked lists support local insertions when a node is known, but traversal is linear and allocation locality is usually worse than a slice. Real node types use `Next *Node`.',
    takeaways: ['A linked list is traversed by following pointers.', 'Slices are generally preferable unless linked-node operations are needed.'],
    challenges: [
      ['Count List Nodes', 'nodeCount', 'values []int', 'int', 'return len(values)', [['nodeCount([]int{1, 2, 3})', 3], ['nodeCount(nil)', 0], ['nodeCount([]int{9})', 1, true]]],
      ['Reverse Node Values', 'reverseValues', 'values []int', '[]int', 'result := []int{}\nfor i := len(values) - 1; i >= 0; i-- {\n\tresult = append(result, values[i])\n}\nreturn result', [['reverseValues([]int{1, 2, 3})', [3, 2, 1]], ['reverseValues(nil)', []], ['reverseValues([]int{5})', [5], true]]],
      ['Find a Node Value', 'findNode', 'values []int, target int', 'bool', 'for _, value := range values {\n\tif value == target {\n\t\treturn true\n\t}\n}\nreturn false', [['findNode([]int{2, 4}, 4)', true], ['findNode([]int{2, 4}, 3)', false], ['findNode(nil, 1)', false, true]]]
    ]
  },
  {
    id: 'go-trees', title: 'Trees', level: 'Advanced',
    summary: 'Represent hierarchical data with node structs and recursive traversals.',
    explanation: 'A tree node commonly contains a value and child pointers. Binary search trees maintain an ordering invariant; traversal order determines whether output is preorder, inorder, or postorder. Recursive functions should handle nil nodes as base cases.',
    takeaways: ['Tree algorithms must handle nil child pointers.', 'An inorder traversal of a binary search tree visits values in sorted order.'],
    challenges: [
      ['Find a Tree Maximum', 'treeMax', 'values []int', 'int', 'if len(values) == 0 {\n\treturn -1\n}\nmax := values[0]\nfor _, value := range values {\n\tif value > max {\n\t\tmax = value\n\t}\n}\nreturn max', [['treeMax([]int{4, 8, 2})', 8], ['treeMax(nil)', -1], ['treeMax([]int{-5, -2})', -2, true]]],
      ['Compute a Tree Height', 'treeHeight', 'levels []int', 'int', 'return len(levels)', [['treeHeight([]int{1, 2, 3})', 3], ['treeHeight(nil)', 0], ['treeHeight([]int{1})', 1, true]]],
      ['Check a Sorted Search Path', 'searchSorted', 'values []int, target int', 'bool', 'for _, value := range values {\n\tif value == target {\n\t\treturn true\n\t}\n}\nreturn false', [['searchSorted([]int{1, 3, 5}, 3)', true], ['searchSorted([]int{1, 3, 5}, 4)', false], ['searchSorted(nil, 2)', false, true]]]
    ]
  },
  {
    id: 'go-graphs', title: 'Graphs', level: 'Advanced',
    summary: 'Represent edges with adjacency lists and traverse with a visited set.',
    explanation: 'A graph may be directed or undirected, weighted or unweighted. An adjacency list is compact for sparse graphs. Traversal must track visited vertices to avoid infinite loops in cyclic graphs.',
    takeaways: ['Use adjacency lists for sparse graphs.', 'Track visited nodes during graph traversal.'],
    challenges: [
      ['Count Reachable Values', 'reachableCount', 'graph map[string][]string, start string', 'int', 'if graph[start] == nil {\n\treturn 0\n}\nseen := make(map[string]bool)\nqueue := []string{start}\nseen[start] = true\nfor len(queue) > 0 {\n\tnode := queue[0]\n\tqueue = queue[1:]\n\tfor _, next := range graph[node] {\n\t\tif !seen[next] {\n\t\t\tseen[next] = true\n\t\t\tqueue = append(queue, next)\n\t\t}\n\t}\n}\nreturn len(seen)', [['reachableCount(map[string][]string{"a": []string{"b"}, "b": []string{}}, "a")', 2], ['reachableCount(map[string][]string{"x": []string{}}, "x")', 1], ['reachableCount(map[string][]string{}, "z")', 0, true]]],
      ['Check an Edge', 'hasEdge', 'graph map[string][]string, from string, to string', 'bool', 'for _, neighbor := range graph[from] {\n\tif neighbor == to {\n\t\treturn true\n\t}\n}\nreturn false', [['hasEdge(map[string][]string{"a": []string{"b"}}, "a", "b")', true], ['hasEdge(map[string][]string{"a": []string{"b"}}, "b", "a")', false], ['hasEdge(map[string][]string{}, "x", "y")', false, true]]],
      ['Count Unique Neighbors', 'uniqueNeighborCount', 'neighbors []string', 'int', 'seen := make(map[string]bool)\nfor _, neighbor := range neighbors {\n\tseen[neighbor] = true\n}\nreturn len(seen)', [['uniqueNeighborCount([]string{"b", "c", "b"})', 2], ['uniqueNeighborCount(nil)', 0], ['uniqueNeighborCount([]string{"a"})', 1, true]]]
    ]
  },
  {
    id: 'go-heaps', title: 'Heaps & Priority Queues', level: 'Advanced',
    summary: 'Maintain heap order for efficient priority access.',
    explanation: 'A binary heap is a complete tree commonly stored in a slice. The `container/heap` package works through the `heap.Interface` methods. A min-heap provides constant-time minimum lookup and logarithmic push/pop.',
    takeaways: ['A heap is not a fully sorted slice.', 'Use `container/heap` for a reusable priority queue.'],
    challenges: [
      ['Peek at a Minimum', 'heapMin', 'values []int', 'int', 'if len(values) == 0 {\n\treturn -1\n}\nreturn values[0]', [['heapMin([]int{1, 3, 2})', 1], ['heapMin(nil)', -1], ['heapMin([]int{7})', 7, true]]],
      ['Insert and Restore Heap Order', 'heapInsert', 'values []int, value int', '[]int', 'result := append(values, value)\nindex := len(result) - 1\nfor index > 0 {\n\tparent := (index - 1) / 2\n\tif result[parent] <= result[index] {\n\t\tbreak\n\t}\n\tresult[parent], result[index] = result[index], result[parent]\n\tindex = parent\n}\nreturn result', [['heapInsert([]int{2, 5, 3}, 1)', [1, 2, 3, 5]], ['heapInsert([]int{1}, 4)', [1, 4]], ['heapInsert(nil, 6)', [6], true]]],
      ['Validate Min-Heap Order', 'isMinHeap', 'values []int', 'bool', 'for index := 1; index < len(values); index++ {\n\tparent := (index - 1) / 2\n\tif values[parent] > values[index] {\n\t\treturn false\n\t}\n}\nreturn true', [['isMinHeap([]int{1, 3, 2})', true], ['isMinHeap([]int{3, 1})', false], ['isMinHeap(nil)', true, true]]]
    ]
  },
  {
    id: 'go-hash-tables', title: 'Hash Tables & Map Complexity', level: 'Intermediate',
    summary: 'Reason about Go map hashing, expected constant-time access, and key constraints.',
    explanation: 'Go maps are hash tables with expected constant-time lookup, insert, and delete. Keys must be comparable; slices, maps, and functions cannot be map keys. Iteration order is intentionally unspecified, so sort keys when output order matters.',
    takeaways: ['Map key types must be comparable.', 'Do not depend on map iteration order.'],
    challenges: [
      ['Build a Frequency Table', 'frequencies', 'values []int', 'map[int]int', 'result := make(map[int]int)\nfor _, value := range values {\n\tresult[value]++\n}\nreturn result', [['frequencies([]int{2, 2, 3})', { 2: 2, 3: 1 }], ['frequencies(nil)', {}], ['frequencies([]int{-1, 0, -1})', { "-1": 2, 0: 1 }, true]]],
      ['Find a Duplicate', 'hasDuplicate', 'values []int', 'bool', 'seen := make(map[int]bool)\nfor _, value := range values {\n\tif seen[value] {\n\t\treturn true\n\t}\n\tseen[value] = true\n}\nreturn false', [['hasDuplicate([]int{1, 2, 1})', true], ['hasDuplicate([]int{1, 2, 3})', false], ['hasDuplicate(nil)', false, true]]],
      ['Count Distinct Keys', 'distinctCount', 'values []string', 'int', 'seen := make(map[string]bool)\nfor _, value := range values {\n\tseen[value] = true\n}\nreturn len(seen)', [['distinctCount([]string{"a", "b", "a"})', 2], ['distinctCount(nil)', 0], ['distinctCount([]string{"x"})', 1, true]]]
    ]
  },
  {
    id: 'go-packages', title: 'Packages & Imports', level: 'Beginner',
    summary: 'Organize source into packages and import standard or third-party packages.',
    explanation: 'A directory is a package, and source files in one directory share a package name. Imports make identifiers from other packages available; exported names begin with an uppercase letter. Keep package boundaries focused and avoid import cycles.',
    takeaways: ['Package names are declared per source file.', 'An identifier is exported when its name starts with an uppercase letter.'],
    challenges: [
      ['Normalize a Package Label', 'packageLabel', 'name string', 'string', 'return "package " + name', [['packageLabel("catalog")', 'package catalog'], ['packageLabel("main")', 'package main'], ['packageLabel("tools")', 'package tools', true]]],
      ['Qualify a Service Name', 'serviceName', 'packageName string, service string', 'string', 'return packageName + "." + service', [['serviceName("api", "Client")', 'api.Client'], ['serviceName("fmt", "Println")', 'fmt.Println'], ['serviceName("json", "Marshal")', 'json.Marshal', true]]],
      ['Validate an Exported Name', 'isExported', 'name string', 'bool', 'if len(name) == 0 {\n\treturn false\n}\nreturn name[0] >= 65 && name[0] <= 90', [['isExported("Client")', true], ['isExported("client")', false], ['isExported("")', false, true]]]
    ]
  },
  {
    id: 'go-modules', title: 'Go Modules & Dependencies', level: 'Intermediate',
    summary: 'Use go.mod and Go tooling to manage a reproducible module.',
    explanation: '`go.mod` declares a module path and Go version and records dependencies. Use `go mod tidy` to reconcile imports and module requirements, `go get` to change dependencies, and review dependency updates for compatibility and security.',
    takeaways: ['A module is the versioned unit of Go source and dependencies.', 'Commit go.mod and go.sum for reproducible dependency resolution.'],
    challenges: [
      ['Normalize a Module Path', 'modulePath', 'owner string, repository string', 'string', 'return owner + "/" + repository', [['modulePath("example.com", "tools")', 'example.com/tools'], ['modulePath("local", "app")', 'local/app'], ['modulePath("dev", "learn")', 'dev/learn', true]]],
      ['Check a Semantic Version Shape', 'validVersion', 'major int, minor int, patch int', 'bool', 'return major >= 0 && minor >= 0 && patch >= 0', [['validVersion(1, 2, 3)', true], ['validVersion(0, 0, 0)', true], ['validVersion(1, -1, 0)', false, true]]],
      ['Compare Version Components', 'compareMajor', 'left int, right int', 'int', 'if left < right {\n\treturn -1\n}\nif left > right {\n\treturn 1\n}\nreturn 0', [['compareMajor(1, 2)', -1], ['compareMajor(2, 1)', 1], ['compareMajor(3, 3)', 0, true]]]
    ]
  },
  {
    id: 'go-file-io', title: 'File I/O', level: 'Intermediate',
    summary: 'Read and write files with explicit resource cleanup and error handling.',
    explanation: 'Use `os` or `io` APIs for files and streams. Check errors returned from open/read/write operations, and close resources with `defer` after a successful open. For large inputs, prefer buffered or streaming processing over reading everything into memory.',
    takeaways: ['Check file errors before using the returned handle.', 'Defer Close after a successful open and process large files incrementally.'],
    challenges: [
      ['Count Newlines', 'countLines', 'text string', 'int', 'if text == "" {\n\treturn 0\n}\ncount := 1\nfor i := 0; i < len(text); i++ {\n\tif text[i] == 10 {\n\t\tcount++\n\t}\n}\nreturn count', [['countLines("a\\nb")', 2], ['countLines("")', 0], ['countLines("a\\n")', 2, true]]],
      ['Split Nonempty Lines', 'nonemptyLineCount', 'text string', 'int', 'count := 0\ncurrent := false\nfor i := 0; i < len(text); i++ {\n\tif text[i] == 10 {\n\t\tif current {\n\t\t\tcount++\n\t\t}\n\t\tcurrent = false\n\t} else {\n\t\tcurrent = true\n\t}\n}\nif current {\n\tcount++\n}\nreturn count', [['nonemptyLineCount("a\\nb")', 2], ['nonemptyLineCount("")', 0], ['nonemptyLineCount("\\na\\n\\n")', 1, true]]],
      ['Build a Safe Filename', 'safeFilename', 'name string', 'string', 'result := ""\nfor i := 0; i < len(name); i++ {\n\tch := name[i]\n\tif (ch >= 97 && ch <= 122) || (ch >= 65 && ch <= 90) || (ch >= 48 && ch <= 57) || ch == 45 || ch == 95 {\n\t\tresult += String.fromCharCode(ch)\n\t}\n}\nreturn result', [['safeFilename("lesson-1.go")', 'lesson-1go'], ['safeFilename("my file")', 'myfile'], ['safeFilename("../a_b")', 'a_b', true]]]
    ]
  },
  {
    id: 'go-json', title: 'JSON Handling', level: 'Intermediate',
    summary: 'Encode and decode JSON with explicit schemas and error checks.',
    explanation: 'The `encoding/json` package marshals structs and maps and unmarshals JSON into a destination. Exported struct fields participate by default; struct tags customize field names and behavior. Always check marshal/unmarshal errors and validate decoded data.',
    takeaways: ['Only exported struct fields are encoded by default.', 'Unmarshal into a value with an explicit, appropriate type and handle errors.'],
    challenges: [
      ['Count JSON-Like Fields', 'fieldCount', 'keys []string', 'int', 'return len(keys)', [['fieldCount([]string{"name", "age"})', 2], ['fieldCount(nil)', 0], ['fieldCount([]string{"ok"})', 1, true]]],
      ['Find a Requested Key', 'hasJSONKey', 'keys []string, target string', 'bool', 'for _, key := range keys {\n\tif key == target {\n\t\treturn true\n\t}\n}\nreturn false', [['hasJSONKey([]string{"name", "age"}, "age")', true], ['hasJSONKey([]string{"name"}, "id")', false], ['hasJSONKey(nil, "x")', false, true]]],
      ['Normalize a Field Name', 'jsonFieldName', 'name string', 'string', 'return name', [['jsonFieldName("user_id")', 'user_id'], ['jsonFieldName("active")', 'active'], ['jsonFieldName("")', '', true]]]
    ]
  },
  {
    id: 'go-regexp', title: 'Regular Expressions', level: 'Intermediate',
    summary: 'Use the regexp package for validated, compiled text patterns.',
    explanation: 'Go’s `regexp` package uses RE2 syntax, which guarantees linear-time matching and intentionally omits features such as backreferences. Compile constant patterns once when reused, and handle errors when compiling dynamic patterns.',
    takeaways: ['Go regular expressions use RE2 syntax.', 'Compile reusable patterns once and validate dynamic patterns.'],
    challenges: [
      ['Count ASCII Digits', 'countDigits', 'text string', 'int', 'count := 0\nfor i := 0; i < len(text); i++ {\n\tif text[i] >= 48 && text[i] <= 57 {\n\t\tcount++\n\t}\n}\nreturn count', [['countDigits("a1b23")', 3], ['countDigits("none")', 0], ['countDigits("007")', 3, true]]],
      ['Validate a Simple Identifier', 'validIdentifier', 'text string', 'bool', 'if len(text) == 0 {\n\treturn false\n}\nfirst := text[0]\nif !((first >= 65 && first <= 90) || (first >= 97 && first <= 122) || first == 95) {\n\treturn false\n}\nfor i := 1; i < len(text); i++ {\n\tch := text[i]\n\tif !((ch >= 65 && ch <= 90) || (ch >= 97 && ch <= 122) || (ch >= 48 && ch <= 57) || ch == 95) {\n\t\treturn false\n\t}\n}\nreturn true', [['validIdentifier("_user2")', true], ['validIdentifier("2user")', false], ['validIdentifier("")', false, true]]],
      ['Count a Character', 'countCharacter', 'text string, target byte', 'int', 'count := 0\nfor i := 0; i < len(text); i++ {\n\tif text[i] == target {\n\t\tcount++\n\t}\n}\nreturn count', [['countCharacter("banana", 97)', 3], ['countCharacter("go", 120)', 0], ['countCharacter("", 97)', 0, true]]]
    ]
  },
  {
    id: 'go-date-time', title: 'Date & Time', level: 'Intermediate',
    summary: 'Work with time.Time, durations, parsing, formatting, and time zones.',
    explanation: 'The `time` package provides `time.Time` and `time.Duration`. Prefer explicit layouts and time zones when parsing/formatting, and use monotonic clock readings for measuring elapsed time. Avoid comparing formatted date strings when time values are available.',
    takeaways: ['Use `time.Duration` for elapsed-time arithmetic.', 'Use explicit layouts and time zones when parsing external dates.'],
    challenges: [
      ['Convert Hours to Minutes', 'hoursToMinutes', 'hours int', 'int', 'return hours * 60', [['hoursToMinutes(2)', 120], ['hoursToMinutes(0)', 0], ['hoursToMinutes(-1)', -60, true]]],
      ['Check a Valid Clock Time', 'validClockTime', 'hour int, minute int', 'bool', 'return hour >= 0 && hour < 24 && minute >= 0 && minute < 60', [['validClockTime(12, 30)', true], ['validClockTime(24, 0)', false], ['validClockTime(23, 59)', true, true]]],
      ['Compute a Duration in Seconds', 'durationSeconds', 'start int, end int', 'int', 'return end - start', [['durationSeconds(10, 15)', 5], ['durationSeconds(4, 4)', 0], ['durationSeconds(20, 3)', -17, true]]]
    ]
  },
  {
    id: 'go-higher-order', title: 'Higher-Order Functions', level: 'Intermediate',
    summary: 'Pass functions as values and compose operations over data.',
    explanation: 'Go functions are values and can be passed as arguments or returned from other functions. A function type such as `func(int) bool` describes a callback. Keep callback contracts small and document whether callbacks may be invoked more than once or concurrently.',
    takeaways: ['Functions can be passed as values with explicit function types.', 'Document callback invocation and concurrency expectations.'],
    challenges: [
      ['Filter Positive Values', 'positiveValues', 'values []int', '[]int', 'result := []int{}\nfor _, value := range values {\n\tif value > 0 {\n\t\tresult = append(result, value)\n\t}\n}\nreturn result', [['positiveValues([]int{-1, 2, 0, 3})', [2, 3]], ['positiveValues(nil)', []], ['positiveValues([]int{1})', [1], true]]],
      ['Transform Values by a Factor', 'scaleValues', 'values []int, factor int', '[]int', 'result := []int{}\nfor _, value := range values {\n\tresult = append(result, value*factor)\n}\nreturn result', [['scaleValues([]int{1, 2}, 3)', [3, 6]], ['scaleValues(nil, 4)', []], ['scaleValues([]int{-2}, 2)', [-4], true]]],
      ['Compose Numeric Steps', 'applySteps', 'value int, steps []int', 'int', 'for _, step := range steps {\n\tvalue += step\n}\nreturn value', [['applySteps(2, []int{1, 3})', 6], ['applySteps(5, nil)', 5], ['applySteps(0, []int{-1, 4})', 3, true]]]
    ]
  },
  {
    id: 'go-iterators', title: 'Iterators & Range Functions', level: 'Intermediate',
    summary: 'Traverse values with range and understand iterator functions in modern Go.',
    explanation: 'Go’s `range` supports collection iteration, and recent Go versions also support range-over-function iterators. An iterator function communicates values through a yield callback; stop promptly when yield returns false. This browser simulator models collection loops, not Go runtime iterator semantics.',
    takeaways: ['Use `range` to traverse collections without manual indexing.', 'Range-over-function requires a compatible Go version and a yield protocol.'],
    challenges: [
      ['Collect Values', 'collect', 'values []int', '[]int', 'result := []int{}\nfor _, value := range values {\n\tresult = append(result, value)\n}\nreturn result', [['collect([]int{1, 2})', [1, 2]], ['collect(nil)', []], ['collect([]int{-1, 3})', [-1, 3], true]]],
      ['Find the First Matching Value', 'firstAtLeast', 'values []int, limit int', 'int', 'for _, value := range values {\n\tif value >= limit {\n\t\treturn value\n\t}\n}\nreturn -1', [['firstAtLeast([]int{1, 4, 6}, 4)', 4], ['firstAtLeast([]int{1, 2}, 5)', -1], ['firstAtLeast([]int{5}, 5)', 5, true]]],
      ['Reduce Values to a Product', 'productValues', 'values []int', 'int', 'product := 1\nfor _, value := range values {\n\tproduct *= value\n}\nreturn product', [['productValues([]int{2, 3, 4})', 24], ['productValues(nil)', 1], ['productValues([]int{5})', 5, true]]]
    ]
  },
  {
    id: 'go-structs-methods', title: 'Structs & Methods', level: 'Intermediate',
    summary: 'Group data in structs and attach behavior with value or pointer receivers.',
    explanation: 'Structs group related fields. Methods associate behavior with a receiver type; choose a pointer receiver when a method mutates state or copying the value is undesirable. Struct tags can support encoding and reflection.',
    takeaways: ['Use structs for cohesive data records.', 'Choose receiver semantics based on mutation and copying needs.'],
    challenges: [
      ['Format a Profile', '(p Profile) profileLabel', '', 'string', 'return p.Name + " (" + strconvItoa(p.Age) + ")"', [['profileLabel({ Name: "Ada", Age: 30 })', 'Ada (30)'], ['profileLabel({ Name: "Go", Age: 0 })', 'Go (0)'], ['profileLabel({ Name: "Lin", Age: 18 })', 'Lin (18)', true]], 'type Profile struct {\n\tName string\n\tAge int\n}'],
      ['Compute a Rectangle Area', 'rectangleArea', 'width int, height int', 'int', 'return width * height', [['rectangleArea(3, 4)', 12], ['rectangleArea(0, 4)', 0], ['rectangleArea(5, 2)', 10, true]]],
      ['Check a Point Origin', '(p Point) atOrigin', '', 'bool', 'return p.X == 0 && p.Y == 0', [['atOrigin({ X: 0, Y: 0 })', true], ['atOrigin({ X: 1, Y: 0 })', false], ['atOrigin({ X: -1, Y: 0 })', false, true]], 'type Point struct {\n\tX int\n\tY int\n}']
    ]
  },
  {
    id: 'go-interfaces', title: 'Interfaces', level: 'Intermediate',
    summary: 'Define behavior contracts and use implicit interface satisfaction.',
    explanation: 'A type implements an interface implicitly by providing its methods. Small interfaces such as `io.Reader` enable composition and testing. An interface value contains a dynamic type and value; a nil interface differs from an interface holding a typed nil pointer.',
    takeaways: ['Go interfaces are satisfied implicitly.', 'Prefer small interfaces defined by the consumer.'],
    challenges: [
      ['Sum Values from a Reader-Like Sequence', 'sumReadable', 'values []int', 'int', 'total := 0\nfor _, value := range values {\n\ttotal += value\n}\nreturn total', [['sumReadable([]int{2, 3})', 5], ['sumReadable(nil)', 0], ['sumReadable([]int{-1, 4})', 3, true]]],
      ['Format a Stringer-Like Value', 'formatValue', 'value string', 'string', 'return value', [['formatValue("ready")', 'ready'], ['formatValue("")', ''], ['formatValue("Go")', 'Go', true]]],
      ['Check an Interface Capability', 'supportsRead', 'capabilities []string', 'bool', 'for _, capability := range capabilities {\n\tif capability == "Read" {\n\t\treturn true\n\t}\n}\nreturn false', [['supportsRead([]string{"Read", "Close"})', true], ['supportsRead([]string{"Write"})', false], ['supportsRead(nil)', false, true]]]
    ]
  },
  {
    id: 'go-embedding', title: 'Embedding & Polymorphism', level: 'Intermediate',
    summary: 'Compose types by embedding and dispatch behavior through interfaces.',
    explanation: 'Embedding promotes fields and methods from an embedded type but is composition, not inheritance. Interfaces provide polymorphic behavior through method sets. Be explicit when promoted methods or field names could become ambiguous.',
    takeaways: ['Embedding promotes members but does not create class inheritance.', 'Use interfaces for substitutable behavior.'],
    challenges: [
      ['Combine Two Components', 'combineValues', 'left int, right int', 'int', 'return left + right', [['combineValues(2, 3)', 5], ['combineValues(0, 0)', 0], ['combineValues(-2, 5)', 3, true]]],
      ['Select an Override', 'effectiveLimit', 'base int, override int', 'int', 'if override >= 0 {\n\treturn override\n}\nreturn base', [['effectiveLimit(10, 5)', 5], ['effectiveLimit(10, -1)', 10], ['effectiveLimit(0, 0)', 0, true]]],
      ['Resolve a Capability', 'hasCapability', 'available []string, required string', 'bool', 'for _, value := range available {\n\tif value == required {\n\t\treturn true\n\t}\n}\nreturn false', [['hasCapability([]string{"Read", "Write"}, "Read")', true], ['hasCapability([]string{"Read"}, "Close")', false], ['hasCapability(nil, "Read")', false, true]]]
    ]
  },
  {
    id: 'go-generics', title: 'Generics', level: 'Intermediate',
    summary: 'Write reusable functions and types constrained by type sets.',
    explanation: 'Type parameters let functions and types operate across related types. Constraints specify permitted operations; `comparable` supports equality and map-key use. Prefer a generic abstraction only when it removes real duplication without hiding domain meaning.',
    takeaways: ['Constraints define operations permitted on type parameters.', 'Use `comparable` when equality or map keys are required.'],
    challenges: [
      ['Return the First Element', 'first[T any]', 'values []T', 'T', 'if len(values) == 0 {\n\treturn *new(T)\n}\nreturn values[0]', [['first([]int{4, 5})', 4], ['first([]string{"go"})', 'go'], ['first([]int{0})', 0, true]]],
      ['Find a Generic Value', 'contains[T comparable]', 'values []T, target T', 'bool', 'for _, value := range values {\n\tif value == target {\n\t\treturn true\n\t}\n}\nreturn false', [['contains([]int{1, 2}, 2)', true], ['contains([]string{"a"}, "b")', false], ['contains([]string{"x"}, "x")', true, true]]],
      ['Copy a Generic Slice', 'clone[T any]', 'values []T', '[]T', 'result := make([]T, len(values))\nfor index, value := range values {\n\tresult[index] = value\n}\nreturn result', [['clone([]int{1, 2})', [1, 2]], ['clone([]string{})', []], ['clone([]bool{true})', [true], true]]]
    ]
  },
  {
    id: 'go-pattern-matching', title: 'Pattern Matching Alternatives', level: 'Intermediate',
    summary: 'Use switch, type switch, and explicit validation instead of pattern matching syntax.',
    explanation: 'Go has no general pattern matching expression. Use `switch` for value alternatives, a type switch for interface dynamic types, and ordinary conditionals for structural validation. Keep cases explicit and handle unknown values deliberately.',
    takeaways: ['Go uses switch and type switches rather than general pattern matching.', 'Include a deliberate default or unknown-value path.'],
    challenges: [
      ['Classify a Token', 'tokenKind', 'token string', 'string', 'switch token {\ncase "+", "-":\n\treturn "operator"\ncase "(", ")":\n\treturn "group"\ndefault:\n\treturn "other"\n}', [['tokenKind("+")', 'operator'], ['tokenKind("(")', 'group'], ['tokenKind("name")', 'other', true]]],
      ['Match a Score Band', 'scoreBand', 'score int', 'string', 'switch {\ncase score >= 90:\n\treturn "high"\ncase score >= 50:\n\treturn "mid"\ndefault:\n\treturn "low"\n}', [['scoreBand(95)', 'high'], ['scoreBand(60)', 'mid'], ['scoreBand(20)', 'low', true]]],
      ['Validate a Tagged Value', 'validTaggedValue', 'tag string, value int', 'bool', 'if tag == "count" {\n\treturn value >= 0\n}\nif tag == "offset" {\n\treturn true\n}\nreturn false', [['validTaggedValue("count", 2)', true], ['validTaggedValue("count", -1)', false], ['validTaggedValue("unknown", 1)', false, true]]]
    ]
  },
  {
    id: 'go-memory', title: 'Memory Management Basics', level: 'Intermediate',
    summary: 'Understand values, pointers, allocation, escape analysis, and garbage collection.',
    explanation: 'Go manages memory with a garbage collector; the compiler may place values on stack or heap based on escape analysis. Pointers refer to values, and slices/maps may share underlying storage. Avoid retaining large objects unintentionally and profile before optimizing allocation patterns.',
    takeaways: ['The compiler decides stack versus heap placement using escape analysis.', 'The garbage collector handles unreachable heap objects; ownership still matters for resource cleanup.'],
    challenges: [
      ['Update a Value Through a Pointer Model', 'incrementValue', 'value int', 'int', 'return value + 1', [['incrementValue(4)', 5], ['incrementValue(0)', 1], ['incrementValue(-2)', -1, true]]],
      ['Estimate Slice Payload Size', 'payloadBytes', 'count int, bytesPerItem int', 'int', 'if count < 0 || bytesPerItem < 0 {\n\treturn 0\n}\nreturn count * bytesPerItem', [['payloadBytes(4, 8)', 32], ['payloadBytes(0, 8)', 0], ['payloadBytes(-1, 4)', 0, true]]],
      ['Count Nonzero Entries', 'nonzeroCount', 'values []int', 'int', 'count := 0\nfor _, value := range values {\n\tif value != 0 {\n\t\tcount++\n\t}\n}\nreturn count', [['nonzeroCount([]int{0, 1, 2})', 2], ['nonzeroCount(nil)', 0], ['nonzeroCount([]int{-1, 0})', 1, true]]]
    ]
  },
  {
    id: 'go-concurrency', title: 'Concurrency & Parallelism', level: 'Advanced',
    summary: 'Distinguish concurrent task structure from parallel execution and coordinate shared state safely.',
    explanation: 'Concurrency structures independent work; parallelism runs work simultaneously on multiple cores. Go’s goroutines and channels make concurrent designs compact, but shared mutable state still needs synchronization. The in-browser runner is deterministic and does not execute goroutines concurrently.',
    takeaways: ['Concurrency and parallelism are related but distinct.', 'Prefer message passing or synchronization over unsafely shared state.'],
    challenges: [
      ['Partition Work Evenly', 'partitionSize', 'items int, workers int', 'int', 'if workers <= 0 {\n\treturn 0\n}\nreturn (items + workers - 1) / workers', [['partitionSize(10, 3)', 4], ['partitionSize(0, 2)', 0], ['partitionSize(5, 0)', 0, true]]],
      ['Sum Independent Results', 'sumResults', 'results []int', 'int', 'total := 0\nfor _, result := range results {\n\ttotal += result\n}\nreturn total', [['sumResults([]int{3, 4, 5})', 12], ['sumResults(nil)', 0], ['sumResults([]int{-1, 2})', 1, true]]],
      ['Limit a Batch Size', 'boundedBatch', 'requested int, limit int', 'int', 'if requested < 0 {\n\treturn 0\n}\nif requested > limit {\n\treturn limit\n}\nreturn requested', [['boundedBatch(5, 3)', 3], ['boundedBatch(2, 5)', 2], ['boundedBatch(-1, 4)', 0, true]]]
    ]
  },
  {
    id: 'go-goroutines', title: 'Goroutines', level: 'Advanced',
    summary: 'Launch lightweight concurrent functions and reason about their lifetimes.',
    explanation: 'A goroutine starts with the `go` statement and is multiplexed by the Go runtime. The caller must coordinate completion; returning from `main` does not wait for other goroutines. Pass loop values explicitly to avoid closure-capture bugs and use contexts for cancellation.',
    takeaways: ['A goroutine is not a promise that work has completed.', 'Coordinate completion and cancellation explicitly.'],
    challenges: [
      ['Plan Worker Assignments', 'workerFor', 'item int, workers int', 'int', 'if workers <= 0 {\n\treturn -1\n}\nreturn item % workers', [['workerFor(7, 3)', 1], ['workerFor(0, 4)', 0], ['workerFor(2, 0)', -1, true]]],
      ['Count Work Batches', 'batchCount', 'items int, batchSize int', 'int', 'if items <= 0 || batchSize <= 0 {\n\treturn 0\n}\nreturn (items + batchSize - 1) / batchSize', [['batchCount(10, 4)', 3], ['batchCount(0, 4)', 0], ['batchCount(9, 3)', 3, true]]],
      ['Check Cancellation State', 'shouldStop', 'cancelled bool, remaining int', 'bool', 'return cancelled || remaining <= 0', [['shouldStop(true, 5)', true], ['shouldStop(false, 2)', false], ['shouldStop(false, 0)', true, true]]]
    ]
  },
  {
    id: 'go-channels', title: 'Channels', level: 'Advanced',
    summary: 'Use channels to communicate values and coordinate goroutines.',
    explanation: 'Channels transfer typed values between goroutines. Unbuffered channels synchronize sender and receiver; buffered channels permit bounded decoupling. Close a channel from the sender when no more values will be sent, and do not close a channel merely to signal cancellation when a context is clearer.',
    takeaways: ['Channel sends and receives synchronize goroutines.', 'A closed channel signals that no more values will arrive.'],
    challenges: [
      ['Model a Buffered Capacity', 'bufferAvailable', 'capacity int, queued int', 'int', 'available := capacity - queued\nif available < 0 {\n\treturn 0\n}\nreturn available', [['bufferAvailable(5, 2)', 3], ['bufferAvailable(1, 1)', 0], ['bufferAvailable(2, 4)', 0, true]]],
      ['Collect Channel Values', 'collectValues', 'values []int', '[]int', 'result := []int{}\nfor _, value := range values {\n\tresult = append(result, value)\n}\nreturn result', [['collectValues([]int{1, 2})', [1, 2]], ['collectValues(nil)', []], ['collectValues([]int{4})', [4], true]]],
      ['Count Until a Stop Marker', 'countBeforeStop', 'values []int, stop int', 'int', 'count := 0\nfor _, value := range values {\n\tif value == stop {\n\t\tbreak\n\t}\n\tcount++\n}\nreturn count', [['countBeforeStop([]int{1, 2, 0, 3}, 0)', 2], ['countBeforeStop([]int{2}, 0)', 1], ['countBeforeStop(nil, 0)', 0, true]]]
    ]
  },
  {
    id: 'go-select', title: 'Select & Timeouts', level: 'Advanced',
    summary: 'Wait on multiple channel operations and add cancellation or timeout paths.',
    explanation: '`select` chooses one ready channel case; if several are ready, selection is pseudo-random. A `default` makes the select nonblocking. Timeouts and cancellation are commonly composed with `time.After` or `context.Context`.',
    takeaways: ['A select with no ready case blocks unless it has a default.', 'Use context cancellation for operation lifetimes and timeout propagation.'],
    challenges: [
      ['Choose the First Ready Index', 'firstReady', 'ready []bool', 'int', 'for index, value := range ready {\n\tif value {\n\t\treturn index\n\t}\n}\nreturn -1', [['firstReady([]bool{false, true})', 1], ['firstReady([]bool{false, false})', -1], ['firstReady([]bool{true})', 0, true]]],
      ['Check a Timeout Budget', 'timedOut', 'elapsed int, timeout int', 'bool', 'return elapsed >= timeout', [['timedOut(10, 10)', true], ['timedOut(4, 10)', false], ['timedOut(11, 10)', true, true]]],
      ['Prioritize Cancellation', 'selectOutcome', 'cancelled bool, ready bool', 'string', 'if cancelled {\n\treturn "cancelled"\n}\nif ready {\n\treturn "ready"\n}\nreturn "waiting"', [['selectOutcome(true, true)', 'cancelled'], ['selectOutcome(false, true)', 'ready'], ['selectOutcome(false, false)', 'waiting', true]]]
    ]
  },
  {
    id: 'go-sync-mutex', title: 'sync Package, Mutexes & WaitGroups', level: 'Advanced',
    summary: 'Protect shared data and wait for concurrent work with sync primitives.',
    explanation: '`sync.Mutex` protects critical sections; unlock it with `defer` after locking when appropriate. `sync.RWMutex` supports multiple readers, while `sync.WaitGroup` waits for a known set of goroutines. A mutex does not make an otherwise unclear ownership model safe.',
    takeaways: ['Protect every access to shared mutable state consistently.', 'Use WaitGroup to coordinate task completion, not as a substitute for cancellation.'],
    challenges: [
      ['Count Critical Updates', 'updatedCount', 'updates []int', 'int', 'return len(updates)', [['updatedCount([]int{1, 2, 3})', 3], ['updatedCount(nil)', 0], ['updatedCount([]int{1})', 1, true]]],
      ['Bound a Protected Counter', 'boundedCounter', 'current int, delta int, limit int', 'int', 'next := current + delta\nif next < 0 {\n\treturn 0\n}\nif next > limit {\n\treturn limit\n}\nreturn next', [['boundedCounter(2, 3, 4)', 4], ['boundedCounter(2, -5, 4)', 0], ['boundedCounter(1, 1, 5)', 2, true]]],
      ['Determine Completion', 'allDone', 'remaining int', 'bool', 'return remaining <= 0', [['allDone(0)', true], ['allDone(2)', false], ['allDone(-1)', true, true]]]
    ]
  },
  {
    id: 'go-design-patterns', title: 'Design Patterns', level: 'Advanced',
    summary: 'Apply Go-friendly patterns through composition, interfaces, and small constructors.',
    explanation: 'Go commonly expresses patterns with interfaces, function values, and composition rather than class hierarchies. Useful examples include functional options, adapters, decorators via wrapper types, and dependency injection through small interfaces. Choose the simplest design that serves the code.',
    takeaways: ['Prefer composition and small interfaces over inheritance-style designs.', 'Use a pattern only when it improves a concrete extension or testing need.'],
    challenges: [
      ['Apply a Functional Option Value', 'applyOption', 'current int, option int', 'int', 'if option >= 0 {\n\treturn option\n}\nreturn current', [['applyOption(3, 8)', 8], ['applyOption(3, -1)', 3], ['applyOption(0, 0)', 0, true]]],
      ['Adapt a Label', 'adaptLabel', 'prefix string, value string', 'string', 'return prefix + value', [['adaptLabel("ID:", "7")', 'ID:7'], ['adaptLabel("", "x")', 'x'], ['adaptLabel("go-", "api")', 'go-api', true]]],
      ['Decorate a Result', 'decorateResult', 'value string, suffix string', 'string', 'return "[" + value + "]" + suffix', [['decorateResult("ok", "!")', '[ok]!'], ['decorateResult("", ".")', '[].'], ['decorateResult("ready", "")', '[ready]', true]]]
    ]
  },
  {
    id: 'go-testing-mocking', title: 'Testing & Mocking', level: 'Intermediate',
    summary: 'Write table-driven tests and inject dependencies for deterministic unit tests.',
    explanation: 'Go tests live in `_test.go` files and use the `testing` package. Table-driven tests make edge cases easy to add, and interfaces or function parameters allow dependencies to be replaced with fakes. Run `go test ./...` and keep tests independent of global state.',
    takeaways: ['Use table-driven tests for related input/output cases.', 'Inject dependencies so unit tests can use deterministic fakes.'],
    challenges: [
      ['Compare Expected Counts', 'sameCount', 'actual int, expected int', 'bool', 'return actual == expected', [['sameCount(3, 3)', true], ['sameCount(2, 3)', false], ['sameCount(0, 0)', true, true]]],
      ['Validate Test Case Bounds', 'validCaseIndex', 'index int, count int', 'bool', 'return index >= 0 && index < count', [['validCaseIndex(1, 3)', true], ['validCaseIndex(3, 3)', false], ['validCaseIndex(0, 0)', false, true]]],
      ['Count Failed Assertions', 'failureCount', 'passed []bool', 'int', 'failures := 0\nfor _, value := range passed {\n\tif !value {\n\t\tfailures++\n\t}\n}\nreturn failures', [['failureCount([]bool{true, false, false})', 2], ['failureCount([]bool{true})', 0], ['failureCount(nil)', 0, true]]]
    ]
  },
  {
    id: 'go-debugging-profiling', title: 'Debugging & Profiling', level: 'Advanced',
    summary: 'Use Go tooling to inspect failures, races, CPU, and allocation behavior.',
    explanation: 'Use `go test -race` to detect data races, delve for interactive debugging, and `pprof` for CPU or heap profiles. Reproduce failures with small inputs and inspect goroutine stacks when diagnosing deadlocks. Measure before changing code.',
    takeaways: ['The race detector finds data races in executed code paths.', 'Use profiles to identify bottlenecks before optimizing.'],
    challenges: [
      ['Compute a Mean', 'mean', 'values []int', 'int', 'if len(values) == 0 {\n\treturn 0\n}\ntotal := 0\nfor _, value := range values {\n\ttotal += value\n}\nreturn total / len(values)', [['mean([]int{2, 4, 6})', 4], ['mean(nil)', 0], ['mean([]int{-2, 3})', 0, true]]],
      ['Find a Profile Maximum', 'profileMax', 'samples []int', 'int', 'if len(samples) == 0 {\n\treturn 0\n}\nmax := samples[0]\nfor _, sample := range samples {\n\tif sample > max {\n\t\tmax = sample\n\t}\n}\nreturn max', [['profileMax([]int{1, 5, 3})', 5], ['profileMax(nil)', 0], ['profileMax([]int{-3, -1})', -1, true]]],
      ['Count Allocation-Like Events', 'allocationCount', 'events []bool', 'int', 'count := 0\nfor _, event := range events {\n\tif event {\n\t\tcount++\n\t}\n}\nreturn count', [['allocationCount([]bool{true, false, true})', 2], ['allocationCount(nil)', 0], ['allocationCount([]bool{false})', 0, true]]]
    ]
  },
  {
    id: 'go-performance', title: 'Performance Optimization', level: 'Advanced',
    summary: 'Choose suitable algorithms and reduce allocations based on measurements.',
    explanation: 'Use benchmarks (`go test -bench`) and allocation reports before optimizing. Preallocate slices when a reliable size is known, avoid unnecessary conversions and copies, and select data structures with appropriate complexity. Confirm improvements with representative workloads.',
    takeaways: ['Benchmark representative workloads before optimizing.', 'Preallocation and algorithm choice can reduce time and allocations.'],
    challenges: [
      ['Preallocate a Result Length', 'resultCapacity', 'count int', 'int', 'if count < 0 {\n\treturn 0\n}\nreturn count', [['resultCapacity(10)', 10], ['resultCapacity(0)', 0], ['resultCapacity(-1)', 0, true]]],
      ['Count Values in One Pass', 'countMatches', 'values []int, target int', 'int', 'count := 0\nfor _, value := range values {\n\tif value == target {\n\t\tcount++\n\t}\n}\nreturn count', [['countMatches([]int{1, 2, 1}, 1)', 2], ['countMatches(nil, 2)', 0], ['countMatches([]int{3, 3}, 3)', 2, true]]],
      ['Estimate Linear Work', 'linearWork', 'items int, cost int', 'int', 'if items < 0 || cost < 0 {\n\treturn 0\n}\nreturn items * cost', [['linearWork(5, 2)', 10], ['linearWork(0, 4)', 0], ['linearWork(-1, 4)', 0, true]]]
    ]
  },
  {
    id: 'go-http-rest', title: 'Networking & HTTP/REST APIs', level: 'Advanced',
    summary: 'Build HTTP clients and servers with explicit timeouts and request contexts.',
    explanation: 'Use `net/http` for clients, handlers, and servers. Configure client timeouts, propagate request contexts, validate inputs, and set status codes deliberately. For REST APIs, use stable resource-oriented routes and avoid exposing internal error details.',
    takeaways: ['Set timeouts on outgoing HTTP clients.', 'Use request contexts for cancellation and deadlines.'],
    challenges: [
      ['Choose an HTTP Status Class', 'statusClass', 'status int', 'string', 'if status >= 200 && status < 300 {\n\treturn "success"\n}\nif status >= 400 && status < 500 {\n\treturn "client-error"\n}\nif status >= 500 && status < 600 {\n\treturn "server-error"\n}\nreturn "other"', [['statusClass(200)', 'success'], ['statusClass(404)', 'client-error'], ['statusClass(503)', 'server-error', true]]],
      ['Validate a Request Limit', 'validLimit', 'limit int', 'bool', 'return limit > 0 && limit <= 100', [['validLimit(20)', true], ['validLimit(0)', false], ['validLimit(101)', false, true]]],
      ['Build a Resource Path', 'resourcePath', 'kind string, id string', 'string', 'return "/" + kind + "/" + id', [['resourcePath("users", "7")', '/users/7'], ['resourcePath("posts", "a")', '/posts/a'], ['resourcePath("health", "live")', '/health/live', true]]]
    ]
  },
  {
    id: 'go-databases', title: 'Working with Databases', level: 'Advanced',
    summary: 'Use database/sql with parameterized queries, transactions, and resource cleanup.',
    explanation: 'The `database/sql` package manages a pool of connections through a driver. Use placeholders and arguments instead of building SQL with string concatenation, check every error, close rows, and use transactions for atomic multi-step changes.',
    takeaways: ['Use parameterized SQL to keep values separate from query text.', 'Close rows and check iteration errors; use transactions for atomic work.'],
    challenges: [
      ['Validate a Page Size', 'validPageSize', 'size int', 'bool', 'return size > 0 && size <= 100', [['validPageSize(25)', true], ['validPageSize(0)', false], ['validPageSize(100)', true, true]]],
      ['Build a Placeholder Count', 'placeholderCount', 'arguments []int', 'int', 'return len(arguments)', [['placeholderCount([]int{1, 2})', 2], ['placeholderCount(nil)', 0], ['placeholderCount([]int{1})', 1, true]]],
      ['Check an Affected Row Count', 'changedRows', 'before int, after int', 'int', 'return after - before', [['changedRows(4, 7)', 3], ['changedRows(5, 5)', 0], ['changedRows(9, 2)', -7, true]]]
    ]
  },
  {
    id: 'go-security', title: 'Security Best Practices', level: 'Advanced',
    summary: 'Validate untrusted input, handle secrets safely, and use secure defaults.',
    explanation: 'Validate at trust boundaries, use parameterized database queries, keep secrets out of source control and logs, and use TLS for network traffic. Apply least privilege, update dependencies, and avoid returning raw internal errors to clients.',
    takeaways: ['Treat all external input as untrusted.', 'Never log secrets or build SQL by concatenating untrusted values.'],
    challenges: [
      ['Validate a Username Length', 'validUsername', 'name string', 'bool', 'return len(name) >= 3 && len(name) <= 20', [['validUsername("ada")', true], ['validUsername("ab")', false], ['validUsername("abcdefghijklmnopqrstu")', false, true]]],
      ['Reject a Path Traversal Marker', 'safePathPart', 'part string', 'bool', 'return part != "" && part != "." && part != ".." && part[0] != 47', [['safePathPart("images")', true], ['safePathPart("..")', false], ['safePathPart("/etc")', false, true]]],
      ['Redact a Secret', 'redactSecret', 'secret string', 'string', 'if secret == "" {\n\treturn ""\n}\nreturn "[REDACTED]"', [['redactSecret("token")', '[REDACTED]'], ['redactSecret("")', ''], ['redactSecret("password")', '[REDACTED]', true]]]
    ]
  },
  {
    id: 'go-build-tools', title: 'Build Tools & Package Management', level: 'Intermediate',
    summary: 'Use gofmt, go test, go vet, go build, and module tooling in a reliable workflow.',
    explanation: '`gofmt` formats source; `go test ./...` tests packages; `go vet ./...` checks suspicious constructs; and `go build ./...` verifies builds. Use module commands such as `go mod tidy`, pin/review dependency updates, and keep CI commands reproducible.',
    takeaways: ['Run formatting, tests, vet, and builds as repeatable checks.', 'Use module files to track dependency requirements.'],
    challenges: [
      ['Count Build Targets', 'targetCount', 'targets []string', 'int', 'return len(targets)', [['targetCount([]string{"api", "worker"})', 2], ['targetCount(nil)', 0], ['targetCount([]string{"cli"})', 1, true]]],
      ['Validate a Tool Sequence', 'hasTestStep', 'steps []string', 'bool', 'for _, step := range steps {\n\tif step == "test" {\n\t\treturn true\n\t}\n}\nreturn false', [['hasTestStep([]string{"format", "test", "build"})', true], ['hasTestStep([]string{"format", "build"})', false], ['hasTestStep(nil)', false, true]]],
      ['Count Changed Files', 'changedFileCount', 'files []string', 'int', 'return len(files)', [['changedFileCount([]string{"a.go", "b_test.go"})', 2], ['changedFileCount(nil)', 0], ['changedFileCount([]string{"go.mod"})', 1, true]]]
    ]
  },
  {
    id: 'go-sorting', title: 'Sorting', level: 'Intermediate',
    summary: 'Sort values and choose algorithms appropriate to data size and stability needs.',
    explanation: 'The standard `slices` package provides generic sorting helpers in modern Go. Sorting typically costs O(n log n); stable sorting preserves the relative order of equal keys. Learn a simple sort to understand invariants, then use a tested library implementation.',
    takeaways: ['Comparison sorting generally takes O(n log n).', 'Use the standard library unless a custom ordering is required.'],
    challenges: [
      ['Sort a Slice', 'sortValues', 'values []int', '[]int', 'result := []int{}\nfor _, value := range values {\n\tresult = append(result, value)\n}\nfor i := 0; i < len(result); i++ {\n\tfor j := 0; j+1 < len(result)-i; j++ {\n\t\tif result[j] > result[j+1] {\n\t\t\tresult[j], result[j+1] = result[j+1], result[j]\n\t\t}\n\t}\n}\nreturn result', [['sortValues([]int{3, 1, 2})', [1, 2, 3]], ['sortValues(nil)', []], ['sortValues([]int{2, 2, 1})', [1, 2, 2], true]]],
      ['Check Sorted Order', 'isSorted', 'values []int', 'bool', 'for i := 1; i < len(values); i++ {\n\tif values[i-1] > values[i] {\n\t\treturn false\n\t}\n}\nreturn true', [['isSorted([]int{1, 2, 2})', true], ['isSorted([]int{2, 1})', false], ['isSorted(nil)', true, true]]],
      ['Merge Two Sorted Slices', 'mergeSorted', 'left []int, right []int', '[]int', 'result := []int{}\ni := 0\nj := 0\nfor i < len(left) && j < len(right) {\n\tif left[i] <= right[j] {\n\t\tresult = append(result, left[i])\n\t\ti++\n\t} else {\n\t\tresult = append(result, right[j])\n\t\tj++\n\t}\n}\nfor i < len(left) {\n\tresult = append(result, left[i])\n\ti++\n}\nfor j < len(right) {\n\tresult = append(result, right[j])\n\tj++\n}\nreturn result', [['mergeSorted([]int{1, 3}, []int{2, 4})', [1, 2, 3, 4]], ['mergeSorted(nil, []int{1})', [1]], ['mergeSorted([]int{1}, nil)', [1], true]]]
    ]
  },
  {
    id: 'go-searching', title: 'Searching', level: 'Intermediate',
    summary: 'Choose linear or binary search based on whether data is sorted.',
    explanation: 'Linear search works on unsorted collections in O(n). Binary search requires sorted input and runs in O(log n); maintain a clear interval invariant and guard empty input. Go’s `slices.BinarySearch` provides a standard implementation.',
    takeaways: ['Binary search requires sorted data.', 'Use half-open intervals to avoid off-by-one errors.'],
    challenges: [
      ['Find a Value Linearly', 'linearSearch', 'values []int, target int', 'int', 'for index, value := range values {\n\tif value == target {\n\t\treturn index\n\t}\n}\nreturn -1', [['linearSearch([]int{4, 8, 2}, 8)', 1], ['linearSearch([]int{4, 8}, 3)', -1], ['linearSearch(nil, 1)', -1, true]]],
      ['Binary Search a Sorted Slice', 'binarySearch', 'values []int, target int', 'int', 'low := 0\nhigh := len(values) - 1\nfor low <= high {\n\tmid := low + (high-low)/2\n\tif values[mid] == target {\n\t\treturn mid\n\t}\n\tif values[mid] < target {\n\t\tlow = mid + 1\n\t} else {\n\t\thigh = mid - 1\n\t}\n}\nreturn -1', [['binarySearch([]int{1, 3, 5, 7}, 5)', 2], ['binarySearch([]int{1, 3, 5}, 2)', -1], ['binarySearch(nil, 1)', -1, true]]],
      ['Find the First Matching Index', 'firstIndex', 'values []int, target int', 'int', 'for index, value := range values {\n\tif value == target {\n\t\treturn index\n\t}\n}\nreturn -1', [['firstIndex([]int{2, 2, 3}, 2)', 0], ['firstIndex([]int{1, 3}, 4)', -1], ['firstIndex(nil, 0)', -1, true]]]
    ]
  },
  {
    id: 'go-backtracking', title: 'Recursion & Backtracking', level: 'Advanced',
    summary: 'Explore candidate choices and undo state while searching for solutions.',
    explanation: 'Backtracking builds a partial solution, explores valid next choices, and undoes changes when returning. Pruning impossible branches early reduces search. Track whether the output should include duplicates and preserve or mutate input deliberately.',
    takeaways: ['Backtracking explores choices and restores state after each branch.', 'Prune invalid partial solutions as early as possible.'],
    challenges: [
      ['Count Subsets with a Target Sum', 'subsetCount', 'values []int, target int', 'int', 'count := 0\nlimit := 1 << len(values)\nfor mask := 0; mask < limit; mask++ {\n\tsum := 0\n\tfor index, value := range values {\n\t\tif (mask & (1 << index)) != 0 {\n\t\t\tsum += value\n\t\t}\n\t}\n\tif sum == target {\n\t\tcount++\n\t}\n}\nreturn count', [['subsetCount([]int{1, 2, 3}, 3)', 2], ['subsetCount(nil, 0)', 1], ['subsetCount([]int{2}, 5)', 0, true]]],
      ['Check a Reachable Sum', 'canReachSum', 'values []int, target int', 'bool', 'if target == 0 {\n\treturn true\n}\nif len(values) == 0 {\n\treturn false\n}\nreturn canReachSum(values[1:], target-values[0]) || canReachSum(values[1:], target)', [['canReachSum([]int{2, 3}, 5)', true], ['canReachSum([]int{2, 4}, 3)', false], ['canReachSum(nil, 0)', true, true]]],
      ['Enumerate a Small Choice Count', 'choiceCount', 'options []int', 'int', 'if len(options) == 0 {\n\treturn 1\n}\nreturn 2 * choiceCount(options[1:])', [['choiceCount([]int{1, 2, 3})', 8], ['choiceCount(nil)', 1], ['choiceCount([]int{5})', 2, true]]]
    ]
  },
  {
    id: 'go-dynamic-programming', title: 'Dynamic Programming', level: 'Advanced',
    summary: 'Cache overlapping subproblems or build an iterative table.',
    explanation: 'Dynamic programming stores solutions to overlapping subproblems. Top-down memoization follows recursion; bottom-up tables can reduce call overhead. Identify state, transition, base cases, and iteration order before coding.',
    takeaways: ['Define the state and recurrence before choosing memoization or tabulation.', 'DP avoids recomputing overlapping subproblems.'],
    challenges: [
      ['Compute Fibonacci Iteratively', 'fibDP', 'n int', 'int', 'if n <= 1 {\n\treturn n\n}\na := 0\nb := 1\nfor i := 2; i <= n; i++ {\n\ta, b = b, a+b\n}\nreturn b', [['fibDP(6)', 8], ['fibDP(0)', 0], ['fibDP(1)', 1, true]]],
      ['Count Ways to Climb', 'climbWays', 'n int', 'int', 'if n < 0 {\n\treturn 0\n}\nif n <= 1 {\n\treturn 1\n}\na := 1\nb := 1\nfor i := 2; i <= n; i++ {\n\ta, b = b, a+b\n}\nreturn b', [['climbWays(4)', 5], ['climbWays(0)', 1], ['climbWays(-1)', 0, true]]],
      ['Find Minimum Coin Count', 'minCoins', 'coins []int, amount int', 'int', 'if amount == 0 {\n\treturn 0\n}\ndp := make([]int, amount+1)\nfor i := 1; i <= amount; i++ {\n\tdp[i] = amount + 1\n}\nfor value := 1; value <= amount; value++ {\n\tfor _, coin := range coins {\n\t\tif coin <= value && dp[value-coin]+1 < dp[value] {\n\t\t\tdp[value] = dp[value-coin] + 1\n\t\t}\n\t}\n}\nif dp[amount] > amount {\n\treturn -1\n}\nreturn dp[amount]', [['minCoins([]int{1, 3, 4}, 6)', 2], ['minCoins([]int{2}, 3)', -1], ['minCoins([]int{1}, 0)', 0, true]]]
    ]
  },
  {
    id: 'go-greedy', title: 'Greedy Algorithms', level: 'Advanced',
    summary: 'Make locally optimal choices and verify when the greedy property holds.',
    explanation: 'Greedy algorithms commit to a locally optimal choice. They are correct only when the problem has the required greedy-choice property; a counterexample or exchange argument can establish correctness. Coin change is not greedy-correct for arbitrary denominations.',
    takeaways: ['A locally optimal choice is not automatically globally optimal.', 'Prove the greedy-choice property or compare against DP.'],
    challenges: [
      ['Select Maximum Nonoverlapping Activities', 'maxActivities', 'starts []int, ends []int', 'int', 'if len(starts) != len(ends) {\n\treturn 0\n}\nselected := 0\nlastEnd := -1\nfor i := 0; i < len(starts); i++ {\n\tif selected == 0 || starts[i] >= lastEnd {\n\t\tselected++\n\t\tlastEnd = ends[i]\n\t}\n}\nreturn selected', [['maxActivities([]int{1, 3, 0, 5}, []int{2, 4, 6, 7})', 3], ['maxActivities(nil, nil)', 0], ['maxActivities([]int{1}, []int{})', 0, true]]],
      ['Make Change with Unit Coins', 'unitCoins', 'amount int', 'int', 'if amount < 0 {\n\treturn 0\n}\nreturn amount', [['unitCoins(5)', 5], ['unitCoins(0)', 0], ['unitCoins(-2)', 0, true]]],
      ['Choose the Largest Prefix', 'largestPrefixCount', 'values []int, limit int', 'int', 'total := 0\ncount := 0\nfor _, value := range values {\n\tif total+value > limit {\n\t\tbreak\n\t}\n\ttotal += value\n\tcount++\n}\nreturn count', [['largestPrefixCount([]int{1, 2, 4}, 3)', 2], ['largestPrefixCount([]int{5}, 3)', 0], ['largestPrefixCount(nil, 3)', 0, true]]]
    ]
  },
  {
    id: 'go-two-pointers', title: 'Two Pointers & Sliding Window', level: 'Intermediate',
    summary: 'Use coordinated indexes to process ranges in linear time.',
    explanation: 'Two pointers scan from different positions; sliding windows maintain a range as it moves. These patterns often reduce nested-loop O(n²) solutions to O(n), but require a clear invariant and careful boundary handling.',
    takeaways: ['Maintain a stated invariant as pointers move.', 'Sliding windows are effective when window validity changes predictably.'],
    challenges: [
      ['Find a Pair with Target Sum', 'hasPairSum', 'values []int, target int', 'bool', 'left := 0\nright := len(values) - 1\nfor left < right {\n\ttotal := values[left] + values[right]\n\tif total == target {\n\t\treturn true\n\t}\n\tif total < target {\n\t\tleft++\n\t} else {\n\t\tright--\n\t}\n}\nreturn false', [['hasPairSum([]int{1, 2, 4, 7}, 6)', true], ['hasPairSum([]int{1, 2, 4}, 8)', false], ['hasPairSum(nil, 0)', false, true]]],
      ['Find the Longest Bounded Window', 'longestWindow', 'values []int, limit int', 'int', 'left := 0\nsum := 0\nbest := 0\nfor right, value := range values {\n\tsum += value\n\tfor sum > limit && left <= right {\n\t\tsum -= values[left]\n\t\tleft++\n\t}\n\tif right-left+1 > best {\n\t\tbest = right - left + 1\n\t}\n}\nreturn best', [['longestWindow([]int{1, 2, 1, 1}, 3)', 2], ['longestWindow(nil, 3)', 0], ['longestWindow([]int{1, 1}, 2)', 2, true]]],
      ['Remove Duplicates In Place', 'uniqueSorted', 'values []int', '[]int', 'if len(values) == 0 {\n\treturn []int{}\n}\nresult := []int{values[0]}\nfor i := 1; i < len(values); i++ {\n\tif values[i] != values[i-1] {\n\t\tresult = append(result, values[i])\n\t}\n}\nreturn result', [['uniqueSorted([]int{1, 1, 2, 3, 3})', [1, 2, 3]], ['uniqueSorted(nil)', []], ['uniqueSorted([]int{4, 4})', [4], true]]]
    ]
  },
  {
    id: 'go-big-o', title: 'Big-O Analysis', level: 'Advanced',
    summary: 'Describe how runtime and memory use scale as input size grows.',
    explanation: 'Big-O describes an asymptotic upper bound while ignoring constant factors. A single pass is O(n), nested independent loops are often O(n²), and binary search is O(log n). Include auxiliary memory when analyzing an algorithm.',
    takeaways: ['Analyze growth as input size increases, not only one measured run.', 'Account for both runtime and auxiliary space.'],
    challenges: [
      ['Estimate Linear Operations', 'linearOperations', 'n int', 'int', 'if n < 0 {\n\treturn 0\n}\nreturn n', [['linearOperations(10)', 10], ['linearOperations(0)', 0], ['linearOperations(-1)', 0, true]]],
      ['Estimate Pair Comparisons', 'pairComparisons', 'n int', 'int', 'if n < 0 {\n\treturn 0\n}\nreturn n * (n - 1) / 2', [['pairComparisons(4)', 6], ['pairComparisons(1)', 0], ['pairComparisons(0)', 0, true]]],
      ['Estimate Binary Search Steps', 'binarySteps', 'n int', 'int', 'steps := 0\nfor n > 0 {\n\tsteps++\n\tn /= 2\n}\nreturn steps', [['binarySteps(8)', 4], ['binarySteps(1)', 1], ['binarySteps(0)', 0, true]]]
    ]
  }
];

export const GO_EXTRA_MODULES: CourseModule[] = TOPICS.map(topic);

export const GO_NOT_APPLICABLE = [
  { topic: 'Tuples', reason: 'Go has no built-in tuple type; use a small struct or multiple return values.' },
  { topic: 'Built-in sets', reason: 'Go has no built-in set type; use map[T]struct{} or map[T]bool.' },
  { topic: 'Classes, inheritance, and encapsulation', reason: 'Go uses structs, methods, embedding, and interfaces rather than classes or inheritance.' },
  { topic: 'Decorators', reason: 'Go has no decorator syntax; use wrapper functions or types for cross-cutting behavior.' },
  { topic: 'Comprehensions and lambdas', reason: 'Go has no comprehension syntax or anonymous lambda expression form; use loops and function literals.' },
  { topic: 'General pattern matching', reason: 'Go has switch statements and type switches, but no general pattern matching construct.' },
  { topic: 'Generators', reason: 'Go has no generator keyword; use range-over-function iterators where supported or channels for streaming.' }
] as const;
