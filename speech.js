let bonziVoice = null;
let bonziIsSpeaking = false;

function loadBonziVoice() {
    const voices = window.speechSynthesis.getVoices();

    if (!voices.length) return;

    // Prefer an English male-sounding voice where available.
    bonziVoice =
        voices.find(voice =>
            voice.lang.startsWith("en") &&
            /male|david|mark|daniel/i.test(voice.name)
        ) ||
        voices.find(voice => voice.lang.startsWith("en")) ||
        voices[0];
}

if ("speechSynthesis" in window) {
    loadBonziVoice();
    window.speechSynthesis.addEventListener(
        "voiceschanged",
        loadBonziVoice
    );
}

function speakBonzi(message) {
    if (!("speechSynthesis" in window)) {
        showBonziMessage("Sorry! Speech is not supported here.");
        return;
    }

    if (!message || !message.trim()) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);

    if (bonziVoice) {
        utterance.voice = bonziVoice;
    }

    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = function() {
        bonziIsSpeaking = true;
        showBonziMessage(message);
        setBonziAnimation("talk");
    };

    utterance.onend = function() {
        bonziIsSpeaking = false;
        setBonziAnimation("idle");
    };

    utterance.onerror = function() {
        bonziIsSpeaking = false;
        setBonziAnimation("idle");
    };

    window.speechSynthesis.speak(utterance);
}

function showBonziMessage(message) {
    const bubble = document.getElementById("speechBubble");

    if (bubble) {
        bubble.textContent = message;
    }
}

function stopBonzi() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    bonziIsSpeaking = false;
    setBonziAnimation("idle");
}
