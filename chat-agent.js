/* ----------------------------
  chat-agent.js — AI Chat Widget
-----------------------------*/

(function() {
  // --- Configuration ---
  const config = {
    botName: "Suyash's AI",
    initialMessage: "Hi there! I'm Suyash's portfolio assistant. Ask me about his projects, skills, or contact info!",
    accentColor: "var(--accent, #00ff88)",
    bgColor: "var(--card, #171f29)",
    textColor: "var(--text, #fff)"
  };

  // --- UI Construction ---
  
  // Remove existing if any (for hot-reload support)
  const existingContainer = document.getElementById('chat-widget-container');
  if (existingContainer) existingContainer.remove();

  const container = document.createElement('div');
  container.id = 'chat-widget-container';
  container.innerHTML = `
    <style>
      #chat-widget-container {
        font-family: 'Inter', sans-serif;
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
      }
      
      /* Launcher Button */
      #chat-launcher {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: ${config.accentColor};
        box-shadow: 0 4px 20px rgba(0, 255, 136, 0.4);
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }
      #chat-launcher:hover {
        transform: scale(1.1);
      }
      #chat-launcher svg {
        width: 32px;
        height: 32px;
        fill: #000;
      }
      
      /* Chat Window */
      #chat-window {
        width: 350px;
        height: 500px;
        background: #1a202c; /* Fallback */
        background: ${config.bgColor};
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.5);
        display: none; /* Hidden by default */
        flex-direction: column;
        margin-bottom: 15px;
        overflow: hidden;
        opacity: 0;
        transform: translateY(20px) scale(0.95);
        transition: opacity 0.3s, transform 0.3s;
      }
      
      #chat-window.open {
        display: flex;
        opacity: 1;
        transform: translateY(0) scale(1);
      }

      /* Header */
      .chat-header {
        padding: 15px;
        background: rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      }
      .chat-title {
        font-weight: 700;
        color: ${config.accentColor};
        font-size: 16px;
      }
      .chat-close {
        background: none;
        border: none;
        color: rgba(255, 255, 255, 0.6);
        cursor: pointer;
        font-size: 20px;
      }
      .chat-close:hover { color: #fff; }

      /* Messages Area */
      #chat-messages {
        flex: 1;
        padding: 15px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 10px;
        scrollbar-width: thin;
        scrollbar-color: rgba(255,255,255,0.2) transparent;
      }
      #chat-messages::-webkit-scrollbar { width: 6px; }
      #chat-messages::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 3px; }

      .message {
        max-width: 80%;
        padding: 10px 14px;
        border-radius: 12px;
        font-size: 14px;
        line-height: 1.4;
        animation: fadeIn 0.3s ease;
      }
      @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

      .message.bot {
        align-self: flex-start;
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
        border-bottom-left-radius: 2px;
      }
      .message.user {
        align-self: flex-end;
        background: ${config.accentColor};
        color: #000;
        border-bottom-right-radius: 2px;
        font-weight: 500;
      }

      /* Input Area */
      .chat-input-area {
        padding: 12px;
        background: rgba(0, 0, 0, 0.2);
        display: flex;
        gap: 8px;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
      }
      #chat-input {
        flex: 1;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 20px;
        padding: 10px 15px;
        color: #fff;
        font-family: inherit;
        font-size: 14px;
        outline: none;
      }
      #chat-input:focus { border-color: ${config.accentColor}; }
      
      .icon-btn {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: none;
        background: transparent;
        color: ${config.accentColor};
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.2s;
      }
      .icon-btn:hover { background: rgba(255, 255, 255, 0.05); }
      .icon-btn svg { width: 20px; height: 20px; fill: currentColor; }
      
      .listening {
        background: rgba(255, 68, 68, 0.2) !important;
        color: #ff4444 !important;
        animation: pulse 1.5s infinite;
      }
      @keyframes pulse { 0% { transform: scale(1); } 50% { transform: scale(1.1); } 100% { transform: scale(1); } }

      /* Mobile Responsive */
      @media (max-width: 480px) {
        #chat-window {
          position: fixed;
          bottom: 0;
          right: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 0;
          margin: 0;
        }
        #chat-launcher {
          bottom: 20px;
          right: 20px;
        }
      }
    </style>

    <!-- Chat Window -->
    <div id="chat-window">
      <div class="chat-header">
        <span class="chat-title">${config.botName}</span>
        <button class="chat-close" id="chat-close-btn">&times;</button>
      </div>
      <div id="chat-messages"></div>
      <div class="chat-input-area">
        <input type="text" id="chat-input" placeholder="Type a message..." />
        <button id="chat-mic-btn" class="icon-btn" title="Speak">
          <svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
        </button>
        <button id="chat-send-btn" class="icon-btn" title="Send">
          <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
      </div>
    </div>

    <!-- Launcher -->
    <button id="chat-launcher">
      <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
    </button>
  `;

  document.body.appendChild(container);

  // --- Element References ---
  const launcher = document.getElementById('chat-launcher');
  const windowEl = document.getElementById('chat-window');
  const closeBtn = document.getElementById('chat-close-btn');
  const messagesEl = document.getElementById('chat-messages');
  const inputEl = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send-btn');
  const micBtn = document.getElementById('chat-mic-btn');

  // --- State & Logic ---
  let isOpen = false;
  let isListening = false;

  // TTS Helper
  function speak(text) {
    if ('speechSynthesis' in window) {
      // Cancel previous
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      // Optional: adjust voice/rate/pitch
      window.speechSynthesis.speak(utterance);
    }
  }

  // Initialize Speech Recognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;
  
  if (recognition) {
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      isListening = true;
      micBtn.classList.add('listening');
      inputEl.placeholder = "Listening...";
    };
    
    recognition.onend = () => {
      isListening = false;
      micBtn.classList.remove('listening');
      inputEl.placeholder = "Type a message...";
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      inputEl.value = transcript;
      handleUserMessage(true); // true = fromVoice
    };
  } else {
    micBtn.style.display = 'none'; // Hide if not supported
  }

  // Helper: Scroll to bottom
  const scrollToBottom = () => {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  // Helper: Add Message
  const addMessage = (text, sender) => {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.textContent = text;
    messagesEl.appendChild(msgDiv);
    scrollToBottom();
  };

  // Helper: Bot Response Logic
  const processCommand = (text, shouldSpeak) => {
    const lower = text.toLowerCase();
    let response = "I'm not sure how to help with that. Try asking about 'projects', 'skills', or 'contact'.";
    let action = null;

    if (lower.match(/hello|hi|hey|greetings/)) {
      response = "Hello! How can I help you today?";
    } else if (lower.match(/who are you|what are you/)) {
      response = "I'm an AI assistant for Suyash's portfolio. I can navigate the site for you!";
    } else if (lower.match(/project|work|portfolio/)) {
      response = "Suyash has built some great projects like MediTrack. Scrolling you there now!";
      action = () => document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'});
    } else if (lower.match(/skill|tech|stack|java|react/)) {
      response = "Suyash is proficient in Java, Spring Boot, React, and more. Here are the details.";
      action = () => document.getElementById('skills')?.scrollIntoView({behavior: 'smooth'});
    } else if (lower.match(/contact|email|hire|phone/)) {
      response = "You can reach Suyash via email or phone. Check out the contact section.";
      action = () => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
    } else if (lower.match(/about|bio|suyash/)) {
      response = "Suyash is a Computer Science graduate from Bhopal with a passion for backend dev.";
      action = () => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'});
    } else if (lower.match(/theme|color|mode|dark|light/)) {
      response = "Toggling the visual theme for you.";
      action = () => document.getElementById('themeToggle')?.click();
    } else if (lower.match(/help|support/)) {
      response = "I can show you: Projects, Skills, About info, or Contact details. Just ask!";
    }

    // Simulate typing delay
    setTimeout(() => {
      addMessage(response, 'bot');
      if (action) action();
      if (shouldSpeak) speak(response);
    }, 600);
  };

  // Handler: User Message
  const handleUserMessage = (fromVoice = false) => {
    const text = inputEl.value.trim();
    if (!text) return;
    
    addMessage(text, 'user');
    inputEl.value = '';
    
    processCommand(text, fromVoice);
  };

  // --- Event Listeners ---
  
  launcher.onclick = () => {
    isOpen = !isOpen;
    if (isOpen) {
      windowEl.classList.add('open');
      launcher.innerHTML = '<svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>'; // Close icon
      inputEl.focus();
      if (messagesEl.children.length === 0) {
        addMessage(config.initialMessage, 'bot');
      }
    } else {
      windowEl.classList.remove('open');
      launcher.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2zM20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>';
      // Reset icon to chat bubble or similar. The path below is a mix, let's stick to the previous simple chat bubble
      launcher.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>';
    }
  };

  closeBtn.onclick = () => {
    isOpen = false;
    windowEl.classList.remove('open');
    launcher.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>';
  };

  sendBtn.onclick = () => handleUserMessage(false);

  inputEl.onkeypress = (e) => {
    if (e.key === 'Enter') handleUserMessage(false);
  };

  micBtn.onclick = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

})();