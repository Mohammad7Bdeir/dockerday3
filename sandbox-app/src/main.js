const { app, BrowserWindow, ipcMain } = require('electron');
const { exec } = require('child_process');
const path = require('path');

const sandboxDir = path.resolve(__dirname, '..', '..');

function execCmd(command, options = {}) {
	return new Promise((resolve, reject) => {
		exec(command, options, (err,stdout,stderr) => {
			if (err) return reject({ error: err.message, stdout, stderr });
			resolve({ stdout, stderr });
		});
	});
}

ipcMain.handle('start', async () => {
	return execCmd('docker compose up -d --build', { cwd: sandboxDir });
});

ipcMain.handle('stop', async () => {
	return execCmd('docker compose down -v', { cwd: sandboxDir });
});


ipcMain.handle('logs', async () => {
	const result = await execCmd('docker compose logs --no-color --tail=500', { cwd: sandboxDir });
 	return (result.stdout || '') + (result.stderr ? '\n[stderr]\n' + result.stderr : '');
});

ipcMain.handle('reset', async () => {
	try{
		return await execCmd('bash scripts/reset.sh', { cwd: sandboxDir });
	} catch (err) {
		return err;
}
});


function createWindow(){
	const win = new BrowserWindow({
		width:800,
		height: 600,
		webPreferences: {
			preload: path.join(__dirname, 'preload.js'),
			contextIsolation: true,
			nodeIntegration: false
		}
	});

	win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(createWindow);