// Fabrication d'une série d'exercices à partir des notions choisies.
import { makeExercise, drawText, ecritPick } from './gen/index.js';
import { shuffle, pick, ri } from './lib.js';
import { ecritTasks, ecritExercise } from './gen/ecrit.js';
import * as store from './store.js';

/**
 * ids      : notions choisies
 * count    : nombre d'exercices
 * level    : 'adapt' (niveau de l'élève) | 'mix' | 1 | 2 | 3
 * spread   : 'mix' (notions mélangées) | 'block' (notion après notion)
 * len      : 'toutes' | 'un' | 'explorer' | 'croises' (palier « Documents »)
 */
/** Ordre des notions : mélangées, ou l'une après l'autre. */
export function orderFor(ids, count, spread, rng) {
  const order = [];
  if (spread === 'block') {
    const per = Math.ceil(count / ids.length);
    for (const id of ids) for (let i = 0; i < per; i++) order.push(id);
  } else {
    let pool = [];
    while (order.length < count) {
      if (!pool.length) pool = shuffle(rng, ids);
      order.push(pool.pop());
    }
  }
  return order.slice(0, count);
}

/**
 * Écrans « multi-niveaux » : pour chaque notion, un groupe d'exercices sur le MÊME texte,
 * un par niveau choisi (1, 2, 3). side=false : un seul exercice, niveau tiré parmi ceux choisis.
 * Retourne un tableau de groupes : [{ notion, cards: [exercice, …] }].
 */
export function buildGroups({ ids, count, levels = [1, 2, 3], side = true, spread = 'mix', len = 'toutes', rng = Math.random }) {
  const seen = new Set(), groups = [];
  for (const id of orderFor(ids, count, spread, rng)) {
    // Même texte pour tous les niveaux d'un écran : il s'affiche une seule fois, en grand.
    // Avec plusieurs niveaux côte à côte, un niveau qui n'a pas de question sur ce texte est sauté.
    const lvls = side ? [...levels].sort() : [pick(rng, levels)];
    let cards = [];
    for (let tries = 0; tries < 8 && !cards.length; tries++) {
      const tkey = side ? drawText(id, rng, levels, len) : null;
      const mk = (lv) => makeExercise(id, lv, rng, side ? { tkey, len, strict: true } : { len });
      for (const lv of lvls) {
        let ex = null;
        for (let t = 0; t < 40; t++) {
          const cand = mk(lv);
          if (!cand) break;
          if (!seen.has(cand.key)) { ex = cand; break; }
        }
        ex ??= mk(lv);
        if (ex) cards.push(ex);
      }
    }
    if (!cards.length) cards = [makeExercise(id, lvls[0], rng, { len })];
    cards.forEach((c) => seen.add(c.key));
    groups.push({ notion: id, cards });
  }
  return groups;
}

/** ecrit : 'sans' | 'avec' (une tâche « J'écris » toutes les 5 questions) | 'seul' (seulement des tâches d'écriture). */
export function buildSession({ ids, count, level = 'mix', spread = 'mix', len = 'toutes', ecrit = 'sans', rng = Math.random }) {
  const mk = (id, lv) => makeExercise(id, lv, rng, { len });
  const lvOf = (id) => (level === 'adapt' ? store.level(id) : level === 'mix' ? pick(rng, [1, 2, 2, 3]) : Number(level));
  const order = orderFor(ids, count, spread, rng);
  const items = [], seen = new Set();
  for (const [k, id] of order.entries()) {
    if (ecrit === 'seul' || (ecrit === 'avec' && k % 5 === 4)) {
      const ex = ecritPick(id, lvOf(id), rng, seen);
      if (ex) { seen.add(ex.key); items.push(ex); continue; }
    }
    let ex = null;
    for (let t = 0; t < 60; t++) {
      const cand = mk(id, lvOf(id));
      if (!seen.has(cand.key)) { ex = cand; break; }
    }
    ex ??= mk(id, ri(rng, 1, 3));
    seen.add(ex.key);
    items.push(ex);
  }
  return items;
}

/** Mode En classe « J'écris » : une tâche par écran (toutes les notions choisies, sans répétition), réponse type en 3 paragraphes. */
export function buildEcritGroups({ ids, count, spread = 'mix', rng = Math.random }) {
  const pools = ids.map((id) => shuffle(rng, ecritTasks(id)));
  const out = [];
  if (spread === 'block') for (const p of pools) for (const t of p) out.push(t);
  else while (pools.some((p) => p.length)) for (const p of shuffle(rng, pools)) { const t = p.pop(); if (t) out.push(t); }
  return out.slice(0, count).map((t) => ({ notion: t.notion, cards: [ecritExercise(t, 3)] }));
}
