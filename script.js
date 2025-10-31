
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

let messageCount = 0;
const maxMessages = 10;


document.getElementById('welcomeTime').textContent = getCurrentTime();


const botResponses = [
    "That's interesting! Tell me more.",
    "I see what you mean!",
    "Thanks for sharing that with me!",
    "That's a great point!",
    "How has your day been?"
];

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'message-bubble';
    bubbleDiv.innerHTML = `
        ${text}
        <div class="message-time">${getCurrentTime()}</div>
    `;
    
    messageDiv.appendChild(bubbleDiv);
    return messageDiv;
}


function addMessage(text, type) {
    const message = createMessage(text, type);
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse() {
    if (messageCount >= maxMessages) {
        return "I've reached my message limit for this session. Please refresh the page to start a new conversation.";
    }
    return botResponses[Math.floor(Math.random() * botResponses.length)];
}


function sendMessage() {
    const messageText = messageInput.value.trim();
    
    if (messageText === '') return;
    
    if (messageCount >= maxMessages) {
        addMessage("Message limit reached. Please refresh the page to continue.", 'bot');
        return;
    }
    
    
    addMessage(messageText, 'user');
    messageInput.value = '';
    messageCount++;
    

    setTimeout(() => {
        addMessage(getBotResponse(), 'bot');
    }, 500);
}


sendButton.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});


messageInput.focus();