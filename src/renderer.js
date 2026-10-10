const info = document.getElementById('info');
info.textContent = `Electron v${window.versions.electron()} · Chrome v${window.versions.chrome()} · Node v${window.versions.node()}`;
