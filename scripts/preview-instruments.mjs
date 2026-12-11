// Read-only browser preview of the production build. Run npm run build first.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import guitar from '../api/guitar.js';
import init from '../api/init/index.js';
import popular from '../api/gear/popular.js';
import gear from '../api/gear/index.js';
import drummers from '../api/drummers/index.js';
import drummer from '../api/drummers/[id].js';

const root = path.resolve(import.meta.dirname, '../packages/frontend/dist');
await fs.access(path.join(root, 'index.html'));
const routes = new Map([
  ['/api/init', init], ['/api/gear/popular', popular], ['/api/gear', gear],
  ['/api/drummers', drummers],
]);
const types = {
  '.html':'text/html; charset=utf-8', '.js':'application/javascript', '.css':'text/css',
  '.webp':'image/webp', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg',
  '.svg':'image/svg+xml', '.ico':'image/x-icon', '.woff2':'font/woff2', '.json':'application/json',
  '.xml':'application/xml', '.txt':'text/plain', '.gif':'image/gif', '.mp3':'audio/mpeg',
};
const server = http.createServer(async (req,res) => {
  res.status = code => { res.statusCode = code; return res; };
  res.send = body => res.end(body);
  res.json = obj => { res.setHeader('Content-Type','application/json'); res.end(JSON.stringify(obj)); };
  if (!['GET','HEAD'].includes(req.method)) return res.status(405).json({error:'Read-only local preview'});
  try {
    const url = new URL(req.url,'http://127.0.0.1');
    const route = url.pathname.replace(/\/+$/,'') || '/';
    req.query = Object.fromEntries(url.searchParams);
    if (route === '/guitar' || route.startsWith('/guitar/')) {
      req.query = route === '/guitar' ? {hub:'1'} : {slug:route.slice(8)};
      return await guitar(req,res);
    }
    if (routes.has(route)) return await routes.get(route)(req,res);
    if (route.startsWith('/api/drummers/')) {
      req.query.id = route.slice('/api/drummers/'.length);
      return await drummer(req,res);
    }
    if (route.startsWith('/api/')) return res.status(404).json({error:'Unavailable in local preview'});
    const file = path.resolve(root, path.extname(route) ? '.' + decodeURIComponent(route) : 'index.html');
    if (!file.startsWith(root + path.sep)) return res.status(404).end();
    const data = await fs.readFile(file);
    res.setHeader('Content-Type',types[path.extname(file)] || 'application/octet-stream');
    res.setHeader('Cache-Control','no-store');
    res.end(data);
  } catch (error) {
    res.status(error.code === 'ENOENT' ? 404 : 500).end();
  }
});
server.listen(4319,'127.0.0.1',() => console.log('http://127.0.0.1:4319/?ci_test=true'));
