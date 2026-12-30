// Local run: node server.js
const http = require('http'), fs = require('fs'), path = require('path');
try {
  const k = fs.readFileSync(path.join(__dirname, 'key.txt'), 'utf8').trim();
  if (k.startsWith('wsl_live_')) process.env.WIRESEAL_API_KEY = k;
} catch {}
const ai = require('./api/ai.js');
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  if (req.url === '/api/ai') return ai(req, res);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(fs.readFileSync(path.join(__dirname, 'public', 'index.html')));
}).listen(port, '127.0.0.1', () => {
  console.log('Open http://localhost:' + port);
  if (!process.env.WIRESEAL_API_KEY) console.log('No key in key.txt: games work, AI does not.');
});
