
const API = "/api";

const languageSelect = document.getElementById("languageSelect");
const micBtn = document.getElementById("micBtn");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");
const questionInput = document.getElementById("questionInput");
const chatWindow = document.getElementById("chatWindow");
const errorMessage = document.getElementById("errorMessage");
const listeningStatus = document.getElementById("listeningStatus");
const serviceGrid = document.getElementById("serviceGrid");

let sessionId = createSessionId();
let recognition = null;
let isListening = false;

const speechLanguages = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN"
};

function createSessionId() {
  return "BV-" + Date.now() + "-" +
    Math.random().toString(36).slice(2);
}

// LOAD SERVICE CARDS
async function loadServices() {
  if (!serviceGrid) return;

  try {
    const response = await fetch(`${API}/services`);
    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error("Could not load services.");
    }

    serviceGrid.innerHTML = data.services.map(service => `
      <article class="service-card">
        <div class="service-icon">${service.icon}</div>
        <h3>${escapeHTML(service.name)}</h3>
        <p>${escapeHTML(service.description)}</p>
        <a href="pages/services.html">Explore service →</a>
      </article>
    `).join("");
  } catch (error) {
    serviceGrid.textContent = "Unable to load services. Please refresh.";
    console.error(error);
  }
}

// ESCAPE TEXT BEFORE INSERTING HTML
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// ADD CHAT MESSAGE
function addMessage(text, type, links = [], replies = []) {
  const welcome = chatWindow.querySelector(".welcome-message");
  if (welcome) welcome.remove();

  const message = document.createElement("div");
  message.className = type === "user"
    ? "message user-message"
    : "message bot-message";

  if (type === "bot") {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "भा";
    message.appendChild(avatar);
  }

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";

  const heading = document.createElement("strong");
  heading.textContent = type === "user" ? "You" : "BharatVoice AI";

  const paragraph = document.createElement("p");
  paragraph.textContent = text;

  bubble.append(heading, paragraph);

  if (Array.isArray(links)) {
    links.forEach(link => {
      try {
        const url = new URL(link.url);

        if (!["https:", "http:"].includes(url.protocol)) return;

        const anchor = document.createElement("a");
        anchor.href = url.href;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.textContent = "↗ " + link.title;
        bubble.appendChild(anchor);
      } catch {
        // Ignore invalid links.
      }
    });
  }

  if (Array.isArray(replies) && replies.length) {
    const replyBox = document.createElement("div");
    replyBox.className = "resource-links";

    replies.forEach(reply => {
      const button = document.createElement("button");
      button.className = "quick-reply";
      button.textContent = reply;
      button.addEventListener("click", () => sendMessage(reply));
      replyBox.appendChild(button);
    });

    bubble.appendChild(replyBox);
  }

  if (type === "bot") {
    const speakButton = document.createElement("button");
    speakButton.className = "listen-answer";
    speakButton.textContent = "🔊 Listen to answer";
    speakButton.addEventListener("click", () => speakText(text));
    bubble.appendChild(speakButton);
  }

  message.appendChild(bubble);
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// SPEECH OUTPUT
function speakText(text) {
  if (!("speechSynthesis" in window)) {
    errorMessage.textContent = "Speech output is unavailable.";
    return;
  }

  speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = speechLanguages[languageSelect.value] || "en-IN";
  speech.rate = 0.9;

  speechSynthesis.speak(speech);
}

// CHAT API
async function sendMessage(text) {
  const message = String(text || "").trim();

  if (!message) {
    errorMessage.textContent = "Please enter a question.";
    return;
  }

  errorMessage.textContent = "";
  addMessage(message, "user");
  questionInput.value = "";
  sendBtn.disabled = true;

  try {
    const response = await fetch(`${API}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        message,
        language: languageSelect.value
      })
    });

    const raw = await response.text();

    if (!raw.trim()) {
      throw new Error("The server returned an empty response.");
    }

    let data;

    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error("The server returned invalid JSON.");
    }

    if (!response.ok || !data.success) {
      throw new Error(data.error || "Chat request failed.");
    }

    addMessage(
      data.reply,
      "bot",
      data.officialLinks || [],
      data.quickReplies || []
    );

    speakText(data.reply);
  } catch (error) {
    console.error("Chat error:", error);
    errorMessage.textContent = "Connection error: " + error.message;
    addMessage("I could not connect. Please check the server and try again.", "bot");
  } finally {
    sendBtn.disabled = false;
    questionInput.focus();
  }
}

sendBtn.addEventListener("click", () => {
  sendMessage(questionInput.value);
});

questionInput.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage(questionInput.value);
});

document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.dataset.question);
  });
});

// MICROPHONE INPUT
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

function startMicrophone() {
  if (!SpeechRecognition) {
    errorMessage.textContent =
      "Voice recognition is not supported. Please type your question.";
    return;
  }

  if (isListening && recognition) {
    recognition.stop();
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = speechLanguages[languageSelect.value] || "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onstart = () => {
    isListening = true;
    micBtn.classList.add("active");
    listeningStatus.hidden = false;
    listeningStatus.textContent = "🎙 Listening...";
    errorMessage.textContent = "";
  };

  recognition.onresult = event => {
    const transcript = event.results[0][0].transcript;
    questionInput.value = transcript;
    sendMessage(transcript);
  };

  recognition.onerror = event => {
    const messages = {
      "not-allowed": "Allow microphone permission in your browser.",
      "no-speech": "No speech detected. Try again.",
      "audio-capture": "No microphone was detected.",
      "network": "Chrome speech service could not connect. Please type your question or try later.",
      "service-not-allowed": "Speech recognition service is unavailable."
    };

    errorMessage.textContent =
      messages[event.error] || "Voice error: " + event.error;
  };

  recognition.onend = () => {
    isListening = false;
    micBtn.classList.remove("active");
    listeningStatus.hidden = true;
  };

  try {
    recognition.start();
  } catch (error) {
    errorMessage.textContent = "Could not start microphone.";
  }
}

micBtn.addEventListener("click", startMicrophone);

// RESET CHAT
clearBtn.addEventListener("click", async () => {
  if (recognition && isListening) recognition.stop();
  speechSynthesis.cancel();

  try {
    await fetch(`${API}/chat/reset`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId })
    });
  } catch (error) {
    console.warn("Session reset request failed.", error);
  }

  sessionId = createSessionId();
  chatWindow.innerHTML = `
    <div class="welcome-message">
      <div class="welcome-icon">🙏</div>
      <h3>Welcome to BharatVoice AI</h3>
      <p>Ask me about public and civic services.</p>
      <span class="welcome-tag">HOW MAY I HELP YOU?</span>
    </div>
  `;

  questionInput.value = "";
  errorMessage.textContent = "";
});

languageSelect.addEventListener("change", () => {
  if (recognition && isListening) recognition.stop();
  speechSynthesis.cancel();
  errorMessage.textContent = "";
});

// START APPLICATION
loadServices();
console.log("BharatVoice AI loaded.");
