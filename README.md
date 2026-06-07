# C-Viz Pro: Multi-Language Code Structural & Semantic Visualizer

C-Viz Pro is a premium, fully client-side web application designed to analyze and visualize the grammatical structure, execution pathways, data lifetimes, dominance relationships, and unified semantic properties of source code across multiple languages (**C, C++, Java, JavaScript, and Python**).

By translating different syntaxes into a unified C-compatible intermediate structure, C-Viz Pro renders complex compiler representations in a gorgeous, interactive, glassmorphic dark-theme dashboard.

---

## ✨ Key Features

* **Multi-Language Normalization:** Parse C, C++, Java, JavaScript, and Python seamlessly into a unified structural representation.
* **Dual Interface Layouts:**
  * **Interactive Tabs Mode:** Standard editor and analysis console on the left, with individual tabs for lexical tables and graph visualizations on the right.
  * **Poster Dashboard Mode:** Simultaneous multi-card grid displaying all analysis data, graphs, tables, and theoretical context side-by-side.
* **Five Structural & Semantic Visualizations:**
  * **AST (Abstract Syntax Tree):** Hierarchical grammar representation of program constructs, statements, and expressions.
  * **CFG (Control Flow Graph):** Models all execution pathways, branching conditions, loops, and entry/exit terminals.
  * **DOM (Dominator Tree):** Dominance relationships derived from the CFG, revealing strict loop headers and code motion boundaries.
  * **DFG (Data Flow Graph):** Tracks data dependencies, mapping value definitions (writes) to their variable references (reads).
  * **CPG (Code Property Graph):** A unified, multi-relational graph overlaying AST, CFG, and DFG relations.
* **Interactive Tokenizer:** Full Lexical Analysis table displaying Index, Lexeme, Token Class (Keywords, Identifiers, Literals, Symbols), Line, and Column coordinates with search filtering.
* **Smart File Uploading:** Drag-and-drop or click to import source files. The app automatically detects the language (via extensions like `.py`, `.java`, `.js`, `.cpp`, `.c`) and reconfigures CodeMirror syntax highlighting, modes, and triggers analysis.
* **Enlarged Floating Controls:** Float-over zoom (`+`, `-`, `Fit`) and export controls with accessibility scaling and styling.
* **High-Resolution Exports:** Download individual canvas drawings as high-res PNG images or PDF documents.
* **Compressed Multi-Page PDF Report:** Re-architected report generator compiles an **11-page analysis document** featuring:
  * Neon-themed Cover Page with analysis metadata metrics.
  * Monospace-wrapped full source code listing with line numbers.
  * Complete, non-truncated Lexer Token directory (color-coded).
  * Complete CFG Node descriptions directory.
  * Full-page high-resolution graphs for AST, CFG, DOM, DFG, and CPG.
  * Automata theory connections (DFA, CFG, PDA, FA) and compiler takeaways.
  * *File size is heavily optimized using native JPEG stream embedding (<2MB total size).*

---

## 🛠️ Technology Stack

* **Structure & Presentation:** Semantic HTML5 and Vanilla CSS3 featuring custom HSL colors, CSS flex/grid, glassmorphic panels, and backdrop blurs.
* **Code Editor:** CodeMirror 5 (with mode bundles for JavaScript, Python, and C/C++/Java).
* **Graph Engine:** Cytoscape.js (with Dagre directed acyclic graph layout engine support).
* **PDF Exporter:** jsPDF (client-side PDF document generation).
* **Icons & Fonts:** FontAwesome 6, Google Fonts (Inter & JetBrains Mono).

---

## 📚 Theoretical Context (Automata & Compilers)

C-Viz Pro acts as an educational and engineering bridge to compiler-level semantics:
* **Lexical Scanner & DFA:** Uses regular expressions and Deterministic Finite Automata to tokenize code streams.
* **Context-Free Grammars (CFG) & PDA:** Syntax is parsed using CFG rules supported by Pushdown Automata stacks to build ASTs.
* **Dominator Trees & SSA:** Derives dominance trees using iterative data-flow analysis ($Dom(n) = \{n\} \cup \bigcap Dom(p)$), essential for natural loop optimization and Static Single Assignment (SSA) form compiler passes.
* **Multi-Relational Semantics:** Merges syntax (AST) and data flow (DFG) control structures into a Code Property Graph, enabling vulnerability slice querying.

---

## 🚀 How to Run

Since the application is 100% static and client-side, you do not need to install any Node.js dependencies:

1. **Direct Launch:** Double-click `index.html` or double-click `run.bat` (on Windows) to open it directly in your web browser.
2. **Local HTTP Server (Optional):** Serve the directory locally to enable standard network fetch and asset features:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your web browser.
