document.addEventListener('DOMContentLoaded', () => {
    const REPO = "Fco-Arteaga-portafolio/ifrat-releases";
    const API_URL = `https://api.github.com/repos/${REPO}/releases/latest`;

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            const version = data.tag_name;
            const assets = data.assets;

            document.getElementById('version-tag').innerText = `Última versión estable: ${version}`;

            // Mapeo de extensiones (ajusta según los nombres de archivo que genera tu build)
            const downloads = {
                win: assets.find(a => a.name.endsWith('.exe')),
                mac: assets.find(a => a.name.endsWith('.dmg') || a.name.endsWith('.zip')),
                linux: assets.find(a => a.name.endsWith('.deb') || a.name.endsWith('.AppImage'))
            };

            updateButton('win-dl', downloads.win);
            updateButton('mac-dl', downloads.mac);
            updateButton('linux-dl', downloads.linux);
        })
        .catch(err => {
            console.error("Error obteniendo releases:", err);
            alert("No se pudieron cargar los enlaces de descarga. Intenta más tarde.");
        });

    function updateButton(id, asset) {
        const btn = document.getElementById(id);
        if (asset) {
            btn.href = asset.browser_download_url;
            btn.innerText = "Descargar ahora";
            btn.classList.remove('loading');
        } else {
            btn.innerText = "No disponible";
            btn.style.background = "#666";
            btn.classList.remove('loading');
            btn.style.pointerEvents = "none";
        }
    }
});