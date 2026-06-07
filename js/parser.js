/**
 * C-Viz AST Parser
 */

class Parser {
    constructor(tokens) {
        this.tokens = tokens.filter(t => t.type !== 'Comment' && t.type !== 'Preprocessor');
        this.current = 0;
        this.nodeId = 0;
    }

    // Helper to generate unique node IDs
    nextNodeId(prefix = 'ast_') {
        return `${prefix}${this.nodeId++}`;
    }

    peek() {
        return this.tokens[this.current] || null;
    }

    previous() {
        return this.tokens[this.current - 1] || null;
    }

    isAtEnd() {
        return this.current >= this.tokens.length;
    }

    check(type, lexeme = null) {
        if (this.isAtEnd()) return false;
        const token = this.peek();
        if (token.type !== type) return false;
        if (lexeme !== null && token.lexeme !== lexeme) return false;
        return true;
    }

    advance() {
        if (!this.isAtEnd()) this.current++;
        return this.previous();
    }

    match(type, lexeme = null) {
        if (this.check(type, lexeme)) {
            this.advance();
            return true;
        }
        return false;
    }

    consume(type, message, lexeme = null) {
        if (this.check(type, lexeme)) {
            return this.advance();
        }
        throw new Error(`Line ${this.peek() ? this.peek().line : 'EOF'}: ${message}`);
    }

    // Main Parse Entry Point
    parse() {
        const root = {
            id: this.nextNodeId('root'),
            type: 'Program',
            label: 'Program Root',
            children: [],
            line: 1
        };

        try {
            while (!this.isAtEnd()) {
                const node = this.parseDeclaration();
                if (node) root.children.push(node);
            }
        } catch (error) {
            console.error("Parsing error:", error);
            throw error;
        }

        return root;
    }

    parseDeclaration() {
        // Detect functions or variables at global/block scope
        // Types/keywords: int, float, double, char, void, let, const, var, def, function
        if (this.check('Keyword') && ['int', 'float', 'double', 'char', 'void', 'let', 'const', 'var', 'def', 'function'].includes(this.peek().lexeme)) {
            const typeToken = this.advance();
            const nameToken = this.consume('Identifier', "Expected identifier after type");
            
            // Function Declaration: type name ( ... ) { ... }
            if (this.match('Symbol', '(')) {
                return this.parseFunctionDecl(typeToken, nameToken);
            }

            // Variable Declaration: type name = expression; or type name;
            return this.parseVarDecl(typeToken, nameToken);
        }

        return this.parseStatement();
    }

    parseFunctionDecl(typeToken, nameToken) {
        const funcNode = {
            id: this.nextNodeId('func_'),
            type: 'FunctionDecl',
            label: `Func: ${typeToken.lexeme} ${nameToken.lexeme}()`,
            children: [],
            line: typeToken.line,
            name: nameToken.lexeme,
            returnType: typeToken.lexeme
        };

        // Parse Parameters
        const paramsNode = {
            id: this.nextNodeId('params_'),
            type: 'Params',
            label: 'Parameters',
            children: [],
            line: nameToken.line
        };

        if (!this.check('Symbol', ')')) {
            do {
                // If it is Keyword + Identifier (e.g. C: int n)
                if (this.check('Keyword') && this.tokens[this.current + 1] && this.tokens[this.current + 1].type === 'Identifier') {
                    const paramType = this.advance();
                    const paramName = this.consume('Identifier', "Expected parameter name");
                    paramsNode.children.push({
                        id: this.nextNodeId('param_'),
                        type: 'Param',
                        label: `${paramType.lexeme} ${paramName.lexeme}`,
                        children: [],
                        line: paramType.line,
                        name: paramName.lexeme
                    });
                }
                // If it is just Identifier (e.g. JS/Python: n)
                else if (this.check('Identifier')) {
                    const paramName = this.advance();
                    paramsNode.children.push({
                        id: this.nextNodeId('param_'),
                        type: 'Param',
                        label: paramName.lexeme,
                        children: [],
                        line: paramName.line,
                        name: paramName.lexeme
                    });
                }
                // Fallback for single keywords
                else if (this.check('Keyword')) {
                    const paramType = this.advance();
                    paramsNode.children.push({
                        id: this.nextNodeId('param_'),
                        type: 'Param',
                        label: paramType.lexeme,
                        children: [],
                        line: paramType.line,
                        name: paramType.lexeme
                    });
                }
            } while (this.match('Symbol', ','));
        }
        
        this.consume('Symbol', "Expected ')' after parameters", ')');
        funcNode.children.push(paramsNode);

        // Body
        this.consume('Symbol', "Expected '{' to start function body", '{');
        const bodyNode = this.parseBlock();
        funcNode.children.push(bodyNode);

        return funcNode;
    }

    parseVarDecl(typeToken, nameToken) {
        const varNode = {
            id: this.nextNodeId('vardecl_'),
            type: 'VarDecl',
            label: `VarDecl: ${typeToken.lexeme} ${nameToken.lexeme}`,
            children: [],
            line: typeToken.line,
            name: nameToken.lexeme,
            dataType: typeToken.lexeme
        };

        if (this.match('Operator', '=')) {
            const initializer = this.parseExpression();
            varNode.children.push(initializer);
            varNode.label += ' =';
        }

        this.consume('Symbol', "Expected ';' after variable declaration", ';');
        return varNode;
    }

    parseBlock() {
        const blockNode = {
            id: this.nextNodeId('block_'),
            type: 'Block',
            label: 'Block {}',
            children: [],
            line: this.peek() ? this.peek().line : 1
        };

        while (!this.isAtEnd() && !this.check('Symbol', '}')) {
            const stmt = this.parseDeclaration();
            if (stmt) blockNode.children.push(stmt);
        }

        this.consume('Symbol', "Expected '}' after block", '}');
        return blockNode;
    }

    parseStatement() {
        if (this.match('Keyword', 'if')) {
            return this.parseIfStatement();
        }
        if (this.match('Keyword', 'while')) {
            return this.parseWhileStatement();
        }
        if (this.match('Keyword', 'return')) {
            return this.parseReturnStatement();
        }

        // Otherwise Expression statement (assignments, function calls)
        const expr = this.parseExpression();
        this.consume('Symbol', "Expected ';' after statement", ';');
        return expr;
    }

    parseIfStatement() {
        const line = this.previous().line;
        const ifNode = {
            id: this.nextNodeId('if_'),
            type: 'IfStmt',
            label: 'If',
            children: [],
            line: line
        };

        this.consume('Symbol', "Expected '(' after 'if'", '(');
        const condition = this.parseExpression();
        this.consume('Symbol', "Expected ')' after if condition", ')');

        ifNode.children.push(condition); // Child 0 is condition

        // Then Branch
        let thenBranch;
        if (this.match('Symbol', '{')) {
            thenBranch = this.parseBlock();
        } else {
            thenBranch = this.parseStatement();
        }
        ifNode.children.push(thenBranch); // Child 1 is then branch

        // Else Branch
        if (this.match('Keyword', 'else')) {
            let elseBranch;
            if (this.match('Symbol', '{')) {
                elseBranch = this.parseBlock();
            } else {
                elseBranch = this.parseStatement();
            }
            ifNode.children.push(elseBranch); // Child 2 is else branch
        }

        return ifNode;
    }

    parseWhileStatement() {
        const line = this.previous().line;
        const whileNode = {
            id: this.nextNodeId('while_'),
            type: 'WhileStmt',
            label: 'While Loop',
            children: [],
            line: line
        };

        this.consume('Symbol', "Expected '(' after 'while'", '(');
        const condition = this.parseExpression();
        this.consume('Symbol', "Expected ')' after condition", ')');

        whileNode.children.push(condition);

        let body;
        if (this.match('Symbol', '{')) {
            body = this.parseBlock();
        } else {
            body = this.parseStatement();
        }
        whileNode.children.push(body);

        return whileNode;
    }

    parseReturnStatement() {
        const line = this.previous().line;
        const retNode = {
            id: this.nextNodeId('return_'),
            type: 'ReturnStmt',
            label: 'Return',
            children: [],
            line: line
        };

        if (!this.check('Symbol', ';')) {
            const expr = this.parseExpression();
            retNode.children.push(expr);
        }

        this.consume('Symbol', "Expected ';' after return statement", ';');
        return retNode;
    }

    // Expressions parsing (Operator precedence)
    parseExpression() {
        return this.parseAssignment();
    }

    parseAssignment() {
        const expr = this.parseLogicalOr();

        if (this.match('Operator', '=')) {
            const equals = this.previous();
            const value = this.parseAssignment();

            if (expr.type === 'Identifier') {
                return {
                    id: this.nextNodeId('assign_'),
                    type: 'AssignExpr',
                    label: '=',
                    children: [expr, value],
                    line: equals.line,
                    name: expr.name
                };
            }
            throw new Error(`Line ${equals.line}: Invalid assignment target`);
        }

        return expr;
    }

    parseLogicalOr() {
        let expr = this.parseLogicalAnd();
        while (this.match('Operator', '||')) {
            const operator = this.previous();
            const right = this.parseLogicalAnd();
            expr = {
                id: this.nextNodeId('bin_'),
                type: 'BinaryExpr',
                label: operator.lexeme,
                children: [expr, right],
                line: operator.line
            };
        }
        return expr;
    }

    parseLogicalAnd() {
        let expr = this.parseEquality();
        while (this.match('Operator', '&&')) {
            const operator = this.previous();
            const right = this.parseEquality();
            expr = {
                id: this.nextNodeId('bin_'),
                type: 'BinaryExpr',
                label: operator.lexeme,
                children: [expr, right],
                line: operator.line
            };
        }
        return expr;
    }

    parseEquality() {
        let expr = this.parseComparison();
        while (this.match('Operator', '==') || this.match('Operator', '!=')) {
            const operator = this.previous();
            const right = this.parseComparison();
            expr = {
                id: this.nextNodeId('bin_'),
                type: 'BinaryExpr',
                label: operator.lexeme,
                children: [expr, right],
                line: operator.line
            };
        }
        return expr;
    }

    parseComparison() {
        let expr = this.parseTerm();
        while (this.match('Operator', '<') || this.match('Operator', '>') || 
               this.match('Operator', '<=') || this.match('Operator', '>=')) {
            const operator = this.previous();
            const right = this.parseTerm();
            expr = {
                id: this.nextNodeId('bin_'),
                type: 'BinaryExpr',
                label: operator.lexeme,
                children: [expr, right],
                line: operator.line
            };
        }
        return expr;
    }

    parseTerm() {
        let expr = this.parseFactor();
        while (this.match('Operator', '+') || this.match('Operator', '-')) {
            const operator = this.previous();
            const right = this.parseFactor();
            expr = {
                id: this.nextNodeId('bin_'),
                type: 'BinaryExpr',
                label: operator.lexeme,
                children: [expr, right],
                line: operator.line
            };
        }
        return expr;
    }

    parseFactor() {
        let expr = this.parsePrimary();
        while (this.match('Operator', '*') || this.match('Operator', '/') || this.match('Operator', '%')) {
            const operator = this.previous();
            const right = this.parsePrimary();
            expr = {
                id: this.nextNodeId('bin_'),
                type: 'BinaryExpr',
                label: operator.lexeme,
                children: [expr, right],
                line: operator.line
            };
        }
        return expr;
    }

    parsePrimary() {
        if (this.match('Literal')) {
            const tok = this.previous();
            return {
                id: this.nextNodeId('lit_'),
                type: 'Literal',
                label: tok.lexeme,
                children: [],
                line: tok.line
            };
        }

        if (this.match('Identifier')) {
            const nameTok = this.previous();
            
            // Function Call: name(args...)
            if (this.match('Symbol', '(')) {
                const callNode = {
                    id: this.nextNodeId('call_'),
                    type: 'CallExpr',
                    label: `Call: ${nameTok.lexeme}()`,
                    children: [],
                    line: nameTok.line,
                    name: nameTok.lexeme
                };
                
                if (!this.check('Symbol', ')')) {
                    do {
                        callNode.children.push(this.parseExpression());
                    } while (this.match('Symbol', ','));
                }
                this.consume('Symbol', "Expected ')' after call arguments", ')');
                return callNode;
            }

            return {
                id: this.nextNodeId('id_'),
                type: 'Identifier',
                label: nameTok.lexeme,
                children: [],
                line: nameTok.line,
                name: nameTok.lexeme
            };
        }

        if (this.match('Symbol', '(')) {
            const expr = this.parseExpression();
            this.consume('Symbol', "Expected ')' after expression", ')');
            return expr;
        }

        throw new Error(`Line ${this.peek() ? this.peek().line : 'EOF'}: Unexpected token '${this.peek() ? this.peek().lexeme : 'EOF'}' in expression`);
    }
}

// Convert AST node structure to Cytoscape elements (nodes + edges)
function astToCytoscape(root) {
    const elements = [];
    
    function traverse(node, parentId = null) {
        if (!node) return;
        
        elements.push({
            data: {
                id: node.id,
                label: node.label,
                type: node.type,
                line: node.line
            }
        });
        
        if (parentId) {
            elements.push({
                data: {
                    id: `${parentId}-${node.id}`,
                    source: parentId,
                    target: node.id,
                    type: 'AST'
                }
            });
        }
        
        if (node.children) {
            node.children.forEach(child => traverse(child, node.id));
        }
    }
    
    traverse(root);
    return elements;
}

window.Parser = Parser;
window.astToCytoscape = astToCytoscape;
