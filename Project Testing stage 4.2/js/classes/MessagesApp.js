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
