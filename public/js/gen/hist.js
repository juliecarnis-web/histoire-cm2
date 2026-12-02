// Fabriques d'exercices communes aux notions d'histoire. Chaque notion (gen/nXX.js) les appelle avec ses propres données.
// Types : document (prélever, identifier avec DANSS), « montre / sait / imagine », deux documents croisés, frise, dates,
// personnages, conséquences des événements, vocabulaire, « je justifie ».
import { DOCS, PAIRS, byDoc } from '../content/docs.js';
import { H } from '../content/histoire.js';
import { esc, shuffle, imgSrc, createRng } from '../lib.js';
import { mix } from './common.js';

const LET = ['A', 'B', 'C', 'D', 'E', 'F'];

// ───────────────────────── Affichage des documents ─────────────────────────
/** Un document, en grand, avec sa légende. n : « Document 1 » / « Document 2 » pour les documents croisés. */
export function figureHtml(d, n = null) {
  return `<figure class="doc"><img src="${imgSrc(d.id)}" alt="${esc(d.alt)}"><figcaption>${n ? `<b class="dnum">Document ${n}</b> ` : ''}${esc(d.legende)}</figcaption></figure>`;
}
export const docHtml = (d) => `<div class="texte image docs one">${figureHtml(d)}</div>`;
export const pairHtml = (a, b) => `<div class="texte image docs two">${figureHtml(a, 1)}${figureHtml(b, 2)}</div>`;

const HINT = {
  un: 'Relis la légende sous le document : nature, auteur, date, sujet. Pour un texte, relis la phrase qui répond.',
  explorer: 'Observe chaque partie de l’image : au premier plan, au fond, à gauche, à droite.',
  croises: 'Cherche d’abord la réponse dans chaque document, puis relie les deux.',
};
const LOOK = {
  un: 'Je lis le titre, la légende et la source, puis le texte du document.',
  explorer: 'J’observe l’image : le premier plan, l’arrière-plan, la gauche, la droite, les détails.',
};

const base = (notion, level, tkey, band) => ({ notion, level, tkey, viz: [], src: '', ...(band ? { band } : { anyLen: true }) });

// ───────────────────────── Questions sur un document ─────────────────────────
export function docQuestion(d, [level, band, q, ok, bad, why], i, rng) {
  const missing = /ne le dit pas/.test(ok);
  return {
    ...base(d.notion, level, d.id, band), kind: 'choice', key: `${d.notion}|doc|${d.id}|${i}`,
    instr: band === 'explorer' ? 'Observe le document, puis réponds.' : 'Lis le document et sa légende, puis réponds.',
    texte: docHtml(d), q: esc(q), qPlain: `${d.titre} : ${q}`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok),
    hint: missing ? 'Relis la légende : l’information demandée y est-elle écrite ?' : HINT[band],
    solution: [
      `Je lis la question : ${esc(q)}`,
      LOOK[band],
      missing ? 'La légende ne donne pas cette information : <b>je ne l’invente pas</b>.' : `Je repère l’indice : ${why}`,
      `Je réponds : <b>${esc(ok)}</b>`,
    ],
  };
}

// ───────────────────────── Ce que montre le document / ce que je sais / ce que j'imagine ─────────────────────────
export const MSI = { montre: 'Le document le montre.', sait: 'Je le sais grâce à la leçon.', imagine: 'Je l’imagine : ni le document ni la leçon ne le disent.' };
const MSI_ORDER = ['montre', 'sait', 'imagine'];
const MSI_WHY = {
  montre: 'je peux le voir ou le lire dans le document',
  sait: 'le document ne le dit pas, mais je l’ai appris dans la leçon',
  imagine: 'ce sont des pensées, des sentiments ou une suite que le document ne montre pas et que la leçon ne dit pas',
};

export function msiClassify(d, [phrase, cat], i) {
  const choices = MSI_ORDER.map((k) => MSI[k]);
  return {
    ...base(d.notion, 2, d.id, 'explorer'), kind: 'choice', key: `${d.notion}|msi|${d.id}|${i}`,
    instr: 'Observe le document. D’où vient cette information ?',
    texte: docHtml(d), q: `« ${esc(phrase)} »`, qPlain: `${d.titre} : « ${phrase} » — montre, sait ou imagine ?`,
    choices, correct: [MSI_ORDER.indexOf(cat)], stack: true, choiceMsgs: null, answerHtml: esc(MSI[cat]), // mélangées au tirage, comme les autres
    hint: 'Ce que je vois dans le document ? Ce que j’ai appris dans la leçon ? Ou ce que j’invente ?',
    solution: [
      `Je lis la phrase : « ${esc(phrase)} »`,
      'Je cherche dans le document : est-ce que je le vois, ou est-ce écrit ?',
      `Je réfléchis : ${MSI_WHY[cat]}.`,
      `Je réponds : <b>${esc(MSI[cat])}</b>`,
    ],
  };
}

/** Niveau 3 : choisir LA phrase d'une catégorie parmi 4 (les 3 autres d'autres catégories). */
export function msiPick(d, target, phrase, others, i, rng) {
  const Q = {
    imagine: 'Quelle phrase invente quelque chose que le document ne montre pas et que la leçon ne dit pas ?',
    montre: 'Quelle phrase décrit seulement ce que montre le document ?',
  }[target];
  return {
    ...base(d.notion, 3, d.id, 'explorer'), kind: 'choice', key: `${d.notion}|msi3|${d.id}|${target}|${i}`,
    instr: 'Observe le document, puis choisis.',
    texte: docHtml(d), q: esc(Q), qPlain: `${d.titre} : ${Q}`,
    ...mix(rng, phrase, others), stack: true, choiceMsgs: null, answerHtml: esc(phrase),
    hint: target === 'imagine' ? 'Une phrase qui invente parle de pensées, de sentiments ou d’une suite que l’on ne voit pas.' : 'Ce que montre le document, je peux le montrer du doigt sur l’image.',
    solution: [
      'Je relis chaque phrase.',
      'Pour chacune, je me demande : est-ce que je le vois dans le document ? est-ce que je l’ai appris dans la leçon ? ou est-ce que je l’invente ?',
      target === 'imagine' ? 'J’écarte les phrases que le document montre et celles que la leçon m’apprend.' : 'J’écarte les phrases qui viennent de la leçon et celles qui inventent.',
      `Je réponds : <b>${esc(phrase)}</b>`,
    ],
  };
}

export function msiAll(d, rng) {
  const out = [];
  (d.msi || []).forEach((x, i) => out.push(msiClassify(d, x, i)));
  for (const target of ['imagine', 'montre']) {
    const yes = d.msi.filter((x) => x[1] === target).map((x) => x[0]);
    const no = d.msi.filter((x) => x[1] !== target).map((x) => x[0]);
    if (no.length < 3) continue;
    yes.forEach((p, i) => out.push(msiPick(d, target, p, shuffle(rng, no).slice(0, 3), i, rng)));
  }
  return out;
}

// ───────────────────────── Deux documents croisés ─────────────────────────
const WHICH = ['le document 1', 'le document 2', 'les deux', 'aucun des deux'];
export function pairQuestion([level, a, b, q, ok, bad, why], i, rng) {
  const A = byDoc[a], B = byDoc[b];
  // « Lequel des deux documents… ? » : propositions dans l'ordre (document 1, document 2, les deux, aucun).
  const fixed = [ok, ...bad].every((x) => WHICH.includes(x));
  const ch = fixed ? { choices: [...WHICH], correct: [WHICH.indexOf(ok)], noShuffle: true } : mix(rng, ok, bad);
  return {
    ...base(A.notion, level, `${a}+${b}`, 'croises'), kind: 'choice', key: `${A.notion}|pair|${a}|${b}|${i}`,
    instr: 'Observe les deux documents, puis réponds.',
    texte: pairHtml(A, B), q: esc(q), qPlain: `${A.titre} + ${B.titre} : ${q}`,
    ...ch, stack: true, choiceMsgs: null, answerHtml: esc(ok), hint: HINT.croises,
    solution: [
      `Je lis la question : ${esc(q)}`,
      'J’observe le document 1, puis le document 2, et je lis les deux légendes.',
      `Je relie les deux documents : ${why}`,
      `Je réponds : <b>${esc(ok)}</b>`,
    ],
  };
}

// ───────────────────────── Frise chronologique ─────────────────────────
const sorted = (evs) => [...evs].sort((x, y) => x[1] - y[1]);
/** Deux événements peuvent être ordonnés ensemble si leurs périodes ne se chevauchent pas. */
const apart = (x, y) => { const [a, b] = x[1] <= y[1] ? [x, y] : [y, x]; return (a[2] ?? a[1]) < b[1]; };
const allApart = (evs) => evs.every((x, i) => evs.every((y, j) => i === j || apart(x, y)));

function* combos(arr, k, start = 0, acc = []) {
  if (acc.length === k) { yield acc; return; }
  for (let i = start; i < arr.length; i++) yield* combos(arr, k, i + 1, [...acc, arr[i]]);
}

function friseOrder(notion, evs, level, withDates, i, rng, scope = '') {
  const order = sorted(evs);
  const shown = shuffle(rng, order);
  const lab = new Map(shown.map((e, j) => [e, LET[j]]));
  const line = (e) => `${withDates ? `<b>${esc(e[0])}</b> — ` : ''}${esc(e[3])}`;
  const list = `<ol class="events">${shown.map((e) => `<li><b class="pl" aria-hidden="true">${lab.get(e)}</b><span class="sr-only">${lab.get(e)} : </span><span>${line(e)}</span></li>`).join('')}</ol>`;
  return {
    ...base(notion, level, `frise-${notion}`), kind: 'order', key: `${notion}|frise|${level}|${scope}${order.map((e) => e[3]).join('/')}`, noun: 'événements',
    instr: `Remets les ${evs.length} événements dans l’ordre, du plus ancien au plus récent.`,
    q: `${list}<span class="qsub">Clique sur les lettres dans l’ordre chronologique.</span>`, qPlain: `Frise${scope ? ` (${scope})` : ''} : ${order.map((e) => e[3]).join(', ')}`,
    items: shown.map((e) => lab.get(e)), order: order.map((e) => lab.get(e)),
    answerHtml: order.map((e) => `${lab.get(e)} (${esc(e[0])})`).join(' → '),
    hint: withDates ? 'Compare les dates : l’année d’abord, puis le mois, puis le jour.' : 'Cherche d’abord l’événement le plus ancien. Aide-toi de la frise de la leçon.',
    solution: [
      'Je lis tous les événements.',
      withDates ? 'Je compare les dates : l’année, puis le mois, puis le jour.' : 'Je retrouve la date de chaque événement grâce à la leçon.',
      `Je les place sur la frise : ${order.map((e) => `${esc(e[3])} (${esc(e[0])})`).join(' → ')}.`,
      `Je réponds : <b>${order.map((e) => lab.get(e)).join(' → ')}</b>`,
    ],
  };
}

/** « X a lieu ___ A et ___ B » (avant / après), comme dans le manuel. */
function avantApres(notion, a, b, c, i) {
  const ok = 'après … avant';
  return {
    ...base(notion, 3, `frise-${notion}`), kind: 'choice', key: `${notion}|avap|${a[3]}|${b[3]}|${c[3]}`,
    instr: 'Complète avec « avant » ou « après ».',
    q: `« ${esc(b[3])} » a lieu <span class="blank">…</span> « ${esc(a[3])} » et <span class="blank">…</span> « ${esc(c[3])} ».`,
    qPlain: `${b[3]} : avant ou après ${a[3]} et ${c[3]} ?`,
    ...mix(createRng(i * 7 + 3), ok, ['avant … après', 'avant … avant', 'après … après']), stack: true, choiceMsgs: null, answerHtml: esc(ok),
    hint: 'Retrouve les trois dates sur la frise de la leçon.',
    solution: [
      'Je retrouve les dates des trois événements.',
      `${esc(a[3])} : ${esc(a[0])} ; ${esc(b[3])} : ${esc(b[0])} ; ${esc(c[3])} : ${esc(c[0])}.`,
      `${esc(b[3])} vient donc après le premier et avant le dernier.`,
      `Je réponds : <b>« ${esc(b[3])} » a lieu après « ${esc(a[3])} » et avant « ${esc(c[3])} ».</b>`,
    ],
  };
}

/** Dates ↔ événements (niveau 1) : « Que se passe-t-il le … ? » et « À quelle date… ? ». */
/** Deux dates se confondent si l'une est imprécise (sans jour) et que leurs années se recouvrent : on ne les propose pas ensemble. */
const precise = (e) => /^\d/.test(e[0]);
const years = (e) => [Math.floor(e[1]), Math.floor(e[2] ?? e[1])];
export const conflict = (e, f) => { if (precise(e) && precise(f)) return e[0] === f[0]; const [a, b] = years(e), [c, d] = years(f); return a <= d && c <= b; };

function dateQuestions(notion, evs, rng) {
  const out = [];
  evs.forEach((e, i) => {
    const others = evs.filter((x) => x !== e && !conflict(e, x));
    if (others.length < 3) return;
    const badE = shuffle(rng, others).slice(0, 3);
    out.push({
      ...base(notion, 1, `dates-${notion}`), kind: 'choice', key: `${notion}|date-ev|${i}`,
      instr: 'Associe la date et l’événement.', q: `Que se passe-t-il : <b>${esc(e[0])}</b> ?`, qPlain: `Que se passe-t-il : ${e[0]} ?`,
      ...mix(rng, e[3], badE.map((x) => x[3])), stack: true, choiceMsgs: null, answerHtml: esc(e[3]),
      hint: 'Retrouve cette date sur la frise de la leçon.',
      solution: ['Je lis la date.', 'Je la cherche sur la frise de la leçon.', `${esc(e[0])} : ${esc(e[3])}.`, `Je réponds : <b>${esc(e[3])}</b>`],
    });
    const badD = shuffle(rng, others).slice(0, 3);
    out.push({
      ...base(notion, 1, `dates-${notion}`), kind: 'choice', key: `${notion}|ev-date|${i}`,
      instr: 'Associe l’événement et sa date.', q: `À quelle date ? <b>${esc(e[3])}</b>`, qPlain: `Date : ${e[3]} ?`,
      ...mix(rng, e[0], badD.map((x) => x[0])), stack: true, choiceMsgs: null, answerHtml: esc(e[0]),
      hint: 'Ces dates sont à connaître par cœur : relis la frise de la leçon.',
      solution: ['Je lis l’événement.', 'Je le retrouve sur la frise de la leçon.', `${esc(e[3])} : ${esc(e[0])}.`, `Je réponds : <b>${esc(e[0])}</b>`],
    });
  });
  return out;
}

/** « Quel événement se place entre … et … ? » (niveau 3). */
function between(notion, evs, rng) {
  const s = sorted(evs).filter((e, i, arr) => arr.every((y) => y === e || apart(e, y)));
  const out = [];
  for (let i = 1; i < s.length - 1; i++) {
    const [a, b, c] = [s[i - 1], s[i], s[i + 1]];
    const bad = s.filter((x) => x !== b && x !== a && x !== c);
    if (bad.length < 3) continue;
    const q = `Quel événement se place entre « ${a[3]} » (${a[0]}) et « ${c[3]} » (${c[0]}) ?`;
    out.push({
      ...base(notion, 3, `frise-${notion}`), kind: 'choice', key: `${notion}|entre|${i}`,
      instr: 'Utilise la frise chronologique.', q: esc(q), qPlain: q,
      ...mix(rng, b[3], shuffle(rng, bad).slice(0, 3).map((x) => x[3])), stack: true, choiceMsgs: null, answerHtml: esc(`${b[3]} (${b[0]})`),
      hint: 'Retrouve la date de chaque proposition, puis compare.',
      solution: ['Je repère les deux dates données.', 'Je retrouve la date de chaque proposition.', `Seul cet événement est entre les deux : ${esc(b[3])} (${esc(b[0])}).`, `Je réponds : <b>${esc(b[3])}</b>`],
    });
    out.push(avantApres(notion, a, b, c, i));
  }
  return out;
}

export function friseAll(notion, rng, ready = []) {
  const evs = H[notion].frise, out = [];
  // Niveau 1 : 3 événements, dates affichées.
  let k = 0;
  for (const c of combos(evs, 3)) if (allApart(c) && k++ % 2 === 0) out.push(friseOrder(notion, c, 1, true, k, rng));
  // Niveau 2 : 4 ou 5 événements, sans les dates.
  k = 0;
  for (const n of [4, 5]) for (const c of combos(evs, n)) if (allApart(c) && k++ % 2 === 0) out.push(friseOrder(notion, c, 2, false, k, rng));
  // Niveau 3 : toute la période étudiée (cette notion et les autres notions prêtes), 5 événements sans les dates.
  const pool = ready.flatMap((id) => H[id].frise.map((e) => [...e, id]));
  if (ready.length > 1) {
    for (let t = 0; t < 8; t++) {
      const mine = shuffle(rng, evs).slice(0, 2), rest = shuffle(rng, pool.filter((e) => e[4] !== notion));
      const pickd = [...mine];
      for (const e of rest) { if (pickd.length >= 5) break; if (pickd.every((x) => apart(x, e))) pickd.push(e); }
      if (pickd.length === 5 && allApart(pickd)) out.push(friseOrder(notion, pickd, 3, false, t, rng, 'toute la période'));
    }
  }
  out.push(...between(notion, evs, rng), ...dateQuestions(notion, evs, rng));
  return out;
}

// ───────────────────────── Personnages, conséquences, vocabulaire, justifier ─────────────────────────
function assocPairs(notion, list, kind, level, labels, rng) {
  // list : [clé, valeur] ; deux sens : clé → valeur, valeur → clé
  const out = [];
  list.forEach(([k, v], i) => {
    const others = list.filter((_, j) => j !== i);
    if (others.length < 3) return;
    const pickO = shuffle(rng, others).slice(0, 3);
    out.push({
      ...base(notion, level[0], `${kind}-${notion}`), kind: 'choice', key: `${notion}|${kind}|kv|${i}`,
      instr: labels.instr, q: labels.kv(k), qPlain: stripTags(labels.kv(k)),
      ...mix(rng, v, pickO.map((x) => x[1])), stack: true, choiceMsgs: null, answerHtml: esc(v),
      hint: labels.hint, solution: [labels.s1, labels.s2, `${esc(k)} : ${esc(v)}.`, `Je réponds : <b>${esc(v)}</b>`],
    });
    const pickO2 = shuffle(rng, others).slice(0, 3);
    out.push({
      ...base(notion, level[1], `${kind}-${notion}`), kind: 'choice', key: `${notion}|${kind}|vk|${i}`,
      instr: labels.instr, q: labels.vk(v), qPlain: stripTags(labels.vk(v)),
      ...mix(rng, k, pickO2.map((x) => x[0])), stack: true, choiceMsgs: null, answerHtml: esc(k),
      hint: labels.hint, solution: [labels.s1, labels.s2, `${esc(v)} : ${esc(k)}.`, `Je réponds : <b>${esc(k)}</b>`],
    });
  });
  return out;
}
const stripTags = (s) => String(s).replace(/<[^>]+>/g, '');

export function knowledgeAll(notion, rng) {
  const h = H[notion];
  return [
    ...assocPairs(notion, h.persos, 'perso', [2, 2], {
      instr: 'Associe le personnage et son rôle.', kv: (k) => `Qui est <b>${esc(k)}</b> ?`, vk: (v) => `Quel personnage ? <i>${esc(v)}</i>`,
      hint: 'Relis « Les personnages importants » dans la leçon.', s1: 'Je lis la question.', s2: 'Je me rappelle les personnages importants de la leçon.',
    }, rng),
    ...assocPairs(notion, h.sens, 'sens', [2, 3], {
      instr: 'Relie l’événement et ce qu’il change.', kv: (k) => `${esc(k)} : que se passe-t-il, que change cet événement ?`, vk: (v) => `Quel événement ? <i>${esc(v)}</i>`,
      hint: 'Relis « En bref » et « Ce qui change » dans la leçon.', s1: 'Je lis la question.', s2: 'Je relie l’événement à sa conséquence, grâce à la leçon.',
    }, rng),
    ...assocPairs(notion, h.vocab, 'vocab', [1, 2], {
      instr: 'Vocabulaire de la leçon.', kv: (k) => `Que signifie <b>${esc(k)}</b> ?`, vk: (v) => `Quel mot correspond à cette définition ? <i>${esc(v)}</i>`,
      hint: 'Relis « Le vocabulaire à connaître » dans la leçon.', s1: 'Je lis le mot ou la définition.', s2: 'Je retrouve le mot dans le vocabulaire de la leçon.',
    }, rng),
    ...h.justif.map(([level, q, ok, bad, why], i) => ({
      ...base(notion, level, `justif-${notion}`), kind: 'choice', key: `${notion}|justif|${i}`,
      instr: 'Je justifie avec des faits.', q: esc(q), qPlain: q,
      ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok),
      hint: 'Une bonne justification s’appuie sur un fait précis de la leçon (une date, un événement, un exemple).',
      solution: [`Je lis la question : ${esc(q)}`, 'Je cherche dans la leçon un fait précis qui répond.', `Je vérifie : ${why}`, `Je réponds : <b>${esc(ok)}</b>`],
    })),
  ];
}

// ───────────────────────── Tous les exercices d'une notion ─────────────────────────
export function notionAll(notion, rng, ready = Object.keys(H)) {
  const docs = DOCS.filter((d) => d.notion === notion), out = [];
  for (const d of docs) {
    d.q.forEach((x, i) => out.push(docQuestion(d, x, i, rng)));
    out.push(...msiAll(d, rng));
  }
  PAIRS.forEach((p, i) => { if (byDoc[p[1]].notion === notion) out.push(pairQuestion(p, i, rng)); });
  out.push(...friseAll(notion, rng, ready), ...knowledgeAll(notion, rng));
  return out;
}

/** Exemple guidé : présenter un document avec la méthode DANSS. steps : les 4 étapes dites à voix haute. */
export function danssModel(docId, rng, steps) {
  const d = byDoc[docId];
  const ok = `${d.nature} de ${d.date || '…'}${d.auteur ? `, par ${d.auteur}` : ''} : ${d.sujet}`;
  const bad = [
    `une photographie de 1914 : des soldats dans une tranchée`,
    `une carte de 1957 : les pays de l’Europe`,
    `un texte de loi de 1882 : l’école obligatoire`,
  ];
  return {
    ...base(d.notion, 1, d.id, 'un'), kind: 'choice', key: `${d.notion}|model`,
    instr: 'Je présente le document avec la méthode DANSS (Date, Auteur, Nature, Source, Sujet).',
    texte: docHtml(d), q: 'Quelle présentation est juste ?', qPlain: `${d.titre} : présentation DANSS`,
    ...mix(rng, ok, bad), stack: true, choiceMsgs: null, answerHtml: esc(ok), hint: HINT.un,
    solution: steps,
  };
}
