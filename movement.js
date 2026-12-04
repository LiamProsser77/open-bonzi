const bonziCharacter = document.getElementById("bonziCharacter");
const bonziImage = document.getElementById("bonziImage");
const companionArea = document.getElementById("companionArea");

let bonziPosition = 50;
let bonziMovementTimer = null;
let bonziActionTimer = null;
let bonziActionTimeout = null;
let bonziWalkTimeout = null;
let bonziCurrentAnimation = "idle";

const bonziImages = {
    idle: "bonzi-normal.png",
    walk: "bonzi-vine.png",
    talk: "bonzi-talking.png",
    wave: "bonzi-waving.png",
    handsout: "bonzi-handsout.png",
    sleep: "bonzi-sleeping.png"
};

function setBonziAnimation(animation) {
    if (!bonziImage) return;

    // Keep the talking pose while Bonzi is speaking.
    if (bonziIsSpeaking && animation !== "talk") return;

    const imageFile = bonziImages[animation] || bonziImages.idle;

    bonziCurrentAnimation = animation;
    bonziImage.src = imageFile;
}

function moveBonzi() {
    if (!bonziCharacter || !companionArea || bonziIsSpeaking) return;

    const areaWidth = companionArea.clientWidth;
    const characterWidth = bonziCharacter.offsetWidth;

    const maxPosition = Math.max(0, areaWidth - characterWidth);
    const newPosition = Math.random() * maxPosition;

    bonziCharacter.style.left = `${newPosition}px`;

    // Face the direction Bonzi is walking.
    bonziCharacter.style.transform =
        newPosition < bonziPosition ? "scaleX(-1)" : "scaleX(1)";

    bonziPosition = newPosition;

    clearTimeout(bonziWalkTimeout);
    setBonziAnimation("walk");

    bonziWalkTimeout = setTimeout(() => {
        if (!bonziIsSpeaking) {
            setBonziAnimation("idle");
        }
    }, 2500);
}

function bonziRandomAction() {
    if (bonziIsSpeaking) return;

    const actions = [
        "wave",
        "handsout",
        "sleep",
        "idle"
    ];

    const action = actions[
        Math.floor(Math.random() * actions.length)
    ];

    clearTimeout(bonziActionTimeout);
    setBonziAnimation(action);

    if (action !== "idle") {
        bonziActionTimeout = setTimeout(() => {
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

    clearTimeout(bonziActionTimeout);
    clearTimeout(bonziWalkTimeout);
}
