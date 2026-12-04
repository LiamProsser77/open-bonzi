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
    if (speechForm && speechInput) {
        speechForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const message = speechInput.value.trim();

            if (!message) return;

            speakBonzi(message);
            speechInput.value = "";
        });
    }

    // Tell a random joke.
    if (jokeButton) {
        jokeButton.addEventListener("click", function() {
            bonziTellJoke();
        });
    }

    // Tell a story.
    if (storyButton) {
        storyButton.addEventListener("click", function() {
            bonziTellStory();
        });
    }

    // Wave hello.
    if (waveButton) {
        waveButton.addEventListener("click", function() {
            if (bonziIsSpeaking) {
                stopBonzi();
            }

            setBonziAnimation("wave");

            setTimeout(function() {
                speakBonzi("Hello there! Nice to see you!");
            }, 1200);
        });
    }

    // Stop speaking without disabling movement.
    if (stopButton) {
        stopButton.addEventListener("click", function() {
            stopBonzi();
            showBonziMessage("I'll be quiet now!");
        });
    }

    // Let Bonzi move around.
    startBonziMovement();

    // Random comments while the companion is active.
    setInterval(function() {
        if (!bonziIsSpeaking && Math.random() < 0.35) {
            bonziMakeComment();
        }
    }, 25000);
});
