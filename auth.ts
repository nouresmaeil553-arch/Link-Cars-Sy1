import crypto from 'crypto';
import { cookies } from 'next/headers';

export const COOKIE = 'lcs_session';
const sign = (v: string) => crypto.createHmac('sha256', process.env.SESSION_SECRET || '').update(v).digest('hex');
const safeEq = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const h = (s: string) => crypto.createHash('sha256').update(s).digest();
export function checkPassword(p: string) {
  const real = process.env.ADMIN_PASSWORD;
  return !!real && !!process.env.SESSION_SECRET && crypto.timingSafeEqual(h(p), h(real));
}
export function makeToken() { const exp = String(Date.now() + 7 * 864e5); return exp + '.' + sign(exp); }
export function isAdmin() {
  const t = cookies().get(COOKIE)?.value;
  if (!t || !process.env.SESSION_SECRET) return false;
  const [exp, sig] = t.split('.');
  return !!sig && safeEq(sig, sign(exp)) && Number(exp) > Date.now();
}
export const cookieOpts = { httpOnly: true, secure: true, sameSite: 'lax' as const, path: '/', maxAge: 604800 };
