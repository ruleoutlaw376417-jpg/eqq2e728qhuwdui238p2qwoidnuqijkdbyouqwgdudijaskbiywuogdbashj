// ===== BEGIN js/classes/Contact.js =====
class Contact {
    constructor(id, name, avatar, age, generation, interests, online = false) {
        this.id = id;
        this.name = name;
        this.avatar = avatar;
        this.age = age;
        this.generation = generation;
        this.interests = interests;
        this.online = online;
    }
}

// Expose globally for non-module script tags
window.Contact = Contact;
// ===== END {rel} =====


// ===== BEGIN js/classes/Message.js =====
class Message {
    constructor(id, senderId, text, timestamp, isRead = false) {
        this.id = id;
        this.senderId = senderId;
        this.text = text;
        this.timestamp = timestamp;
        this.isRead = isRead;
    }
}

// Expose globally for non-module script tags
window.onmessage = Message;
// ===== END {rel} =====


// ===== BEGIN js/classes/Conversation.js =====
class Conversation {
    constructor(contactId) {
        this.contactId = contactId;
        this.messages = [];
        this.lastMessageTime = null;
        this.unreadCount = 0;
    }

    addMessage(message) {
        this.messages.push(message);
        this.lastMessageTime = message.timestamp;
        if (message.senderId !== 'user') {
            this.unreadCount++;
        }
    }

    markAsRead() {
        this.unreadCount = 0;
        this.messages.forEach(msg => msg.isRead = true);
    }

    getLastMessage() {
        return this.messages[this.messages.length - 1];
    }
}

// Expose globally for non-module script tags
window.Conversation = Conversation;
// ===== END {rel} =====


// ===== BEGIN js/classes/StateManager.js =====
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
// ===== END {rel} =====


// ===== BEGIN js/classes/NotificationManager.js =====
class NotificationManager {
    constructor() {
        this.notifications = this.getInitialNotifications();
    }

    getInitialNotifications() {
        const saved = localStorage.getItem('notifications');
        if (saved) {
            return JSON.parse(saved);
        }
        return [
            { id: 1, title: "New Match!", content: "You've been matched with David Miller. Start chatting now!", icon: "🤝", time: "5 min ago", isRead: false },
            { id: 2, title: "Event Reminder", content: "Your Community Garden Workshop starts tomorrow!", icon: "📅", time: "3 hours ago", isRead: false },
            { id: 3, title: "New Story", content: "Check out Margaret Chen's new story: 'The Day I Learned Patience'", icon: "📖", time: "1 day ago", isRead: true },
            { id: 4, title: "Chat Reply", content: "Sophie Johnson replied to your message.", icon: "💬", time: "2 days ago", isRead: true },
        ];
    }

    updateBadge() {
        const badge = document.getElementById('notificationBadge');
        if (!badge) return;
        
        const unreadCount = this.notifications.filter(n => !n.isRead).length;

        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }

    clear() {
        this.notifications.length = 0;
        localStorage.setItem('notifications', JSON.stringify(this.notifications));
        this.updateBadge();
        this.render('dropdown-notification-list', this.notifications);
    }

    toggleDropdown() {
        const dropdown = document.getElementById('notification-dropdown');
        if (!dropdown) return;
        
        const isShowing = dropdown.classList.contains('show');
        
        const profileDropdown = document.getElementById('profile-dropdown');
        if (profileDropdown) {
            profileDropdown.classList.remove('show');
        }

        if (!isShowing) {
            dropdown.classList.add('show');
        } else {
            dropdown.classList.remove('show');
        }
    }

    closeDropdown() {
        const dropdown = document.getElementById('notification-dropdown');
        if (dropdown) {
            dropdown.classList.remove('show');
        }
    }

    render(containerId, notifications) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';

        const itemsToShow = (containerId === 'dropdown-notification-list') ? notifications.slice(0, 3) : notifications;
        if (itemsToShow.length === 0) {
            container.innerHTML = `<div style="text-align: center; padding: 1rem; color: var(--youth-text-dim);">No notifications</div>`;
            return;
        }

        itemsToShow.forEach(notification => {
            const item = document.createElement('div');
            item.className = 'notification-item';
            if (notification.isRead) {
                item.style.opacity = '0.7';
            }
            item.innerHTML = `
                <div class="notification-icon">${notification.icon}</div>
                <div class="notification-content">
                    <h4>${notification.title}</h4>
                    <p>${notification.content}</p>
                    <div class="notification-time">${notification.time}</div>
                </div>
            `;
            container.appendChild(item);
        });
    }
}

// Expose globally for non-module script tags
window.NotificationManager = NotificationManager;
// ===== END {rel} =====


// ===== BEGIN js/classes/ModeToggle.js =====
class ModeToggle {
    constructor(stateManager) {
        this.stateManager = stateManager;
    }

    toggle() {
        const body = document.body;
        const toggleSlider = document.querySelector('.mode-toggle .toggle-slider');

        if (body.classList.contains('youth-mode')) {
            body.classList.remove('youth-mode');
            body.classList.add('senior-mode');
            toggleSlider.style.transform = 'translateX(28px)';
            this.stateManager.setMode('senior');
            localStorage.setItem('displayMode', 'senior');
        } else {
            body.classList.remove('senior-mode');
            body.classList.add('youth-mode');
            toggleSlider.style.transform = 'translateX(0)';
            this.stateManager.setMode('youth');
            localStorage.setItem('displayMode', 'youth');
        }

        const fontSizeSelect = document.getElementById('fontSizeSelect');
        if (fontSizeSelect) {
            this.changeFontSize(fontSizeSelect.value);
        }
    }

    changeFontSize(size) {
        const root = document.documentElement;
        switch (size) {
            case 'large':
                root.style.setProperty('font-size', '1.1em');
                break;
            case 'extra-large':
                root.style.setProperty('font-size', '1.25em');
                break;
            default:
                root.style.setProperty('font-size', '1em');
        }
        localStorage.setItem('fontSize', size);
    }
}

// Expose globally for non-module script tags
window.ModeToggle = ModeToggle;
// ===== END {rel} =====


// ===== BEGIN js/classes/AccessibilityManager.js =====
class AccessibilityManager {
    constructor() {
        this.contrastEnabled = false;
        this.voiceReadingEnabled = false;
    }

    toggleHighContrast() {
        this.contrastEnabled = !this.contrastEnabled;
        const toggleControl = document.getElementById('contrastToggle');

        toggleControl.setAttribute('data-enabled', this.contrastEnabled);

        if (this.contrastEnabled) {
            document.body.style.filter = 'contrast(1.5)';
            localStorage.setItem('highContrast', 'true');
        } else {
            document.body.style.filter = '';
            localStorage.setItem('highContrast', 'false');
        }
    }

    toggleVoiceReading() {
        this.voiceReadingEnabled = !this.voiceReadingEnabled;
        const toggleControl = document.getElementById('voiceToggle');
        toggleControl.setAttribute('data-enabled', this.voiceReadingEnabled);

        if (this.voiceReadingEnabled) {
            console.log('Voice reading enabled');
            localStorage.setItem('voiceReading', 'true');
        } else {
            console.log('Voice reading disabled');
            localStorage.setItem('voiceReading', 'false');
        }
    }

    changeAnimationSpeed(speed) {
        const root = document.documentElement;

        switch (speed) {
            case 'fast':
                root.style.setProperty('--animation-duration', '0.15s');
                break;
            case 'slow':
                root.style.setProperty('--animation-duration', '0.6s');
                break;
            case 'none':
                root.style.setProperty('--animation-duration', '0s');
                break;
            default:
                root.style.setProperty('--animation-duration', '0.3s');
        }
        localStorage.setItem('animationSpeed', speed);
    }
}

// Expose globally for non-module script tags
window.AccessibilityManager = AccessibilityManager;
// ===== END {rel} =====


// ===== BEGIN js/classes/ProfileManager.js =====
class ProfileManager {
    toggleDropdown() {
        const dropdown = document.getElementById('profile-dropdown');
        if (!dropdown) return;
        
        const isShowing = dropdown.classList.contains('show');
        
        const notificationDropdown = document.getElementById('notification-dropdown');
        if (notificationDropdown) {
            notificationDropdown.classList.remove('show');
        }
        
        if (!isShowing) {
            dropdown.classList.add('show');
        } else {
            dropdown.classList.remove('show');
        }
    }

    handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('isLoggedIn');
            window.location.href = 'login.html';
        }
    }
}

// Expose globally for non-module script tags
window.ProfileManager = ProfileManager;
// ===== END {rel} =====


// ===== BEGIN js/classes/Chatbot.js =====
class Chatbot {
    sendMessage() {
        const input = document.getElementById('chatInput');
        const messagesContainer = document.getElementById('chatMessages');
        if (!input || !messagesContainer) return;
        if (input.value.trim() === '') return;

        const userMessage = document.createElement('div');
        userMessage.className = 'message user';
        userMessage.innerHTML = `<p>${input.value}</p>`;
        messagesContainer.appendChild(userMessage);

        const messageText = input.value;
        input.value = '';

        setTimeout(() => {
            const botMessage = document.createElement('div');
            botMessage.className = 'message bot';
            botMessage.innerHTML = `<p>That's a great topic! I can help you explore that further. Would you like some conversation starters related to "${messageText}"?</p>`;
            messagesContainer.appendChild(botMessage);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 1000);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    suggestTopic() {
        const messagesContainer = document.getElementById('chatMessages');
        if (!messagesContainer) return;
        
        const topics = [
            "What hobbies did you enjoy in your youth?",
            "Can you tell me about a significant historical event you experienced?",
            "What technology change surprised you the most?",
            "What's a family tradition that's important to you?",
            "What advice would you give your younger self?"
        ];
        const randomTopic = topics[Math.floor(Math.random() * topics.length)];
        const botMessage = document.createElement('div');
        botMessage.className = 'message bot';
        botMessage.innerHTML = `<p>💡 Topic suggestion: "${randomTopic}"<br><br>...you can copy this into the chat or try a suggestion below.</p>`;
        messagesContainer.appendChild(botMessage);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    translateMessage() {
        window.location.href = 'translator.html';
    }
}

// Expose globally for non-module script tags
window.Chatbot = Chatbot;
// ===== END {rel} =====


// ===== BEGIN js/classes/Translator.js =====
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
// ===== END {rel} =====


// ===== BEGIN js/classes/FilterManager.js =====
class FilterManager {
    toggleMatchFilter(button) {
        const filter = button.getAttribute('data-filter');
        const allButton = document.querySelector('#matchFilterBar button[data-filter="all"]');
        const allFilterButtons = document.querySelectorAll('#matchFilterBar .filter-btn');

        if (filter === 'all') {
            allFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        } else {
            allButton.classList.remove('active');
            button.classList.toggle('active');

            const activeFilters = Array.from(allFilterButtons).filter(btn => btn.classList.contains('active'));
            if (activeFilters.length === 0) {
                allButton.classList.add('active');
            }
        }

        this.filterMatches();
    }

    filterMatches() {
        const matchGrid = document.getElementById('matchGrid');
        if (!matchGrid) return;
        
        const matches = matchGrid.querySelectorAll('.match-card');
        const activeFilters = Array.from(document.querySelectorAll('#matchFilterBar .filter-btn.active'))
            .map(btn => btn.getAttribute('data-filter'))
            .filter(filter => filter !== 'all');

        if (activeFilters.length === 0) {
            matches.forEach(match => match.style.display = 'flex');
        } else {
            matches.forEach(match => {
                const matchCategory = match.getAttribute('data-category');
                if (activeFilters.includes(matchCategory)) {
                    match.style.display = 'flex';
                } else {
                    match.style.display = 'none';
                }
            });
        }
    }

    toggleStoryFilter(button) {
        const filter = button.getAttribute('data-filter');
        const allButton = document.querySelector('#storyFilterBar button[data-filter="all"]');
        const allFilterButtons = document.querySelectorAll('#storyFilterBar .filter-btn');

        if (filter === 'all') {
            allFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        } else {
            allButton.classList.remove('active');
            button.classList.toggle('active');

            const activeFilters = Array.from(allFilterButtons).filter(btn => btn.classList.contains('active'));
            if (activeFilters.length === 0) {
                allButton.classList.add('active');
            }
        }

        this.filterStories();
    }

    filterStories() {
        const storyGrid = document.getElementById('storyGrid');
        if (!storyGrid) return;
        
        const stories = storyGrid.querySelectorAll('.story-card');
        const activeFilters = Array.from(document.querySelectorAll('#storyFilterBar .filter-btn.active'))
            .map(btn => btn.getAttribute('data-filter'))
            .filter(filter => filter !== 'all');

        if (activeFilters.length === 0) {
            stories.forEach(story => story.style.display = 'block');
        } else {
            stories.forEach(story => {
                const storyCategory = story.getAttribute('data-category');
                if (activeFilters.includes(storyCategory)) {
                    story.style.display = 'block';
                } else {
                    story.style.display = 'none';
                }
            });
        }
    }

    toggleChallengeFilter(button) {
        const filter = button.getAttribute('data-filter');
        const allButton = document.querySelector('#challengeFilterBar button[data-filter="all"]');
        const allFilterButtons = document.querySelectorAll('#challengeFilterBar .filter-btn');

        if (filter === 'all') {
            allFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        } else {
            allButton.classList.remove('active');
            button.classList.toggle('active');

            const activeFilters = Array.from(allFilterButtons).filter(btn => btn.classList.contains('active'));
            if (activeFilters.length === 0) {
                allButton.classList.add('active');
            }
        }

        this.filterChallenges();
    }

    filterChallenges() {
        const ongoingGrid = document.getElementById('ongoingGrid');
        const resolvedGrid = document.getElementById('resolvedGrid');
        if (!ongoingGrid || !resolvedGrid) return;
        
        const ongoingCards = ongoingGrid.querySelectorAll('.story-card');
        const resolvedCards = resolvedGrid.querySelectorAll('.story-card');
        const activeFilters = Array.from(document.querySelectorAll('#challengeFilterBar .filter-btn.active'))
            .map(btn => btn.getAttribute('data-filter'))
            .filter(filter => filter !== 'all');

        if (activeFilters.length === 0) {
            ongoingCards.forEach(card => card.style.display = 'block');
            resolvedCards.forEach(card => card.style.display = 'block');
        } else {
            ongoingCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                card.style.display = activeFilters.includes(cardCategory) ? 'block' : 'none';
            });
            resolvedCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                card.style.display = activeFilters.includes(cardCategory) ? 'block' : 'none';
            });
        }
    }

    searchChallenges() {
        const searchTerm = document.getElementById('challengeSearch').value.toLowerCase();
        const ongoingCards = document.querySelectorAll('#ongoingGrid .story-card');
        const resolvedCards = document.querySelectorAll('#resolvedGrid .story-card');

        [...ongoingCards, ...resolvedCards].forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const preview = card.querySelector('.story-preview').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || preview.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Expose globally for non-module script tags
window.FilterManager = FilterManager;
// ===== END {rel} =====


// ===== BEGIN js/classes/SettingsManager.js =====
class SettingsManager {
    constructor(modeToggle, accessibilityManager) {
        this.modeToggle = modeToggle;
        this.accessibilityManager = accessibilityManager;
    }

    load() {
        const savedMode = localStorage.getItem('displayMode');
        if (savedMode === 'senior') {
            document.body.classList.remove('youth-mode');
            document.body.classList.add('senior-mode');
            const toggleSlider = document.querySelector('.mode-toggle .toggle-slider');
            if (toggleSlider) {
                toggleSlider.style.transform = 'translateX(28px)';
            }
            this.modeToggle.stateManager.setMode('senior');
        }

        const savedFontSize = localStorage.getItem('fontSize');
        const fontSizeSelect = document.getElementById('fontSizeSelect');
        if (savedFontSize && fontSizeSelect) {
            fontSizeSelect.value = savedFontSize;
            this.modeToggle.changeFontSize(savedFontSize);
        }

        const savedContrast = localStorage.getItem('highContrast');
        if (savedContrast === 'true') {
            this.accessibilityManager.contrastEnabled = true;
            const toggleControl = document.getElementById('contrastToggle');
            if (toggleControl) {
                toggleControl.setAttribute('data-enabled', 'true');
            }
            document.body.style.filter = 'contrast(1.5)';
        }

        const savedVoice = localStorage.getItem('voiceReading');
        if (savedVoice === 'true') {
            this.accessibilityManager.voiceReadingEnabled = true;
            const toggleControl = document.getElementById('voiceToggle');
            if (toggleControl) {
                toggleControl.setAttribute('data-enabled', 'true');
            }
        }

        const savedAnimation = localStorage.getItem('animationSpeed');
        const animationSelect = document.getElementById('animationSpeed');
        if (savedAnimation && animationSelect) {
            animationSelect.value = savedAnimation;
            this.accessibilityManager.changeAnimationSpeed(savedAnimation);
        }
    }
}

// Expose globally for non-module script tags
window.SettingsManager = SettingsManager;
// ===== END {rel} =====


// ===== BEGIN js/classes/AuthManager.js =====
class AuthManager {
    handleLogin(event) {
        event.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');

        const storedUser = localStorage.getItem('userData');
        
        if (!storedUser) {
            errorMessage.textContent = 'No account found. Please sign up first.';
            errorMessage.style.display = 'block';
            return;
        }

        const userData = JSON.parse(storedUser);

        if (userData.email === email && userData.password === password) {
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'index.html';
        } else {
            errorMessage.textContent = 'Invalid email or password. Please try again.';
            errorMessage.style.display = 'block';
        }
    }

    handleSignup(event) {
        event.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const age = document.getElementById('age').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const errorMessage = document.getElementById('errorMessage');
        const successMessage = document.getElementById('successMessage');

        errorMessage.style.display = 'none';
        successMessage.style.display = 'none';

        if (password !== confirmPassword) {
            errorMessage.textContent = 'Passwords do not match. Please try again.';
            errorMessage.style.display = 'block';
            return;
        }

        const existingUser = localStorage.getItem('userData');
        if (existingUser) {
            const userData = JSON.parse(existingUser);
            if (userData.email === email) {
                errorMessage.textContent = 'An account with this email already exists. Please log in.';
                errorMessage.style.display = 'block';
                return;
            }
        }

        const userData = {
            name: name,
            email: email,
            age: age,
            password: password
        };

        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');

        successMessage.textContent = 'Account created successfully! Redirecting...';
        successMessage.style.display = 'block';

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
}

// Expose globally for non-module script tags
window.AuthManager = AuthManager;
// ===== END {rel} =====


// ===== BEGIN js/classes/StoryManager.js =====
class StoryManager {
    expandPost(postId) {
        const card = document.getElementById(postId).closest('.story-card');
        const expanded = document.getElementById(postId);
        
        card.querySelector('.story-header').style.display = 'none';
        card.querySelector('.story-preview').style.display = 'none';
        card.querySelector('.btn-secondary').style.display = 'none';
        card.querySelector('.category-badge').style.display = 'none';
        expanded.style.display = 'block';
    }

    collapsePost(postId) {
        const card = document.getElementById(postId).closest('.story-card');
        const expanded = document.getElementById(postId);
        
        card.querySelector('.story-header').style.display = 'block';
        card.querySelector('.story-preview').style.display = 'block';
        card.querySelector('.btn-secondary').style.display = 'inline-block';
        card.querySelector('.category-badge').style.display = 'inline-block';
        expanded.style.display = 'none';
    }
}

// Expose globally for non-module script tags
window.StoryManager = StoryManager;
// ===== END {rel} =====


// ===== BEGIN js/classes/MessagesApp.js =====
class MessagesApp {
    constructor() {
        this.currentUser = 'user';
        this.contacts = this.initializeContacts();
        this.conversations = this.initializeConversations();
        this.activeContactId = null;
        this.init();
    }

    initializeContacts() {
        return [
            new Contact('david_miller', 'David Miller', '👴', 72, 'Senior', ['Tech', 'History', 'Puzzles'], true),
            new Contact('robert_thompson', 'Robert Thompson', '👴', 68, 'Senior', ['Art', 'Crafts', 'Photography'], false),
            new Contact('sophie_johnson', 'Sophie Johnson', '👧', 21, 'Youth', ['Music', 'Dance', 'Cooking'], true),
            new Contact('james_wilson', 'James Wilson', '👴', 75, 'Senior', ['Sports', 'Fitness', 'Travel'], false),
            new Contact('eleanor_martinez', 'Eleanor Martinez', '👵', 69, 'Senior', ['Reading', 'Writing', 'History'], true),
            new Contact('alex_lee', 'Alex Lee', '👦', 19, 'Youth', ['Gaming', 'Tech', 'Puzzles'], true),
            new Contact('margaret_chen', 'Margaret Chen', '👵', 65, 'Senior', ['Cooking', 'Baking', 'Gardening'], false),
            new Contact('lily_chen', 'Lily Chen', '👧', 18, 'Youth', ['Reading', 'Writing', 'Poetry'], false)
        ];
    }

    initializeConversations() {
        const conversations = {};
        
        conversations['david_miller'] = new Conversation('david_miller');
        conversations['david_miller'].addMessage(new Message(1, 'david_miller', 'Hi! I saw we matched on interests. Would love to learn about modern smartphones!', new Date('2025-01-19T10:30:00'), true));
        conversations['david_miller'].addMessage(new Message(2, 'user', 'Hello David! I\'d be happy to help you with smartphones. What would you like to learn first?', new Date('2025-01-19T10:35:00'), true));
        conversations['david_miller'].addMessage(new Message(3, 'david_miller', 'How do I use these new camera features? They\'re so different from my old camera!', new Date('2025-01-19T10:40:00'), false));

        conversations['sophie_johnson'] = new Conversation('sophie_johnson');
        conversations['sophie_johnson'].addMessage(new Message(1, 'user', 'Hey Sophie! I love that you\'re interested in traditional folk songs.', new Date('2025-01-18T14:20:00'), true));
        conversations['sophie_johnson'].addMessage(new Message(2, 'sophie_johnson', 'Thanks! My grandmother used to sing them. Do you know any good ones?', new Date('2025-01-18T14:25:00'), true));
        conversations['sophie_johnson'].addMessage(new Message(3, 'user', 'I know quite a few! Would you like me to share some recordings?', new Date('2025-01-18T14:30:00'), true));
        conversations['sophie_johnson'].addMessage(new Message(4, 'sophie_johnson', 'That would be amazing! Also, can I share some family cooking recipes with you?', new Date('2025-01-19T09:15:00'), false));

        conversations['eleanor_martinez'] = new Conversation('eleanor_martinez');
        conversations['eleanor_martinez'].addMessage(new Message(1, 'eleanor_martinez', 'Hello! I noticed you enjoy reading too. What genres do you prefer?', new Date('2025-01-17T16:00:00'), true));
        conversations['eleanor_martinez'].addMessage(new Message(2, 'user', 'I love historical fiction and mystery novels. How about you?', new Date('2025-01-17T16:10:00'), true));
        conversations['eleanor_martinez'].addMessage(new Message(3, 'eleanor_martinez', 'Classic literature is my passion! Have you read any Dickens lately?', new Date('2025-01-19T11:00:00'), false));

        conversations['alex_lee'] = new Conversation('alex_lee');
        conversations['alex_lee'].addMessage(new Message(1, 'user', 'Hey Alex! I see you\'re into retro gaming. What\'s your favorite classic game?', new Date('2025-01-19T08:00:00'), true));
        conversations['alex_lee'].addMessage(new Message(2, 'alex_lee', 'Definitely The Legend of Zelda: A Link to the Past! Have you played it?', new Date('2025-01-19T08:05:00'), false));

        return conversations;
    }

    init() {
        this.renderContactsList();
        this.checkURLParams();
    }

    checkURLParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const contactId = urlParams.get('contact');
        if (contactId && this.contacts.find(c => c.id === contactId)) {
            this.openChat(contactId);
        }
    }

    renderContactsList() {
        const contactsList = document.getElementById('contactsList');
        contactsList.innerHTML = '';

        const sortedContacts = [...this.contacts].sort((a, b) => {
            const convA = this.conversations[a.id];
            const convB = this.conversations[b.id];
            if (!convA) return 1;
            if (!convB) return -1;
            return (convB.lastMessageTime || 0) - (convA.lastMessageTime || 0);
        });

        sortedContacts.forEach(contact => {
            const conversation = this.conversations[contact.id];
            const lastMessage = conversation?.getLastMessage();
            const contactItem = document.createElement('div');
            contactItem.className = `contact-item ${this.activeContactId === contact.id ? 'active' : ''}`;
            contactItem.onclick = () => this.openChat(contact.id);

            let preview = 'No messages yet';
            let time = '';
            if (lastMessage) {
                preview = lastMessage.text.length > 40 ? lastMessage.text.substring(0, 40) + '...' : lastMessage.text;
                time = this.formatTime(lastMessage.timestamp);
            }

            contactItem.innerHTML = `
                <div class="contact-avatar">
                    ${contact.avatar}
                    ${contact.online ? '<div class="online-indicator"></div>' : ''}
                </div>
                <div class="contact-info">
                    <div class="contact-name">${contact.name}</div>
                    <div class="contact-preview">${preview}</div>
                </div>
                <div class="contact-meta">
                    ${time ? `<div class="contact-time">${time}</div>` : ''}
                    ${conversation && conversation.unreadCount > 0 ? `<div class="unread-badge">${conversation.unreadCount}</div>` : ''}
                </div>
            `;

            contactsList.appendChild(contactItem);
        });
    }

    openChat(contactId) {
        this.activeContactId = contactId;
        const contact = this.contacts.find(c => c.id === contactId);
        const conversation = this.conversations[contactId];

        if (conversation) {
            conversation.markAsRead();
        }

        this.renderContactsList();
        this.renderChatArea(contact, conversation);

        if (window.innerWidth <= 968) {
            document.getElementById('contactsSidebar').classList.remove('mobile-show');
        }

        setTimeout(() => {
            const messagesArea = document.querySelector('.chat-messages-area');
            if (messagesArea) {
                messagesArea.scrollTop = messagesArea.scrollHeight;
            }
        }, 100);
    }

    renderChatArea(contact, conversation) {
        const chatArea = document.getElementById('chatArea');
        const statusText = contact.online ? 'Online' : `${contact.age} years old • ${contact.generation}`;

        chatArea.innerHTML = `
            <div class="chat-header">
                <button class="back-button" onclick="messagesApp.showMobileContacts()">← Contacts</button>
                <div class="chat-header-avatar">${contact.avatar}</div>
                <div class="chat-header-info">
                    <h3>${contact.name}</h3>
                    <div class="chat-header-status">${statusText}</div>
                </div>
            </div>
            <div class="chat-messages-area" id="chatMessagesArea">
                ${this.renderMessages(conversation)}
            </div>
            <div class="chat-input-area">
                <div class="chat-input-wrapper">
                    <textarea class="chat-input-field" id="messageInput" placeholder="Type your message..." rows="1" onkeydown="messagesApp.handleKeyPress(event)"></textarea>
                </div>
                <button class="send-button" onclick="messagesApp.sendMessage()">Send</button>
            </div>
        `;

        const textarea = document.getElementById('messageInput');
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 150) + 'px';
        });
    }

    renderMessages(conversation) {
        if (!conversation || conversation.messages.length === 0) {
            return '<div class="empty-state"><div class="empty-state-icon">👋</div><h3>Start the conversation!</h3><p>Send a message to begin chatting</p></div>';
        }

        let html = '';
        let lastDate = null;

        conversation.messages.forEach(message => {
            const messageDate = this.formatDate(message.timestamp);
            if (messageDate !== lastDate) {
                html += `<div class="date-separator">${messageDate}</div>`;
                lastDate = messageDate;
            }

            const isSent = message.senderId === 'user';
            html += `
                <div class="message-group ${isSent ? 'sent' : 'received'}">
                    <div class="message-bubble">${this.escapeHtml(message.text)}</div>
                    <div class="message-time">${this.formatMessageTime(message.timestamp)}</div>
                </div>
            `;
        });

        return html;
    }

    sendMessage() {
        const input = document.getElementById('messageInput');
        const text = input.value.trim();

        if (!text || !this.activeContactId) return;

        const conversation = this.conversations[this.activeContactId];
        if (!conversation) {
            this.conversations[this.activeContactId] = new Conversation(this.activeContactId);
        }

        const newMessage = new Message(
            Date.now(),
            'user',
            text,
            new Date(),
            true
        );

        this.conversations[this.activeContactId].addMessage(newMessage);

        input.value = '';
        input.style.height = 'auto';

        const contact = this.contacts.find(c => c.id === this.activeContactId);
        this.renderChatArea(contact, this.conversations[this.activeContactId]);
        this.renderContactsList();

        setTimeout(() => {
            this.simulateResponse();
        }, 2000 + Math.random() * 1000);

        setTimeout(() => {
            const messagesArea = document.querySelector('.chat-messages-area');
            if (messagesArea) {
                messagesArea.scrollTop = messagesArea.scrollHeight;
            }
        }, 100);
    }

    simulateResponse() {
        if (!this.activeContactId) return;

        const responses = [
            "That's really interesting! Tell me more.",
            "I appreciate you sharing that with me.",
            "That's a great point! I hadn't thought of it that way.",
            "Thanks for explaining that. It makes a lot of sense now.",
            "I'd love to learn more about that!",
            "That sounds wonderful! When can we discuss this further?",
            "I completely understand. Thanks for being patient with me.",
            "That's fascinating! Your perspective is really valuable."
        ];

        const responseMessage = new Message(
            Date.now(),
            this.activeContactId,
            responses[Math.floor(Math.random() * responses.length)],
            new Date(),
            false
        );

        this.conversations[this.activeContactId].addMessage(responseMessage);

        const contact = this.contacts.find(c => c.id === this.activeContactId);
        this.renderChatArea(contact, this.conversations[this.activeContactId]);
        this.renderContactsList();

        setTimeout(() => {
            const messagesArea = document.querySelector('.chat-messages-area');
            if (messagesArea) {
                messagesArea.scrollTop = messagesArea.scrollHeight;
            }
        }, 100);
    }

    handleKeyPress(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.sendMessage();
        }
    }

    filterContacts(searchTerm) {
        const contactItems = document.querySelectorAll('.contact-item');
        const term = searchTerm.toLowerCase();

        contactItems.forEach(item => {
            const name = item.querySelector('.contact-name').textContent.toLowerCase();
            item.style.display = name.includes(term) ? 'flex' : 'none';
        });
    }

    showMobileContacts() {
        document.getElementById('contactsSidebar').classList.add('mobile-show');
    }

    hideMobileContacts() {
        document.getElementById('contactsSidebar').classList.remove('mobile-show');
    }

    formatTime(date) {
        const now = new Date();
        const msgDate = new Date(date);
        const diffMinutes = Math.floor((now - msgDate) / 60000);

        if (diffMinutes < 1) return 'Now';
        if (diffMinutes < 60) return `${diffMinutes}m`;
        if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h`;
        if (diffMinutes < 10080) return `${Math.floor(diffMinutes / 1440)}d`;
        
        return msgDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    formatMessageTime(date) {
        return new Date(date).toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
    }

    formatDate(date) {
        const msgDate = new Date(date);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (msgDate.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (msgDate.toDateString() === yesterday.toDateString()) {
            return 'Yesterday';
        } else {
            return msgDate.toLocaleDateString('en-US', { 
                weekday: 'long',
                month: 'long', 
                day: 'numeric'
            });
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Expose globally for non-module script tags
window.MessagesApp = MessagesApp;
// ===== END {rel} =====


// ===== BEGIN js/classes/NavigationManager.js =====
class NavigationManager {
    setActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-links a');

        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
}

// Expose globally for non-module script tags
window.NavigationManager = NavigationManager;
// ===== END {rel} =====


// ===== BEGIN js/classes/GenerationBridgeApp.js =====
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
// ===== END {rel} =====


// ===== BEGIN admin.js =====
// Admin Login Handler FUCK THIS SHITTTTTTTTTTTTTTTTTTTT
function handleAdminLogin(event) {
    event.preventDefault();
    
    const adminEmail = document.getElementById('adminEmail').value;
    const adminPassword = document.getElementById('adminPassword').value;
    const adminErrorMessage = document.getElementById('adminErrorMessage');

    // Hardcoded admin credentials for demo remove this when DB reeshman
    const ADMIN_EMAIL = 'admin@generationbridge.com';
    const ADMIN_PASSWORD = 'admin123';

    if (adminEmail === ADMIN_EMAIL && adminPassword === ADMIN_PASSWORD) {
        localStorage.setItem('isAdminLoggedIn', 'true');
        window.location.href = 'adminhome.html';
    } else {
        adminErrorMessage.textContent = 'Invalid admin credentials. Please try again.';
        adminErrorMessage.style.display = 'block';
    }
}

// Admin Logout Handler
function handleAdminLogout() {
    if (confirm('Are you sure you want to logout from admin panel?')) {
        localStorage.removeItem('isAdminLoggedIn');
        window.location.href = 'adminlog.html';
    }
}

// Check Admin Authentication
function checkAdminAuth() {
    const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn');
    const currentPage = window.location.pathname;
    
    if (!isAdminLoggedIn && currentPage.includes('admin-') && !currentPage.includes('admin-login')) {
        window.location.href = 'admin-login.html';
    }
}

// Admin Functions - Suspend User fuck this line
function adminSuspendUser(userId) {
    if (confirm('Are you sure you want to suspend this user?')) {
        const userCard = document.querySelector(`[data-admin-user-id="${userId}"]`);
        if (userCard) {
            const userName = userCard.querySelector('h3').textContent;
            alert(`User "${userName}" has been suspended for 7 days.`);
            // Add visual indication
            userCard.style.opacity = '0.5';
            userCard.style.border = '2px solid #f59e0b';
        }
    }
}

// Admin Functions - Ban User Does Jerab do 
function adminBanUser(userId) {
    if (confirm('Are you sure you want to permanently ban this user? This action cannot be undone.')) {
        const userCard = document.querySelector(`[data-admin-user-id="${userId}"]`);
        if (userCard) {
            const userName = userCard.querySelector('h3').textContent;
            alert(`User "${userName}" has been permanently banned from the platform.`);
            userCard.remove();
        }
    }
}

// Admin Functions - Delete User from Match-Up brooooooooooooo its been 6 hrs since i ate at 5am
function adminDeleteUser(matchId) {
    if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
        const userCard = document.querySelector(`[data-admin-match-id="${matchId}"]`);
        if (userCard) {
            const userName = userCard.querySelector('h3').textContent;
            alert(`User "${userName}" has been deleted from the platform.`);
            userCard.remove();
        }
    }
}

// Admin Functions - Delete Skill Post
function adminDeleteSkillPost(skillId) {
    if (confirm('Are you sure you want to delete this skill post?')) {
        const skillCard = document.querySelector(`[data-admin-skill-id="${skillId}"]`);
        if (skillCard) {
            const skillTitle = skillCard.querySelector('h3').textContent;
            alert(`Skill post "${skillTitle}" has been deleted.`);
            skillCard.remove();
        }
    }
}

// Admin Functions - Delete Story
function adminDeleteStory(storyId) {
    if (confirm('Are you sure you want to delete this story?')) {
        const storyCard = document.querySelector(`[data-admin-story-id="${storyId}"]`);
        if (storyCard) {
            const storyTitle = storyCard.querySelector('h3').textContent;
            alert(`Story "${storyTitle}" has been deleted.`);
            storyCard.remove();
        }
    }
}

// Initialize Admin Check on Page Load fuck this
document.addEventListener('DOMContentLoaded', () => {
    checkAdminAuth();
});
// Admin Story Post Expand/Collapse Functions
function adminExpandStoryPost(postId) {
    const expandedSection = document.getElementById(postId);
    const card = expandedSection.closest('.story-card');
    
    // Hide preview elements
    const header = card.querySelector('.story-header');
    const preview = card.querySelector('.story-preview');
    const viewBtn = card.querySelector('.btn-secondary');
    const deleteBtn = card.querySelector('.btn-primary');
    const badge = card.querySelector('.category-badge');
    
    if (header) header.style.display = 'none';
    if (preview) preview.style.display = 'none';
    if (viewBtn) viewBtn.style.display = 'none';
    if (deleteBtn) deleteBtn.style.display = 'none';
    if (badge) badge.style.display = 'none';
    
    // Show expanded content
    expandedSection.style.display = 'block';
}

function adminCollapseStoryPost(postId) {
    const expandedSection = document.getElementById(postId);
    const card = expandedSection.closest('.story-card');
    
    // Show preview elements
    const header = card.querySelector('.story-header');
    const preview = card.querySelector('.story-preview');
    const viewBtn = card.querySelector('.btn-secondary');
    const deleteBtn = card.querySelector('.btn-primary');
    const badge = card.querySelector('.category-badge');
    
    if (header) header.style.display = 'block';
    if (preview) preview.style.display = 'block';
    if (viewBtn) viewBtn.style.display = 'inline-block';
    if (deleteBtn) deleteBtn.style.display = 'inline-block';
    if (badge) badge.style.display = 'inline-block';
    
    // Hide expanded content
    expandedSection.style.display = 'none';
}

// Admin Delete Comment Function This one line took me 4 hrs.
function adminDeleteComment(commentId) {
    if (confirm('Are you sure you want to delete this comment? This action cannot be undone.')) {
        const commentElement = document.querySelector(`[data-admin-comment-id="${commentId}"]`);
        if (commentElement) {
            // Get comment author name for alert
            const commentText = commentElement.querySelector('strong');
            const authorName = commentText ? commentText.textContent.replace(':', '') : 'User';
            
            // Fade out animation
            commentElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            commentElement.style.opacity = '0';
            commentElement.style.transform = 'translateX(-20px)';
            
            // Remove after animation 
            setTimeout(() => {
                commentElement.remove();
                alert(`Comment by "${authorName}" has been deleted.`);
            }, 300);
        }
    }
}
// ===== END admin.js =====


// ===== BEGIN existing script.js (bootstrap) =====
// script.js (bootstrap only)
// ============================================
// GLOBAL FUNCTIONS (for backward compatibility with HTML onclick handlers)
// ============================================
let app;
let messagesApp = null;

function toggleMode() {
    app.modeToggle.toggle();
}

function changeFontSize(size) {
    app.modeToggle.changeFontSize(size);
}

function toggleHighContrast() {
    app.accessibilityManager.toggleHighContrast();
}

function toggleVoiceReading() {
    app.accessibilityManager.toggleVoiceReading();
}

function changeAnimationSpeed(speed) {
    app.accessibilityManager.changeAnimationSpeed(speed);
}

function updateNotificationBadge() {
    app.notificationManager.updateBadge();
}

function clearNotifications() {
    app.notificationManager.clear();
}

function toggleNotificationDropdown() {
    app.notificationManager.toggleDropdown();
}

function closeDropdown() {
    app.notificationManager.closeDropdown();
}

function renderNotifications(containerId, notifications) {
    app.notificationManager.render(containerId, notifications);
}

function toggleProfileDropdown() {
    app.profileManager.toggleDropdown();
}

function handleLogout() {
    app.profileManager.handleLogout();
}

function sendMessage() {
    app.chatbot.sendMessage();
}

function suggestTopic() {
    app.chatbot.suggestTopic();
}

function translateMessage() {
    app.chatbot.translateMessage();
}

function performTranslation() {
    app.translator.performTranslation();
}

function swapTranslation() {
    app.translator.swap(app.modeToggle);
}

function toggleMatchFilter(button) {
    app.filterManager.toggleMatchFilter(button);
}

function filterMatches() {
    app.filterManager.filterMatches();
}

function toggleStoryFilter(button) {
    app.filterManager.toggleStoryFilter(button);
}

function filterStories() {
    app.filterManager.filterStories();
}

function loadSettings() {
    app.settingsManager.load();
}

function handleLogin(event) {
    app.authManager.handleLogin(event);
}

function handleSignup(event) {
    app.authManager.handleSignup(event);
}

function expandPost(postId) {
    app.storyManager.expandPost(postId);
}

function collapsePost(postId) {
    app.storyManager.collapsePost(postId);
}

function toggleChallengeFilter(button) {
    app.filterManager.toggleChallengeFilter(button);
}

function filterChallenges() {
    app.filterManager.filterChallenges();
}

function searchChallenges() {
    app.filterManager.searchChallenges();
}

function setActiveNavLink() {
    app.navigationManager.setActiveLink();
}

// ============================================
// INITIALIZE APPLICATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    app = new GenerationBridgeApp();
    app.init();
    
    // Make messagesApp globally accessible
    messagesApp = app.messagesApp;
});
// ============================================
// Skillswap FILTER (FIX)
// ============================================

// 1) Add skillswap methods onto the existing FilterManager class (without editing it above)
if (typeof FilterManager !== 'undefined') {
    FilterManager.prototype.toggleSkillFilter = function (button) {
        const filter = button.getAttribute('data-filter');
        const allButton = document.querySelector('#skillFilterBar button[data-filter="all"]');
        const allFilterButtons = document.querySelectorAll('#skillFilterBar .filter-btn');

        if (!allButton || !allFilterButtons.length) return;

        if (filter === 'all') {
            allFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        } else {
            allButton.classList.remove('active');
            button.classList.toggle('active');

            const activeFilters = Array.from(allFilterButtons).filter(btn => btn.classList.contains('active'));
            if (activeFilters.length === 0) {
                allButton.classList.add('active');
            }
        }

        this.filterSkills();
    };

    FilterManager.prototype.filterSkills = function () {
        const offeringGrid = document.getElementById('offeringGrid');
        const seekingGrid = document.getElementById('seekingGrid');

        // If not on skillswap page, do nothing
        if (!offeringGrid && !seekingGrid) return;

        const activeFilters = Array.from(document.querySelectorAll('#skillFilterBar .filter-btn.active'))
            .map(btn => btn.getAttribute('data-filter'))
            .filter(f => f && f !== 'all');

        const applyToGrid = (grid) => {
            if (!grid) return;
            const cards = grid.querySelectorAll('.card');

            if (activeFilters.length === 0) {
                cards.forEach(card => (card.style.display = 'block'));
                return;
            }

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                card.style.display = activeFilters.includes(category) ? 'block' : 'none';
            });
        };

        applyToGrid(offeringGrid);
        applyToGrid(seekingGrid);
    };
}

// 2) Global functions used by skillswap.html onclick handlers
function toggleSkillFilter(button) {
    if (typeof app !== 'undefined' && app?.filterManager?.toggleSkillFilter) {
        app.filterManager.toggleSkillFilter(button);
    }
}

function filterSkills() {
    if (typeof app !== 'undefined' && app?.filterManager?.filterSkills) {
        app.filterManager.filterSkills();
    }
}

// 3) Ensure filter runs once on load (skillswap doesn't call it in app.init())
document.addEventListener('DOMContentLoaded', () => {
    if (typeof app !== 'undefined' && app?.filterManager?.filterSkills) {
        app.filterManager.filterSkills();
    }
});
// ===== END existing script.js (bootstrap) =====



// ============================================
// PAGE-SPECIFIC FUNCTIONS (migrated from inline <script> blocks)
// ============================================

// ---- match.html ----
function startChat(contactId) {
    window.location.href = `messages.html?contact=${encodeURIComponent(contactId)}`;
}

function openReportModal(targetType, targetId, targetName) {
    const modal = document.getElementById('reportModal');
    const form = document.getElementById('reportForm');
    const successMessage = document.getElementById('reportSuccessMessage');
    if (!modal || !form || !successMessage) return;

    form.reset();
    successMessage.style.display = 'none';

    const counter = document.getElementById('reportCharCount');
    if (counter) counter.textContent = '0 / 500';

    const tType = document.getElementById('reportTargetType');
    const tId = document.getElementById('reportTargetId');
    const tName = document.getElementById('reportTargetName');
    if (tType) tType.value = targetType;
    if (tId) tId.value = targetId;
    if (tName) tName.value = targetName;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeReportModal() {
    const modal = document.getElementById('reportModal');
    if (!modal) return;
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

function updateCharCount() {
    const textarea = document.getElementById('reportDetails');
    const counter = document.getElementById('reportCharCount');
    if (!textarea || !counter) return;
    counter.textContent = `${textarea.value.length} / 500`;
}

function submitReport(event) {
    event.preventDefault();

    const targetType = document.getElementById('reportTargetType')?.value;
    const targetId = document.getElementById('reportTargetId')?.value;
    const targetName = document.getElementById('reportTargetName')?.value;
    const reasonEl = document.querySelector('input[name="reportReason"]:checked');
    const reason = reasonEl ? reasonEl.value : '';
    const details = document.getElementById('reportDetails')?.value || '';

    const report = {
        id: Date.now(),
        targetType,
        targetId,
        targetName,
        reason,
        details,
        timestamp: new Date().toISOString(),
        status: 'pending'
    };

    const reports = JSON.parse(localStorage.getItem('userReports') || '[]');
    reports.push(report);
    localStorage.setItem('userReports', JSON.stringify(reports));

    const form = document.getElementById('reportForm');
    const successMessage = document.getElementById('reportSuccessMessage');
    if (form) form.style.display = 'none';
    if (successMessage) successMessage.style.display = 'block';

    setTimeout(() => {
        closeReportModal();
        if (form) form.style.display = 'block';
    }, 2000);
}

// Attach modal dismiss listeners (safe no-op if modal absent)
document.addEventListener('click', function (event) {
    const modal = document.getElementById('reportModal');
    if (!modal) return;
    if (event.target === modal) closeReportModal();
});

document.addEventListener('keydown', function (event) {
    const modal = document.getElementById('reportModal');
    if (!modal) return;
    if (event.key === 'Escape') closeReportModal();
});

// ---- profile.html ----
function selectAvatar(emoji) {
    const options = document.querySelectorAll('.avatar-option');
    if (!options.length) return;

    options.forEach(opt => opt.classList.remove('selected'));

    const selected = document.querySelector(`[data-avatar="${emoji}"]`);
    if (selected) selected.classList.add('selected');

    const field = document.getElementById('selectedAvatar');
    if (field) field.value = emoji;
}

function loadProfileData() {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const profileData = JSON.parse(localStorage.getItem('profileData') || '{}');

    if (userData.name) document.getElementById('fullName').value = userData.name;
    if (userData.email) document.getElementById('email').value = userData.email;
    if (userData.age) document.getElementById('age').value = userData.age;
    if (userData.ageGroup) {
        document.getElementById('generation').value = userData.ageGroup === 'youth' ? 'Youth' : 'Senior';
    }

    if (profileData.avatar) selectAvatar(profileData.avatar);
    if (profileData.bio) document.getElementById('bio').value = profileData.bio;

    if (profileData.interests && Array.isArray(profileData.interests)) {
        profileData.interests.forEach(interest => {
            const checkbox = document.getElementById(`int-${interest}`);
            if (checkbox) checkbox.checked = true;
        });
    }

    if (profileData.matchPreference) document.getElementById('matchPreference').value = profileData.matchPreference;
    if (profileData.showAge !== undefined) document.getElementById('showAge').checked = profileData.showAge;
    if (profileData.showOnline !== undefined) document.getElementById('showOnline').checked = profileData.showOnline;
    if (profileData.allowMessages !== undefined) document.getElementById('allowMessages').checked = profileData.allowMessages;
}

function saveProfile(event) {
    event.preventDefault();

    const interests = Array.from(document.querySelectorAll('input[name="interests"]:checked')).map(cb => cb.value);

    const profileData = {
        avatar: document.getElementById('selectedAvatar').value,
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        age: document.getElementById('age').value,
        generation: document.getElementById('generation').value,
        bio: document.getElementById('bio').value,
        interests,
        matchPreference: document.getElementById('matchPreference').value,
        showAge: document.getElementById('showAge').checked,
        showOnline: document.getElementById('showOnline').checked,
        allowMessages: document.getElementById('allowMessages').checked
    };

    localStorage.setItem('profileData', JSON.stringify(profileData));

    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    userData.name = profileData.name;
    userData.email = profileData.email;
    userData.age = profileData.age;
    localStorage.setItem('userData', JSON.stringify(userData));

    const banner = document.getElementById('successBanner');
    if (banner) {
        banner.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => { banner.style.display = 'none'; }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const page = document.body?.getAttribute('data-page');
    if (page !== 'profile') return;
    loadProfileData();
    selectAvatar('👤');
});
