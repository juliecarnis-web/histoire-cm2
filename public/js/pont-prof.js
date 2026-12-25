// Pont avec « Dans ma classe ! » (le site de l'enseignante), sur le modèle de hub.js.
// Ce fichier ne fait RIEN quand l'appli est ouverte normalement : il s'active seulement dans un cadre, avec ?pont=1.
// Il est identique dans toutes les applis ; ce qui est propre à celle-ci est dans pont-appli.js.
//
//  Sécurité
//  - Il n'obéit qu'aux adresses exactes de la liste ORIGINES, et ne répond qu'à elles (jamais « * »).
//  - Sans le bon mot de passe, il ne peut rien donner : le contenu est chiffré (public/prof/).
//  - Le mot de passe n'est ni gardé ni écrit nulle part ; le contenu déchiffré reste en mémoire, jusqu'à la fermeture.
//  - Dans le pont, l'appli elle-même n'enregistre rien de son espace enseignant dans le navigateur (voir PONT, plus bas).
import { APPLI } from './pont-appli.js';

export const ORIGINES = ['https://dans-ma-classe.vercel.app'];
export const PONT = window.parent !== window && new URLSearchParams(location.search).get('pont') === '1';

let coffre = null; // contenu déchiffré, en mémoire seulement
let ouvert = false; // une activité (leçon, en classe) est affichée
let projection = false; // un exercice est projeté par l'appli
let correspondant = null; // origine vérifiée de « Dans ma classe ! »

// ───── Coffre : même format que coffre.js, mais sans rien enregistrer dans le navigateur
const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function fichier(nom) {
  const inclus = globalThis.__PROF; // aperçu en un seul fichier
  if (inclus) { if (!inclus[nom]) throw new Error('absent'); return nom.endsWith('.json') ? new TextEncoder().encode(inclus[nom]) : b64(inclus[nom]); }
  const r = await fetch(`prof/${nom}`, { cache: 'no-cache' });
  if (!r.ok) throw new Error(r.status === 404 ? 'absent' : 'reseau');
  return new Uint8Array(await r.arrayBuffer());
}
const texte = (u8) => new TextDecoder().decode(u8);
const meta = async () => JSON.parse(texte(await fichier('cle.json')));
const dechiffrer = async (cle, u8) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8.subarray(0, 12) }, cle, u8.subarray(12)));
async function cleBonne(mdp) {
  const m = await meta();
  for (const essai of [...new Set([mdp, mdp.trim()])].filter(Boolean)) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(essai.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
    const cle = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(m.salt), iterations: m.iter }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    try { await dechiffrer(cle, b64(m.check)); return cle; } catch { /* mauvais mot de passe */ }
  }
  return null;
}
/** Image (adresse de l'appli ou image privée déchiffrée) → Blob, transmis tel quel. */
async function image(src) {
  if (src.startsWith('data:')) { const [tete, corps] = src.split(','); return new Blob([b64(corps)], { type: tete.slice(5).split(';')[0] }); }
  const r = await fetch(src);
  if (!r.ok) throw new Error('image');
  return r.blob();
}

// ───── Les écrans de l'appli : on passe par ses propres boutons, sans rien modifier
const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function trouver(sel, fois = 150) { for (let k = 0; k < fois; k++) { const e = document.querySelector(sel); if (e) return e; await attendre(40); } return null; }
/** Va à une adresse de l'appli, même si elle y est déjà. */
async function aller(hash) {
  if (location.hash === hash) { history.replaceState(null, '', '#pont'); }
  location.hash = hash; await attendre(30);
}
/** Leçon, ou « En classe », directement sur une notion. */
async function ouvrir({ mode, chapitre }) {
  const m = Object.hasOwn(APPLI.ouvrir, mode) && APPLI.ouvrir[mode];
  if (!m || !APPLI.chapitres().some(([id]) => id === chapitre)) return { ok: false, raison: 'introuvable' };
  m.avant?.(chapitre);
  await aller(m.adresse(chapitre));
  const bouton = m.bouton ? await trouver(m.bouton) : null;
  if (bouton) { bouton.click(); await attendre(30); }
  document.documentElement.classList.remove('pont-attente');
  ouvert = true;
  return !m.bouton || bouton ? { ok: true } : { ok: false, raison: 'bouton' };
}

// Une seule demande à la fois : l'espace enseignant de l'appli n'a qu'un écran.
let file = Promise.resolve();
const chacunSonTour = (f) => { const p = file.then(f, f); file = p.catch(() => {}); return p; };
/** Ouvre l'espace enseignant de l'appli avec ce seul exercice choisi, puis clique sur un de ses boutons. */
async function espace(n, bouton) {
  if (!coffre || !APPLI.exercices(coffre).some((e) => e.n === n)) return false;
  const avant = APPLI.store.getPref('profCfg', {});
  APPLI.store.setPref('profCfg', { ...avant, sel: [n], order: 'sel', layout: 'suite', lines: false, corr: false });
  document.querySelectorAll('#pplay, #pprint, .xex').forEach((e) => e.remove()); // boutons de l'écran précédent
  await aller('#prof');
  const b = await trouver(`${bouton}:not([disabled])`);
  b?.click();
  APPLI.store.setPref('profCfg', { ...avant, sel: [] });
  return !!b;
}
/** Règles de style de l'appli, pour afficher sa fiche telle quelle (sans ses polices ni ses réglages de page). */
let styles = null;
function css() {
  if (styles) return styles;
  let out = '';
  for (const f of document.styleSheets) {
    let regles; try { regles = f.cssRules; } catch { continue; } // feuille d'un autre site
    const base = f.href || location.href;
    for (const x of regles) if (!/^@(font-face|page|import)/.test(x.cssText)) out += `${x.cssText.replace(/url\("?([^")]+)"?\)/g, (m, u) => (/^(data:|#)/.test(u) ? m : `url("${new URL(u, base).href}")`))}\n`;
  }
  styles = out.replace(/:root\b/g, ':host');
  return styles;
}
/** La fiche de l'exercice, faite par l'appli (« Préparer le PDF », sans correction ni lignes). */
async function fiche(n) {
  if (!(await espace(n, '#pprint'))) return null;
  const x = await trouver('.xex');
  if (!x) return null;
  await Promise.all([...x.querySelectorAll('img')].map((im) => im.decode().catch(() => {})));
  await document.fonts?.ready; await attendre(80);
  const e = document.querySelector('.xex'), c = e.cloneNode(true), g = getComputedStyle(e);
  c.querySelectorAll('.xlines, .xcorr, script').forEach((y) => y.remove());
  e.querySelectorAll('img').forEach((im, k) => { const y = c.querySelectorAll('img')[k]; if (y) { y.setAttribute('src', im.src); y.removeAttribute('loading'); } });
  const parents = []; for (let p = e.parentElement; p && p.id !== 'app' && p !== document.body; p = p.parentElement) parents.unshift(p.className);
  return { html: c.outerHTML, parents, police: g.fontFamily, taille: parseFloat(g.fontSize), interligne: g.lineHeight, css: css() };
}
/** La projection de l'exercice, faite par l'appli (« Projeter au TNI »). */
async function projeter({ n }) {
  if (!coffre) return { ok: false, raison: 'verrou' };
  const ok = await espace(String(n), '#pplay');
  document.documentElement.classList.remove('pont-attente');
  projection = ok;
  return ok ? { ok: true } : { ok: false, raison: 'introuvable' };
}

const ACTIONS = {
  async bonjour() {
    let protege = true;
    try { await meta(); } catch (e) { protege = e.message !== 'absent'; }
    return { ok: true, appli: APPLI.id, chapitres: APPLI.chapitres(), protege, projection: !APPLI.exercice, reelle: !!APPLI.reelle };
  },
  async deverrouiller({ mdp }) {
    if (typeof mdp !== 'string' || !mdp || mdp.length > 200) return { ok: false, raison: 'mdp' };
    try {
      const cle = await cleBonne(mdp);
      if (!cle) return { ok: false, raison: 'mdp' };
      const contenu = JSON.parse(texte(await dechiffrer(cle, await fichier('exos.bin'))));
      if (!APPLI.exercice && !(await APPLI.deverrouiller(mdp))) return { ok: false, raison: 'mdp' }; // l'espace de l'appli s'ouvre aussi
      coffre = contenu;
      return { ok: true, exercices: APPLI.exercices(coffre) };
    } catch (e) { return { ok: false, raison: e.message === 'absent' ? 'absent' : 'reseau' }; }
  },
  async exercice({ n }) {
    if (!coffre) return { ok: false, raison: 'verrou' };
    if (!APPLI.exercice) { const f = await chacunSonTour(() => fiche(String(n))); return f ? { ok: true, fiche: f } : { ok: false, raison: 'introuvable' }; }
    const ex = APPLI.exercice(coffre, String(n));
    if (!ex) return { ok: false, raison: 'introuvable' };
    try { ex.docs = await Promise.all(ex.docs.map(async ({ src, ...d }) => ({ ...d, image: await image(src) }))); } catch { return { ok: false, raison: 'image' }; }
    return { ok: true, exercice: ex };
  },
  ouvrir,
  projeter: (d) => chacunSonTour(() => projeter(d)),
  /** L'écran n'est plus montré : on quitte la projection. */
  ranger: () => { projection = false; return chacunSonTour(async () => { if (!projection) await aller('#prof'); return { ok: true }; }); },
};

if (PONT) {
  document.documentElement.classList.add('in-pont', 'pont-attente');
  const st = document.createElement('style');
  st.textContent = '.in-pont .site-header, .in-pont .site-foot, .in-pont .skip { display: none !important; } .pont-attente body { visibility: hidden; }' + (APPLI.style ?? '');
  document.head.append(st);
  // Dans le pont, rien de l'espace enseignant n'est enregistré : la clé que l'appli garde d'habitude pour l'onglet est ignorée.
  const garder = Storage.prototype.setItem;
  Storage.prototype.setItem = function setItem(k, v) { if (!/-prof$/.test(k)) garder.call(this, k, v); };
  // Une appli en coulisse ne prend jamais le clavier : sinon les flèches de « Dans ma classe ! » ne répondraient plus.
  const viser = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function focus(...o) { if (ouvert || projection) viser.apply(this, o); };
  // Le plein écran appartient à « Dans ma classe ! » : le bouton ⛶ de l'appli lui transmet la demande (seulement après un vrai clic).
  document.documentElement.requestFullscreen = async () => {
    if (correspondant && navigator.userActivation?.isActive) window.parent.postMessage({ source: 'pont-prof', v: 1, id: 0, type: 'plein' }, correspondant);
  };
  window.addEventListener('message', async (e) => {
    if (e.source !== window.parent || !ORIGINES.includes(e.origin)) return;
    const d = e.data;
    if (!d || typeof d !== 'object' || d.source !== 'dans-ma-classe' || typeof d.id !== 'number' || !Object.hasOwn(ACTIONS, d.type)) return;
    correspondant = e.origin;
    let rep;
    try { rep = await ACTIONS[d.type](d); } catch { rep = { ok: false, raison: 'erreur' }; }
    window.parent.postMessage({ source: 'pont-prof', v: 1, id: d.id, type: d.type, ...rep }, correspondant);
  });
  // Exercice projeté : ← → et Échap changent l'écran de « Dans ma classe ! » (il n'y a qu'un exercice ici) ; les autres touches restent à l'appli.
  const TOUCHES = { ArrowLeft: 'avant', PageUp: 'avant', ArrowRight: 'apres', PageDown: 'apres', Escape: 'quitter' };
  window.addEventListener('keydown', (e) => {
    if (!projection || !correspondant || !Object.hasOwn(TOUCHES, e.key) || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.zoomer, dialog[open]') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    window.parent.postMessage({ source: 'pont-prof', v: 1, id: 0, type: 'touche', touche: TOUCHES[e.key] }, correspondant);
  }, true);
  // Fin de la projection d'un exercice (« Terminer », « Quitter ») : l'appli retire la classe tni-play.
  new MutationObserver(() => {
    if (!projection || !correspondant || document.body.classList.contains('tni-play')) return;
    projection = false; window.parent.postMessage({ source: 'pont-prof', v: 1, id: 0, type: 'fini' }, correspondant);
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  // « Terminer » ramène à l'accueil de l'appli : on prévient, « Dans ma classe ! » propose l'écran suivant.
  window.addEventListener('hashchange', () => {
    if (ouvert && correspondant && /^#?(accueil)?$/.test(location.hash)) window.parent.postMessage({ source: 'pont-prof', v: 1, id: 0, type: 'fini' }, correspondant);
  });
}
