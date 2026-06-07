/**
 * C-Viz Code Property Graph (CPG) Generator
 */

class CPGBuilder {
    constructor(astElements, cfg, dfg) {
        this.astElements = astElements; // Array of Cytoscape AST elements (contains nodes and edges)
        this.cfg = cfg; // CFG raw data { nodes, edges }
        this.dfg = dfg; // DFG raw data { nodes, edges }
    }

    build() {
        // The CPG contains all AST nodes.
        // We will overlay CFG edges and DFG edges directly onto the corresponding AST nodes.
        const elements = [];

        // 1. Copy all AST nodes and edges
        this.astElements.forEach(elem => {
            // Deep copy to avoid mutating original AST elements
            elements.push({
                data: { ...elem.data }
            });
        });

        // Map CFG Node ID -> AST Node ID
        const cfgToAstMap = {};
        this.cfg.nodes.forEach(n => {
            if (n.astNodeId) {
                cfgToAstMap[n.id] = n.astNodeId;
            }
        });

        // 2. Add CFG edges mapped to AST nodes
        this.cfg.edges.forEach((edge, index) => {
            const astSource = cfgToAstMap[edge.source];
            const astTarget = cfgToAstMap[edge.target];

            // Only add if source and target map to valid AST nodes
            if (astSource && astTarget) {
                elements.push({
                    data: {
                        id: `cpg-cfg-edge-${index}`,
                        source: astSource,
                        target: astTarget,
                        label: edge.label,
                        type: 'CFG' // Tagged as CFG edge for separate coloring/styling
                    }
                });
            }
        });

        // 3. Add DFG edges mapped to AST nodes
        this.dfg.edges.forEach((edge, index) => {
            const astSource = cfgToAstMap[edge.source];
            const astTarget = cfgToAstMap[edge.target];

            // Only add if source and target map to valid AST nodes
            if (astSource && astTarget) {
                elements.push({
                    data: {
                        id: `cpg-dfg-edge-${index}`,
                        source: astSource,
                        target: astTarget,
                        label: edge.label,
                        type: 'DFG' // Tagged as DFG edge for separate coloring/styling
                    }
                });
            }
        });

        return elements;
    }
}

window.CPGBuilder = CPGBuilder;
