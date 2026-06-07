/**
 * C-Viz Graph Visualizer using Cytoscape.js
 */

class GraphVisualizer {
    constructor(containerIdOrElement) {
        if (typeof containerIdOrElement === 'string') {
            this.container = document.getElementById(containerIdOrElement);
        } else {
            this.container = containerIdOrElement;
        }
        this.cy = null;
        this.currentTab = 'tokens';
        this.setupZoomHandler();
    }

    render(elements, tabName) {
        this.currentTab = tabName;

        if (this.cy) {
            this.cy.destroy();
        }

        // Define beautiful Cytoscape stylesheet
        const stylesheet = [
            // General node styling
            {
                selector: 'node',
                style: {
                    'label': 'data(label)',
                    'color': '#f1f3f9',
                    'font-family': 'Inter',
                    'font-size': '11px',
                    'font-weight': '500',
                    'text-valign': 'center',
                    'text-halign': 'center',
                    'background-color': '#141625',
                    'border-width': '2px',
                    'border-color': '#475569',
                    'shape': 'round-rectangle',
                    'width': 'mapData(label.length, 0, 30, 60, 150)',
                    'height': '36px',
                    'padding': '8px',
                    'transition-property': 'background-color, border-color',
                    'transition-duration': '0.3s'
                }
            },
            
            // --- AST Node Types ---
            {
                selector: 'node[type="Program"]',
                style: {
                    'background-color': 'rgba(112, 0, 255, 0.25)',
                    'border-color': '#7000ff',
                    'shape': 'ellipse',
                    'width': '100px',
                    'height': '50px'
                }
            },
            {
                selector: 'node[type="FunctionDecl"]',
                style: {
                    'background-color': 'rgba(112, 0, 255, 0.2)',
                    'border-color': '#a78bfa',
                    'shape': 'round-rectangle',
                    'font-weight': '600'
                }
            },
            {
                selector: 'node[type="Params"], node[type="Param"]',
                style: {
                    'background-color': 'rgba(244, 63, 94, 0.15)',
                    'border-color': '#f43f5e'
                }
            },
            {
                selector: 'node[type="Block"]',
                style: {
                    'background-color': '#1e293b',
                    'border-color': '#64748b',
                    'width': '60px',
                    'height': '30px'
                }
            },
            {
                selector: 'node[type="VarDecl"], node[type="AssignExpr"]',
                style: {
                    'background-color': 'rgba(6, 182, 212, 0.15)',
                    'border-color': '#06b6d4'
                }
            },
            {
                selector: 'node[type="IfStmt"], node[type="WhileStmt"]',
                style: {
                    'background-color': 'rgba(234, 179, 8, 0.15)',
                    'border-color': '#eab308'
                }
            },
            {
                selector: 'node[type="ReturnStmt"]',
                style: {
                    'background-color': 'rgba(239, 68, 68, 0.15)',
                    'border-color': '#ef4444'
                }
            },
            {
                selector: 'node[type="BinaryExpr"]',
                style: {
                    'background-color': 'rgba(139, 92, 246, 0.15)',
                    'border-color': '#8b5cf6',
                    'shape': 'ellipse',
                    'width': '40px',
                    'height': '40px'
                }
            },
            {
                selector: 'node[type="Identifier"]',
                style: {
                    'background-color': 'rgba(6, 182, 212, 0.08)',
                    'border-color': '#22d3ee',
                    'shape': 'round-tag',
                    'width': '55px',
                    'height': '28px'
                }
            },
            {
                selector: 'node[type="Literal"]',
                style: {
                    'background-color': 'rgba(34, 197, 94, 0.1)',
                    'border-color': '#22c55e',
                    'shape': 'round-rectangle',
                    'width': '50px',
                    'height': '28px'
                }
            },

            // --- CFG/DFG Node Types ---
            {
                selector: 'node[type="Entry"]',
                style: {
                    'background-color': 'rgba(34, 197, 94, 0.25)',
                    'border-color': '#22c55e',
                    'shape': 'ellipse',
                    'width': '80px',
                    'height': '80px',
                    'font-weight': 'bold'
                }
            },
            {
                selector: 'node[type="Exit"]',
                style: {
                    'background-color': 'rgba(239, 68, 68, 0.25)',
                    'border-color': '#ef4444',
                    'shape': 'ellipse',
                    'width': '80px',
                    'height': '80px',
                    'font-weight': 'bold'
                }
            },
            {
                selector: 'node[type="Decision"]',
                style: {
                    'background-color': 'rgba(234, 179, 8, 0.2)',
                    'border-color': '#eab308',
                    'shape': 'diamond',
                    'width': '90px',
                    'height': '90px',
                    'padding': '12px'
                }
            },
            {
                selector: 'node[type="Statement"]',
                style: {
                    'background-color': 'rgba(6, 182, 212, 0.15)',
                    'border-color': '#06b6d4',
                    'shape': 'round-rectangle'
                }
            },
            {
                selector: 'node[type="Return"]',
                style: {
                    'background-color': 'rgba(239, 68, 68, 0.2)',
                    'border-color': '#ef4444',
                    'shape': 'round-rectangle'
                }
            },
            {
                selector: 'node[type="Merge"]',
                style: {
                    'background-color': '#334155',
                    'border-color': '#475569',
                    'shape': 'ellipse',
                    'width': '40px',
                    'height': '40px'
                }
            },

            // --- Edge Stylings ---
            {
                selector: 'edge',
                style: {
                    'curve-style': 'bezier',
                    'control-point-step-size': '30px',
                    'line-color': '#475569',
                    'width': 1.5,
                    'target-arrow-shape': 'none',
                    'font-family': 'JetBrains Mono',
                    'font-size': '9px',
                    'color': '#8e95ad',
                    'text-background-color': '#0a0b10',
                    'text-background-opacity': 0.85,
                    'text-background-padding': '2px',
                    'text-background-shape': 'round-rectangle',
                    'text-rotation': 'autorotate'
                }
            },
            {
                selector: 'edge[label]',
                style: {
                    'label': 'data(label)'
                }
            },
            {
                selector: 'edge[type="AST"]',
                style: {
                    'line-color': 'rgba(255, 255, 255, 0.15)',
                    'width': 1.2,
                    'target-arrow-shape': 'none'
                }
            },
            {
                selector: 'edge[type="CFG"]',
                style: {
                    'line-color': '#06b6d4',
                    'width': 2,
                    'target-arrow-shape': 'triangle',
                    'target-arrow-color': '#06b6d4',
                    'arrow-scale': 1
                }
            },
            {
                selector: 'edge[type="DFG"]',
                style: {
                    'line-color': '#ff007f',
                    'width': 2,
                    'line-style': 'dashed',
                    'target-arrow-shape': 'chevron',
                    'target-arrow-color': '#ff007f',
                    'arrow-scale': 0.8,
                    'color': '#ff007f'
                }
            },
            {
                selector: 'edge[type="DOM"]',
                style: {
                    'line-color': '#ff9d00',
                    'width': 2,
                    'target-arrow-shape': 'triangle',
                    'target-arrow-color': '#ff9d00',
                    'arrow-scale': 1
                }
            },

            // Interactivity & Node Highlighting
            {
                selector: 'node:selected',
                style: {
                    'border-color': '#00f0ff',
                    'border-width': '3px',
                    'background-color': '#1e293b'
                }
            },
            {
                selector: 'node.highlighted',
                style: {
                    'border-color': '#00f0ff',
                    'border-width': '4px'
                }
            }
        ];

        // Layout settings
        // AST layout: standard Top-to-Bottom tree
        // CFG layout: Dagre directed flow
        // DFG layout: Dagre directed flow
        // CPG layout: Dagre hierarchical tree structure with bezier overlays
        this.layoutConfig = {
            name: 'dagre',
            rankDir: 'TB',
            nodeSep: tabName === 'ast' ? 25 : (tabName === 'cpg' ? 30 : 35),
            rankSep: tabName === 'ast' ? 35 : (tabName === 'cpg' ? 45 : 50),
            edgeSep: 10,
            fit: true,
            padding: 15,
            animate: false
        };

        // Initialize Cytoscape instance
        this.cy = cytoscape({
            container: this.container,
            elements: elements,
            style: stylesheet,
            layout: this.layoutConfig,
            userZoomingEnabled: false, // Handled customly in setupZoomHandler to prevent page scrolling interference
            userPanningEnabled: true,
            boxSelectionEnabled: false
        });

        this.setupEventHandlers();
        this.updateLegend(tabName);

        // Fit fix for dynamic grids/tabs
        setTimeout(() => {
            if (this.cy) {
                this.cy.resize();
                // Rerun layout once width is established by CSS flex/grid
                this.cy.layout(this.layoutConfig).run();
                this.cy.fit();
                // Add a slight zoom padding
                this.cy.zoom(this.cy.zoom() * 0.95);
            }
        }, 120);
    }

    setupZoomHandler() {
        if (!this.container) return;

        // Make sure the container has relative positioning so the controls are placed correctly
        if (window.getComputedStyle(this.container).position === 'static') {
            this.container.style.position = 'relative';
        }

        // 1. Setup floating zoom control buttons
        let zoomControls = this.container.querySelector('.graph-zoom-controls');
        if (!zoomControls) {
            zoomControls = document.createElement('div');
            zoomControls.className = 'graph-zoom-controls';
            zoomControls.innerHTML = `
                <button class="zoom-btn zoom-in-btn" title="Zoom In"><i class="fa-solid fa-plus"></i></button>
                <button class="zoom-btn zoom-out-btn" title="Zoom Out"><i class="fa-solid fa-minus"></i></button>
                <button class="zoom-btn zoom-fit-btn" title="Zoom to Fit"><i class="fa-solid fa-expand"></i></button>
                <button class="zoom-btn export-png-btn" title="Export to PNG"><i class="fa-solid fa-file-image"></i></button>
                <button class="zoom-btn export-pdf-btn" title="Export to PDF"><i class="fa-solid fa-file-pdf"></i></button>
            `;
            this.container.appendChild(zoomControls);
            
            // Wire up button click event handlers
            zoomControls.querySelector('.zoom-in-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.cy) {
                    const currentZoom = this.cy.zoom();
                    const newZoom = Math.min(currentZoom * 1.15, 5.0);
                    this.cy.zoom({
                        level: newZoom,
                        renderedPosition: { x: this.cy.width() / 2, y: this.cy.height() / 2 }
                    });
                }
            });
            
            zoomControls.querySelector('.zoom-out-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                if (this.cy) {
                    const currentZoom = this.cy.zoom();
                    const newZoom = Math.max(currentZoom / 1.15, 0.1);
                    this.cy.zoom({
                        level: newZoom,
                        renderedPosition: { x: this.cy.width() / 2, y: this.cy.height() / 2 }
                    });
                }
            });
            
            zoomControls.querySelector('.zoom-fit-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                this.zoomFit();
            });

            zoomControls.querySelector('.export-png-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                const filename = `${this.currentTab || 'graph'}_visualization.png`;
                this.exportPNG(filename);
            });

            zoomControls.querySelector('.export-pdf-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                const filename = `${this.currentTab || 'graph'}_visualization.pdf`;
                this.exportPDF(filename);
            });
        } else {
            zoomControls.style.display = 'flex';
        }

        // 2. Setup wheel event listener for gentle scroll-to-zoom on hover (no Ctrl key required)
        this.container.addEventListener('wheel', (e) => {
            // Prevent page scroll when hovering over the graph to avoid scroll conflicts
            e.preventDefault();
            
            if (this.cy) {
                const currentZoom = this.cy.zoom();
                // Extremely gentle zoom step: 1.015 for scroll up (zoom in), 0.985 for scroll down (zoom out)
                const zoomFactor = e.deltaY < 0 ? 1.015 : 0.985;
                const newZoom = currentZoom * zoomFactor;
                
                // Limit zoom level to reasonable boundaries
                if (newZoom >= 0.1 && newZoom <= 5.0) {
                    const rect = this.container.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    this.cy.zoom({
                        level: newZoom,
                        renderedPosition: { x: x, y: y }
                    });
                }
            }
        }, { passive: false });
    }

    setupEventHandlers() {
        const tooltip = document.getElementById('info-tooltip');

        this.cy.on('mouseover', 'node', (evt) => {
            const node = evt.target;
            const data = node.data();
            
            // Highlight matching editor line if available
            if (data.line && window.editor) {
                window.editor.setCursor({ line: data.line - 1, ch: 0 });
                // We can also add a temporary line highlight in CodeMirror if we want!
            }

            // Show details tooltip
            let tooltipContent = `
                <div style="font-weight: 600; color: #00f0ff; margin-bottom: 4px;">${data.type}</div>
                <div style="color: #f1f3f9; font-family: monospace;">${data.label}</div>
                ${data.line ? `<div style="color: #8e95ad; font-size: 10px; margin-top: 4px;">Line: ${data.line}</div>` : ''}
            `;
            
            tooltip.innerHTML = tooltipContent;
            tooltip.classList.remove('hidden');

            // Position tooltip
            const renderedPos = node.renderedPosition();
            const containerRect = this.container.getBoundingClientRect();
            tooltip.style.left = `${containerRect.left + renderedPos.x + 15}px`;
            tooltip.style.top = `${containerRect.top + renderedPos.y - 15}px`;
        });

        this.cy.on('mouseout', 'node', () => {
            tooltip.classList.add('hidden');
        });

        this.cy.on('mousemove', 'node', (evt) => {
            const node = evt.target;
            const renderedPos = node.renderedPosition();
            const containerRect = this.container.getBoundingClientRect();
            tooltip.style.left = `${containerRect.left + renderedPos.x + 15}px`;
            tooltip.style.top = `${containerRect.top + renderedPos.y - 15}px`;
        });
    }

    zoomFit() {
        if (this.cy) {
            this.cy.fit();
            this.cy.animate({
                zoom: this.cy.zoom() * 0.9,
                center: this.cy.nodes().boundingBox()
            }, { duration: 300 });
        }
    }

    updateLegend(tabName) {
        const legend = document.getElementById(`legend-${tabName}`) || document.getElementById('graph-legend');
        if (!legend) return;
        legend.innerHTML = '';

        if (tabName === 'tokens') return;

        const legends = {
            ast: [
                { color: 'rgba(112, 0, 255, 0.5)', type: 'node', label: 'Program/Function Root' },
                { color: 'rgba(6, 182, 212, 0.4)', type: 'node', label: 'Variable/Assignment' },
                { color: 'rgba(234, 179, 8, 0.4)', type: 'node', label: 'Conditional/Loop' },
                { color: 'rgba(34, 197, 94, 0.4)', type: 'node', label: 'Literal' },
                { color: 'rgba(255, 255, 255, 0.25)', type: 'line', label: 'AST Edge (Syntax Structure)' }
            ],
            cfg: [
                { color: '#22c55e', type: 'node', label: 'START (Entry)' },
                { color: '#ef4444', type: 'node', label: 'END (Exit)' },
                { color: '#eab308', type: 'node', label: 'If / While Condition' },
                { color: '#06b6d4', type: 'node', label: 'Statement / Block' },
                { color: '#06b6d4', type: 'line', label: 'CFG Edge (Execution Path)' }
            ],
            dfg: [
                { color: '#06b6d4', type: 'node', label: 'Code Node (Statement)' },
                { color: '#ff007f', type: 'line', label: 'DFG Edge (Data Dependency)' }
            ],
            cpg: [
                { color: 'rgba(112, 0, 255, 0.5)', type: 'node', label: 'AST Node' },
                { color: 'rgba(255, 255, 255, 0.25)', type: 'line', label: 'AST Relation' },
                { color: '#06b6d4', type: 'line', label: 'CFG Relation' },
                { color: '#ff007f', type: 'line', label: 'DFG Relation' }
            ],
            dom: [
                { color: '#22c55e', type: 'node', label: 'START (Entry)' },
                { color: '#ef4444', type: 'node', label: 'END (Exit)' },
                { color: '#eab308', type: 'node', label: 'If / While Condition' },
                { color: '#06b6d4', type: 'node', label: 'Statement / Block' },
                { color: '#ff9d00', type: 'line', label: 'DOM Edge (Immediate Dominance)' }
            ]
        };

        const currentLegend = legends[tabName] || [];
        currentLegend.forEach(item => {
            const legendItem = document.createElement('div');
            legendItem.className = 'legend-item';

            if (item.type === 'node') {
                const box = document.createElement('div');
                box.className = 'legend-color';
                box.style.backgroundColor = item.color;
                box.style.border = `1.5px solid ${item.color.replace('rgba', 'rgb').replace(', 0.4', '').replace(', 0.5', '')}`;
                legendItem.appendChild(box);
            } else {
                const line = document.createElement('div');
                line.className = 'legend-line';
                if (item.label.includes('DFG') || item.label.includes('Data')) {
                    line.style.borderTop = `2px dashed ${item.color}`;
                } else {
                    line.style.backgroundColor = item.color;
                }
                legendItem.appendChild(line);
            }

            const text = document.createElement('span');
            text.innerText = item.label;
            legendItem.appendChild(text);

            legend.appendChild(legendItem);
        });
    }

    clear() {
        if (this.cy) {
            this.cy.destroy();
            this.cy = null;
        }
        const legend = document.getElementById(`legend-${this.currentTab}`) || document.getElementById('graph-legend');
        if (legend) legend.innerHTML = '';
        
        const zoomControls = this.container.querySelector('.graph-zoom-controls');
        if (zoomControls) zoomControls.style.display = 'none';
    }

    exportPNG(filename) {
        if (!this.cy) return;
        const pngContent = this.cy.png({
            bg: '#0a0b10',
            full: true,
            scale: 2
        });

        const link = document.createElement('a');
        link.download = filename;
        link.href = pngContent;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    exportPDF(filename) {
        if (!this.cy) return;
        const jpgContent = this.cy.jpg({
            bg: '#0a0b10',
            full: true,
            scale: 1.5,
            quality: 0.8
        });

        const { jsPDF } = window.jspdf;
        const img = new Image();
        img.src = jpgContent;
        img.onload = () => {
            const w = img.width;
            const h = img.height;
            const orientation = w > h ? 'landscape' : 'portrait';

            const pdf = new jsPDF({
                orientation: orientation,
                unit: 'px',
                format: [w, h]
            });

            pdf.addImage(jpgContent, 'JPEG', 0, 0, w, h);
            pdf.save(filename);
        };
    }
}

window.GraphVisualizer = GraphVisualizer;
