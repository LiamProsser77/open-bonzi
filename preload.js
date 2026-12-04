const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("openBonzi", {
    platform: process.platform
});
