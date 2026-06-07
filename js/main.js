/**
 * C-Viz Pro Main Application Entry Point
 * Supports C, C++, Java, JavaScript, and Python
 * Features: Interactive Tabs Mode & Simultaneous Poster Dashboard Mode
 */

// Multi-Language Samples
const samples = {
    c: {
        factorial: `int main() {
    int n = 5;
    int result = 1;
    
    while (n > 1) {
        result = result * n;
        n = n - 1;
    }
    
    if (result > 100) {
        printf(result);
    }
    
    return result;
}`,
        fibonacci: `int main() {
    int limit = 10;
    int first = 0;
    int second = 1;
    int next = 0;
    int count = 2;
    
    while (count < limit) {
        next = first + second;
        first = second;
        second = next;
        count = count + 1;
    }
    
    return next;
}`,
        max_three: `int main() {
    int a = 12;
    int b = 45;
    int c = 18;
    int max = a;
    
    if (b > max) {
        max = b;
    }
    
    if (c > max) {
        max = c;
    }
    
    return max;
}`,
        swap: `int main() {
    int x = 10;
    int y = 20;
    int temp = 0;
    
    temp = x;
    x = y;
    y = temp;
    
    return 0;
}`,
        custom: `// Write your custom C program here
int main() {
    int a = 5;
    int b = 10;
    int sum = a + b;
    return sum;
}`
    },
    cpp: {
        factorial: `#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int result = 1;
    
    while (n > 1) {
        result = result * n;
        n = n - 1;
    }
    
    if (result > 100) {
        cout << result << endl;
    }
    
    return result;
}`,
        fibonacci: `#include <iostream>
using namespace std;

int main() {
    int limit = 10;
    int first = 0;
    int second = 1;
    int next = 0;
    int count = 2;
    
    while (count < limit) {
        next = first + second;
        first = second;
        second = next;
        count = count + 1;
    }
    
    return next;
}`,
        max_three: `#include <iostream>
using namespace std;

int main() {
    int a = 12;
    int b = 45;
    int c = 18;
    int max = a;
    
    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }
    return max;
}`,
        swap: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    int y = 20;
    int temp = 0;
    
    temp = x;
    x = y;
    y = temp;
    
    return 0;
}`,
        custom: `// Write your custom C++ program here
#include <iostream>
int main() {
    int a = 5;
    int b = 10;
    std::cout << a + b;
    return 0;
}`
    },
    java: {
        factorial: `public class Main {
    public static int main() {
        int n = 5;
        int result = 1;
        
        while (n > 1) {
            result = result * n;
            n = n - 1;
        }
        
        if (result > 100) {
            System.out.println(result);
        }
        
        return result;
    }
}`,
        fibonacci: `public class Main {
    public static int main() {
        int limit = 10;
        int first = 0;
        int second = 1;
        int next = 0;
        int count = 2;
        
        while (count < limit) {
            next = first + second;
            first = second;
            second = next;
            count = count + 1;
        }
        
        return next;
    }
}`,
        max_three: `public class Main {
    public static int main() {
        int a = 12;
        int b = 45;
        int c = 18;
        int max = a;
        
        if (b > max) {
            max = b;
        }
        if (c > max) {
            max = c;
        }
        return max;
    }
}`,
        swap: `public class Main {
    public static int main() {
        int x = 10;
        int y = 20;
        int temp = 0;
        
        temp = x;
        x = y;
        y = temp;
        
        return 0;
    }
}`,
        custom: `// Write your custom Java program here
public class Main {
    public static void main() {
        int a = 5;
        int b = 10;
        int sum = a + b;
    }
}`
    },
    javascript: {
        factorial: `function main() {
    let n = 5;
    let result = 1;
    
    while (n > 1) {
        result = result * n;
        n = n - 1;
    }
    
    if (result > 100) {
        console.log(result);
    }
    
    return result;
}`,
        fibonacci: `function main() {
    let limit = 10;
    let first = 0;
    let second = 1;
    let next = 0;
    let count = 2;
    
    while (count < limit) {
        next = first + second;
        first = second;
        second = next;
        count = count + 1;
    }
    
    return next;
}`,
        max_three: `function main() {
    let a = 12;
    let b = 45;
    let c = 18;
    let max = a;
    
    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }
    return max;
}`,
        swap: `function main() {
    let x = 10;
    let y = 20;
    let temp = 0;
    
    temp = x;
    x = y;
    y = temp;
    
    return 0;
}`,
        custom: `// Write your custom JavaScript program here
function main() {
    let a = 5;
    let b = 10;
    return a + b;
}`
    },
    python: {
        factorial: `def main():
    n = 5
    result = 1
    
    while n > 1:
        result = result * n
        n = n - 1
        
    if result > 100:
        print(result)
        
    return result`,
        fibonacci: `def main():
    limit = 10
    first = 0
    second = 1
    next = 0
    count = 2
    
    while count < limit:
        next = first + second
        first = second
        second = next
        count = count + 1
        
    return next`,
        max_three: `def main():
    a = 12
    b = 45
    c = 18
    max = a
    
    if b > max:
        max = b
        
    if c > max:
        max = c
        
    return max`,
        swap: `def main():
    x = 10
    y = 20
    temp = 0
    
    temp = x
    x = y
    y = temp
    
    return 0`,
        custom: `# Write your custom Python program here
def main():
    a = 5
    b = 10
    sum = a + b
    return sum`
    }
};

// Application State
let editor = null;
let posterEditor = null;

// Tabbed View Visualizers
let visualizerASTTab = null;
let visualizerCFGTab = null;
let visualizerDFGTab = null;
let visualizerDOMTab = null;
let visualizerCPGTab = null;

// Poster View Visualizers
let visualizerAST = null;
let visualizerCFG = null;
let visualizerDFG = null;
let visualizerDOM = null;
let visualizerCPG = null;


let parsedData = {
    tokens: [],
    ast: null,
    cfg: null,
    dfg: null,
    dom: null,
    cpg: null
};

let activeTab = 'tokens';
let activeLanguage = 'c';
let activeSample = 'factorial';
let viewMode = 'tabs'; // 'tabs' or 'poster'

// Initialize on Load
function initializeApp() {
    // 1. Initialize CodeMirror Editors
    editor = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
        mode: 'text/x-csrc',
        theme: 'material-palenight',
        lineNumbers: true,
        indentUnit: 4,
        matchBrackets: true,
        autoCloseBrackets: true
    });
    
    posterEditor = CodeMirror.fromTextArea(document.getElementById('poster-code-editor'), {
        mode: 'text/x-csrc',
        theme: 'material-palenight',
        lineNumbers: true,
        indentUnit: 4,
        matchBrackets: true,
        autoCloseBrackets: true
    });

    window.editor = editor; // Global reference for tooltip matching

    // Set initial sample code
    const initialCode = samples[activeLanguage][activeSample];
    editor.setValue(initialCode);
    posterEditor.setValue(initialCode);

    // Sync editors
    let syncing = false;
    editor.on('change', () => {
        if (syncing) return;
        const val = editor.getValue();
        if (posterEditor.getValue() !== val) {
            syncing = true;
            posterEditor.setValue(val);
            syncing = false;
        }
    });
    posterEditor.on('change', () => {
        if (syncing) return;
        const val = posterEditor.getValue();
        if (editor.getValue() !== val) {
            syncing = true;
            editor.setValue(val);
            syncing = false;
        }
    });

    // 2. Initialize Graph Visualizers
    visualizerASTTab = new GraphVisualizer('cy-ast-tab');
    visualizerCFGTab = new GraphVisualizer('cy-cfg-tab');
    visualizerDFGTab = new GraphVisualizer('cy-dfg-tab');
    visualizerDOMTab = new GraphVisualizer('cy-dom-tab');
    visualizerCPGTab = new GraphVisualizer('cy-cpg-tab');
    
    visualizerAST = new GraphVisualizer('cy-ast-poster');
    visualizerCFG = new GraphVisualizer('cy-cfg-poster');
    visualizerDFG = new GraphVisualizer('cy-dfg-poster');
    visualizerDOM = new GraphVisualizer('cy-dom-poster');
    visualizerCPG = new GraphVisualizer('cy-cpg-poster');

    // 3. Setup UI Event Handlers
    setupEventHandlers();

    // 4. Run Initial Analysis
    runAnalysis();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

function logConsole(message, type = 'info') {
    const logsContainer = document.getElementById('console-logs');
    const timestamp = new Date().toLocaleTimeString();
    
    let color = '#a5b4fc';
    if (type === 'error') color = '#ff007f';
    if (type === 'success') color = '#39ff14';

    logsContainer.innerHTML = `<span style="color: rgba(255,255,255,0.3)">[${timestamp}]</span> <span style="color: ${color}">${message}</span>\n` + logsContainer.innerHTML;
}

function updateParserStatus(status, text) {
    const badge = document.getElementById('parser-status');
    badge.className = `status-badge ${status}`;
    badge.innerText = text;
}

function setupEventHandlers() {
    // View Mode Toggle Button
    const viewBtn = document.getElementById('view-mode-btn');
    viewBtn.addEventListener('click', () => {
        toggleViewMode();
    });

    // Language Selector
    const langSelector = document.getElementById('lang-selector');
    langSelector.addEventListener('change', (e) => {
        activeLanguage = e.target.value;
        
        // Update CodeMirror Mode dynamically for both editors
        let cmMode = 'text/x-csrc';
        if (activeLanguage === 'cpp') cmMode = 'text/x-c++src';
        else if (activeLanguage === 'java') cmMode = 'text/x-java';
        else if (activeLanguage === 'javascript') cmMode = 'text/javascript';
        else if (activeLanguage === 'python') cmMode = 'text/x-python';
        
        editor.setOption('mode', cmMode);
        posterEditor.setOption('mode', cmMode);

        // Update titles
        const langNames = { c: 'C', cpp: 'C++', java: 'Java', javascript: 'JavaScript', python: 'Python' };
        document.getElementById('editor-title').innerText = `${langNames[activeLanguage]} Source Code`;

        // Reload current sample in new language
        if (samples[activeLanguage][activeSample]) {
            editor.setValue(samples[activeLanguage][activeSample]);
        }
        
        logConsole(`Language switched to: ${langNames[activeLanguage]}`);
        runAnalysis();
    });

    // Sample Selector
    const sampleSelector = document.getElementById('sample-selector');
    sampleSelector.addEventListener('change', (e) => {
        activeSample = e.target.value;
        if (samples[activeLanguage][activeSample]) {
            editor.setValue(samples[activeLanguage][activeSample]);
            logConsole(`Loaded sample: ${e.target.options[e.target.selectedIndex].text} in ${activeLanguage.toUpperCase()}`);
            runAnalysis();
        }
    });

    // Clear Button
    document.getElementById('clear-btn').addEventListener('click', () => {
        editor.setValue('');
        logConsole('Cleared editor input', 'info');
    });

    // Upload File Trigger Button and Listener
    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('code-file-input');
    
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                const contents = event.target.result;
                
                // Detect language from extension
                const extension = file.name.split('.').pop().toLowerCase();
                let detectedLang = 'c'; // default
                
                if (['cpp', 'cc', 'cxx', 'hpp', 'h'].includes(extension)) {
                    detectedLang = 'cpp';
                } else if (extension === 'java') {
                    detectedLang = 'java';
                } else if (extension === 'js') {
                    detectedLang = 'javascript';
                } else if (extension === 'py') {
                    detectedLang = 'python';
                }

                // Update language selection state
                activeLanguage = detectedLang;
                
                // Update dropdown value
                const langSelector = document.getElementById('lang-selector');
                if (langSelector) {
                    langSelector.value = detectedLang;
                }

                // Update CodeMirror Mode dynamically for both editors
                let cmMode = 'text/x-csrc';
                if (activeLanguage === 'cpp') cmMode = 'text/x-c++src';
                else if (activeLanguage === 'java') cmMode = 'text/x-java';
                else if (activeLanguage === 'javascript') cmMode = 'text/javascript';
                else if (activeLanguage === 'python') cmMode = 'text/x-python';
                
                editor.setOption('mode', cmMode);
                posterEditor.setOption('mode', cmMode);

                // Update titles
                const langNames = { c: 'C', cpp: 'C++', java: 'Java', javascript: 'JavaScript', python: 'Python' };
                const titleElem = document.getElementById('editor-title');
                if (titleElem) {
                    titleElem.innerText = `${langNames[activeLanguage]} Source Code`;
                }

                // Set CodeMirror contents (syncs automatically to posterEditor)
                editor.setValue(contents);
                logConsole(`Uploaded file "${file.name}" successfully. Detected language: ${langNames[activeLanguage]}`, 'success');

                // Clear input so same file can be uploaded again
                fileInput.value = '';

                // Run analysis
                runAnalysis();
            };
            reader.readAsText(file);
        });
    }

    // Analyze Button
    document.getElementById('analyze-btn').addEventListener('click', () => {
        runAnalysis();
    });

    // Report Button
    const reportBtn = document.getElementById('report-btn');
    if (reportBtn) {
        reportBtn.addEventListener('click', () => {
            generateReport();
        });
    }

    // Zoom Fit Button
    document.getElementById('zoom-fit-btn').addEventListener('click', () => {
        if (viewMode === 'tabs') {
            if (activeTab === 'ast') visualizerASTTab.zoomFit();
            else if (activeTab === 'cfg') visualizerCFGTab.zoomFit();
            else if (activeTab === 'dfg') visualizerDFGTab.zoomFit();
            else if (activeTab === 'dom') visualizerDOMTab.zoomFit();
            else if (activeTab === 'cpg') visualizerCPGTab.zoomFit();
        } else {
            visualizerAST.zoomFit();
            visualizerCFG.zoomFit();
            visualizerDFG.zoomFit();
            visualizerDOM.zoomFit();
            visualizerCPG.zoomFit();
        }
    });

    // Tabs Navigation
    const tabs = document.querySelectorAll('.viz-tabs .tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            const targetTab = e.currentTarget.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });

    // Token Search Filter
    const searchInput = document.getElementById('token-search');
    searchInput.addEventListener('input', (e) => {
        filterTokenTable(e.target.value);
    });
}

function toggleViewMode() {
    const tabsWorkspace = document.getElementById('tabs-workspace');
    const posterWorkspace = document.getElementById('poster-workspace');
    const viewBtn = document.getElementById('view-mode-btn');

    if (viewMode === 'tabs') {
        viewMode = 'poster';
        tabsWorkspace.classList.remove('active');
        posterWorkspace.classList.add('active');
        viewBtn.classList.add('active');
        viewBtn.innerHTML = `<i class="fa-solid fa-code"></i> Toggle View Mode`;
        logConsole('Switched to Poster Dashboard View');
        
        // Critical: refresh CodeMirror editor inside hidden container
        setTimeout(() => {
            posterEditor.refresh();
            renderPosterGraphs();
        }, 100);
    } else {
        viewMode = 'tabs';
        posterWorkspace.classList.remove('active');
        tabsWorkspace.classList.add('active');
        viewBtn.classList.remove('active');
        viewBtn.innerHTML = `<i class="fa-solid fa-table-cells-large"></i> Toggle View Mode`;
        logConsole('Switched to Interactive Tabs View');
        
        setTimeout(() => {
            editor.refresh();
            if (activeTab !== 'tokens') {
                renderGraphForTab(activeTab);
            }
        }, 100);
    }
}

function switchTab(tabName) {
    activeTab = tabName;
    
    // Update Tab Buttons UI
    document.querySelectorAll('.viz-tabs .tab-btn').forEach(btn => {
        if (btn.getAttribute('data-tab') === tabName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update Content Pane Display
    // Hide all tab panes
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });

    // Show the active tab pane
    const activePane = document.getElementById(`tab-${tabName}`);
    if (activePane) {
        activePane.classList.add('active');
    }

    if (tabName === 'tokens') {
        logConsole('Switched view to Token Table');
    } else {
        logConsole(`Switched view to ${tabName.toUpperCase()} Visualization`);
        
        // Render appropriate graph
        renderGraphForTab(tabName);
    }
}

// Validate code syntax to detect mismatches with the selected language
function detectLanguageMismatch(code, selectedLang) {
    const hasCurlyBraces = /\{[\s\S]*\}/.test(code);
    const hasSemicolons = /;/.test(code);
    
    // Check for Python patterns
    const hasPythonDef = /\bdef\s+\w+/.test(code);
    const hasPythonElif = /\belif\b/.test(code);
    const hasPythonColons = /:\s*(#.*)?$/m.test(code) && !/\b(public|private|protected|default):\s*$/.test(code);
    const hasRealPythonComment = code.split('\n').some(line => {
        const trimmed = line.trim();
        return trimmed.startsWith('#') && !/^(#include|#define|#pragma|#if|#endif|#ifdef|#ifndef|#else|#elif|#undef)/.test(trimmed);
    });

    // Check for C/C++ patterns
    const hasCComments = /\/\/|\/\*/.test(code);
    const hasIncludes = /#include\b|#define\b/.test(code);
    const hasCTypes = /\b(int|void|float|double|char|struct)\b/.test(code);
    const hasCout = /\bcout\s*<</.test(code);

    // Check for Java patterns
    const hasJavaPrint = /\b(System|system)\.out\./.test(code);
    const hasJavaClass = /\bpublic\s+class\b/.test(code);
    const hasJavaImport = /\b(import|package)\s+[\w\.]+;/.test(code);

    // Check for JS patterns
    const hasJsPrint = /\bconsole\.(log|error|warn|info)\b/.test(code);
    const hasJsFunction = /\bfunction\s+\w+\s*\(/.test(code);
    const hasJsLet = /\blet\s+\w+/.test(code);

    if (selectedLang === 'c') {
        if (!hasCurlyBraces && (hasPythonDef || hasPythonElif || hasRealPythonComment || (hasPythonColons && !hasSemicolons))) {
            return `Language Mismatch: Detected Python syntax, but C is selected.`;
        }
        if (hasPythonDef) {
            return `Language Mismatch: Detected Python 'def' function definition, but C is selected.`;
        }
        if (hasJavaPrint) {
            return `Language Mismatch: Detected Java 'system.out' statement, but C is selected.`;
        }
        if (hasJavaClass) {
            return `Language Mismatch: Detected Java 'public class' declaration, but C is selected.`;
        }
        if (hasJavaImport) {
            return `Language Mismatch: Detected Java import/package statement, but C is selected.`;
        }
        if (hasJsPrint) {
            return `Language Mismatch: Detected JavaScript 'console.log' statement, but C is selected.`;
        }
        if (hasJsFunction) {
            return `Language Mismatch: Detected JavaScript 'function' definition, but C is selected.`;
        }
        if (hasJsLet) {
            return `Language Mismatch: Detected JavaScript 'let' variable declaration, but C is selected.`;
        }
    }

    if (selectedLang === 'cpp') {
        if (!hasCurlyBraces && (hasPythonDef || hasPythonElif || hasRealPythonComment || (hasPythonColons && !hasSemicolons))) {
            return `Language Mismatch: Detected Python syntax, but C++ is selected.`;
        }
        if (hasPythonDef) {
            return `Language Mismatch: Detected Python 'def' function definition, but C++ is selected.`;
        }
        if (hasJavaPrint) {
            return `Language Mismatch: Detected Java 'system.out' statement, but C++ is selected.`;
        }
        if (hasJavaClass) {
            return `Language Mismatch: Detected Java 'public class' declaration, but C++ is selected.`;
        }
        if (hasJavaImport) {
            return `Language Mismatch: Detected Java import/package statement, but C++ is selected.`;
        }
        if (hasJsPrint) {
            return `Language Mismatch: Detected JavaScript 'console.log' statement, but C++ is selected.`;
        }
        if (hasJsFunction) {
            return `Language Mismatch: Detected JavaScript 'function' definition, but C++ is selected.`;
        }
        if (hasJsLet) {
            return `Language Mismatch: Detected JavaScript 'let' variable declaration, but C++ is selected.`;
        }
    }

    if (selectedLang === 'java') {
        if (!hasCurlyBraces && (hasPythonDef || hasPythonElif || hasRealPythonComment || (hasPythonColons && !hasSemicolons))) {
            return `Language Mismatch: Detected Python syntax, but Java is selected.`;
        }
        if (hasPythonDef) {
            return `Language Mismatch: Detected Python 'def' function definition, but Java is selected.`;
        }
        if (hasIncludes) {
            return `Language Mismatch: Detected C/C++ preprocessor directives (#include/#define), but Java is selected.`;
        }
        if (hasCout) {
            return `Language Mismatch: Detected C++ 'cout' stream statement, but Java is selected.`;
        }
        if (hasJsPrint) {
            return `Language Mismatch: Detected JavaScript 'console.log' statement, but Java is selected.`;
        }
        if (hasJsFunction) {
            return `Language Mismatch: Detected JavaScript 'function' definition, but Java is selected.`;
        }
        if (hasJsLet) {
            return `Language Mismatch: Detected JavaScript 'let' variable declaration, but Java is selected.`;
        }
    }

    if (selectedLang === 'javascript') {
        if (!hasCurlyBraces && (hasPythonDef || hasPythonElif || hasRealPythonComment || (hasPythonColons && !hasSemicolons))) {
            return `Language Mismatch: Detected Python syntax, but JavaScript is selected.`;
        }
        if (hasPythonDef) {
            return `Language Mismatch: Detected Python 'def' function definition, but JavaScript is selected.`;
        }
        if (hasIncludes) {
            return `Language Mismatch: Detected C/C++ preprocessor directives (#include/#define), but JavaScript is selected.`;
        }
        if (hasCout) {
            return `Language Mismatch: Detected C++ 'cout' stream statement, but JavaScript is selected.`;
        }
        if (hasJavaPrint) {
            return `Language Mismatch: Detected Java 'system.out' statement, but JavaScript is selected.`;
        }
        if (hasJavaClass) {
            return `Language Mismatch: Detected Java 'public class' declaration, but JavaScript is selected.`;
        }
    }

    if (selectedLang === 'python') {
        if (hasCurlyBraces && (hasIncludes || hasCComments || hasSemicolons || hasCTypes || hasJavaPrint || hasJsPrint || hasCout)) {
            return `Language Mismatch: Detected C/C++/Java/JS syntax, but Python is selected.`;
        }
        if (hasIncludes) {
            return `Language Mismatch: Detected C/C++ preprocessor directives (#include/#define), but Python is selected.`;
        }
    }

    return null;
}

// Clear all output tables and graph visualizations on error or mismatch
function clearVisualizationData() {
    parsedData = {
        tokens: [],
        ast: null,
        cfg: null,
        dfg: null,
        dom: null,
        cpg: null
    };

    // Reset tables
    populateTokenTable([]);
    populatePosterTokenTable([]);
    populateCfgNodeTable([]);

    // Clear Cytoscape canvasses
    if (visualizerASTTab) visualizerASTTab.clear();
    if (visualizerCFGTab) visualizerCFGTab.clear();
    if (visualizerDFGTab) visualizerDFGTab.clear();
    if (visualizerDOMTab) visualizerDOMTab.clear();
    if (visualizerCPGTab) visualizerCPGTab.clear();

    if (visualizerAST) visualizerAST.clear();
    if (visualizerCFG) visualizerCFG.clear();
    if (visualizerDFG) visualizerDFG.clear();
    if (visualizerDOM) visualizerDOM.clear();
    if (visualizerCPG) visualizerCPG.clear();
}

// Perform lexical, syntax, and control flow analysis
function runAnalysis() {
    const rawCode = editor.getValue().trim();
    if (!rawCode) {
        logConsole('Error: Editor is empty. Please enter source code.', 'error');
        updateParserStatus('error', 'Error');
        return;
    }

    const detectedMismatch = detectLanguageMismatch(rawCode, activeLanguage);
    if (detectedMismatch) {
        logConsole(detectedMismatch, 'error');
        updateParserStatus('error', 'Language Mismatch');
        clearVisualizationData();
        return;
    }

    try {
        logConsole(`Normalizing input code from language: ${activeLanguage.toUpperCase()}...`);
        updateParserStatus('success', 'Normalizing...');
        
        // 0. Normalize code into AST-compatible format
        const normalizedCode = CodeNormalizer.normalize(rawCode, activeLanguage);

        logConsole('Starting lexical analysis...');
        // 1. Tokenize Code
        const lexer = new Lexer(normalizedCode);
        const tokens = lexer.tokenize();
        parsedData.tokens = tokens;
        logConsole(`Lexical analysis complete. Found ${tokens.length} tokens.`, 'success');

        // 2. Syntax Analysis (AST)
        logConsole('Starting Syntax Analysis (Parsing AST)...');
        const parser = new Parser(tokens);
        const ast = parser.parse();
        parsedData.ast = ast;
        logConsole('AST construction successful.', 'success');

        // 3. Control Flow Analysis (CFG)
        logConsole('Building Control Flow Graph...');
        const cfgBuilder = new CFGBuilder(ast);
        const cfg = cfgBuilder.build();
        parsedData.cfg = cfg;
        logConsole(`CFG constructed. Nodes: ${cfg.nodes.length}, Edges: ${cfg.edges.length}`, 'success');

        // 4. Data Flow Analysis (DFG)
        logConsole('Building Data Flow Graph...');
        const dfgBuilder = new DFGBuilder(ast, cfg);
        const dfg = dfgBuilder.build();
        parsedData.dfg = dfg;
        logConsole(`DFG constructed. Nodes: ${dfg.nodes.length}, Edges: ${dfg.edges.length}`, 'success');

        // 5. Dominator Tree Analysis (DOM)
        logConsole('Building Dominator Tree (DOM)...');
        const domBuilder = new DOMBuilder(cfg);
        const domData = domBuilder.build();
        parsedData.dom = domData;
        logConsole(`DOM Tree constructed. Edges: ${domData.edges.length}`, 'success');

        // 6. Code Property Graph Integration (CPG)
        logConsole('Generating Code Property Graph (CPG)...');
        const astElements = astToCytoscape(ast);
        const cpgBuilder = new CPGBuilder(astElements, cfg, dfg);
        const cpgElements = cpgBuilder.build();
        parsedData.cpg = cpgElements;
        logConsole(`CPG built successfully by combining AST, CFG, and DFG overlays.`, 'success');

        // Populate tables only now that the entire analysis was successful
        populateTokenTable(tokens);
        populatePosterTokenTable(tokens);
        populateCfgNodeTable(cfg.nodes);

        updateParserStatus('success', 'Ready');
        
        // Render graphs based on active view mode
        if (viewMode === 'tabs') {
            if (activeTab !== 'tokens') {
                renderGraphForTab(activeTab);
            }
        } else {
            renderPosterGraphs();
        }

    } catch (error) {
        logConsole(`Parser Error: ${error.message}`, 'error');
        updateParserStatus('error', 'Compilation Error');
        clearVisualizationData();
    }
}

// Populate UI Table with Lexer Tokens in Tabbed View
function populateTokenTable(tokens) {
    const tableBody = document.getElementById('token-table-body');
    const totalSpan = document.getElementById('token-total-count');
    
    totalSpan.innerText = tokens.length;
    tableBody.innerHTML = '';

    if (tokens.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" class="empty-table">No token data.</td></tr>`;
        return;
    }

    tokens.forEach(t => {
        const tr = document.createElement('tr');
        tr.setAttribute('data-lexeme', t.lexeme.toLowerCase());
        tr.setAttribute('data-type', t.type.toLowerCase());

        let classColor = 'token-symbol';
        if (t.type === 'Keyword') classColor = 'token-keyword';
        else if (t.type === 'Identifier') classColor = 'token-identifier';
        else if (t.type === 'Literal') classColor = 'token-literal';
        else if (t.type === 'Operator') classColor = 'token-operator';

        tr.innerHTML = `
            <td>${t.index}</td>
            <td><code class="${classColor}">${escapeHtml(t.lexeme)}</code></td>
            <td><span class="status-badge" style="background: rgba(255,255,255,0.05); border: 1px solid var(--panel-border); font-size: 0.75rem;">${t.type}</span></td>
            <td>${t.line}</td>
            <td>${t.col}</td>
        `;
        tableBody.appendChild(tr);
    });
}

// Populate Token Table in Poster Grid View (limited space)
function populatePosterTokenTable(tokens) {
    const tableBody = document.getElementById('poster-token-body');
    tableBody.innerHTML = '';

    if (tokens.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="3" class="empty-table">No data.</td></tr>`;
        return;
    }

    // Display first 20 tokens to save space
    const displayTokens = tokens.slice(0, 20);
    displayTokens.forEach(t => {
        const tr = document.createElement('tr');
        let classColor = 'token-symbol';
        if (t.type === 'Keyword') classColor = 'token-keyword';
        else if (t.type === 'Identifier') classColor = 'token-identifier';
        else if (t.type === 'Literal') classColor = 'token-literal';
        else if (t.type === 'Operator') classColor = 'token-operator';

        tr.innerHTML = `
            <td>${t.line}</td>
            <td><code class="${classColor}">${escapeHtml(t.lexeme)}</code></td>
            <td>${t.type}</td>
        `;
        tableBody.appendChild(tr);
    });

    if (tokens.length > 20) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="3" style="text-align: center; color: var(--text-muted);">... (${tokens.length - 20} more tokens)</td>`;
        tableBody.appendChild(tr);
    }
}

// Populate CFG Node description table in Poster Mode
function populateCfgNodeTable(cfgNodes) {
    const body = document.getElementById('cfg-nodes-desc-body');
    body.innerHTML = '';

    if (cfgNodes.length === 0) {
        body.innerHTML = '<tr><td colspan="2">No CFG data.</td></tr>';
        return;
    }

    cfgNodes.forEach(node => {
        const tr = document.createElement('tr');
        const shortId = node.id.replace('cfg_stmt_', '').replace('cfg_dec_', '').replace('cfg_', '');
        
        let typeBadge = '';
        if (node.type === 'Entry') typeBadge = '<span class="status-badge success">Entry</span>';
        else if (node.type === 'Exit') typeBadge = '<span class="status-badge error">Exit</span>';
        else if (node.type === 'Decision') typeBadge = '<span class="status-badge warning" style="background: rgba(234,179,8,0.15); color: var(--color-orange); border: 1px solid rgba(234,179,8,0.25);">Decision</span>';
        else typeBadge = `<span class="status-badge info" style="background: rgba(6,182,212,0.15); color: var(--color-cyan); border: 1px solid rgba(6,182,212,0.25);">${node.type}</span>`;
        
        tr.innerHTML = `
            <td><code>${shortId}</code></td>
            <td>${typeBadge} ${escapeHtml(node.label)}</td>
        `;
        body.appendChild(tr);
    });
}

// Filter Token Table
function filterTokenTable(query) {
    const q = query.toLowerCase().trim();
    const rows = document.querySelectorAll('#token-table-body tr');
    
    rows.forEach(row => {
        if (row.classList.contains('empty-table')) return;
        const lexeme = row.getAttribute('data-lexeme') || '';
        const type = row.getAttribute('data-type') || '';
        
        if (lexeme.includes(q) || type.includes(q)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Render Graph using tabbed Visualizer
function renderGraphForTab(tabName) {
    let elements = [];

    if (tabName === 'ast') {
        elements = astToCytoscape(parsedData.ast);
        visualizerASTTab.render(elements, tabName);
    } else if (tabName === 'cfg') {
        elements = cfgToCytoscape(parsedData.cfg);
        visualizerCFGTab.render(elements, tabName);
    } else if (tabName === 'dfg') {
        elements = dfgToCytoscape(parsedData.dfg);
        visualizerDFGTab.render(elements, tabName);
    } else if (tabName === 'dom') {
        elements = domToCytoscape(parsedData.dom);
        visualizerDOMTab.render(elements, tabName);
    } else if (tabName === 'cpg') {
        elements = parsedData.cpg;
        visualizerCPGTab.render(elements, tabName);
    }
}

// Render all graphs simultaneously in Poster Dashboard Mode
function renderPosterGraphs() {
    if (!parsedData.ast) return;
    
    logConsole('Rendering all Poster Dashboard visualizations simultaneously...');
    
    // 1. AST
    const astElements = astToCytoscape(parsedData.ast);
    visualizerAST.render(astElements, 'ast');

    // 2. CFG
    const cfgElements = cfgToCytoscape(parsedData.cfg);
    visualizerCFG.render(cfgElements, 'cfg');

    // 3. DFG
    const dfgElements = dfgToCytoscape(parsedData.dfg);
    visualizerDFG.render(dfgElements, 'dfg');

    // 4. DOM
    const domElements = domToCytoscape(parsedData.dom);
    visualizerDOM.render(domElements, 'dom');

    // 5. CPG
    visualizerCPG.render(parsedData.cpg, 'cpg');
}

// Utility to escape HTML entities
function escapeHtml(str) {
    return str.replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;")
              .replace(/'/g, "&#039;");
}

// Generate a multi-page PDF Report with all analysis details and graph screenshots
async function generateReport() {
    if (!parsedData.ast) {
        alert("Please analyze the code first before downloading the report.");
        return;
    }
    
    logConsole("Generating Complete Multi-Page Analysis Report PDF...", "info");
    
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4'
    });
    
    const langNames = { c: 'C', cpp: 'C++', java: 'Java', javascript: 'JavaScript', python: 'Python' };
    const langName = langNames[activeLanguage] || activeLanguage.toUpperCase();
    const filename = `${activeSample || 'code'}_analysis`;
    
    // Page helper to create a page and fill background
    const initPage = () => {
        pdf.setFillColor(10, 11, 16); // Dark background theme
        pdf.rect(0, 0, 595.28, 841.89, 'F');
    };
    
    // Page 1: Cover Page
    initPage();
    
    // Title & Branding
    pdf.setTextColor(0, 240, 255); // Cyan #00f0ff
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(32);
    pdf.text("C-VIZ PRO", 50, 160);
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(18);
    pdf.text("Code Structural Analysis & Representations Report", 50, 200);
    
    // Divider line (Neon Magenta)
    pdf.setDrawColor(255, 0, 127);
    pdf.setLineWidth(2);
    pdf.line(50, 220, 545, 220);
    
    // Metadata Block
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(11);
    pdf.setTextColor(142, 149, 173); // Muted gray
    
    let metaY = 260;
    const drawMeta = (label, value) => {
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(0, 240, 255);
        pdf.text(label + ":", 50, metaY);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(241, 243, 249);
        pdf.text(value, 180, metaY);
        metaY += 20;
    };
    
    drawMeta("Target Language", langName);
    drawMeta("Sample Program", activeSample.toUpperCase());
    drawMeta("Total Lines of Code", String(editor.getValue().split('\n').length));
    drawMeta("Lexer Output", `${parsedData.tokens.length} Tokens`);
    drawMeta("CFG Nodes / Edges", `${parsedData.cfg.nodes.length} Nodes / ${parsedData.cfg.edges.length} Edges`);
    drawMeta("Dominance Edges", `${parsedData.dom.edges.length} Dominator Tree Relations`);
    drawMeta("Report Compiled At", new Date().toLocaleString());
    
    // Short summary text
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(10);
    pdf.setTextColor(142, 149, 173);
    pdf.text("This document contains the complete lexical, syntax, control-flow, data-flow, dominance,", 50, 480);
    pdf.text("and multi-relational code property graph representations generated for the source code.", 50, 496);
    
    // Helper function to export Cytoscape instances cleanly
    const getGraphImg = async (visualizer, tabName, elements) => {
        if (visualizer && visualizer.cy) {
            return visualizer.cy.jpg({ bg: '#0a0b10', full: true, scale: 1.5, quality: 0.8 });
        }
        
        // Render in background
        return new Promise((resolve) => {
            const tempDiv = document.createElement('div');
            tempDiv.style.width = '800px';
            tempDiv.style.height = '600px';
            tempDiv.style.position = 'absolute';
            tempDiv.style.top = '-10000px';
            tempDiv.style.left = '-10000px';
            document.body.appendChild(tempDiv);
            
            const tempViz = new GraphVisualizer(tempDiv);
            tempViz.render(elements, tabName);
            
            setTimeout(() => {
                const img = tempViz.cy.jpg({ bg: '#0a0b10', full: true, scale: 1.5, quality: 0.8 });
                tempViz.clear();
                document.body.removeChild(tempDiv);
                resolve(img);
            }, 250);
        });
    };

    // Page 2+: Source Code Listing
    pdf.addPage();
    initPage();
    
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.setTextColor(0, 240, 255);
    pdf.text("Section 1: Source Code Listing", 50, 100);
    
    pdf.setFont("courier", "normal");
    pdf.setFontSize(10);
    
    const rawCode = editor.getValue();
    const rawLines = rawCode.split('\n');
    let codeY = 130;
    
    for (let i = 0; i < rawLines.length; i++) {
        // Check for page boundary
        if (codeY > 750) {
            pdf.addPage();
            initPage();
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(16);
            pdf.setTextColor(0, 240, 255);
            pdf.text("Section 1: Source Code Listing (Cont.)", 50, 100);
            
            pdf.setFont("courier", "normal");
            pdf.setFontSize(10);
            codeY = 130;
        }
        
        const lineNumStr = String(i + 1).padStart(3) + " | ";
        const codeLine = rawLines[i];
        
        // Wrap line if it is too long (above 75 characters)
        const maxChars = 75;
        if (codeLine.length > maxChars) {
            const chunks = [];
            for (let c = 0; c < codeLine.length; c += maxChars) {
                chunks.push(codeLine.substring(c, c + maxChars));
            }
            
            // Draw first chunk with line number
            pdf.setTextColor(57, 255, 20); // Green for line numbers
            pdf.text(lineNumStr, 50, codeY);
            pdf.setTextColor(241, 243, 249); // White for code
            pdf.text(chunks[0], 90, codeY);
            codeY += 14;
            
            // Draw remaining chunks indented
            for (let k = 1; k < chunks.length; k++) {
                if (codeY > 750) {
                    pdf.addPage();
                    initPage();
                    pdf.setFont("helvetica", "bold");
                    pdf.setFontSize(16);
                    pdf.setTextColor(0, 240, 255);
                    pdf.text("Section 1: Source Code Listing (Cont.)", 50, 100);
                    pdf.setFont("courier", "normal");
                    pdf.setFontSize(10);
                    codeY = 130;
                }
                pdf.setTextColor(241, 243, 249);
                pdf.text("      " + chunks[k], 90, codeY);
                codeY += 14;
            }
        } else {
            pdf.setTextColor(57, 255, 20);
            pdf.text(lineNumStr, 50, codeY);
            pdf.setTextColor(241, 243, 249);
            pdf.text(codeLine, 90, codeY);
            codeY += 14;
        }
    }
    
    // Page 3+: Complete Lexer Token Directory
    pdf.addPage();
    initPage();
    
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.setTextColor(0, 240, 255);
    pdf.text("Section 2: Complete Token Directory", 50, 100);
    
    let tokenY = 130;
    
    const drawTableHeader = (y) => {
        pdf.setFillColor(30, 41, 59); // Dark header bar
        pdf.rect(50, y - 12, 495, 18, 'F');
        
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(9);
        pdf.setTextColor(0, 240, 255);
        pdf.text("Index", 55, y);
        pdf.text("Lexeme", 110, y);
        pdf.text("Token Class", 250, y);
        pdf.text("Line", 420, y);
        pdf.text("Col", 480, y);
        
        pdf.setDrawColor(71, 85, 105);
        pdf.setLineWidth(1);
        pdf.line(50, y + 6, 545, y + 6);
    };
    
    drawTableHeader(tokenY);
    tokenY += 22;
    
    const tokenColors = {
        'Keyword': [255, 0, 127],      // Magenta
        'Identifier': [0, 240, 255],   // Cyan
        'Literal': [57, 255, 20],      // Green
        'Operator': [139, 92, 246]     // Purple
    };
    
    for (let i = 0; i < parsedData.tokens.length; i++) {
        if (tokenY > 750) {
            pdf.addPage();
            initPage();
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(16);
            pdf.setTextColor(0, 240, 255);
            pdf.text("Section 2: Complete Token Directory (Cont.)", 50, 100);
            
            tokenY = 130;
            drawTableHeader(tokenY);
            tokenY += 22;
        }
        
        const t = parsedData.tokens[i];
        
        // Draw alternate background rows
        if (i % 2 === 1) {
            pdf.setFillColor(20, 22, 32);
            pdf.rect(50, tokenY - 10, 495, 14, 'F');
        }
        
        pdf.setFont("courier", "normal");
        pdf.setFontSize(9);
        pdf.setTextColor(241, 243, 249);
        pdf.text(String(t.index), 55, tokenY);
        
        // Color lexeme based on type
        const rgb = tokenColors[t.type] || [241, 243, 249];
        pdf.setTextColor(rgb[0], rgb[1], rgb[2]);
        pdf.text(t.lexeme.substring(0, 22), 110, tokenY);
        
        pdf.setTextColor(142, 149, 173);
        pdf.setFont("helvetica", "normal");
        pdf.text(t.type, 250, tokenY);
        pdf.text(String(t.line), 420, tokenY);
        pdf.text(String(t.col), 480, tokenY);
        
        tokenY += 14;
    }
    
    // Page 4+: CFG Node Descriptions Directory
    pdf.addPage();
    initPage();
    
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.setTextColor(0, 240, 255);
    pdf.text("Section 3: CFG Node Directory", 50, 100);
    
    let cfgY = 130;
    
    const drawCfgHeader = (y) => {
        pdf.setFillColor(30, 41, 59);
        pdf.rect(50, y - 12, 495, 18, 'F');
        
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(9);
        pdf.setTextColor(0, 240, 255);
        pdf.text("Node ID", 55, y);
        pdf.text("Node Type", 130, y);
        pdf.text("Statements / Expressions / Label", 220, y);
        
        pdf.setDrawColor(71, 85, 105);
        pdf.setLineWidth(1);
        pdf.line(50, y + 6, 545, y + 6);
    };
    
    drawCfgHeader(cfgY);
    cfgY += 22;
    
    const typeColors = {
        'Entry': [34, 197, 94],       // Green
        'Exit': [239, 68, 68],        // Red
        'Decision': [234, 179, 8]     // Orange/Yellow
    };
    
    for (let i = 0; i < parsedData.cfg.nodes.length; i++) {
        if (cfgY > 750) {
            pdf.addPage();
            initPage();
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(16);
            pdf.setTextColor(0, 240, 255);
            pdf.text("Section 3: CFG Node Directory (Cont.)", 50, 100);
            
            cfgY = 130;
            drawCfgHeader(cfgY);
            cfgY += 22;
        }
        
        const node = parsedData.cfg.nodes[i];
        const shortId = node.id.replace('cfg_stmt_', '').replace('cfg_dec_', '').replace('cfg_', '');
        
        if (i % 2 === 1) {
            pdf.setFillColor(20, 22, 32);
            pdf.rect(50, cfgY - 10, 495, 14, 'F');
        }
        
        pdf.setFont("courier", "bold");
        pdf.setFontSize(9);
        pdf.setTextColor(241, 243, 249);
        pdf.text(shortId, 55, cfgY);
        
        pdf.setFont("helvetica", "normal");
        const nRgb = typeColors[node.type] || [6, 182, 212];
        pdf.setTextColor(nRgb[0], nRgb[1], nRgb[2]);
        pdf.text(node.type, 130, cfgY);
        
        pdf.setTextColor(241, 243, 249);
        pdf.setFont("courier", "normal");
        pdf.text(node.label.substring(0, 48), 220, cfgY);
        
        cfgY += 14;
    }
    
    // Generate base64 images of all five graphs asynchronously
    const astElements = astToCytoscape(parsedData.ast);
    const cfgElements = cfgToCytoscape(parsedData.cfg);
    const dfgElements = dfgToCytoscape(parsedData.dfg);
    const domElements = domToCytoscape(parsedData.dom);
    const cpgElements = parsedData.cpg;
    
    logConsole("Capturing AST high-resolution visualization...", "info");
    const astImg = await getGraphImg(visualizerASTTab, 'ast', astElements);
    
    logConsole("Capturing CFG high-resolution visualization...", "info");
    const cfgImg = await getGraphImg(visualizerCFGTab, 'cfg', cfgElements);
    
    logConsole("Capturing DOM high-resolution visualization...", "info");
    const domImg = await getGraphImg(visualizerDOMTab, 'dom', domElements);
    
    logConsole("Capturing DFG high-resolution visualization...", "info");
    const dfgImg = await getGraphImg(visualizerDFGTab, 'dfg', dfgElements);
    
    logConsole("Capturing CPG high-resolution visualization...", "info");
    const cpgImg = await getGraphImg(visualizerCPGTab, 'cpg', cpgElements);
    
    // Helper function to render a full page graph
    const renderGraphPage = (sectionTitle, subtitle, description, imgData) => {
        pdf.addPage();
        initPage();
        
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(16);
        pdf.setTextColor(0, 240, 255);
        pdf.text(sectionTitle, 50, 100);
        
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        pdf.setTextColor(241, 243, 249);
        pdf.text(subtitle, 50, 120);
        
        pdf.setFont("helvetica", "italic");
        pdf.setFontSize(9);
        pdf.setTextColor(142, 149, 173);
        const wrappedDesc = pdf.splitTextToSize(description, 495);
        pdf.text(wrappedDesc, 50, 138);
        
        // Sized to fit 495pt width and 450pt height centrally
        pdf.addImage(imgData, 'JPEG', 50, 185, 495, 450);
    };
    
    // Page: AST
    renderGraphPage(
        "Section 4: Abstract Syntax Tree (AST)",
        "Grammatical Structure Representation",
        "The Abstract Syntax Tree (AST) represents the hierarchical grammatical syntax structure of the source code. Nodes represent program constructs (such as Statements, Declarations, and Binary Expressions) and leaf nodes represent literals and identifiers.",
        astImg
    );
    
    // Page: CFG
    renderGraphPage(
        "Section 5: Control Flow Graph (CFG)",
        "Execution Path Representation",
        "The Control Flow Graph (CFG) models all possible execution pathways through the program. Vertices represent basic computation statements or branch decisions, and edges represent control flow transitions. Natural loops and conditional branching are explicitly modeled.",
        cfgImg
    );
    
    // Page: DOM
    renderGraphPage(
        "Section 6: Dominator Tree (DOM)",
        "Control Flow Dominance Relationships",
        "The Dominator Tree represents dominance relationships calculated from the Control Flow Graph. A node D dominates a node N (D dom N) if every execution path from the Entry node to N must traverse through D. Immediate Dominance relationships (idom) build the tree hierarchy.",
        domImg
    );
    
    // Page: DFG
    renderGraphPage(
        "Section 7: Data Flow Graph (DFG)",
        "Variable Lifetime & Dependency Flow",
        "The Data Flow Graph (DFG) represents data dependencies. Edges represent the flow of data values from where variables/operations are defined (write) to where they are referenced or used (read). This represents variable dependency tracking.",
        dfgImg
    );
    
    // Page: CPG
    renderGraphPage(
        "Section 8: Code Property Graph (CPG)",
        "Unified Multi-Relational Semantic Graph",
        "The Code Property Graph (CPG) unifies syntax (AST), control flow (CFG), and data flow (DFG) representations into a single multi-relational graph. By overlaying these semantic layers, it provides a comprehensive structure for code querying and vulnerability scanning.",
        cpgImg
    );
    
    // Page: Theoretical Explanations
    pdf.addPage();
    initPage();
    
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.setTextColor(0, 240, 255);
    pdf.text("Section 9: Compiler Analysis Framework", 50, 100);
    
    let txtY = 130;
    
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(57, 255, 20); // Green
    pdf.setFontSize(11);
    pdf.text("CONNECTION TO AUTOMATA THEORY:", 50, txtY);
    txtY += 18;
    
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.setTextColor(241, 243, 249);
    
    const automataPoints = [
        "• DFA (Deterministic Finite Automata): Recognizes language tokens (identifiers, keywords, literals) from raw input streams inside the Lexical Scanner.",
        "• CFG (Context-Free Grammar): Specifies syntax structures and nested language scopes, which are parsed into hierarchically correct Abstract Syntax Trees.",
        "• PDA (Pushdown Automata): Powers nested parenthesis, block structure tracking, and expression precedence matching via pushdown memory stacks.",
        "• FA (Finite Automata / Transitions): Models program control flow graph states, where code blocks are states and transitions represent branches."
    ];
    automataPoints.forEach(p => {
        const lines = pdf.splitTextToSize(p, 495);
        pdf.text(lines, 50, txtY);
        txtY += lines.length * 14 + 4;
    });
    
    txtY += 10;
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(57, 255, 20);
    pdf.text("APPLICATIONS OF SEMANTIC REPRESENTATIONS:", 50, txtY);
    txtY += 18;
    
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(241, 243, 249);
    const appPoints = [
        "• Optimization Pipelines: Enabling dead-code elimination, loop invariant code motion (LICM), register allocation, and strength reduction using DFG and DOM analysis.",
        "• Program Slicing: Slicing forward and backward code blocks to track vulnerability propagation and data leaks via DFG and CFG traversal.",
        "• Graph Machine Learning: Supplying Code Property Graph representations to Graph Neural Networks (GNNs) for automated code cloning detection and semantic search."
    ];
    appPoints.forEach(p => {
        const lines = pdf.splitTextToSize(p, 495);
        pdf.text(lines, 50, txtY);
        txtY += lines.length * 14 + 4;
    });
    
    txtY += 10;
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(57, 255, 20);
    pdf.text("KEY TAKEAWAYS:", 50, txtY);
    txtY += 18;
    
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(241, 243, 249);
    const takeaways = [
        "1. Graphs represent complete, exact code semantics, allowing formal analysis and mathematical validation of execution pathways.",
        "2. Dominator Trees are essential for optimization because they identify loop headers and natural loop constructs without relying on language syntax.",
        "3. Multi-relational representations like Code Property Graphs merge syntactic and semantic data into a single queryable database."
    ];
    takeaways.forEach(p => {
        const lines = pdf.splitTextToSize(p, 495);
        pdf.text(lines, 50, txtY);
        txtY += lines.length * 14 + 4;
    });
    
    // Add page decoration header and footers to all pages dynamically
    const totalPages = pdf.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        
        // Skip header on cover page
        if (i > 1) {
            pdf.setDrawColor(30, 41, 59); // Dark border
            pdf.setLineWidth(1);
            pdf.line(50, 70, 545, 70);
            
            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(8);
            pdf.setTextColor(142, 149, 173); // Muted text
            pdf.text("C-VIZ PRO ANALYSIS REPORT", 50, 60);
            pdf.text(langName.toUpperCase() + " SOURCE CODE SEMANTICS", 545, 60, { align: 'right' });
        }
        
        // Footer on all pages
        pdf.setDrawColor(30, 41, 59);
        pdf.setLineWidth(1);
        pdf.line(50, 790, 545, 790);
        
        pdf.setFont("helvetica", "italic");
        pdf.setFontSize(8);
        pdf.setTextColor(142, 149, 173);
        pdf.text("Compiled by C-Viz Pro Visualizer Suite — End of Report", 50, 805);
        
        pdf.setFont("helvetica", "normal");
        pdf.text(`Page ${i} of ${totalPages}`, 545, 805, { align: 'right' });
    }
    
    pdf.save(`${filename}_report.pdf`);
    logConsole("Complete multi-page PDF Report downloaded successfully!", "success");
}
