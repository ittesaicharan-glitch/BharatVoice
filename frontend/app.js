
/* =====================================
   BHARATVOICE AI - FRONTEND JAVASCRIPT
===================================== */

// HTML ELEMENTS
const languageSelect = document.getElementById("languageSelect");
const micBtn = document.getElementById("micBtn");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");
const questionInput = document.getElementById("questionInput");
const chatWindow = document.getElementById("chatWindow");
const listeningStatus = document.getElementById("listeningStatus");
const errorMessage = document.getElementById("errorMessage");

// APPLICATION SETTINGS
const API_URL = "/api/chat";

const languageCodes = {
    en: "en-IN",
    te: "te-IN",
    hi: "hi-IN"
};

// CREATE UNIQUE CHAT SESSION
let sessionId = createSessionId();

function createSessionId() {
    if (window.crypto && crypto.randomUUID) {
        return "bharat-" + crypto.randomUUID();
    }

    return "bharat-" + Date.now() + "-" +
        Math.random().toString(36).slice(2);
}

// SPEECH RECOGNITION
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;

// =====================================
// ADD MESSAGE TO CHAT
// =====================================

function addMessage(text, type, links = [], replies = []) {
    const welcome = chatWindow.querySelector(".welcome-message");

    if (welcome) {
        welcome.remove();
    }

    const message = document.createElement("div");

    message.className =
        type === "user"
            ? "message user-message"
            : "message bot-message";

    // BOT AVATAR
    if (type === "bot") {
        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = "भा";
        message.appendChild(avatar);
    }

    // MESSAGE BUBBLE
    const bubble = document.createElement("div");
    bubble.className = "message-bubble";

    const title = document.createElement("strong");
    title.textContent = type === "user" ? "You" : "BharatVoice AI";

    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    bubble.append(title, paragraph);

    // OFFICIAL LINKS
    if (Array.isArray(links) && links.length > 0) {
        const resourceBox = document.createElement("div");
        resourceBox.className = "resource-links";

        links.forEach(link => {
            if (!link || !link.title || !link.url) return;

            const anchor = document.createElement("a");
            anchor.textContent = "↗ " + link.title;
            anchor.href = link.url;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";

            resourceBox.appendChild(anchor);
        });

        bubble.appendChild(resourceBox);
    }

    // QUICK REPLIES
    if (Array.isArray(replies) && replies.length > 0) {
        const replyBox = document.createElement("div");
        replyBox.className = "resource-links";

        replies.forEach(item => {
            const button = document.createElement("button");
            button.className = "quick-reply";
            button.textContent = item;

            button.addEventListener("click", () => {
                sendMessage(item);
            });

            replyBox.appendChild(button);
        });

        bubble.appendChild(replyBox);
    }

    // SPEAK ANSWER BUTTON
    if (type === "bot") {
        const speakButton = document.createElement("button");
        speakButton.className = "listen-answer";
        speakButton.textContent = "🔊 Listen to answer";

        speakButton.addEventListener("click", () => {
            speakText(text);
        });

        bubble.appendChild(speakButton);
    }

    message.appendChild(bubble);
    chatWindow.appendChild(message);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// =====================================
// TEXT TO SPEECH
// =====================================

function speakText(text) {
    if (!("speechSynthesis" in window)) {
        errorMessage.textContent =
            "Voice output is unavailable in this browser.";
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = languageCodes[languageSelect.value] || "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    const selectedVoice = voices.find(voice =>
        voice.lang.toLowerCase() === speech.lang.toLowerCase()
    );

    if (selectedVoice) {
        speech.voice = selectedVoice;
    }

    window.speechSynthesis.speak(speech);
}

// =====================================
// SEND MESSAGE TO BACKEND
// =====================================

async function sendMessage(text) {
    const question = String(text || "").trim();

    if (!question) {
        errorMessage.textContent =
            "Please enter or speak a question.";
        return;
    }

    if (question.length > 1000) {
        errorMessage.textContent =
            "Please keep your question under 1000 characters.";
        return;
    }

    errorMessage.textContent = "";
    addMessage(question, "user");
    questionInput.value = "";
    sendBtn.disabled = true;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                sessionId: sessionId,
                message: question,
                language: languageSelect.value
            })
        });

        // READ RESPONSE SAFELY
        const responseText = await response.text();

        if (!responseText || !responseText.trim()) {
            throw new Error(
                `The server returned an empty response (HTTP ${response.status}). Check the backend terminal.`
            );
        }

        let data;

        try {
            data = JSON.parse(responseText);
        } catch (parseError) {
            console.error("Backend returned invalid JSON:", responseText);

            throw new Error(
                `The server returned invalid JSON (HTTP ${response.status}). Check backend/server.js and backend/routes/chat.js.`
            );
        }

        if (!response.ok) {
            throw new Error(
                data.error || `Server error: HTTP ${response.status}`
            );
        }

        if (!data.success) {
            throw new Error(
                data.error || "Unable to get an answer."
            );
        }

        if (typeof data.reply !== "string" || !data.reply.trim()) {
            throw new Error(
                "The server response does not contain a valid reply."
            );
        }

        // DISPLAY ANSWER
        addMessage(
            data.reply,
            "bot",
            data.officialLinks || [],
            data.quickReplies || []
        );

        // SPEAK ANSWER
        speakText(data.reply);

    } catch (error) {
        console.error("Chat error:", error);

        addMessage(
            "I am temporarily unable to connect. Please check the server and try again.",
            "bot"
        );

        errorMessage.textContent =
            "Connection error: " + error.message;

    } finally {
        sendBtn.disabled = false;
        questionInput.focus();
    }
}

// =====================================
// SEND BUTTON
// =====================================

sendBtn.addEventListener("click", () => {
    sendMessage(questionInput.value);
});

// =====================================
// ENTER KEY
// =====================================

questionInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        sendMessage(questionInput.value);
    }
});

// =====================================
// QUICK QUESTION BUTTONS
// =====================================

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        sendMessage(button.dataset.question);
    });
});

// =====================================
// MICROPHONE FUNCTION
// =====================================


function startMicrophone() {
    if (!SpeechRecognition) {
        errorMessage.textContent =
            "Voice recognition is not supported. Please type your question.";
        return;
    }

    if (!navigator.onLine) {
        errorMessage.textContent =
            "You are offline. Connect to the internet and try again.";
        return;
    }

    if (isListening) {
        recognition.stop();
        return;
    }

    recognition = new SpeechRecognition();

    recognition.lang =
        languageCodes[languageSelect.value] || "en-IN";

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
        isListening = true;
        micBtn.classList.add("active");
        listeningStatus.hidden = false;
        errorMessage.textContent = "Listening...";
    };

    recognition.onresult = event => {
        const transcript =
            event.results[0][0].transcript;

        questionInput.value = transcript;
        errorMessage.textContent = "";

        sendMessage(transcript);
    };

    recognition.onerror = event => {
        const messages = {
            "not-allowed":
                "Allow microphone permission in Chrome.",
            "no-speech":
                "No speech detected. Please try again.",
            "audio-capture":
                "Microphone not detected.",
            "network":
                "Chrome speech service could not connect. Try again later or type your question.",
            "service-not-allowed":
                "Chrome speech recognition service is unavailable."
        };

        errorMessage.textContent =
            messages[event.error] ||
            "Microphone error: " + event.error;
    };

    recognition.onend = () => {
        isListening = false;
        micBtn.classList.remove("active");
        listeningStatus.hidden = true;
    };

    try {
        recognition.start();
    } catch (error) {
        errorMessage.textContent =
            "Unable to start microphone. Please try again.";
    }
}


// =====================================
// LANGUAGE CHANGE
// =====================================

languageSelect.addEventListener("change", () => {
    if (isListening && recognition) {
        recognition.stop();
    }

    window.speechSynthesis.cancel();

    const languageNames = {
        en: "English",
        te: "Telugu",
        hi: "Hindi"
    };

    errorMessage.textContent =
        "Language selected: " +
        (languageNames[languageSelect.value] || "English");
});

// =====================================
// NEW CHAT
// =====================================

clearBtn.addEventListener("click", () => {
    window.speechSynthesis.cancel();

    if (isListening && recognition) {
        recognition.stop();
    }

    sessionId = createSessionId();

    chatWindow.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">🙏</div>
            <h3>Welcome back to BharatVoice AI</h3>
            <p>
                Start a new conversation.
                Select your language and ask your question.
            </p>
            <span class="welcome-tag">
                HOW MAY I HELP YOU?
            </span>
        </div>
    `;

    questionInput.value = "";
    errorMessage.textContent = "";
});

// =====================================
// INITIAL BROWSER CHECK
// =====================================

if (!SpeechRecognition) {
    errorMessage.textContent =
        "Voice input is unavailable. You can still type your questions.";
}

console.log("BharatVoice AI frontend loaded successfully.");
