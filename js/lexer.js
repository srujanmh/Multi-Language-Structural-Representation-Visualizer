/**
 * C-Viz Lexical Analyzer (Lexer)
 */

class Lexer {
    constructor(sourceCode) {
        this.source = sourceCode;
        this.tokens = [];
        this.index = 0;
        this.line = 1;
        this.col = 1;
        
        this.keywords = new Set([
            'int', 'float', 'double', 'char', 'void',
            'if', 'else', 'while', 'for', 'return',
            'const', 'struct', 'switch', 'case', 'break', 'continue',
            'let', 'var', 'function', 'def', 'class', 'public', 'private', 'protected', 'static', 'elif', 'pass'
        ]);
    }

    tokenize() {
        this.tokens = [];
        this.index = 0;
        this.line = 1;
        this.col = 1;

        const length = this.source.length;

        while (this.index < length) {
            const char = this.source[this.index];

            // 1. Whitespace & Newlines
            if (char === '\n') {
                this.line++;
                this.col = 1;
                this.index++;
                continue;
            }
            if (/\s/.test(char)) {
                this.index++;
                this.col++;
                continue;
            }

            // 2. Comments (Block & Line)
            if (char === '/' && this.source[this.index + 1] === '/') {
                // Line comment
                let lexeme = '';
                while (this.index < length && this.source[this.index] !== '\n') {
                    lexeme += this.source[this.index];
                    this.index++;
                    this.col++;
                }
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme,
                    type: 'Comment',
                    line: this.line,
                    col: this.col - lexeme.length
                });
                continue;
            }

            if (char === '/' && this.source[this.index + 1] === '*') {
                // Block comment
                let lexeme = '';
                const startLine = this.line;
                const startCol = this.col;
                
                while (this.index < length) {
                    const c = this.source[this.index];
                    lexeme += c;
                    this.index++;
                    this.col++;
                    
                    if (c === '\n') {
                        this.line++;
                        this.col = 1;
                    }
                    
                    if (this.source[this.index - 2] === '*' && this.source[this.index - 1] === '/') {
                        break;
                    }
                }
                
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme,
                    type: 'Comment',
                    line: startLine,
                    col: startCol
                });
                continue;
            }

            // 3. Preprocessor Directives
            if (char === '#') {
                let lexeme = '';
                const startCol = this.col;
                while (this.index < length && this.source[this.index] !== '\n') {
                    lexeme += this.source[this.index];
                    this.index++;
                    this.col++;
                }
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme,
                    type: 'Preprocessor',
                    line: this.line,
                    col: startCol
                });
                continue;
            }

            // 4. String Literals
            if (char === '"') {
                let lexeme = '"';
                const startCol = this.col;
                this.index++;
                this.col++;
                
                while (this.index < length && this.source[this.index] !== '"') {
                    lexeme += this.source[this.index];
                    if (this.source[this.index] === '\n') {
                        this.line++;
                        this.col = 1;
                    } else {
                        this.col++;
                    }
                    this.index++;
                }
                
                if (this.index < length && this.source[this.index] === '"') {
                    lexeme += '"';
                    this.index++;
                    this.col++;
                }
                
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme,
                    type: 'Literal',
                    line: this.line,
                    col: startCol
                });
                continue;
            }

            // 5. Multi-char Operators
            const doubleOperators = ['==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/='];
            const twoChars = this.source.slice(this.index, this.index + 2);
            if (doubleOperators.includes(twoChars)) {
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme: twoChars,
                    type: 'Operator',
                    line: this.line,
                    col: this.col
                });
                this.index += 2;
                this.col += 2;
                continue;
            }

            // 6. Single-char Operators
            const singleOperators = ['+', '-', '*', '/', '%', '=', '<', '>', '!', '&', '|'];
            if (singleOperators.includes(char)) {
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme: char,
                    type: 'Operator',
                    line: this.line,
                    col: this.col
                });
                this.index++;
                this.col++;
                continue;
            }

            // 7. Symbols (Punctuation)
            const symbols = ['(', ')', '{', '}', '[', ']', ',', ';'];
            if (symbols.includes(char)) {
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme: char,
                    type: 'Symbol',
                    line: this.line,
                    col: this.col
                });
                this.index++;
                this.col++;
                continue;
            }

            // 8. Numbers (Literals)
            if (/\d/.test(char)) {
                let lexeme = '';
                const startCol = this.col;
                while (this.index < length && (/[\d\.]/.test(this.source[this.index]))) {
                    lexeme += this.source[this.index];
                    this.index++;
                    this.col++;
                }
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme,
                    type: 'Literal',
                    line: this.line,
                    col: startCol
                });
                continue;
            }

            // 9. Identifiers & Keywords
            if (/[a-zA-Z_]/.test(char)) {
                let lexeme = '';
                const startCol = this.col;
                while (this.index < length && /[a-zA-Z0-9_]/.test(this.source[this.index])) {
                    lexeme += this.source[this.index];
                    this.index++;
                    this.col++;
                }

                const type = this.keywords.has(lexeme) ? 'Keyword' : 'Identifier';
                this.tokens.push({
                    index: this.tokens.length,
                    lexeme,
                    type,
                    line: this.line,
                    col: startCol
                });
                continue;
            }

            // 10. Unknown / Error characters
            this.tokens.push({
                index: this.tokens.length,
                lexeme: char,
                type: 'Unknown',
                line: this.line,
                col: this.col
            });
            this.index++;
            this.col++;
        }

        return this.tokens;
    }
}

// Export for browser
window.Lexer = Lexer;
