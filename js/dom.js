/**
 * C-Viz Dominator Tree (DOM) Generator
 */

class DOMBuilder {
    constructor(cfg) {
        this.cfg = cfg;
        this.nodes = cfg.nodes;
        this.edges = [];
    }

    build() {
        const nodes = this.nodes;
        const cfgEdges = this.cfg.edges;
        
        if (nodes.length === 0) return { nodes: [], edges: [] };

        // Find entry node
        const entryNode = nodes.find(n => n.type === 'Entry') || nodes[0];
        const entryId = entryNode.id;

        // Initialize dominators map
        const dom = {};
        nodes.forEach(node => {
            if (node.id === entryId) {
                dom[node.id] = new Set([entryId]);
            } else {
                dom[node.id] = new Set(nodes.map(n => n.id));
            }
        });

        // Helper to get predecessors in CFG
        const getPreds = (nodeId) => {
            return cfgEdges.filter(e => e.target === nodeId).map(e => e.source);
        };

        // Iterative algorithm for dominators
        let changed = true;
        let iterations = 0;
        const maxIterations = 1000; // safety limit

        while (changed && iterations < maxIterations) {
            changed = false;
            iterations++;
            
            nodes.forEach(node => {
                if (node.id === entryId) return;

                const preds = getPreds(node.id);
                let intersection = new Set();
                
                if (preds.length > 0) {
                    // Start intersection with dominators of first predecessor
                    const firstPredDom = dom[preds[0]];
                    if (firstPredDom) {
                        firstPredDom.forEach(id => intersection.add(id));
                    }

                    // Intersect with remaining predecessors
                    for (let i = 1; i < preds.length; i++) {
                        const predDom = dom[preds[i]];
                        if (predDom) {
                            intersection = new Set([...intersection].filter(id => predDom.has(id)));
                        }
                    }
                }

                // Add self to dominators
                intersection.add(node.id);

                // Check if changed
                const currentDom = dom[node.id];
                if (intersection.size !== currentDom.size || ![...intersection].every(id => currentDom.has(id))) {
                    dom[node.id] = intersection;
                    changed = true;
                }
            });
        }

        // Find strict dominators: sdom(n) = dom(n) - {n}
        const sdom = {};
        nodes.forEach(node => {
            const strict = new Set(dom[node.id]);
            strict.delete(node.id);
            sdom[node.id] = strict;
        });

        // Find immediate dominators (idom):
        // idom(n) = strict dominator of n with the largest dominator set size
        const idom = {};
        nodes.forEach(node => {
            if (node.id === entryId) return;

            const strict = [...sdom[node.id]];
            if (strict.length === 0) {
                idom[node.id] = entryId;
                return;
            }

            let maxDomSize = -1;
            let immediate = null;
            strict.forEach(d => {
                const size = dom[d].size;
                if (size > maxDomSize) {
                    maxDomSize = size;
                    immediate = d;
                }
            });

            idom[node.id] = immediate || entryId;
        });

        // Build edges for the Dominator Tree
        this.edges = [];
        Object.entries(idom).forEach(([nodeId, parentId]) => {
            this.edges.push({
                source: parentId,
                target: nodeId,
                type: 'DOM'
            });
        });

        return {
            nodes: this.nodes,
            edges: this.edges
        };
    }
}

// Convert Dominator Tree to Cytoscape elements
function domToCytoscape(domData) {
    const elements = [];
    
    domData.nodes.forEach(node => {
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

    domData.edges.forEach((edge, index) => {
        elements.push({
            data: {
                id: `dom-edge-${index}`,
                source: edge.source,
                target: edge.target,
                type: 'DOM'
            }
        });
    });

    return elements;
}

window.DOMBuilder = DOMBuilder;
window.domToCytoscape = domToCytoscape;
