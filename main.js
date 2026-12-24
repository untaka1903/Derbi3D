const { app, BrowserWindow, Menu } = require('electron');
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({ width: 1280, height: 720, backgroundColor: '#0b1021' });
  win.maximize();
  win.loadFile('www/index.html');
});
app.on('window-all-closed', () => app.quit());
