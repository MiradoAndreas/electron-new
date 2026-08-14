import { BrowserWindow, app } from "electron";
import path from "path";

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
  });

  win.loadFile(path.join(app.getAppPath(), "/dist-react/index.html"));

  win.webContents.openDevTools();
}

app.whenReady().then(createWindow);
