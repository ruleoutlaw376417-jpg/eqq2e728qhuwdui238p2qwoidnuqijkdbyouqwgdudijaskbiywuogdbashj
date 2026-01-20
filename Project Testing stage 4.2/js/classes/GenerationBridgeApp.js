class GenerationBridgeApp {
    constructor() {
        this.stateManager = new StateManager();
        this.notificationManager = new NotificationManager();
        this.modeToggle = new ModeToggle(this.stateManager);
        this.accessibilityManager = new AccessibilityManager();
        this.profileManager = new ProfileManager();
        this.chatbot = new Chatbot();
        this.translator = new Translator();
        this.filterManager = new FilterManager();
        this.settingsManager = new SettingsManager(this.modeToggle, this.accessibilityManager);
        this.authManager = new AuthManager();
        this.storyManager = new StoryManager();
        this.navigationManager = new NavigationManager();
        this.messagesApp = null;
    }

    init() {
        console.log('GenerationBridge app loaded successfully!');

        this.navigationManager.setActiveLink();
        this.settingsManager.load();
        this.notificationManager.render('dropdown-notification-list', this.notificationManager.notifications);
        this.notificationManager.updateBadge();
        this.filterManager.filterMatches();
        this.filterManager.filterStories();

        const hasMessagesUI = document.getElementById('contactsList') && document.getElementById('chatArea');
        if (hasMessagesUI) {
            this.messagesApp = new MessagesApp();
        }

        this.setupEventListeners();
    }

    setupEventListeners() {
        document.body.addEventListener('click', (e) => {
            const notificationDropdown = document.getElementById('notification-dropdown');
            const notificationToggle = document.getElementById('notifications-toggle');
            const profileDropdown = document.getElementById('profile-dropdown');
            const profileButton = document.querySelector('.profile-icon-btn');

            if (notificationDropdown && notificationToggle &&
                !notificationDropdown.contains(e.target) &&
                !notificationToggle.contains(e.target)) {
                notificationDropdown.classList.remove('show');
            }

            if (profileDropdown && profileButton &&
                !profileDropdown.contains(e.target) &&
                !profileButton.contains(e.target)) {
                profileDropdown.classList.remove('show');
            }
        });

        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.chatbot.sendMessage();
                }
            });
        }
    }
}

// Expose globally for non-module script tags
window.GenerationBridgeApp = GenerationBridgeApp;
