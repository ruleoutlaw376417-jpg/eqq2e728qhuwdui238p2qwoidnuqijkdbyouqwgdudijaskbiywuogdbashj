class StateManager {
    constructor() {
        this.currentMode = 'youth';
    }

    setMode(mode) {
        this.currentMode = mode;
    }

    getMode() {
        return this.currentMode;
    }
}

// Expose globally for non-module script tags
window.StateManager = StateManager;
