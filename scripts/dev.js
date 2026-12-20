const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

async function start() {
  const { GET: euroleague } = await import('../api/eurolliga.mjs');
  const { GET: eurocup } = await import('../api/eurocup.mjs');
  const { GET: ecw } = await import('../api/eurocup-femenina.mjs');
  const { GET: acb } = await import('../api/acb.mjs');
  const { GET: female } = await import('../api/lf-endesa.mjs');
  const { GET: tercera } = await import('../api/tercera-feb-ea.mjs');
  const { GET: elw } = await import('../api/eurolliga-femenina.mjs');
  const { GET: bcl } = await import('../api/champions.mjs');
  const { GET: tv } = await import('../api/televisio.mjs');
  const { GET: stats } = await import('../api/estadistiques-feb.mjs');
  const { GET: esm } = await import('../api/seleccio-masculina.mjs');
  const { GET: esw } = await import('../api/seleccio-femenina.mjs');
  http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1:8766');
    if (url.pathname === '/nadal.css') {
      url.pathname = '/api/televisio';
      url.searchParams.set('estil', 'nadal');
    }
    const handler = { '/eurocup-femenina.html': ecw, '/api/eurocup-femenina': ecw, '/seleccio-masculina.html': esm, '/api/seleccio-masculina': esm, '/seleccio-femenina.html': esw, '/api/seleccio-femenina': esw, '/estadistiques-feb.html': stats, '/api/estadistiques-feb': stats, '/televisio.html': tv, '/api/televisio': tv, '/eurolliga-femenina.html': elw, '/api/eurolliga-femenina': elw, '/champions.html': bcl, '/api/champions': bcl, '/eurolliga.html': euroleague, '/api/eurolliga': euroleague, '/eurocup.html': eurocup, '/api/eurocup': eurocup, '/acb.html': acb, '/api/acb': acb, '/lf-endesa.html': female, '/api/lf-endesa': female, '/tercera-feb-ea.html': tercera, '/api/tercera-feb-ea': tercera }[url.pathname];
    if (handler) {
      const response = await handler(new Request(url));
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(await response.text());
      return;
    }
    const file = path.resolve('dist', '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
    if (!file.startsWith(path.resolve('dist') + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404); res.end('No trobat'); return;
    }
    const type = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript' }[path.extname(file)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type });
    fs.createReadStream(file).pipe(res);
  }).listen(8766, '127.0.0.1', () => console.log('http://127.0.0.1:8766'));
}
start();
