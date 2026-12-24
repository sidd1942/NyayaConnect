import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const distDir = fileURLToPath(new URL('../client/dist/', import.meta.url));
export function isPageRequest(req) {
  // API requests and missing assets must never receive HTML.
  const p = req.path;
  return req.method === 'GET' && !/^\/api(?:\/|$)/i.test(p) && !p.startsWith('/assets/') && !path.extname(p) && Boolean(req.accepts('html'));
}
export function serveWebsite(app, express, { required = false } = {}) {
  const entry = path.join(distDir, 'index.html');
  if (!fs.existsSync(entry)) {
    if (required) throw Error('Frontend build missing. Run npm run build in the project folder.');
    return false;
  }
  app.use(express.static(distDir, { index: false, dotfiles: 'ignore', redirect: false }));
  app.get('*', (req, res, next) => {
    if (!isPageRequest(req)) return next();
    res.set('Cache-Control', 'no-cache');
    res.sendFile(entry);
  });
  return true;
}
