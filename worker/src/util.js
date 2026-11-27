// Small helpers: crypto, responses, cookies
export const enc = new TextEncoder();
export const now = () => Date.now();

export async function sha256(s) {
  const d = await crypto.subtle.digest('SHA-256', enc.encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export function randToken(bytes = 32) {
  const a = crypto.getRandomValues(new Uint8Array(bytes));
  let s = ''; for (const b of a) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
const B32 = 'abcdefghjkmnpqrstvwxyz23456789';
export function randCode(n = 14) {
  const a = crypto.getRandomValues(new Uint8Array(n));
  let s = ''; for (const b of a) s += B32[b % B32.length];
  return s;
}
export function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export class HttpError extends Error {
  constructor(status, msg, extra) { super(msg); this.status = status; this.extra = extra; }
}
export const bad = (m, x) => new HttpError(400, m, x);
export const unauth = (m = 'not signed in') => new HttpError(401, m);
export const forbid = (m = 'forbidden') => new HttpError(403, m);
export const notfound = (m = 'not found') => new HttpError(404, m);
export const tooMany = (m = 'rate limit', retry) => new HttpError(429, m, { retry_after_s: retry });

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers },
  });
}
export function parseCookies(h) {
  const o = {}; if (!h) return o;
  for (const p of h.split(/;\s*/)) { const i = p.indexOf('='); if (i > 0) o[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); }
  return o;
}
export function sessionCookie(token, secure, maxAgeS) {
  return `bob_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAgeS}${secure ? '; Secure' : ''}`;
}
export function clearCookie(secure) {
  return `bob_session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure ? '; Secure' : ''}`;
}
export const DAY = 86400000, HOUR = 3600000;
