// « J'écris » : une tâche d'écriture = un document (ou aucun), une consigne ciblée sur un savoir-faire,
// l'élève écrit dans son cahier, puis il compare avec la réponse type (3 paragraphes) et se note de 1 à 3 étoiles.
// Une même tâche existe aux 3 niveaux : seul l'objectif change (① minimum, ① + ② enrichie, ① + ② + ③ experte).
import { ECRIT, SF } from '../content/ecrit.js';
import { byDoc } from '../content/docs.js';
import { esc, pick } from '../lib.js';
import { docHtml, pairHtml } from './hist.js';

export const LABELS = ['Réponse minimum', 'Réponse enrichie', 'Réponse experte'];
export const GOALS = {
  1: 'Objectif niveau 1 : la réponse minimum (①).',
  2: 'Objectif niveau 2 : une réponse enrichie (① + ②).',
  3: 'Objectif niveau 3 : une réponse experte (① + ② + ③).',
};
/** Ce que veulent dire les étoiles que l'élève se donne. */
export const STARS = [
  [1, 'Ma réponse ressemble un peu à la réponse type : il me manque des éléments importants.'],
  [2, 'Ma réponse contient l’essentiel de la réponse type.'],
  [3, 'Ma réponse contient presque tout, avec des faits précis.'],
];

/** Réponse type, paragraphes ① à n (HTML). */
export const parasHtml = (t, n = 3, target = 3) => `<ol class="ec-paras">${t.paras.slice(0, n).map((p, k) => `<li class="${k < target ? 'target' : 'extra'}"><b class="ec-n" aria-hidden="true">${'①②③'[k]}</b><span class="ec-lab">${LABELS[k]}</span><span class="ec-p">${esc(p)}</span></li>`).join('')}</ol>`;

export function ecritExercise(t, level) {
  const sf = SF[t.sf];
  const docs = t.docs.map((d) => byDoc[d]);
  return {
    notion: t.notion, level, kind: 'ecrit', ecrit: true, anyLen: true, key: `${t.notion}|ecrit|${t.id}|${level}`, tkey: `ecrit-${t.id}`,
    instr: `✍️ J’écris dans mon cahier — ${sf.n}. ${sf.titre}`,
    texte: docs.length === 2 ? pairHtml(docs[0], docs[1]) : docs.length === 1 ? docHtml(docs[0]) : '',
    q: esc(t.q), qPlain: t.q, task: t, sf, goal: GOALS[level],
    aideHtml: `<p class="ec-rappel"><b>Méthode :</b> ${esc(sf.rappel)}</p><p class="ec-mots"><b>Des mots pour t’aider :</b> ${t.aide.map((a) => `<span>${esc(a)}</span>`).join(' ')}</p>`,
    answerHtml: esc(t.paras.slice(0, level).join(' ')),
    hint: sf.rappel, viz: [], src: '',
    solTitle: 'La réponse type',
    solution: [`<b>${sf.titre}</b> : ${esc(sf.rappel)}`, ...t.paras.map((p, k) => `<b>${'①②③'[k]} ${LABELS[k]}</b> — ${esc(p)}`)],
  };
}

export const ecritTasks = (id) => ECRIT.filter((t) => t.notion === id);
export const ecritAll = (id) => ecritTasks(id).flatMap((t) => [1, 2, 3].map((lv) => ecritExercise(t, lv)));
/** Une tâche d'écriture de la notion, au niveau demandé (en évitant les clés déjà vues). */
export function ecritPick(id, level, rng = Math.random, seen = new Set()) {
  const ts = ecritTasks(id);
  if (!ts.length) return null;
  const fresh = ts.filter((t) => !seen.has(`${id}|ecrit|${t.id}|${level}`) && ![...seen].some((k) => k.startsWith(`${id}|ecrit|${t.id}|`)));
  return ecritExercise(pick(rng, fresh.length ? fresh : ts), level);
}
