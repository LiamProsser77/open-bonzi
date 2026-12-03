const bonziCharacter = document.getElementById("bonziCharacter");
const bonziImage = document.getElementById("bonziImage");
const companionArea = document.getElementById("companionArea");

let bonziPosition = 50;
let bonziMovementTimer = null;
let bonziActionTimer = null;
let bonziCurrentAnimation = "idle";

function setBonziAnimation(animation) {
    if (!bonziImage) return;

    // Keep the talking animation while Bonzi is speaking.
    if (bonziIsSpeaking && animation !== "talk") return;

    bonziCurrentAnimation = animation;
    bonziImage.src = `assets/bonzi/${animation}.gif`;
}

function moveBonzi() {
    if (!bonziCharacter || !companionArea) return;

    const areaWidth = companionArea.clientWidth;
    const characterWidth = bonziCharacter.offsetWidth;

    const maxPosition = Math.max(
        0,
        areaWidth - characterWidth
    );

    const newPosition = Math.random() * maxPosition;

    bonziCharacter.style.left = `${newPosition}px`;
    bonziCharacter.style.transform = "none";

    // Face the direction Bonzi is walking.
    bonziCharacter.style.transform =
        newPosition < bonziPosition ? "scaleX(-1)" : "scaleX(1)";

    bonziPosition = newPosition;

    setBonziAnimation("walk");

    setTimeout(() => {
        if (!bonziIsSpeaking) {
            setBonziAnimation("idle");
        }
    }, 2500);
}

function bonziRandomAction() {
    if (bonziIsSpeaking) return;

    const actions = [
        "wave",
        "dance",
        "sleep",
        "idle"
    ];

    const action = actions[
        Math.floor(Math.random() * actions.length)
    ];

    setBonziAnimation(action);

    if (action !== "idle") {
        setTimeout(() => {
            if (!bonziIsSpeaking) {
                setBonziAnimation("idle");
            }
        }, 4000);
    }
}

function startBonziMovement() {
    stopBonziMovement();

    bonziMovementTimer = setInterval(() => {
        if (!bonziIsSpeaking && Math.random() < 0.7) {
            moveBonzi();
        }
    }, 7000);

    bonziActionTimer = setInterval(() => {
        bonziRandomAction();
    }, 12000);
}

function stopBonziMovement() {
    clearInterval(bonziMovementTimer);
    clearInterval(bonziActionTimer);
}
