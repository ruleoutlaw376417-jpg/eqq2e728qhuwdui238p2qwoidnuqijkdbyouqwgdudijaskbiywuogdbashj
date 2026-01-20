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
