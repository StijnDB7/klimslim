/* KlimSlim server: only for sharing. Everything else is the static site (assets).
   A shared exercise is encrypted on the phone before it is sent; the key stays in the link after the #,
   which browsers never send. So this code only ever stores and returns bytes it cannot read.
   POST /api/share        body: the encrypted bytes → {id, days}
   GET  /api/share/<id>   → the encrypted bytes, or 404 when gone (deleted automatically after DAYS) */
const DAYS = 30;
const MAX = 4 * 1024 * 1024;                 // 4 MB: a few worksheet photos, well shrunk
const MAGIC = [75, 83, 1];                   // "KS", version 1 (see assets/share.js)
const ID = /^\/api\/share\/([A-Za-z0-9]{16})$/;
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

function newId() {                           // 16 letters and digits: about 95 random bits
  let id = '';
  while (id.length < 16) for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < 248 && id.length < 16) id += ABC[b % 62];
  return id;
}

async function upload(req, env) {
  if (env.UPLOADS) {
    const { success } = await env.UPLOADS.limit({ key: req.headers.get('cf-connecting-ip') || 'x' });
    if (!success) return json({ error: 'busy' }, 429);
  }
  const len = Number(req.headers.get('content-length'));
  if (!len) return json({ error: 'length' }, 411);
  if (len > MAX) return json({ error: 'big' }, 413);
  const body = new Uint8Array(await req.arrayBuffer());
  if (body.length > MAX) return json({ error: 'big' }, 413);
  if (body.length < 32 || MAGIC.some((v, i) => body[i] !== v)) return json({ error: 'bad' }, 400);
  const id = newId();
  await env.SHARES.put(id, body, { expirationTtl: DAYS * 86400 });
  return json({ id, days: DAYS }, 201);
}

async function download(id, env) {
  const bytes = await env.SHARES.get(id, 'arrayBuffer');
  if (!bytes) return json({ error: 'gone' }, 404);
  return new Response(bytes, { headers: { 'content-type': 'application/octet-stream', 'cache-control': 'private, no-store' } });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (url.pathname === '/api/share' && req.method === 'POST') return upload(req, env);
    const m = ID.exec(url.pathname);
    if (m && req.method === 'GET') return download(m[1], env);
    return json({ error: 'not found' }, 404);
  }
};
