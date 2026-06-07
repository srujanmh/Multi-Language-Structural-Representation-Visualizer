/**
 * C-Viz Data Flow Graph (DFG) Generator
 */

class DFGBuilder {
    constructor(ast, cfg) {
        this.ast = ast;
        this.cfg = cfg; // We overlay DFG edges on CFG nodes
        this.edges = [];
    }

    build() {
        this.edges = [];
        
        // Analyze reaching definitions to create DFG edges
        if (this.ast && this.ast.type === 'Program') {
            this.ast.children.forEach(child => {
                if (child.type === 'FunctionDecl') {
                    this.buildForFunction(child);
                }
            });
        }

        return {
            nodes: this.cfg.nodes, // DFG uses the exact same nodes as CFG
            edges: this.edges
        };
    }

    buildForFunction(funcNode) {
        const blockNode = funcNode.children.find(c => c.type === 'Block');
        if (!blockNode) return;

        // Map AST Node ID -> CFG Node ID
        const astToCfgMap = {};
        this.cfg.nodes.forEach(n => {
            if (n.astNodeId) {
                astToCfgMap[n.astNodeId] = n.id;
            }
        });

        // Reaching definitions map: variableName -> Array of CFG Node IDs where it was last defined
        let currentDefs = {};

        // Find Entry node for this function
        const entryCfgNode = this.cfg.nodes.find(n => n.type === 'Entry' && n.astNodeId === funcNode.id);
        
        // If there are parameters, they are defined at the Entry node
        const paramsNode = funcNode.children.find(c => c.type === 'Params');
        if (paramsNode && entryCfgNode) {
            paramsNode.children.forEach(p => {
                currentDefs[p.name] = [entryCfgNode.id];
            });
        }

        // Run DFG traversal
        this.traverseBlock(blockNode, currentDefs, astToCfgMap);
    }

    traverseBlock(blockNode, currentDefs, astToCfgMap) {
        blockNode.children.forEach(child => {
            this.traverseStatement(child, currentDefs, astToCfgMap);
        });
    }

    traverseStatement(stmtNode, currentDefs, astToCfgMap) {
        if (stmtNode.type === 'IfStmt') {
            const condNode = stmtNode.children[0];
            const thenNode = stmtNode.children[1];
            const elseNode = stmtNode.children[2];
            const cfgNodeId = astToCfgMap[stmtNode.id];

            // 1. Condition uses variables
            if (condNode && cfgNodeId) {
                const uses = this.getUses(condNode);
                uses.forEach(varName => {
                    const defNodeIds = currentDefs[varName] || [];
                    defNodeIds.forEach(defId => {
                        this.addEdge(defId, cfgNodeId, varName);
                    });
                });
            }

            // 2. Branch structures split defs
            const defsBefore = this.cloneDefs(currentDefs);
            
            // Analyze then branch
            let thenDefs = this.cloneDefs(currentDefs);
            if (thenNode) {
                if (thenNode.type === 'Block') {
                    this.traverseBlock(thenNode, thenDefs, astToCfgMap);
                } else {
                    this.traverseStatement(thenNode, thenDefs, astToCfgMap);
                }
            }

            // Analyze else branch
            let elseDefs = this.cloneDefs(defsBefore);
            if (elseNode) {
                if (elseNode.type === 'Block') {
                    this.traverseBlock(elseNode, elseDefs, astToCfgMap);
                } else {
                    this.traverseStatement(elseNode, elseDefs, astToCfgMap);
                }
            }

            // Merge defs from both branches
            this.mergeDefs(currentDefs, thenDefs, elseDefs);
            return;
        }

        if (stmtNode.type === 'WhileStmt') {
            const condNode = stmtNode.children[0];
            const bodyNode = stmtNode.children[1];
            const cfgNodeId = astToCfgMap[stmtNode.id];

            // For loops, we do a two-pass simulation:
            // Pass 1: Scan loop body to discover definitions inside the loop
            let loopBodyDefs = {};
            if (bodyNode) {
                let tempDefs = this.cloneDefs(currentDefs);
                if (bodyNode.type === 'Block') {
                    this.traverseBlock(bodyNode, tempDefs, astToCfgMap);
                } else {
                    this.traverseStatement(bodyNode, tempDefs, astToCfgMap);
                }
                // Save definitions that occurred inside the loop body
                for (const [varName, defIds] of Object.entries(tempDefs)) {
                    const originalIds = currentDefs[varName] || [];
                    // Find new ones
                    const newDefs = defIds.filter(id => !originalIds.includes(id));
                    if (newDefs.length > 0) {
                        loopBodyDefs[varName] = newDefs;
                    }
                }
            }

            // Pass 2: Actually process uses inside condition and loop body,
            // incorporating definitions from both before the loop AND inside the loop body.
            const mergedDefs = this.cloneDefs(currentDefs);
            for (const [varName, defIds] of Object.entries(loopBodyDefs)) {
                if (!mergedDefs[varName]) mergedDefs[varName] = [];
                mergedDefs[varName] = [...new Set([...mergedDefs[varName], ...defIds])];
            }

            // Condition uses
            if (condNode && cfgNodeId) {
                const uses = this.getUses(condNode);
                uses.forEach(varName => {
                    const defNodeIds = mergedDefs[varName] || [];
                    defNodeIds.forEach(defId => {
                        this.addEdge(defId, cfgNodeId, varName);
                    });
                });
            }

            // Traverse loop body with the merged definitions
            if (bodyNode) {
                if (bodyNode.type === 'Block') {
                    this.traverseBlock(bodyNode, mergedDefs, astToCfgMap);
                } else {
                    this.traverseStatement(bodyNode, mergedDefs, astToCfgMap);
                }
            }

            // After loop exit, the active definitions could be either from before the loop (if body never executed)
            // or from the loop body body.
            this.mergeDefs(currentDefs, currentDefs, mergedDefs);
            return;
        }

        // Simple Statement (VarDecl, AssignExpr, CallExpr, ReturnStmt)
        const cfgNodeId = astToCfgMap[stmtNode.id];
        if (!cfgNodeId) return;

        // 1. Process uses first (uses get their values from prior definitions)
        const uses = this.getUses(stmtNode);
        uses.forEach(varName => {
            const defNodeIds = currentDefs[varName] || [];
            defNodeIds.forEach(defId => {
                this.addEdge(defId, cfgNodeId, varName);
            });
        });

        // 2. Process definitions (defines override prior definitions)
        const defs = this.getDefs(stmtNode);
        defs.forEach(varName => {
            currentDefs[varName] = [cfgNodeId];
        });
    }

    // Identify variable usages in a statement/expression subtree
    getUses(node) {
        const uses = [];
        
        function visit(n) {
            if (!n) return;
            
            if (n.type === 'Identifier') {
                uses.push(n.name);
            } else if (n.type === 'VarDecl') {
                // In "int x = y + 1", y is used, but x is NOT.
                // The initializer is child 0.
                if (n.children[0]) visit(n.children[0]);
            } else if (n.type === 'AssignExpr') {
                // In "x = y + 1", y is used, but x is NOT.
                // The expression value is child 1.
                if (n.children[1]) visit(n.children[1]);
            } else {
                // Recurse children
                if (n.children) {
                    n.children.forEach(child => visit(child));
                }
            }
        }
        
        visit(node);
        return [...new Set(uses)]; // Unique uses
    }

    // Identify variable definitions in a statement
    getDefs(node) {
        if (!node) return [];
        if (node.type === 'VarDecl' || node.type === 'AssignExpr') {
            return [node.name];
        }
        return [];
    }

    addEdge(sourceId, targetId, varName) {
        // Prevent duplicate edges
        const duplicate = this.edges.find(
            e => e.source === sourceId && e.target === targetId && e.label === varName
        );
        if (!duplicate) {
            this.edges.push({
                source: sourceId,
                target: targetId,
                label: varName,
                type: 'DFG'
            });
        }
    }

    cloneDefs(defs) {
        const copy = {};
        for (const [varName, ids] of Object.entries(defs)) {
            copy[varName] = [...ids];
        }
        return copy;
    }

    mergeDefs(target, branchA, branchB) {
        // Union of both branches
        const keys = new Set([...Object.keys(branchA), ...Object.keys(branchB)]);
        keys.forEach(key => {
            const idsA = branchA[key] || [];
            const idsB = branchB[key] || [];
            target[key] = [...new Set([...idsA, ...idsB])];
        });
    }
}

// Convert DFG nodes & edges to Cytoscape elements
function dfgToCytoscape(dfg) {
    const elements = [];
    
    dfg.nodes.forEach(node => {
        elements.push({
            data: {
                id: node.id,
                label: node.label,
                type: node.type,
                astNodeId: node.astNodeId,
                line: node.line
            }
        });
    });

    dfg.edges.forEach((edge, index) => {
        elements.push({
            data: {
                id: `dfg-edge-${index}`,
                source: edge.source,
                target: edge.target,
                label: edge.label,
                type: 'DFG'
            }
        });
    });

    return elements;
}

window.DFGBuilder = DFGBuilder;
window.dfgToCytoscape = dfgToCytoscape;
