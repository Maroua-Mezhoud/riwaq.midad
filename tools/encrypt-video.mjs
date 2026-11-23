// تشفير رابط فيديو يوتيوب بكلمة سر (يعمل على Node 18 أو أحدث، لا يحتاج تثبيت أي شيء).
//
// الاستخدام:
//   node tools/encrypt-video.mjs "https://youtu.be/XXXXXXXXXXX" "كلمة-السر"
//
// يطبع نصًا مشفّرًا تضعينه في الصفحة هكذا:
//   <div class="vlock" data-vlock="النص-المشفّر"> ... </div>
//
// لتغيير كلمة السر لاحقًا: شغّلي الأمر نفسه بكلمة جديدة، ثم استبدلي النص المشفّر في index.html.
// لا تضعي الرابط الصريح ولا الكلمة في أي ملف داخل المستودع.

import { webcrypto as crypto } from 'node:crypto';

const ITER = 200000; // يجب أن يطابق ITER في script.js

const [link, password] = process.argv.slice(2);
if (!link || !password) {
  console.error('الاستخدام: node tools/encrypt-video.mjs "<رابط يوتيوب>" "<كلمة السر>"');
  process.exit(1);
}

function videoId(s) {
  s = s.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

const id = videoId(link);
if (!id) { console.error('لم أجد معرّف الفيديو في الرابط.'); process.exit(1); }

const b64 = (u8) => Buffer.from(u8).toString('base64');
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' },
  base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']
);
const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(id));

console.log(b64(salt) + '.' + b64(iv) + '.' + b64(new Uint8Array(ct)));
