const { app, BrowserWindow, screen } = require("electron");
const path = require("path");

let bonziWindow;

function createBonziWindow() {
    const workArea = screen.getPrimaryDisplay().workArea;

    bonziWindow = new BrowserWindow({
        width: 300,
        height: 400,
        x: workArea.x + workArea.width - 320,
        y: workArea.y + workArea.height - 420,
        frame: false,
        transparent: true,
        backgroundColor: "#00000000",
        alwaysOnTop: true,
        resizable: false,
        skipTaskbar: true,
        hasShadow: false,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true
        }
    });

    bonziWindow.loadFile(path.join(__dirname, "bonzi.html"));
    bonziWindow.setAlwaysOnTop(true, "floating");

    bonziWindow.on("closed", function() {
        bonziWindow = null;
    });
}

app.whenReady().then(function() {
    createBonziWindow();

    app.on("activate", function() {
        if (BrowserWindow.getAllWindows().length === 0) {
            createBonziWindow();
        }
    });
});

app.on("window-all-closed", function() {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
