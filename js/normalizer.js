/**
 * C-Viz Pro Code Normalizer
 * Normalizes Python, Java, JavaScript, and C++ into C-compatible AST structure
 */

class CodeNormalizer {
    static normalize(code, language) {
        switch (language) {
            case 'python':
                return this.normalizePython(code);
            case 'java':
                return this.normalizeJava(code);
            case 'javascript':
                return this.normalizeJavaScript(code);
            case 'cpp':
                return this.normalizeCpp(code);
            case 'c':
            default:
                return code;
        }
    }

    static normalizePython(code) {
        const lines = code.split('\n');
        const normalizedLines = [];
        const indentStack = [0];
        
        for (let i = 0; i < lines.length; i++) {
            let line = lines[i];
            
            // Skip empty or comment lines
            if (line.trim() === '' || line.trim().startsWith('#')) {
                continue;
            }

            // Calculate current indentation
            const currentIndent = line.search(/\S/);
            const trimmedLine = line.trim();

            // Check if indentation decreased
            let lastIndent = indentStack[indentStack.length - 1];
            if (currentIndent < lastIndent) {
                while (indentStack.length > 1 && indentStack[indentStack.length - 1] > currentIndent) {
                    indentStack.pop();
                    normalizedLines.push('}');
                }
            } 
            // Check if indentation increased
            else if (currentIndent > lastIndent) {
                indentStack.push(currentIndent);
                // The previous line was the start of a block (if, while, def, etc.)
                // We insert an opening brace
                normalizedLines.push('{');
            }

            let processedLine = trimmedLine;

            // Handle function declarations: def funcName(args): -> void funcName(args)
            if (processedLine.startsWith('def ')) {
                processedLine = processedLine.replace('def ', 'void ');
                if (processedLine.endsWith(':')) {
                    processedLine = processedLine.slice(0, -1);
                }
            }
            // Handle while loop: while condition: -> while (condition)
            else if (processedLine.startsWith('while ')) {
                if (processedLine.endsWith(':')) {
                    processedLine = processedLine.slice(0, -1);
                }
                const condition = processedLine.substring(6).trim();
                // Wrap in parentheses if not already
                if (condition.startsWith('(') && condition.endsWith(')')) {
                    processedLine = `while ${condition}`;
                } else {
                    processedLine = `while (${condition})`;
                }
            }
            // Handle if conditions: if condition: -> if (condition)
            else if (processedLine.startsWith('if ')) {
                if (processedLine.endsWith(':')) {
                    processedLine = processedLine.slice(0, -1);
                }
                const condition = processedLine.substring(3).trim();
                if (condition.startsWith('(') && condition.endsWith(')')) {
                    processedLine = `if ${condition}`;
                } else {
                    processedLine = `if (${condition})`;
                }
            }
            // Handle elif: elif condition: -> else if (condition)
            else if (processedLine.startsWith('elif ')) {
                if (processedLine.endsWith(':')) {
                    processedLine = processedLine.slice(0, -1);
                }
                const condition = processedLine.substring(5).trim();
                if (condition.startsWith('(') && condition.endsWith(')')) {
                    processedLine = `else if ${condition}`;
                } else {
                    processedLine = `else if (${condition})`;
                }
            }
            // Handle else: else: -> else
            else if (processedLine === 'else:') {
                processedLine = 'else';
            }
            // Append semicolons to normal statement lines
            else if (!processedLine.startsWith('return') && 
                     !processedLine.startsWith('pass') && 
                     !processedLine.endsWith(';') && 
                     !processedLine.endsWith('}') && 
                     !processedLine.endsWith('{')) {
                processedLine += ';';
            }
            // Make return statements end in semicolon
            else if (processedLine.startsWith('return') && !processedLine.endsWith(';')) {
                processedLine += ';';
            }

            normalizedLines.push(processedLine);
        }

        // Close any remaining blocks
        while (indentStack.length > 1) {
            indentStack.pop();
            normalizedLines.push('}');
        }

        const result = normalizedLines.join('\n');
        console.log("Normalized Python to C-style Code:\n", result);
        return result;
    }

    static normalizeJava(code) {
        let normalized = code;

        // 1. Remove packages and imports
        normalized = normalized.replace(/package\s+[\w\.]+;/g, '');
        normalized = normalized.replace(/import\s+[\w\.\*]+;/g, '');

        // 2. Strip class wrapper public class Main { ... }
        // We look for class declarations and strip "public class Name {" and its matching closing brace at the end
        const classMatch = normalized.match(/(public\s+|private\s+)?class\s+\w+\s*\{/);
        if (classMatch) {
            const startIndex = normalized.indexOf(classMatch[0]) + classMatch[0].length;
            // Get class body content and strip last closing brace
            let body = normalized.substring(startIndex).trim();
            if (body.endsWith('}')) {
                body = body.slice(0, -1).trim();
            }
            normalized = body;
        }

        // 3. Strip modifiers from method declarations: public static int main(...) -> int main(...)
        normalized = normalized.replace(/public\s+static\s+/g, '');
        normalized = normalized.replace(/public\s+/g, '');
        normalized = normalized.replace(/private\s+/g, '');
        normalized = normalized.replace(/protected\s+/g, '');
        normalized = normalized.replace(/static\s+/g, '');
        
        // 4. Map String[] args or standard java main parameters
        normalized = normalized.replace(/String\s*\[\s*\]\s*\w+/g, '');

        // 5. Convert System.out.println to printf
        normalized = normalized.replace(/System\.out\.println\s*\(/g, 'printf(');

        console.log("Normalized Java Code:\n", normalized);
        return normalized;
    }

    static normalizeJavaScript(code) {
        let normalized = code;

        // Map function keyword to void type to satisfy parser function check
        // e.g. function main() -> void main()
        normalized = normalized.replace(/function\s+(\w+)\s*\(/g, 'void $1(');

        // Replace JS variable declaration keywords with var (which we'll recognize in parser)
        normalized = normalized.replace(/\bconst\s+/g, 'var ');
        normalized = normalized.replace(/\blet\s+/g, 'var ');

        // Convert console.log to printf
        normalized = normalized.replace(/console\.log\s*\(/g, 'printf(');

        console.log("Normalized JS Code:\n", normalized);
        return normalized;
    }

    static normalizeCpp(code) {
        let normalized = code;

        // Remove typical C++ header constructs
        normalized = normalized.replace(/#include\s*<[\w\.]+>/g, '');
        normalized = normalized.replace(/using\s+namespace\s+std\s*;/g, '');

        // Convert standard C++ output back to C printf
        // cout << x << endl; -> printf(x); (very simplified)
        normalized = normalized.replace(/std::cout\s*<<\s*([^;<<]+)\s*(<<\s*std::endl)?\s*;/g, 'printf($1);');
        normalized = normalized.replace(/cout\s*<<\s*([^;<<]+)\s*(<<\s*endl)?\s*;/g, 'printf($1);');

        console.log("Normalized C++ Code:\n", normalized);
        return normalized;
    }
}

window.CodeNormalizer = CodeNormalizer;
