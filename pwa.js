if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./service-worker.js")
            .catch(function(error) {
                console.error("OpenBonzi service worker registration failed:", error);
            });
    });
}

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", function(event) {
    event.preventDefault();
    deferredInstallPrompt = event;

    const installButton = document.getElementById("installButton");

    if (installButton) {
        installButton.hidden = false;
    }
});

window.addEventListener("appinstalled", function() {
    deferredInstallPrompt = null;

    const installButton = document.getElementById("installButton");

    if (installButton) {
        installButton.hidden = true;
    }
});

document.addEventListener("DOMContentLoaded", function() {
    const installButton = document.getElementById("installButton");

    if (!installButton) return;

    installButton.addEventListener("click", async function() {
        if (!deferredInstallPrompt) {
            alert("Use your browser's Install App option to install OpenBonzi.");
            return;
        }

        deferredInstallPrompt.prompt();

        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;

        installButton.hidden = true;
    });
});
