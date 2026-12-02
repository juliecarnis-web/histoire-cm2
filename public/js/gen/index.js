// Registre des générateurs + choix d'un exercice (niveau, palier « Documents », même document) + vérification des réponses.
// Ajouter une notion : créer gen/nXX.js (all() = tous les exercices possibles, model() = exemple guidé) et l'inscrire ici.
import * as n00 from './n00.js';
import * as n01 from './n01.js';
import * as n02 from './n02.js';
import * as n03 from './n03.js';
import * as n04 from './n04.js';
import * as n05 from './n05.js';
import * as n06 from './n06.js';
import * as n07 from './n07.js';
import { pick, shuffle } from '../lib.js';
export { ecritAll, ecritPick, ecritTasks } from './ecrit.js';

export const GENS = { '00': n00, '01': n01, '02': n02, '03': n03, '04': n04, '05': n05, '06': n06, '07': n07 };
const POOLS = {};
/** Tous les exercices possibles d'une notion (calculés une fois). Chacun a level, band (palier « Documents ») ou anyLen, tkey. */
export const poolOf = (id) => (POOLS[id] ??= GENS[id].all().map((e) => ({ ...e, band: e.anyLen ? null : e.band })));

/** Mélange les propositions d'un QCM (sauf ordre imposé : étapes numérotées, passages A à E). */
/** Espace insécable avant ? ! ; : » et après « (hors balises), pour éviter un « ? » seul en début de ligne. */
const nb = (s) => typeof s === 'string' ? s.replace(/(>|^)([^<]*)/g, (m, a, t) => a + t.replace(/ ([?!;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')) : s;

function fresh(e0, rng) {
  const e = { ...e0, q: nb(e0.q), instr: nb(e0.instr) };
  if (e.kind !== 'choice' || e.noShuffle) return e;
  const order = shuffle(rng, e.choices.map((_, i) => i));
  return { ...e, choices: order.map((i) => e.choices[i]), correct: e.correct.map((c) => order.indexOf(c)), choiceMsgs: e.choiceMsgs ? order.map((i) => e.choiceMsgs[i]) : null };
}

/**
 * Fabrique un exercice.
 * opts.len   : 'toutes' | 'un' | 'explorer' | 'croises' (palier « Documents »)
 * opts.tkey  : même document (écrans multi-niveaux du TNI)
 * opts.strict: true → null s'il n'y a rien pour ce niveau sur ce texte (au lieu d'un autre texte ou d'un autre niveau)
 * Si rien ne correspond au niveau et à la longueur demandés : même longueur, niveau le plus proche ; puis même niveau, toute longueur.
 */
export function makeExercise(id, level, rng = Math.random, { len = 'toutes', tkey = null, strict = false } = {}) {
  const all = poolOf(id);
  const inLen = (e) => len === 'toutes' || e.anyLen || e.band === len;
  let p = all.filter((e) => e.level === level && inLen(e) && (!tkey || e.tkey === tkey));
  if (!p.length && strict) return null;
  if (!p.length) p = all.filter((e) => e.level === level && inLen(e));
  if (!p.length) {
    const sameLen = all.filter(inLen);
    if (sameLen.length) { const d = Math.min(...sameLen.map((e) => Math.abs(e.level - level))); p = sameLen.filter((e) => Math.abs(e.level - level) === d); }
  }
  if (!p.length) p = all.filter((e) => e.level === level);
  return fresh(pick(rng, p), rng);
}

/** Un texte de la notion (dans la longueur demandée) qui a des questions pour le plus de niveaux possible parmi ceux demandés. */
export function drawText(id, rng = Math.random, levels = [1, 2, 3], len = 'toutes') {
  const by = {};
  for (const e of poolOf(id)) if (len === 'toutes' || e.anyLen || e.band === len) (by[e.tkey] ??= new Set()).add(e.level);
  const keys = Object.keys(by);
  if (!keys.length) return null;
  const score = (k) => levels.filter((l) => by[k].has(l)).length;
  const best = Math.max(...keys.map(score));
  return pick(rng, keys.filter((k) => score(k) === best));
}

/** Exemple modelé (fixe) d'une notion. */
export const makeModel = (id) => GENS[id].model();

/** Génère n exercices tous différents. */
export function makeSet(id, levels, rng = Math.random) {
  const out = [], seen = new Set();
  let guard = 0;
  while (out.length < levels.length && guard++ < 400) {
    const ex = makeExercise(id, levels[out.length], rng);
    if (seen.has(ex.key)) continue;
    seen.add(ex.key);
    out.push(ex);
  }
  return out;
}

/** Nombre d'exercices différents par notion et par niveau. */
export const counts = (id, len = 'toutes') => { const a = poolOf(id).filter((e) => len === 'toutes' || e.anyLen || e.band === len); return [1, 2, 3].map((l) => a.filter((e) => e.level === l).length); };

/**
 * Vérifie une réponse.
 *  - choice : response = indice choisi
 *  - pick   : response = indices des mots (ou phrases) cliqués
 *  - order  : response = lettres dans l'ordre choisi
 * Retourne { valid, ok, msg }.
 */
export function check(ex, response) {
  if (ex.kind === 'ecrit') {
    // response = nombre d'étoiles que l'élève se donne (1 à 3) en comparant avec la réponse type
    if (![1, 2, 3].includes(response)) return { valid: false, ok: false, msg: 'Compare ta réponse avec la réponse type, puis choisis tes étoiles.' };
    return { valid: true, ok: response >= 2, stars: response, msg: null };
  }
  if (ex.kind === 'choice') {
    if (response === null || response === undefined) return { valid: false, ok: false, msg: 'Choisis une réponse.' };
    const ok = ex.correct.includes(response);
    return { valid: true, ok, msg: ok ? null : ex.choiceMsgs?.[response] ?? null };
  }
  if (ex.kind === 'order') return checkOrder(ex, response);
  return checkPick(ex, response);
}

function checkOrder(ex, response) {
  const r = [...(response || [])];
  const noun = ex.noun || 'passages';
  if (r.length < ex.order.length) return { valid: false, ok: false, msg: `Place les ${ex.order.length} ${noun} (il en manque ${ex.order.length - r.length}).` };
  const ok = r.every((x, i) => x === ex.order[i]);
  if (ok) return { valid: true, ok: true };
  const good = r.filter((x, i) => x === ex.order[i]).length;
  const first = r.findIndex((x, i) => x !== ex.order[i]);
  const one = noun.replace(/s$/, '');
  return { valid: true, ok: false, msg: `${good} ${good > 1 ? noun : one} sur ${ex.order.length} ${good > 1 ? 'sont' : 'est'} à la bonne place. ${first === 0 ? (ex.noun ? 'Commence par ce qui se passe en premier dans le texte.' : 'Commence par la situation initiale : qui sont les personnages, où sont-ils ?') : `Le ${first + 1}e ${one} n’est pas le bon : que se passe-t-il juste après ${r[first - 1]} ?`}` };
}

const w = (ex, k) => `« ${ex.pick.toks[k].w.replace(/'/g, '’')} »`;
function checkPick(ex, response) {
  const P = ex.pick;
  const all = [...new Set(response || [])].sort((a, b) => a - b);
  if (P.mode === 'preuve') {
    if (!all.length) return { valid: false, ok: false, msg: 'Clique sur une phrase du texte.' };
    if (all.length > 1) return { valid: false, ok: false, msg: 'Clique sur une seule phrase : celle qui t’aide le plus.' };
    const ok = P.accept.includes(all[0]);
    return { valid: true, ok, msg: ok ? null : `La phrase ${all[0] + 1} ne t’aide pas vraiment à comprendre « ${P.word} ». Cherche une phrase qui explique le mot, en donne un exemple ou décrit la situation.` };
  }
  if (!all.length) return { valid: false, ok: false, msg: 'Clique sur un ou plusieurs mots du texte.' };
  const sel = all.filter((k) => !(P.optional || []).includes(k));
  const good = new Set(P.correct);
  const extra = sel.filter((k) => !good.has(k)), missing = P.correct.filter((k) => !sel.includes(k));
  if (!extra.length && !missing.length) return { valid: true, ok: true };
  let msg;
  if (extra.length) { const k = extra[0]; msg = `${w(ex, k)} ne désigne pas ${P.who}${P.what?.[k] ? ` : ce mot désigne ${P.what[k]}` : ''}.`; }
  else msg = `Il manque ${missing.length > 1 ? `${missing.length} mots` : 'un mot'}${P.toks[missing[0]].s !== undefined ? ` (relis la phrase ${P.toks[missing[0]].s + 1})` : ''}. ${P.groups ? `Il y a ${P.groups} noms, groupes de mots ou pronoms ; pour un groupe, clique sur chacun de ses mots.` : ''}`;
  return { valid: true, ok: false, msg };
}
