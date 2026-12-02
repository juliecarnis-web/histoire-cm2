// Coffre de l'espace enseignant : déchiffrement dans le navigateur (AES-GCM 256, clé dérivée du mot de passe par PBKDF2-SHA256).
// Les fichiers chiffrés sont produits par `npm run chiffrer` (tools/chiffrer.mjs) à partir du dossier prive/, jamais publié.
// Sans le mot de passe, public/prof/*.bin est illisible : le dépôt GitHub peut rester public.

const SESSION = 'cm2-histoire-prof';
let KEY = null;
const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const b64s = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s); };

/** Fichiers chiffrés : sur le site, public/prof/ ; dans l'aperçu en un seul fichier, globalThis.__PROF. */
async function bin(name) {
  const inl = globalThis.__PROF?.[name];
  if (inl) return b64(inl);
  if (globalThis.__PROF && !inl) throw new Error('absent-apercu');
  const r = await fetch(`prof/${name}`, { cache: 'no-cache' });
  if (!r.ok) throw new Error(r.status === 404 ? 'absent' : `http-${r.status}`);
  return new Uint8Array(await r.arrayBuffer());
}
async function meta() {
  const inl = globalThis.__PROF?.['cle.json'];
  if (inl) return JSON.parse(inl);
  const r = await fetch('prof/cle.json', { cache: 'no-cache' });
  if (!r.ok) throw new Error('absent');
  return r.json();
}
const open = async (key, data) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.subarray(0, 12) }, key, data.subarray(12)));

export const unlocked = () => !!KEY;
export function lock() { KEY = null; try { sessionStorage.removeItem(SESSION); } catch { /* rien */ } }

/** Essaie le mot de passe. Renvoie true s'il est bon. Lève 'absent' si le coffre n'a pas encore été créé. */
export async function unlock(password) {
  const m = await meta();
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(m.salt), iterations: m.iter }, base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
  try { await open(key, b64(m.check)); } catch { return false; }
  KEY = key;
  try { sessionStorage.setItem(SESSION, b64s(new Uint8Array(await crypto.subtle.exportKey('raw', key)))); } catch { /* navigation privée : on redemandera */ }
  return true;
}
/** Reprend la clé gardée pour cet onglet (elle disparaît quand l'onglet est fermé). */
export async function resume() {
  if (KEY) return true;
  let raw = null;
  try { raw = sessionStorage.getItem(SESSION); } catch { /* rien */ }
  if (!raw) return false;
  try { KEY = await crypto.subtle.importKey('raw', b64(raw), 'AES-GCM', false, ['decrypt']); return true; } catch { return false; }
}
export async function readJson(name) { return JSON.parse(new TextDecoder().decode(await open(KEY, await bin(name)))); }
export async function readBlob(name, type) { return new Blob([await open(KEY, await bin(name))], { type }); }
