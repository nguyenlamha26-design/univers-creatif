// Serveur local de l'Univers créatif : sert tout le dossier du projet,
// pour que la page centrale puisse ouvrir les autres créations et les vidéos.
// Lancer : node univers-creatif/serveur.js   puis   http://localhost:8770
const http = require('http');
const fs = require('fs');
const path = require('path');

const RACINE = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 8770;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm',
};

http.createServer((req, res) => {
  let url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/') { res.writeHead(302, { Location: '/univers-creatif/' }); return res.end(); }
  let fichier = path.join(RACINE, path.normalize(url));
  if (!fichier.startsWith(RACINE)) { res.writeHead(403); return res.end(); }
  if (url.endsWith('/')) fichier = path.join(fichier, 'index.html');

  fs.stat(fichier, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('Introuvable'); }
    const type = TYPES[path.extname(fichier).toLowerCase()] || 'application/octet-stream';
    const plage = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
    if (plage) {
      const debut = plage[1] ? Number(plage[1]) : 0;
      const fin = plage[2] ? Math.min(Number(plage[2]), st.size - 1) : st.size - 1;
      res.writeHead(206, {
        'Content-Type': type, 'Accept-Ranges': 'bytes',
        'Content-Range': `bytes ${debut}-${fin}/${st.size}`, 'Content-Length': fin - debut + 1,
      });
      return fs.createReadStream(fichier, { start: debut, end: fin }).pipe(res);
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' });
    fs.createReadStream(fichier).pipe(res);
  });
}).listen(PORT, () => console.log(`Univers créatif : http://localhost:${PORT}`));
