// Outils communs : aléatoire reproductible, mise en forme, comparaison de réponses écrites.

// ---------- Aléatoire ----------
export function createRng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
export const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
export function shuffle(r, arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------- Mise en forme ----------
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** « le vieux sage » → guillemets français avec espaces insécables. */
export const q = (s) => `« ${s} »`;

// ---------- Réponses écrites ----------
/** Forme normalisée d'une réponse : minuscules, apostrophe droite, espaces simples. Les accents comptent. */
export const norm = (s) => String(s ?? '').normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').replace(/^[\s.!?,;:]+|[\s.!?,;:]+$/g, '').trim();
/** Sans accents ni cédille : sert à repérer une erreur d'accent. */
export const plain = (s) => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '');

// ---------- Textes : mots et repérage ----------
const LETTER = /[\p{L}\p{N}]/u;
/**
 * Découpe une phrase en jetons { w, word, sp, a, b } (a, b : position dans la phrase).
 * Les élisions (l', j', qu'…) forment un jeton à part ; les mots composés (petit-fils) restent entiers.
 */
export function tokenize(s) {
  const toks = [];
  const re = /([\p{L}\p{N}]+(?:[-‑][\p{L}\p{N}]+)*['’]?)|([^\s\p{L}\p{N}]+)/gu;
  let m;
  while ((m = re.exec(s))) {
    const a = m.index, w = m[0];
    toks.push({ w, word: !!m[1], sp: a > 0 && /\s/.test(s[a - 1]), a, b: a + w.length });
  }
  return toks;
}
/** Position [a, b) de la n-ième occurrence (n à partir de 0) du groupe de mots t dans la phrase s, mots entiers. */
export function findWords(s, t, n = 0) {
  let from = 0, k = 0;
  for (;;) {
    const a = s.indexOf(t, from);
    if (a < 0) return null;
    const b = a + t.length;
    const before = a === 0 ? '' : s[a - 1], after = s[b] || '';
    // mot entier : pas de lettre juste avant ; pas de lettre juste après (sauf après une élision : « l'emmène »)
    if (!LETTER.test(before) && (!LETTER.test(after) || /['’]$/.test(t))) { if (k === n) return [a, b]; k++; }
    from = a + 1;
  }
}

// ---------- Paliers « Documents » (réglage de S'entraîner et d'En classe) ----------
/** Nombre de mots d'un texte (chaîne ou liste de chaînes). */
export const countWords = (t) => (Array.isArray(t) ? t.join(' ') : String(t)).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
/**
 * Trois paliers, indépendants du niveau 1/2/3 :
 *  un       — un document : la réponse est dans la légende ou dans le texte du document ;
 *  explorer — un document à explorer : il faut observer l'image (détails, ce que montre / ce que l'on sait / ce que l'on imagine) ;
 *  croises  — deux documents croisés : relier, comparer, compléter l'un par l'autre.
 * Les exercices sans document (frise, associations, vocabulaire, justifier) sont proposés à tous les paliers (anyLen).
 */
export const BANDS = [
  { id: 'un', label: 'Un document', hint: 'la légende, le texte' },
  { id: 'explorer', label: 'Un document à explorer', hint: 'observer l’image' },
  { id: 'croises', label: 'Deux documents croisés', hint: 'relier, comparer' },
];

/** Adresse d'un document (assets/docs/NOM.jpg) ; l'aperçu « une seule page » fournit les images dans globalThis.__IMG. */
export const imgSrc = (name) => (globalThis.__IMG && globalThis.__IMG[name]) || `assets/docs/${name}.jpg`;
/** Illustration de la leçon (assets/lecon/NOM.png ou .jpg) ; l'aperçu « une seule page » les fournit dans globalThis.__LEC. */
export const lecSrc = (file) => (globalThis.__LEC && globalThis.__LEC[file]) || `assets/lecon/${file}`;
