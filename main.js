const { app, BrowserWindow } = require("electron");
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {

    app.quit();

} else {

    app.on("second-instance", () => {

        const win = BrowserWindow.getAllWindows()[0];

        if (win) {

            if (win.isMinimized()) {
                win.restore();
            }

            win.focus();

        }

    });

}
const path = require("path");



function createSplash() {

    const splash = new BrowserWindow({

        width: 500,
        height: 350,
show: true,
        frame: false,
        resizable: false,
        movable: false,
        alwaysOnTop: true,
        center: true,

        icon: path.join(__dirname, "public", "favicon.ico")

    });

    splash.loadFile("splash.html");

    return splash;

}
function createWindow() {

    const win = new BrowserWindow({

        width: 1600,
        height: 900,

        show: false,

        minWidth: 1200,
        minHeight: 700,

        autoHideMenuBar: true,

        icon: path.join(__dirname, "public", "favicon.ico"),

        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            zoomFactor: 1
            
        }

    });
    win.webContents.on("devtools-opened", () => {
    win.webContents.closeDevTools();
});

    win.loadFile("public/index.html");
    win.webContents.setZoomFactor(1);
win.webContents.setVisualZoomLevelLimits(1, 1);
win.webContents.on("before-input-event", (event, input) => {

    if (
        input.control &&
        (
            input.key === "+" ||
            input.key === "-" ||
            input.key === "=" ||
            input.key === "0"
        )
    ) {
        event.preventDefault();
    }

});
win.webContents.on("wheel", (event) => {

    if (event.ctrlKey) {
        event.preventDefault();
    }

});
win.webContents.on("did-finish-load", () => {

    win.webContents.insertCSS(`
        html, body {
            overflow-y: hidden !important;
        }
    `);

});
  
   return win;

}
app.whenReady().then(() => {

    const splash = createSplash();

    const mainWindow = createWindow();

    mainWindow.once("ready-to-show", () => {

        setTimeout(() => {

            splash.close();

            mainWindow.show();

        }, 1500);

    });

});

app.on("window-all-closed", () => {

    if (process.platform !== "darwin") {
        app.quit();
    }

});


app.on("browser-window-created", (_, window) => {

    window.webContents.on("before-input-event", (event, input) => {

        if (
            input.key === "F12" ||
            (input.control && input.shift && input.key.toUpperCase() === "I")
        ) {
            event.preventDefault();
        }

    });

});