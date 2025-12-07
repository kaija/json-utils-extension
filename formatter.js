// JSON Formatter Extension - Main JavaScript File

// JSONProcessor class for parsing and validation
class JSONProcessor {
    static parse(jsonString) {
        try {
            const parsed = JSON.parse(jsonString);
            return { isValid: true, data: parsed, message: 'Valid JSON' };
        } catch (error) {
            return this.parseError(error, jsonString);
        }
    }
    
    static parseError(error, jsonString) {
        const message = error.message;
        let line = 1, column = 1, position = 0;
        
        // Extract position from error message if available
        const positionMatch = message.match(/position (\d+)/);
        if (positionMatch) {
            position = parseInt(positionMatch[1]);
            const lines = jsonString.substring(0, position).split('\n');
            line = lines.length;
            column = lines[lines.length - 1].length + 1;
        }
        
        return {
            isValid: false,
            message: `JSON Parse Error: ${message}`,
            line,
            column,
            position
        };
    }
    
    static validate(jsonString) {
        if (!jsonString || jsonString.trim() === '') {
            return { isValid: false, message: 'Empty input' };
        }
        return this.parse(jsonString);
    }
    
    static beautify(jsonString) {
        const parseResult = this.parse(jsonString);
        if (!parseResult.isValid) {
            return parseResult;
        }
        
        try {
            const beautified = JSON.stringify(parseResult.data, null, 4);
            return { isValid: true, data: beautified, message: 'JSON beautified successfully' };
        } catch (error) {
            return { isValid: false, message: `Beautification error: ${error.message}` };
        }
    }
    
    static minify(jsonString) {
        const parseResult = this.parse(jsonString);
        if (!parseResult.isValid) {
            return parseResult;
        }
        
        try {
            const minified = JSON.stringify(parseResult.data);
            return { isValid: true, data: minified, message: 'JSON minified successfully' };
        } catch (error) {
            return { isValid: false, message: `Minification error: ${error.message}` };
        }
    }
    
    static sort(jsonString) {
        const parseResult = this.parse(jsonString);
        if (!parseResult.isValid) {
            return parseResult;
        }
        
        try {
            const sorted = this.sortObjectKeys(parseResult.data);
            const sortedString = JSON.stringify(sorted, null, 4);
            return { isValid: true, data: sortedString, message: 'JSON keys sorted successfully' };
        } catch (error) {
            return { isValid: false, message: `Sorting error: ${error.message}` };
        }
    }
    
    static sortObjectKeys(obj) {
        if (Array.isArray(obj)) {
            return obj.map(item => this.sortObjectKeys(item));
        } else if (obj !== null && typeof obj === 'object') {
            const sorted = {};
            Object.keys(obj).sort().forEach(key => {
                sorted[key] = this.sortObjectKeys(obj[key]);
            });
            return sorted;
        }
        return obj;
    }
}

// FileHandler class for JSON file downloads
class FileHandler {
    static generateFilename() {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
        return `formatted-json-${timestamp}.json`;
    }
    
    static downloadJSON(content, filename = null) {
        if (!content || content.trim() === '') {
            throw new Error('Cannot download empty content');
        }
        
        const blob = new Blob([content], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = filename || this.generateFilename();
        
        // Append to body, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up the URL object
        URL.revokeObjectURL(url);
    }
}

// UIController class for DOM manipulation and event handling
class UIController {
    constructor() {
        this.jsonInput = document.getElementById('json-input');
        this.jsonOutput = document.getElementById('json-output');
        this.errorMessage = document.getElementById('error-message');
        
        // Action buttons
        this.beautifyBtn = document.getElementById('beautify-btn');
        this.minifyBtn = document.getElementById('minify-btn');
        this.sortBtn = document.getElementById('sort-btn');
        this.validateBtn = document.getElementById('validate-btn');
        this.downloadBtn = document.getElementById('download-btn');
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        this.beautifyBtn.addEventListener('click', () => this.handleBeautify());
        this.minifyBtn.addEventListener('click', () => this.handleMinify());
        this.sortBtn.addEventListener('click', () => this.handleSort());
        this.validateBtn.addEventListener('click', () => this.handleValidate());
        this.downloadBtn.addEventListener('click', () => this.handleDownload());
    }
    
    getInputValue() {
        return this.jsonInput.value.trim();
    }
    
    setOutput(content) {
        // Use textContent to preserve whitespace and formatting
        this.jsonOutput.textContent = content;
        // Ensure the output area has proper styling for preformatted text
        this.jsonOutput.style.whiteSpace = 'pre';
        this.jsonOutput.style.fontFamily = 'SF Mono, Monaco, Inconsolata, Roboto Mono, monospace';
    }
    
    getOutput() {
        return this.jsonOutput.textContent;
    }
    
    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.add('show');
    }
    
    hideError() {
        this.errorMessage.classList.remove('show');
    }
    
    clearOutput() {
        this.jsonOutput.textContent = '';
    }
    
    handleBeautify() {
        this.hideError();
        const input = this.getInputValue();
        
        if (!input) {
            this.showError('Please enter JSON to beautify');
            return;
        }
        
        const result = JSONProcessor.beautify(input);
        if (result.isValid) {
            this.setOutput(result.data);
        } else {
            this.showError(result.message);
        }
    }
    
    handleMinify() {
        this.hideError();
        const input = this.getInputValue();
        
        if (!input) {
            this.showError('Please enter JSON to minify');
            return;
        }
        
        const result = JSONProcessor.minify(input);
        if (result.isValid) {
            this.setOutput(result.data);
        } else {
            this.showError(result.message);
        }
    }
    
    handleSort() {
        this.hideError();
        const input = this.getInputValue();
        
        if (!input) {
            this.showError('Please enter JSON to sort');
            return;
        }
        
        const result = JSONProcessor.sort(input);
        if (result.isValid) {
            this.setOutput(result.data);
        } else {
            this.showError(result.message);
        }
    }
    
    handleValidate() {
        this.hideError();
        const input = this.getInputValue();
        
        if (!input) {
            this.showError('Please enter JSON to validate');
            return;
        }
        
        const result = JSONProcessor.validate(input);
        if (result.isValid) {
            this.showError('✓ Valid JSON');
            this.errorMessage.style.backgroundColor = '#27ae60';
            setTimeout(() => {
                this.hideError();
                this.errorMessage.style.backgroundColor = '#e74c3c';
            }, 2000);
        } else {
            this.showError(result.message);
        }
    }
    
    handleDownload() {
        this.hideError();
        const output = this.getOutput();
        
        if (!output || output.trim() === '') {
            this.showError('No content to download. Please format some JSON first.');
            return;
        }
        
        try {
            FileHandler.downloadJSON(output);
        } catch (error) {
            this.showError(`Download failed: ${error.message}`);
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize UI Controller and set up error handling pipeline
    try {
        const uiController = new UIController();
        
        // Global error handler for unhandled errors
        window.addEventListener('error', function(event) {
            console.error('Unhandled error:', event.error);
            if (uiController && uiController.showError) {
                uiController.showError('An unexpected error occurred. Please try again.');
            }
        });
        
        console.log('JSON Formatter Extension loaded successfully');
    } catch (error) {
        console.error('Failed to initialize JSON Formatter:', error);
        // Fallback error display if UI controller fails to initialize
        const errorDiv = document.getElementById('error-message');
        if (errorDiv) {
            errorDiv.textContent = 'Failed to initialize application. Please refresh the page.';
            errorDiv.classList.add('show');
        }
    }
});