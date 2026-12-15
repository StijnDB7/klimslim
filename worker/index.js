/* Huiswerk Konijn server: only for sharing. Everything else is the static site (assets).
   A shared exercise is encrypted on the phone before it is sent; the key stays in the link after the #,
   which browsers never send. So this code only ever stores and returns bytes it cannot read.
   POST /api/share        body: the encrypted bytes → {id, days}
   GET  /api/share/<id>   → the encrypted bytes, or 404 when gone (deleted automatically after DAYS)
   Limits, so one person cannot use up the free plan (1,000 KV writes and 100,000 reads a day, 1 GB) for everyone:
   UPLOADS and READS count per address per minute (rate limiting binding); Quota counts per address and in total per day.
   An address is never stored: Quota only keeps a hash of it with today's date, gone the next day. */
import { DurableObject } from 'cloudflare:workers';

const DAYS = 30;
const MAX = 2.5 * 1024 * 1024;               // 2.5 MB: a few worksheet photos, well shrunk
const PER_ADDRESS = 20;                      // uploads per address per day
const PER_DAY = 800;                         // uploads for everyone together per day: headroom under KV's 1,000 writes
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

const address = req => req.headers.get('cf-connecting-ip') || 'x';
async function minute(limiter, req) {        // true when this address may go on
  if (!limiter) return true;
  const { success } = await limiter.limit({ key: address(req) });
  return success;
}

/* One object for the whole site counts today's uploads: per address (as a hash) and in total.
   It answers 'ok', 'daily' (this address had PER_ADDRESS today) or 'full' (everyone together had PER_DAY). */
export class Quota extends DurableObject {
  async take(who, day) {
    let s = await this.ctx.storage.get('today');
    if (!s || s.day !== day) s = { day, total: 0, per: {} };
    if (s.total >= PER_DAY) return 'full';
    if ((s.per[who] || 0) >= PER_ADDRESS) return 'daily';
    s.total++; s.per[who] = (s.per[who] || 0) + 1;
    await this.ctx.storage.put('today', s);
    return 'ok';
  }
}
async function quota(req, env) {
  if (!env.QUOTA) return 'ok';
  const day = new Date().toISOString().slice(0, 10);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(day + '|' + address(req))));
  const who = [...hash.subarray(0, 8)].map(b => b.toString(16).padStart(2, '0')).join('');
  // if the counter itself fails, let the upload through: the per-minute limit still holds
  try { return await env.QUOTA.get(env.QUOTA.idFromName('quota')).take(who, day); } catch (e) { return 'ok'; }
}

async function upload(req, env) {
  if (!await minute(env.UPLOADS, req)) return json({ error: 'busy' }, 429);
  const len = Number(req.headers.get('content-length'));
  if (!len) return json({ error: 'length' }, 411);
  if (len > MAX) return json({ error: 'big' }, 413);
  const body = new Uint8Array(await req.arrayBuffer());
  if (body.length > MAX) return json({ error: 'big' }, 413);
  if (body.length < 32 || MAGIC.some((v, i) => body[i] !== v)) return json({ error: 'bad' }, 400);
  const q = await quota(req, env);           // last, so refused uploads (too big, broken) do not count
  if (q === 'daily') return json({ error: 'daily' }, 429);
  if (q === 'full') return json({ error: 'full' }, 503);
  const id = newId();
  // the free plan allows a fixed number of writes a day and 1 GB in all; past that KV refuses until tomorrow
  try { await env.SHARES.put(id, body, { expirationTtl: DAYS * 86400 }); }
  catch (e) { return json({ error: 'full' }, 503); }
  return json({ id, days: DAYS }, 201);
}

async function download(id, req, env) {
  if (!await minute(env.READS, req)) return json({ error: 'busy' }, 429);
  let bytes;
  try { bytes = await env.SHARES.get(id, 'arrayBuffer'); }
  catch (e) { return json({ error: 'full' }, 503); }   // the free daily reads are used up
  if (!bytes) return json({ error: 'gone' }, 404);
  return new Response(bytes, { headers: { 'content-type': 'application/octet-stream', 'cache-control': 'private, no-store' } });
}

/* The site moved to huiswerkkonijn.com: the pages on the old address send you there (same page; the browser keeps the #,
   so shared #d= links keep working). Only that exact host: branch previews (<branch>-klimslim...) and /api/ stay as they are. */
const OLD_HOST = 'klimslim.stijndb7.workers.dev', NEW_ORIGIN = 'https://huiswerkkonijn.com';
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === OLD_HOST && !url.pathname.startsWith('/api/'))
      return Response.redirect(NEW_ORIGIN + url.pathname + url.search, 301);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (url.pathname === '/api/share' && req.method === 'POST') return upload(req, env);
    const m = ID.exec(url.pathname);
    if (m && req.method === 'GET') return download(m[1], req, env);
    return json({ error: 'not found' }, 404);
  }
};
