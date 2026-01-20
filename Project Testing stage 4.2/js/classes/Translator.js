class Translator {
    constructor() {
        this.translations = {
            "fire": "excellent",
            "low-key": "secretly feeling",
            "kicks": "athletic shoes",
            "hangry": "hungry and irritable",
            "bet": "agreed",
            "cap": "lie",
            "no cap": "no lie",
            "ship": "support the relationship between",
            "flex": "show off",
            "vibe check": "assessment of the emotional state",
            "ghosted": "stopped all communication abruptly",
            "cringe": "embarrassing or awkward",
            "cheugy": "outdated or uncool",
            "stan": "devoted fan",
            "slay": "do an excellent job"
        };
    }

    addToHistory(modern, traditional) {
        const historyContainer = document.getElementById('translationHistory');
        if (!historyContainer) return;
        
        const newItem = document.createElement('div');
        newItem.className = 'history-item';
        newItem.innerHTML = `<div><strong>Modern:</strong> "${modern}" → <strong>Traditional:</strong> "${traditional}"</div>`;
        historyContainer.prepend(newItem);
    }

    performTranslation() {
        const modernTextarea = document.getElementById('modernText');
        const traditionalTextarea = document.getElementById('traditionalText');
        if (!modernTextarea || !traditionalTextarea) return;

        const modernText = modernTextarea.value.trim();
        const traditionalText = traditionalTextarea.value.trim();

        if (modernText && !traditionalText) {
            let result = modernText;
            for (const [modern, traditional] of Object.entries(this.translations)) {
                result = result.replace(new RegExp('\\b' + modern + '\\b', 'gi'), traditional);
            }
            traditionalTextarea.value = result;
            this.addToHistory(modernText, result);
        } else if (traditionalText && !modernText) {
            let result = traditionalText;
            for (const [modern, traditional] of Object.entries(this.translations)) {
                result = result.replace(new RegExp('\\b' + traditional + '\\b', 'gi'), modern);
            }
            modernTextarea.value = result;
            this.addToHistory(result, traditionalText);
        }
    }

    swap(modeToggle) {
        const modernTextarea = document.getElementById('modernText');
        const traditionalTextarea = document.getElementById('traditionalText');
        if (!modernTextarea || !traditionalTextarea) return;

        const originalModernContent = modernTextarea.value;
        const originalTraditionalContent = traditionalTextarea.value;

        modernTextarea.value = originalTraditionalContent;
        traditionalTextarea.value = originalModernContent;

        modeToggle.toggle();

        if (originalModernContent.trim() !== "" && originalTraditionalContent.trim() !== "") {
            modernTextarea.value = ""; 
        } else if (originalModernContent.trim() === "" && originalTraditionalContent.trim() !== "") {
            traditionalTextarea.value = "";
        } else if (originalModernContent.trim() !== "" && originalTraditionalContent.trim() === "") {
            modernTextarea.value = "";
        }
        
        this.performTranslation();
    }
}

// Expose globally for non-module script tags
window.Translator = Translator;
