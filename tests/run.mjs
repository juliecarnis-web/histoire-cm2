// Tests : node tests/run.mjs  (ou npm test)
// 1. Documents : image présente, légende, droits ; chaque question a une seule bonne réponse et 3 pièges distincts ;
//    ce qui est demandé « d'après la légende » (auteur, date) est bien écrit dans la légende ; « la légende ne le dit pas » seulement si c'est vrai.
// 2. Connaissances (frise, dates, personnages, vocabulaire, justifier) : cohérence des dates, pas deux réponses défendables.
// 3. Chaque exercice possible : bonne réponse acceptée, chaque mauvaise refusée, méthode en 4 étapes.
// 4. QCM de la leçon : 4 options distinctes, une seule bonne réponse, explication non vide.
// 5. Notions, images des méthodes, séances (S'entraîner, TNI multi-niveaux), paliers « Documents ».
import { readFileSync, existsSync } from 'node:fs';
import { GENS, check, makeExercise, makeModel, counts, poolOf } from '../public/js/gen/index.js';
import { DOCS, PAIRS, byDoc } from '../public/js/content/docs.js';
import { H } from '../public/js/content/histoire.js';
import { conflict } from '../public/js/gen/hist.js';
import { ECRIT, SF } from '../public/js/content/ecrit.js';
import { ecritAll } from '../public/js/gen/ecrit.js';
import { BANDS, createRng } from '../public/js/lib.js';
import { QCM, buildConcept, buildConceptSet } from '../public/js/content/qcm.js';
import { NOTIONS, READY } from '../public/js/content/notions.js';
import { buildGroups, buildSession } from '../public/js/session.js';
import { RESSOURCES, TYPES } from '../public/js/content/ressources.js';
import { parseSelection } from '../public/js/prof.js';

let failures = 0, total = 0;
const fail = (where, msg) => { failures++; if (failures < 60) console.error(`✗ ${where} — ${msg}`); };
const ok = (cond, where, msg) => { total++; if (!cond) fail(where, msg); };
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
const flat = (s) => strip(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'");
const fileOk = (rel) => existsSync(new URL(`../public/${rel}`, import.meta.url));

// ───── 1. Documents ─────
const ids = new Set();
for (const d of DOCS) {
  const w = `document ${d.id}`;
  ok(!ids.has(d.id), w, 'identifiant en double'); ids.add(d.id);
  ok(fileOk(`assets/docs/${d.id}.jpg`), w, 'image absente');
  ok(GENS[d.notion], w, 'notion inconnue');
  ok(d.legende && d.alt && d.titre && d.credit && d.nature, w, 'légende, description, titre, crédit ou nature manquant');
  ok(['dp', 'ens'].includes(d.droits), w, 'droits : « dp » (domaine public) ou « ens » (document de l’enseignante)');
  if (d.auteur) ok(flat(d.legende).includes(flat(d.auteur).split(' ').pop()), w, `auteur « ${d.auteur} » absent de la légende`);
  if (d.date) ok(flat(d.legende + d.alt).includes(flat(d.date).replace(/-.*/, '')), w, `date « ${d.date} » absente de la légende`);
  d.q.forEach(([lv, band, q, good, bad, why], i) => {
    const wq = `${w} q${i + 1}`;
    ok([1, 2, 3].includes(lv) && ['un', 'explorer'].includes(band), wq, 'niveau ou palier invalide');
    ok(q && good && strip(why).length > 10, wq, 'question, réponse ou explication vide');
    ok(bad.length === 3 && new Set([good, ...bad].map(flat)).size === 4, wq, '3 pièges distincts de la réponse attendus');
    if (/ne le dit pas/.test(good)) ok(d.auteur === null, wq, '« la légende ne le dit pas » alors que l’auteur est connu');
    if (/^Qui a (peint|réalisé|dessiné)/.test(q) && !/ne le dit pas/.test(good)) ok(flat(d.legende).includes(flat(good.split(',')[0])), wq, 'l’auteur attendu n’est pas dans la légende');
    if (/^(En quelle année|De quand)/.test(q) && !/ne le dit pas/.test(good)) ok(flat(d.legende + d.alt).includes(flat(good).replace(/^(en|du|de) /, '')), wq, 'la date attendue n’est pas dans le document');
  });
  for (const [p, cat] of d.msi) ok(['montre', 'sait', 'imagine'].includes(cat) && p.length > 8, `${w} msi`, `catégorie invalide (${cat})`);
  if (d.msi.length) ok(d.msi.some((x) => x[1] === 'montre') && d.msi.some((x) => x[1] === 'imagine'), `${w} msi`, 'il faut au moins une phrase « montre » et une « imagine »');
}
PAIRS.forEach(([lv, a, b, q, good, bad, why], i) => {
  const w = `documents croisés ${i + 1} (${a} + ${b})`;
  ok(byDoc[a] && byDoc[b] && a !== b, w, 'document inconnu');
  ok(byDoc[a]?.notion === byDoc[b]?.notion, w, 'les deux documents doivent être de la même notion');
  ok([1, 2, 3].includes(lv) && bad.length === 3 && new Set([good, ...bad]).size === 4 && strip(why).length > 10, w, 'niveau, propositions ou explication invalides');
});

// ───── 2. Connaissances ─────
for (const [id, h] of Object.entries(H)) {
  const w = `connaissances ${id}`;
  ok(h.frise.length >= 5 && h.persos.length >= 4 && h.vocab.length >= 6 && h.sens.length >= 4 && h.justif.length >= 3, w, 'contenu insuffisant');
  for (const [d, y, y1, e] of h.frise) {
    ok(typeof d === 'string' && Number.isFinite(y) && e, w, `événement mal formé (${d})`);
    if (y1 !== null) ok(y1 > y, w, `période inversée (${d})`);
    const yr = (d.match(/\d{4}/g) || []).map(Number);
    if (yr.length) ok(yr[0] === Math.floor(y), w, `l’année affichée (${d}) ne correspond pas à l’année de tri (${y})`);
    else ok(/siècle/.test(d), w, `date sans année ni siècle (${d})`);
  }
  const ys = h.frise.map((e) => e[1]);
  ok(ys.every((v, i) => !i || v > ys[i - 1]), w, 'la frise doit être rangée du plus ancien au plus récent');
  for (const list of [h.persos, h.vocab, h.sens]) ok(new Set(list.map((x) => x[0])).size === list.length && new Set(list.map((x) => x[1])).size === list.length, w, 'doublon dans une liste');
  h.justif.forEach(([lv, q, good, bad, why], i) => ok([1, 2, 3].includes(lv) && bad.length === 3 && new Set([good, ...bad]).size === 4 && why, `${w} justif ${i + 1}`, 'propositions invalides'));
}

// ───── 3. Chaque exercice possible ─────
const perNotion = {};
const frises = Object.fromEntries(Object.entries(H).map(([id, h]) => [id, h.frise]));
const allEv = Object.values(frises).flat();
for (const id of Object.keys(GENS)) {
  const pool = poolOf(id), keys = new Set();
  perNotion[id] = [1, 2, 3].map((l) => pool.filter((e) => e.level === l).length);
  for (const ex of pool) {
    const w = ex.key;
    ok(!keys.has(ex.key), w, 'exercice en double'); keys.add(ex.key);
    ok([1, 2, 3].includes(ex.level) && ex.notion === id && ex.tkey, w, 'niveau, notion ou tkey invalide');
    ok(ex.anyLen || BANDS.some((b) => b.id === ex.band), w, 'palier « Documents » manquant');
    ok(ex.solution?.length === 4 && ex.solution.every((s) => strip(s).length > 3), w, 'méthode en 4 étapes attendue');
    ok(strip(ex.answerHtml).length > 0 && ex.hint, w, 'réponse ou coup de pouce vide');
    if (ex.kind === 'choice') {
      const n = ex.choices.length;
      ok(n === 4 || (n === 3 && /\|msi\|/.test(ex.key)), w, `${n} propositions`);
      ok(new Set(ex.choices.map(flat)).size === n, w, 'propositions identiques');
      ok(ex.correct.length === 1, w, 'une seule bonne réponse attendue');
      ex.choices.forEach((_, k) => ok(check(ex, k).ok === ex.correct.includes(k), w, `proposition ${k + 1} mal évaluée`));
      ok(flat(ex.answerHtml).includes(flat(ex.choices[ex.correct[0]]).slice(0, 25)), w, 'la réponse affichée ne correspond pas à la bonne proposition');
    } else if (ex.kind === 'order') {
      ok(ex.items.length === ex.order.length && new Set(ex.order).size === ex.order.length, w, 'remise en ordre invalide');
      ok(check(ex, ex.order).ok && !check(ex, [...ex.order].reverse()).ok, w, 'ordre juste refusé ou ordre inversé accepté');
      // l'ordre attendu respecte les dates, sans période qui se chevauche
      const evs = ex.order.map((L) => { const li = ex.q.match(new RegExp(`aria-hidden="true">${L}</b><span class="sr-only">${L} : </span><span>(.*?)</span></li>`))[1]; return allEv.find((e) => strip(li).endsWith(strip(e[3].replace(/'/g, '’'))) || flat(li).endsWith(flat(e[3]))); });
      ok(evs.every(Boolean), w, 'événement introuvable dans la frise');
      if (evs.every(Boolean)) ok(evs.every((e, i) => !i || (evs[i - 1][2] ?? evs[i - 1][1]) < e[1]), w, 'ordre chronologique faux ou périodes qui se chevauchent');
    } else ok(false, w, `type d’exercice inconnu ${ex.kind}`);
    // dates : aucune proposition qui pourrait aussi être juste
    if (/\|(date-ev|ev-date)\|/.test(ex.key)) {
      const byLabel = (s) => frises[id].find((e) => flat(e[3]) === flat(s) || flat(e[0]) === flat(s));
      const evs = ex.choices.map(byLabel);
      ok(evs.every(Boolean), w, 'proposition hors de la frise');
      if (evs.every(Boolean)) { const good = evs[ex.correct[0]]; ok(evs.every((f) => f === good || !conflict(good, f)), w, 'une proposition se recouvre avec la bonne date : deux réponses défendables'); }
    }
  }
  const m = makeModel(id);
  ok(m.solution.length === 4 && check(m, m.correct[0]).ok, `exemple guidé ${id}`, 'exemple invalide');
  const rng = createRng(7);
  for (let i = 0; i < 600; i++) {
    const lv = 1 + (i % 3), ex = makeExercise(id, lv, rng);
    ok(ex.level === lv && ex.notion === id, `tirage ${id}`, `niveau ${lv} attendu, ${ex.level} obtenu`);
    if (ex.kind === 'choice') ok(check(ex, ex.correct[0]).ok, `tirage ${ex.key}`, 'bonne réponse refusée après mélange');
  }
}

// ───── 3 bis. « J'écris » ─────
const eids = new Set();
for (const t of ECRIT) {
  const w = `J’écris ${t.id}`;
  ok(!eids.has(t.id), w, 'identifiant en double'); eids.add(t.id);
  ok(GENS[t.notion] && SF[t.sf], w, 'notion ou savoir-faire inconnu');
  ok(t.docs.every((d) => byDoc[d]?.notion === t.notion) && t.docs.length <= 2, w, 'document inconnu ou d’une autre notion');
  ok(t.q.length > 20 && t.aide.length >= 2, w, 'consigne ou aide vide');
  ok(t.paras.length === 3 && t.paras.every((p) => p.length > 40) && new Set(t.paras).size === 3, w, 'la réponse type doit avoir 3 paragraphes distincts');
  // ce que la réponse type dit du document est bien dans sa légende (auteur, date)
  for (const d of t.docs.map((x) => byDoc[x])) if (d.auteur && t.paras.join(' ').includes(d.auteur.split(' ').pop())) ok(d.legende.includes(d.auteur.split(' ').pop()), w, `auteur ${d.auteur} absent de la légende`);
}
for (const id of Object.keys(GENS)) {
  ok(ECRIT.filter((t) => t.notion === id).length >= 6, `J’écris ${id}`, 'au moins 6 tâches par notion');
  ok(new Set(ECRIT.filter((t) => t.notion === id).map((t) => t.sf)).size === 4, `J’écris ${id}`, 'les 4 savoir-faire doivent être travaillés');
  for (const ex of ecritAll(id)) {
    ok(check(ex, 3).ok && check(ex, 2).ok && !check(ex, 1).ok && !check(ex, 0).valid, ex.key, 'étoiles mal évaluées');
    ok(ex.solution.length === 4, ex.key, 'méthode + 3 paragraphes attendus');
  }
  const s = buildSession({ ids: [id], count: 10, ecrit: 'avec', rng: createRng(5) });
  ok(s.filter((e) => e.kind === 'ecrit').length === 2, `S’entraîner ${id}`, '« avec » : 2 tâches d’écriture sur 10');
  ok(buildSession({ ids: [id], count: 5, ecrit: 'seul', rng: createRng(6) }).every((e) => e.kind === 'ecrit'), `S’entraîner ${id}`, '« seulement » : que des tâches d’écriture');
}

// ───── 3 ter. Place de la bonne réponse : A, B, C, D aussi souvent les unes que les autres ─────
{
  const pos = [0, 0, 0, 0];
  for (let i = 0; i < 600; i++) for (const e of buildSession({ ids: Object.keys(GENS), count: 10, level: 'mix', rng: createRng(1000 + i) })) if (e.kind === 'choice' && e.choices.length === 4) pos[e.correct[0]]++;
  const n = pos.reduce((a, b) => a + b, 0);
  ok(pos.every((v) => Math.abs(v / n - 0.25) < 0.03), 'place de la bonne réponse', `répartition A/B/C/D déséquilibrée : ${pos.map((v) => Math.round((v / n) * 100) + ' %').join(' / ')}`);
  console.log(`Place de la bonne réponse (S’entraîner, QCM à 4 propositions) : A ${Math.round(pos[0] / n * 100)} % · B ${Math.round(pos[1] / n * 100)} % · C ${Math.round(pos[2] / n * 100)} % · D ${Math.round(pos[3] / n * 100)} %`);
}

// ───── 4. QCM de la leçon ─────
for (const [id, list] of Object.entries(QCM)) {
  list.forEach(([q, good, bad, why], i) => {
    const w = `QCM ${id}#${i + 1}`;
    ok(q && good && why && strip(why).length > 5, w, 'question, réponse ou explication vide');
    ok(bad.length === 3 && new Set([good, ...bad].map(flat)).size === 4, w, '4 options distinctes attendues');
    ok(/\u00a0\?$/.test(q), w, 'la question doit finir par « ? », précédé d’une espace insécable');
    const ex = buildConcept(id, i, createRng(i));
    ok(ex.choices.length === 4 && ex.correct.length === 1 && ex.choices[ex.correct[0]] === good, w, 'une seule bonne réponse');
  });
  ok(list.length >= 10, `QCM ${id}`, 'au moins 10 questions');
}
ok(buildConceptSet({ ids: Object.keys(QCM), count: 20, rng: createRng(3) }).length === 20, 'QCM', 'série de 20');

// ───── 5. Notions, méthodes, séances ─────
for (const n of READY) {
  ok(n.retiens.points.length >= 3 && n.retiens.idea && n.retiens.traps.length, `notion ${n.id}`, 'leçon incomplète');
  ok(n.procedure.length === 4, `notion ${n.id}`, 'méthode en 4 étapes attendue');
  for (const st of n.procedure) for (const v of st.viz || []) {
    const src = v.html.match(/src="([^"]+)"/)?.[1];
    if (src) ok(fileOk(src), `notion ${n.id}`, `image absente ${src}`);
  }
  ok(GENS[n.id] && QCM[n.id] && H[n.id], `notion ${n.id}`, 'générateur, QCM ou connaissances manquants');
}
ok(NOTIONS.length === 8, 'progression', '8 notions attendues (00 à 07)');
ok(READY.length === Object.keys(GENS).length, 'progression', 'chaque notion prête a son générateur');
for (let i = 0; i < 40; i++) {
  for (const len of ['toutes', ...BANDS.map((b) => b.id)]) {
    const g = buildGroups({ ids: Object.keys(GENS), count: 6, levels: [1, 2, 3], len, rng: createRng(i) });
    for (const grp of g) {
      ok(grp.cards.length >= 2, `séance TNI (${len})`, `au moins 2 niveaux côte à côte attendus (${grp.cards.map((c) => c.key)})`);
      ok(new Set(grp.cards.map((c) => c.tkey)).size === 1, `séance TNI (${len})`, `même document attendu pour tous les niveaux (${grp.cards.map((c) => c.tkey)})`);
    }
  }
  ok(buildSession({ ids: Object.keys(GENS), count: 15, level: 'mix', rng: createRng(i) }).length === 15, 'séance', '15 exercices');
}
for (const id of Object.keys(GENS)) for (const b of BANDS) for (let i = 0; i < 30; i++) {
  const e = makeExercise(id, 1 + (i % 3), createRng(i), { len: b.id });
  ok(e && e.notion === id && (e.anyLen || e.band === b.id), `palier ${id}/${b.id}`, 'aucun exercice pour ce palier');
}
// Ressources complémentaires (liens du manuel, mode En classe)
ok(RESSOURCES.length === 53 && new Set(RESSOURCES.map((r) => r.url)).size === RESSOURCES.length, 'ressources', '53 liens distincts attendus');
for (const r of RESSOURCES) {
  const w = `ressource ${r.url}`;
  ok(NOTIONS.some((n) => n.id === r.notion), w, 'notion inconnue');
  ok(/^https:\/\/[^\s"<>]+$/.test(r.url), w, 'adresse https attendue');
  ok(TYPES[r.type] && r.titre && r.source, w, 'type, titre ou source manquant');
  if (r.doc) ok(byDoc[r.doc]?.notion === r.notion, w, `document ${r.doc} absent ou d’une autre notion`);
}
for (const n of NOTIONS) ok(RESSOURCES.some((r) => r.notion === n.id), `ressources ${n.id}`, 'aucune ressource pour cette notion');
// Espace enseignant : données privées (prive/, absentes du dépôt public) et fichiers chiffrés (public/prof/)
ok(/^prive\/$/m.test(readFileSync(new URL('../.gitignore', import.meta.url), 'utf8')), '.gitignore', 'le dossier prive/ doit être ignoré par git');
if (existsSync(new URL('../prive/exercices.mjs', import.meta.url))) {
  const { EXERCICES: EX, SF: SFX } = await import('../prive/exercices.mjs');
  ok(new Set(EX.map((e) => e.n)).size === EX.length, 'exercices du manuel', 'numéros en double');
  for (const e of EX) {
    const w = `exercice ${e.n}`;
    ok(/^[0-7][0-5]$/.test(e.n) && SFX[e.sf] && e.consigne && e.docs.length && e.blocs.length, w, 'numéro, savoir-faire, consigne, documents ou questions');
    ok(!/QCM/.test(JSON.stringify(e)), w, 'le QCM ne doit pas être repris');
    for (const d of e.docs) {
      if (d.app) ok(byDoc[d.app]?.notion === `0${e.n[0]}`, w, `document ${d.app} absent de l’appli ou d’une autre notion`);
      else ok(d.legende && existsSync(new URL(`../prive/img/${d.img}`, import.meta.url)), w, `image privée ${d.img} absente ou sans légende`);
    }
    for (const b of e.blocs) for (const it of b.items) ok(it.q?.length > 5 && it.c?.length > 3, w, 'question ou correction vide');
  }
  const sel = parseSelection('00, 13 25 ; 20-21 ch1 99 x', EX);
  ok(JSON.stringify(sel.list) === JSON.stringify(['00', '13', '25', '20', '21', '10', '11', '12', '14', '15']) && sel.unknown.join() === '99,x', 'sélection', `lecture de « 00, 13 25 ; 20-21 ch1 99 x » : ${JSON.stringify(sel)}`);
}
for (const f of ['exos.bin', 'manuel.bin']) {
  const u = new URL(`../public/prof/${f}`, import.meta.url);
  if (!existsSync(u)) continue;
  const head = readFileSync(u).subarray(0, 4000).toString('latin1');
  ok(!/%PDF|Consigne|consigne|Observe/.test(head), `public/prof/${f}`, 'fichier publié en clair : il doit être chiffré');
}
const html = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
ok(html.includes('<title>Histoire CM2</title>') && html.includes('#1f3f75'), 'index.html', 'titre ou couleur');
ok(readFileSync(new URL('../public/js/store.js', import.meta.url), 'utf8').includes("'cm2-histoire-v1'"), 'store.js', 'clé localStorage propre à l’appli');

console.log('\nExercices différents par notion, par palier « Documents » et par niveau (1 / 2 / 3) :');
for (const id of Object.keys(GENS)) {
  const docOnly = (b) => poolOf(id).filter((e) => e.band === b);
  const sans = poolOf(id).filter((e) => e.anyLen);
  console.log(`  ${id}  ${BANDS.map((b) => `${b.label} ${[1, 2, 3].map((l) => docOnly(b.id).filter((e) => e.level === l).length).join('/')}`).join(' · ')} · Sans document ${[1, 2, 3].map((l) => sans.filter((e) => e.level === l).length).join('/')}`);
  console.log(`      total ${perNotion[id].join(' / ')} (${perNotion[id].reduce((a, b) => a + b, 0)}) · QCM Réviser : ${QCM[id].length} · documents : ${DOCS.filter((d) => d.notion === id).length}`);
}
for (const id of Object.keys(GENS)) console.log(`  ${id}  J’écris : ${ECRIT.filter((t) => t.notion === id).length} tâches (× 3 niveaux)`);
console.log(`\n${failures ? '✗' : '✓'} ${total} contrôles, ${failures} échec(s).`);
process.exit(failures ? 1 : 0);
