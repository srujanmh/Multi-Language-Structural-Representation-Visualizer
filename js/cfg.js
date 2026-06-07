/**
 * C-Viz Control Flow Graph (CFG) Generator
 */

class CFGBuilder {
    constructor(ast) {
        this.ast = ast;
        this.nodes = [];
        this.edges = [];
        this.nodeId = 0;
        this.exitNodeId = null;
    }

    nextNodeId(prefix = 'cfg_') {
        return `${prefix}${this.nodeId++}`;
    }

    build() {
        this.nodes = [];
        this.edges = [];
        this.nodeId = 0;

        // Traverse AST to find functions. Build CFG per function.
        if (this.ast && this.ast.type === 'Program') {
            this.ast.children.forEach(child => {
                if (child.type === 'FunctionDecl') {
                    this.buildForFunction(child);
                }
            });
        }
        return { nodes: this.nodes, edges: this.edges };
    }

    buildForFunction(funcNode) {
        // Find parameter node and block node
        const paramsNode = funcNode.children.find(c => c.type === 'Params');
        const blockNode = funcNode.children.find(c => c.type === 'Block');

        if (!blockNode) return;

        // Create Entry and Exit
        const entryId = this.nextNodeId('cfg_entry_');
        const exitId = this.nextNodeId('cfg_exit_');
        this.exitNodeId = exitId;

        this.nodes.push({
            id: entryId,
            label: `START: ${funcNode.name}()`,
            type: 'Entry',
            astNodeId: funcNode.id,
            line: funcNode.line
        });

        this.nodes.push({
            id: exitId,
            label: `END: ${funcNode.name}()`,
            type: 'Exit',
            astNodeId: funcNode.id,
            line: funcNode.line
        });

        // Current pointer in CFG construction
        let currentNodes = [entryId];

        // Traverse block contents
        currentNodes = this.traverseBlock(blockNode, currentNodes);

        // Connect remaining dangling nodes to Exit
        currentNodes.forEach(nodeId => {
            if (nodeId !== exitId) {
                let edgeLabel = '';
                if (nodeId.startsWith('cfg_loop_')) {
                    edgeLabel = 'False';
                }
                this.edges.push({
                    source: nodeId,
                    target: exitId,
                    label: edgeLabel,
                    type: 'CFG'
                });
            }
        });
    }

    traverseBlock(blockNode, currentNodes) {
        let current = currentNodes;

        for (let i = 0; i < blockNode.children.length; i++) {
            const child = blockNode.children[i];
            current = this.traverseStatement(child, current);
            if (current.length === 0) {
                // Dead code or returned, stop processing statements in this block
                break;
            }
        }

        return current;
    }

    traverseStatement(stmtNode, currentNodes) {
        if (currentNodes.length === 0) return [];

        if (stmtNode.type === 'IfStmt') {
            return this.buildIfCFG(stmtNode, currentNodes);
        }

        if (stmtNode.type === 'WhileStmt') {
            return this.buildWhileCFG(stmtNode, currentNodes);
        }

        if (stmtNode.type === 'ReturnStmt') {
            // Create return node
            const retId = this.nextNodeId('cfg_ret_');
            this.nodes.push({
                id: retId,
                label: `return ${stmtNode.children[0] ? stmtNode.children[0].label : ''}`,
                type: 'Return',
                astNodeId: stmtNode.id,
                line: stmtNode.line
            });

            // Connect current to return
            currentNodes.forEach(c => {
                let edgeLabel = '';
                if (c.startsWith('cfg_loop_')) {
                    edgeLabel = 'False';
                }
                this.edges.push({
                    source: c,
                    target: retId,
                    label: edgeLabel,
                    type: 'CFG'
                });
            });

            // Connect return directly to Exit
            this.edges.push({
                source: retId,
                target: this.exitNodeId,
                label: '',
                type: 'CFG'
            });

            // No outgoing current nodes since execution ends
            return [];
        }

        // Simple Statement (VarDecl, AssignExpr, CallExpr, etc.)
        const stmtId = this.nextNodeId('cfg_stmt_');
        let label = stmtNode.label;
        if (stmtNode.type === 'VarDecl') {
            label = stmtNode.label;
        } else if (stmtNode.type === 'AssignExpr') {
            label = `${stmtNode.name} = ${stmtNode.children[1] ? stmtNode.children[1].label : ''}`;
        } else if (stmtNode.type === 'CallExpr') {
            label = stmtNode.label;
        }

        this.nodes.push({
            id: stmtId,
            label: label,
            type: 'Statement',
            astNodeId: stmtNode.id,
            line: stmtNode.line
        });

        currentNodes.forEach(c => {
            let edgeLabel = '';
            if (c.startsWith('cfg_loop_')) {
                edgeLabel = 'False';
            }
            this.edges.push({
                source: c,
                target: stmtId,
                label: edgeLabel,
                type: 'CFG'
            });
        });

        return [stmtId];
    }

    buildIfCFG(ifNode, currentNodes) {
        const condNode = ifNode.children[0];
        const thenNode = ifNode.children[1];
        const elseNode = ifNode.children[2]; // Might be undefined

        // 1. Condition Decision Node
        const decId = this.nextNodeId('cfg_dec_');
        this.nodes.push({
            id: decId,
            label: `If: ${condNode ? this.getExpressionLabel(condNode) : '?' }`,
            type: 'Decision',
            astNodeId: ifNode.id,
            line: ifNode.line
        });

        // Connect incoming to decision node
        currentNodes.forEach(c => {
            let edgeLabel = '';
            if (c.startsWith('cfg_loop_')) {
                edgeLabel = 'False';
            }
            this.edges.push({
                source: c,
                target: decId,
                label: edgeLabel,
                type: 'CFG'
            });
        });

        // 2. Then Branch
        let thenOuts = [];
        if (thenNode) {
            let initialThen = [decId];
            // We need to label the edge from condition to loop body/branch
            const tempEdgeIndex = this.edges.length;
            
            if (thenNode.type === 'Block') {
                thenOuts = this.traverseBlock(thenNode, initialThen);
            } else {
                thenOuts = this.traverseStatement(thenNode, initialThen);
            }

            // Adjust first edge of then block to have label 'True'
            this.labelOutgoingEdge(decId, 'True');
        }

        // 3. Else Branch
        let elseOuts = [];
        if (elseNode) {
            let initialElse = [decId];
            if (elseNode.type === 'Block') {
                elseOuts = this.traverseBlock(elseNode, initialElse);
            } else {
                elseOuts = this.traverseStatement(elseNode, initialElse);
            }
            this.labelOutgoingEdge(decId, 'False', elseOuts);
        } else {
            // If no else block, the False branch goes directly to the merge point
            elseOuts = [decId];
        }

        // Combine outgoing nodes
        const mergeNodes = [...thenOuts, ...elseOuts];
        
        // Create a merge point in CFG if there are branches merging
        if (mergeNodes.length > 1) {
            const mergeId = this.nextNodeId('cfg_merge_');
            this.nodes.push({
                id: mergeId,
                label: 'Join',
                type: 'Merge',
                astNodeId: ifNode.id,
                line: ifNode.line
            });

            mergeNodes.forEach(m => {
                this.edges.push({
                    source: m,
                    target: mergeId,
                    label: '',
                    type: 'CFG'
                });
            });

            // Adjust any false edge that went from decision straight to merge
            const directFalseEdge = this.edges.find(e => e.source === decId && e.target === mergeId);
            if (directFalseEdge) {
                directFalseEdge.label = 'False';
            }

            return [mergeId];
        }

        return mergeNodes;
    }

    buildWhileCFG(whileNode, currentNodes) {
        const condNode = whileNode.children[0];
        const bodyNode = whileNode.children[1];

        // 1. Loop Header / Decision Node
        const loopHeadId = this.nextNodeId('cfg_loop_');
        this.nodes.push({
            id: loopHeadId,
            label: `While: ${condNode ? this.getExpressionLabel(condNode) : '?' }`,
            type: 'Decision',
            astNodeId: whileNode.id,
            line: whileNode.line
        });

        // Connect current to loop header
        currentNodes.forEach(c => {
            let edgeLabel = '';
            if (c.startsWith('cfg_loop_')) {
                edgeLabel = 'False';
            }
            this.edges.push({
                source: c,
                target: loopHeadId,
                label: edgeLabel,
                type: 'CFG'
            });
        });

        // 2. Loop Body
        let bodyOuts = [];
        if (bodyNode) {
            let initialBody = [loopHeadId];
            if (bodyNode.type === 'Block') {
                bodyOuts = this.traverseBlock(bodyNode, initialBody);
            } else {
                bodyOuts = this.traverseStatement(bodyNode, initialBody);
            }
            this.labelOutgoingEdge(loopHeadId, 'True');

            // Connect body outputs back to loop header
            bodyOuts.forEach(b => {
                this.edges.push({
                    source: b,
                    target: loopHeadId,
                    label: '',
                    type: 'CFG'
                });
            });
        }

        // Loop header goes to exit with label 'False'
        // The outgoing current node after loop is just the loop header itself
        // with the edge to the subsequent statement labeled 'False'
        
        // To make Cytoscape display it nicely, we return [loopHeadId] so the next statement
        // connects from the loop header. We will tag that edge as 'False'.
        
        return [loopHeadId];
    }

    // Helper to label the first edge originating from a node (e.g. decision node)
    labelOutgoingEdge(sourceId, labelText, branchOuts = []) {
        // Find the edge created during branch traversal that starts at sourceId
        // We look for the most recently added edge with source === sourceId
        const edges = this.edges.filter(e => e.source === sourceId);
        if (edges.length > 0) {
            if (labelText === 'False' && branchOuts.length > 0) {
                // If it's a False edge, and we had an else block, we find the edge that
                // links the sourceId to the start of the else block.
                // It should be the latest edge starting at sourceId.
                const lastEdge = edges[edges.length - 1];
                lastEdge.label = 'False';
            } else {
                // If it's True, it was the first edge created when traversing the then/body block
                const firstEdge = edges[0];
                firstEdge.label = labelText;
            }
        }
    }

    getExpressionLabel(node) {
        if (!node) return '';
        if (node.type === 'Literal' || node.type === 'Identifier') {
            return node.label;
        }
        if (node.type === 'BinaryExpr') {
            const left = this.getExpressionLabel(node.children[0]);
            const right = this.getExpressionLabel(node.children[1]);
            return `${left} ${node.label} ${right}`;
        }
        return node.label;
    }
}

// Convert CFG nodes & edges to Cytoscape elements
function cfgToCytoscape(cfg) {
    const elements = [];
    
    cfg.nodes.forEach(node => {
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

    cfg.edges.forEach((edge, index) => {
        elements.push({
            data: {
                id: `cfg-edge-${index}`,
                source: edge.source,
                target: edge.target,
                label: edge.label,
                type: 'CFG'
            }
        });
    });

    return elements;
}

window.CFGBuilder = CFGBuilder;
window.cfgToCytoscape = cfgToCytoscape;
