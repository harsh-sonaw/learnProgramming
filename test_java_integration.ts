import { compileJava } from './src/utils/javaCompiler';

const javaCode = `public class Solution {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}`;

const compiled = compileJava(javaCode);
console.log('--- Compiled JS ---');
console.log(compiled);

// Simulate the logic in codeRunner.ts
const mockedMain = new Function(compiled + '\nreturn main();');
console.log('--- Execution ---');
// We need to provide a mock console.log
const originalLog = console.log;
console.log = (msg) => console.log('Mocked console.log:', msg);
try {
    mockedMain();
} catch (e) {
    console.log('Execution error:', e);
}
console.log = originalLog;
