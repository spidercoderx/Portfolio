/* ----------------------------
  voice-agent.js — Voice AI Agent
-----------------------------*/

(function() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.log("Speech Recognition not supported in this browser.");
    return;
  }

  // Create UI
  const agentContainer = document.createElement('div');
  agentContainer.id = 'voice-agent-container';
  agentContainer.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
    font-family: 'Inter', sans-serif;
  `;

  const messageBox = document.createElement('div');
  messageBox.id = 'agent-message';
  messageBox.style.cssText = `
    background: var(--card, rgba(20,20,20,0.9));
    color: var(--text, #fff);
    padding: 10px 15px;
    border-radius: 12px 12px 0 12px;
    border: 1px solid var(--accent, #00ff88);
    font-size: 14px;
    max-width: 250px;
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 0.3s, transform 0.3s;
    pointer-events: none;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  `;
  messageBox.textContent = "Hi! I'm Suyash's AI Assistant. Click to talk.";

  const micBtn = document.createElement('button');
  micBtn.id = 'agent-mic-btn';
  micBtn.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
      <line x1="12" y1="19" x2="12" y2="23"></line>
      <line x1="8" y1="23" x2="16" y2="23"></line>
    </svg>
  `;
  micBtn.style.cssText = `
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: var(--accent, #00ff88);
    border: none;
    color: #000;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(0,255,136,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.2s, box-shadow 0.2s;
  `;
  
  micBtn.onmouseover = () => {
    micBtn.style.transform = 'scale(1.1)';
    messageBox.style.opacity = '1';
    messageBox.style.transform = 'translateY(0)';
  };
  micBtn.onmouseout = () => {
    micBtn.style.transform = 'scale(1)';
    if (!isListening) {
      messageBox.style.opacity = '0';
      messageBox.style.transform = 'translateY(10px)';
    }
  };

  agentContainer.appendChild(messageBox);
  agentContainer.appendChild(micBtn);
  document.body.appendChild(agentContainer);

  // Logic
  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  let isListening = false;

  micBtn.onclick = () => {
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  recognition.onstart = () => {
    isListening = true;
    micBtn.style.background = '#ff4444';
    micBtn.style.boxShadow = '0 0 20px #ff4444';
    messageBox.textContent = "Listening...";
    messageBox.style.opacity = '1';
    messageBox.style.transform = 'translateY(0)';
  };

  recognition.onend = () => {
    isListening = false;
    micBtn.style.background = 'var(--accent, #00ff88)';
    micBtn.style.boxShadow = '0 4px 15px rgba(0,255,136,0.4)';
    if (!speaking) {
      setTimeout(() => {
        messageBox.style.opacity = '0';
        messageBox.style.transform = 'translateY(10px)';
      }, 3000);
    }
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    messageBox.textContent = `You: "${transcript}"`;
    processCommand(transcript);
  };

  let speaking = false;
  function speak(text) {
    if ('speechSynthesis' in window) {
      speaking = true;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => {
        speaking = false;
        messageBox.textContent = "Click to talk.";
      };
      window.speechSynthesis.speak(utterance);
    }
  }

  function processCommand(cmd) {
    let response = "I didn't quite get that.";
    let action = null;

    if (cmd.includes('hello') || cmd.includes('hi') || cmd.includes('who are you')) {
      response = "Hello! I am Suyash's portfolio assistant.";
    } else if (cmd.includes('project') || cmd.includes('work')) {
      response = "Checking out the projects section.";
      action = () => document.getElementById('projects').scrollIntoView({behavior: 'smooth'});
    } else if (cmd.includes('skill') || cmd.includes('stack') || cmd.includes('tech')) {
      response = "Here are Suyash's technical skills.";
      action = () => document.getElementById('skills').scrollIntoView({behavior: 'smooth'});
    } else if (cmd.includes('contact') || cmd.includes('hire') || cmd.includes('email')) {
      response = "You can contact Suyash using this form.";
      action = () => document.getElementById('contact').scrollIntoView({behavior: 'smooth'});
    } else if (cmd.includes('about') || cmd.includes('bio')) {
      response = "Here is a bit about Suyash.";
      action = () => document.getElementById('about').scrollIntoView({behavior: 'smooth'});
    } else if (cmd.includes('theme') || cmd.includes('color') || cmd.includes('mode')) {
      response = "Switching the theme for you.";
      action = () => document.getElementById('themeToggle').click();
    } else if (cmd.includes('github') || cmd.includes('code')) {
      response = "This is a placeholder for the GitHub link.";
      // action = () => window.open('https://github.com/your-github', '_blank'); // Blocked by popups usually, better to scroll or notify
    }

    messageBox.textContent = response;
    speak(response);
    if (action) action();
  }

})();
