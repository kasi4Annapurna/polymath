const http = require('http'), fs = require('fs'), path = require('path');
try {
  const k = fs.readFileSync(path.join(__dirname, 'key.txt'), 'utf8').trim();
  if (k.startsWith('wsl_live_')) process.env.WIRESEAL_API_KEY = k;
} catch {}
const ai = require('./api/ai.js');
const port = process.env.PORT || 3000;
const MIME = { '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.html':'text/html; charset=utf-8' };
http.createServer((req, res) => {
  if (req.url === '/api/ai') return ai(req, res);
  if (req.url === '/config.js') {
    res.setHeader('Content-Type', 'text/javascript');
    return res.end('window.SB=' + JSON.stringify({ url: process.env.SUPABASE_URL || '', key: process.env.SUPABASE_ANON_KEY || '' }));
  }
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const rel = urlPath === '/' ? '/index.html' : urlPath;
  const file = path.join(__dirname, 'public', rel);
  if (file.startsWith(path.join(__dirname, 'public')) && fs.existsSync(file) && fs.statSync(file).isFile()) {
    res.setHeader('Content-Type', MIME[path.extname(file)] || 'application/octet-stream');
    return res.end(fs.readFileSync(file));
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(fs.readFileSync(path.join(__dirname, 'public', 'index.html')));
}).listen(port, process.env.RENDER ? '0.0.0.0' : '127.0.0.1', () => {
  console.log('Open http://localhost:' + port);
});
