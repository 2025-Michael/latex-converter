class LatexConverter {
    static convert(text) {
        if (!text) return '';
        
        let result = text;
        
        // Basic symbol replacement
        const symbolMap = {
            '∂': '\\partial', 'Γ': '\\Gamma', 'ħ': '\\hbar', 
            'ψ': '\\psi', 'ϕ': '\\phi', 'β': '\\beta', 
            'ζ': '\\zeta', 'ξ': '\\xi', 'φ': '\\phi', 
            'θ': '\\theta', 'γ': '\\gamma', 'ω': '\\omega', 
            'π': '\\pi', '∑': '\\sum', '∫': '\\int',
            '∬': '\\iint', '∞': '\\infty', '√': '\\sqrt'
        };
        
        Object.entries(symbolMap).forEach(([key, value]) => {
            result = result.replace(new RegExp(key, 'g'), value);
        });
        
        // Basic conversions
        result = result.replace(/\$([^$]+)\$/g, '\\( $1 \\)');
        result = result.replace(/\$\$([^$]+)\$\$/g, '\\[ $1 \\]');
        result = result.replace(/\*\*(.+?)\*\*/g, '\\textbf{$1}');
        result = result.replace(/\*(.+?)\*/g, '\\textit{$1}');
        
        return `\\documentclass{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}

\\begin{document}

${result}

\\end{document}`;
    }
}

// Application
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('inputText');
    const output = document.getElementById('outputText');
    const dropZone = document.getElementById('dropZone');
    
    // Convert button
    document.getElementById('convertBtn').addEventListener('click', function() {
        output.value = LatexConverter.convert(input.value);
    });
    
    // Clear button
    document.getElementById('clearBtn').addEventListener('click', function() {
        input.value = '';
        output.value = '';
    });
    
    // Copy button
    document.getElementById('copyBtn').addEventListener('click', function() {
        output.select();
        document.execCommand('copy');
        alert('LaTeX code copied!');
    });
    
    // Drag and drop
    dropZone.addEventListener('dragover', (e) => e.preventDefault());
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            const reader = new FileReader();
            reader.onload = (e) => {
                input.value = e.target.result;
                output.value = LatexConverter.convert(input.value);
            };
            reader.readAsText(files[0]);
        }
    });
    
    dropZone.addEventListener('click', () => {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.txt,.tex,.md,.text';
        fileInput.onchange = (e) => {
            if (e.target.files.length > 0) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    input.value = e.target.result;
                    output.value = LatexConverter.convert(input.value);
                };
                reader.readAsText(e.target.files[0]);
            }
        };
        fileInput.click();
    });
});