const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 950,
    title: "SNAG & SAVE Inspection Suite",
    autoHideMenuBar: false,
  });

  const isDev = !app.isPackaged;

  if (isDev) {
    // 🔥 încearcă automat mai multe porturi Vite
    const ports = [5173, 5174, 5175, 5176, 5177, 5178];
    let loaded = false;

    const tryLoad = (index = 0) => {
      if (index >= ports.length) {
        console.error("❌ Nu s-a putut conecta la Vite dev server");
        return;
      }

      const url = `http://localhost:${ports[index]}`;
      win.loadURL(url)
        .then(() => {
          console.log("✅ Loaded:", url);
          loaded = true;
        })
        .catch(() => {
          console.log("⚠️ Failed:", url);
          tryLoad(index + 1);
        });
    };

    tryLoad();
  } else {
    // 🔥 build (EXE)
    win.loadFile(path.join(__dirname, "..", "dist", "index.html"));
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});