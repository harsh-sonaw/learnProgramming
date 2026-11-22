export function compileJava(javaCode: string): string {
    // Very simple "transpiler" - basically assumes basic Java-like syntax for the sake of this workspace
    // It will be evaluated in the JS environment.
    
    let js = javaCode;

    // Convert public class Solution { ... } to just the content
    js = js.replace(/public\s+class\s+\w+\s*\{/g, '');
    js = js.replace(/public\s+static\s+void\s+main\(String\[\]\s+args\)\s*\{/g, 'function main() {');
    
    // Replace System.out.println(...)
    js = js.replace(/System\.out\.println\((.*?)\);/g, 'console.log($1);');
    
    // Remove the final brace if it corresponds to the class
    js = js.replace(/}(\s*)$/, '$1');

    return js;
}
