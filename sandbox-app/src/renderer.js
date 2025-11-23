document.getElementById('start').onclick = async () => {
	try{
		await window.sandboxAPI.start();
	} catch(err) {
		console.error('Start failed', err);
		document.getElementById('logs').textContent = 'Start error:\n' + (err && err.message ? err.message : String(err));
	}
	await refreshLogs();
};

document.getElementById('stop').onclick = async () => {
	try{
		await window.sandboxAPI.stop();
	} catch(err) {
		console.error('Stop failed', err);
		document.getElementById('logs').textContent = 'Stop error:\n' + (err && err.message ? err.message : String(err));
	}
	await refreshLogs();
};

document.getElementById('reset').onclick = async () => {
	if(!confirm('Reset the sandbox? This will remove volumes and recreate the network.')) return;
	try{
	const rest = await window.sandboxAPI.reset();
	if (res) document.getElementById('logs').textContent = String(res);
	} catch (err){
		console.error('Reset failed', err);
		document.getElementById('logs').textContent = 'Reset error:\n' + (err && err.message ? err.message : String(err));
	}
	await refreshLogs();

};


async function refreshLogs() {
	try {
		const logs = await window.sandboxAPI.logs();
		let text = '';
		if(!logs) text = '';
		else if (typeof logs === 'string') text = logs;
		else if (logs.stdout || logs.stderr) text = (logs.stdout || '' ) + (logs.stderr ? '\n[stderr]\n' + logs.stderr : '');
		else text = String(logs);
		document.getElementById('logs').textContent = text;
	} catch(err) {
		console.error('Failed to fetch logs', err);
		const el = document.getElementById('logs');
		el.textContent = 'Failed fo fetch logs:\n' + (err && err.message ? err.message : String(err));
	}
}

setInterval(refreshLogs, 2000);
