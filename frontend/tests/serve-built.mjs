import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('dist');
const types = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png'};
createServer(async (req,res) => {
  try {
    const path = new URL(req.url,'http://127.0.0.1').pathname;
    const relative = path.startsWith('/fs/public/assets/') ? path.slice('/fs/public/'.length) : 'index.html';
    const target = resolve(root,relative);
    if (!target.startsWith(root+sep)) {res.writeHead(403);res.end();return;}
    const bytes = await readFile(target);
    res.writeHead(200,{'Content-Type':types[extname(target)] || 'application/octet-stream'});
    res.end(bytes);
  } catch {res.writeHead(404);res.end();}
}).listen(4173,'127.0.0.1');
