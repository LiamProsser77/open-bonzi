document.addEventListener("DOMContentLoaded", function() {
    const speechForm = document.getElementById("speechForm");
    const speechInput = document.getElementById("userSpeech");

    const jokeButton = document.getElementById("jokeButton");
    const storyButton = document.getElementById("storyButton");
    const waveButton = document.getElementById("waveButton");
    const stopButton = document.getElementById("stopButton");

    const username = localStorage.getItem("bonziName") || "friend";

    // Welcome Bonzi!
    speakBonzi(`Hello ${username}! I'm BonziBuddy! It's great to meet you!`);

    // Speak whatever the user types.
    speechForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const message = speechInput.value.trim();

        if (!message) return;

        speakBonzi(message);
        speechInput.value = "";
    });

    // Tell a random joke.
    jokeButton.addEventListener("click", function() {
        bonziTellJoke();
    });

    // Tell a story.
    storyButton.addEventListener("click", function() {
        bonziTellStory();
    });

    // Wave hello.
    waveButton.addEventListener("click", function() {
        setBonziAnimation("wave");
        speakBonzi("Hello there! Nice to see you!");

        setTimeout(() => {
            if (!bonziIsSpeaking) {
                setBonziAnimation("idle");
            }
        }, 3000);
    });

    // Stop speaking and movement.
    stopButton.addEventListener("click", function() {
        stopBonzi();
        stopBonziMovement();
        showBonziMessage("I'll be quiet now!");
    });

    // Let Bonzi move around.
    startBonziMovement();

    // Random comments while the companion is active.
    setInterval(() => {
        if (!bonziIsSpeaking && Math.random() < 0.35) {
            bonziMakeComment();
        }
    }, 25000);
});
