// Mode « En classe » : réglages enseignant + affichage TNI (exercices flash pour ardoises).
import { RESSOURCES, TYPES, ressourcesOf } from './content/ressources.js';
import { DOCS } from './content/docs.js';
import { NOTIONS, byId } from './content/notions.js';
import { buildGroups, buildEcritGroups } from './session.js';
import { parasHtml } from './gen/ecrit.js';
import { ecritTasks } from './gen/index.js';
import { pickHtml } from './exercise.js';
import { esc } from './lib.js';
import { buildConceptSet, conceptTotal } from './content/qcm.js';
import { renderVizList } from './viz.js';
import { openZoom } from './zoom.js';
import * as store from './store.js';
import { LEN_FIELD, LENS, $, $$, pickerHtml, pickerTools, wirePicker, orderedIds, stripHtml, letter } from './ui.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const TIMES = [0, 30, 45, 60, 90, 120, 180];

function loadCfg(params) {
  const cfg = { ids: [], mode: 'calcul', levels: [1, 2, 3], side: true, count: 10, time: 60, len: 'toutes', auto: false, sound: true, spread: 'mix', fullscreen: true, ...store.getPref('classCfg', {}) };
  if (params.get('n')) cfg.ids = params.get('n').split(',').filter((id) => byId[id]);
  if (!Array.isArray(cfg.levels)) cfg.levels = [2];
  delete cfg.level;
  if (params.get('m')) cfg.mode = ['qcm', 'ecrit'].includes(params.get('m')) ? params.get('m') : 'calcul';
  const l = params.get('l');
  if (l) { const ls = [...new Set(l.split(',').map(Number).filter((v) => v >= 1 && v <= 3))].sort(); if (ls.length) cfg.levels = ls; }
  if (params.get('s')) cfg.side = params.get('s') !== '0';
  if (!cfg.levels.length) cfg.levels = [2];
  if (LENS.includes(params.get('lg'))) cfg.len = params.get('lg');
  if (params.get('c')) cfg.count = clamp(Number(params.get('c')) || 10, 1, 60);
  if (params.get('t')) cfg.time = clamp(Number(params.get('t')) || 0, 0, 300);
  cfg.ids = cfg.ids.filter((id) => byId[id]?.ready);
  return cfg;
}
const saveCfg = (cfg) => store.setPref('classCfg', cfg);

// ───────────────────────── Écran de réglages (enseignant) ─────────────────────────
export function mountClassSetup(ctx) {
  const { setView, mount } = ctx;
  mount(null);
  const cfg = loadCfg(ctx.params);
  const selected = new Set(cfg.ids);
  setView(`
    <h1>En classe</h1>
    <p class="lead">Prépare une séance à projeter au tableau : le document s'affiche en grand, les élèves répondent sur leurs ardoises.</p>
    <div class="two-col">
      <div><h2>1. Notions de la séance</h2><div id="pk">${pickerHtml(selected, cfg.mode === 'qcm' ? 'concept' : 'proc')}</div>${pickerTools()}</div>
      <div id="panel"></div>
    </div>
    <section class="panel res-panel" aria-labelledby="res-h"><h2 id="res-h">3. Ressources complémentaires</h2>
      <p class="vnote">Les vidéos, quiz et articles de ton manuel, rangés par notion. Ils s’ouvrent dans un nouvel onglet. Pendant la séance, le bouton 🎬 (touche R) les affiche aussi, en commençant par ceux du document à l’écran.</p>
      <div id="res"></div></section>
    <div class="actions"><button class="btn big" id="launch" disabled>▶ Lancer la séance</button>
      <button class="btn ghost" id="copy">Copier le lien de cette séance</button><span class="vnote" id="copied" aria-live="polite"></span></div>`, { title: 'En classe' });

  const link = () => `${location.origin}${location.pathname}#classe?n=${orderedIds(selected).join(',')}&m=${cfg.mode}&l=${cfg.levels.join(',')}&s=${cfg.side ? 1 : 0}&c=${cfg.count}&t=${cfg.time}&lg=${cfg.len}`;
  const persist = () => { cfg.ids = orderedIds(selected); saveCfg(cfg); };

  function panel() {
    const chip = (g, v, label) => `<button type="button" class="chip" data-g="${g}" data-v="${v}" aria-pressed="${String(cfg[g]) === String(v)}">${label}</button>`;
    const qcm = cfg.mode === 'qcm', ecrit = cfg.mode === 'ecrit';
    const lv = (v) => `<button type="button" class="chip" data-lv="${v}" aria-pressed="${cfg.levels.includes(v)}">Niveau ${v}</button>`;
    $('#panel').innerHTML = `<div class="panel"><h2>2. Réglages</h2>
      <div class="field"><span class="lab">Type d'activité</span><div class="chips">${chip('mode', 'calcul', 'Documents, frise et leçon')}${chip('mode', 'qcm', 'QCM de la leçon')}${chip('mode', 'ecrit', 'J’écris (cahier)')}</div></div>
      ${ecrit ? '<p class="vnote">Une tâche d’écriture par écran : le document et la consigne s’affichent, les élèves écrivent dans leur cahier. Puis « Montrer la réponse » affiche la réponse type paragraphe par paragraphe : ① réponse minimum, ② réponse enrichie, ③ réponse experte. Les élèves comparent et se donnent 1, 2 ou 3 étoiles.</p>' : qcm ? '<p class="vnote">Une question de cours par écran (dates, personnages, vocabulaire, documents étudiés). Les élèves répondent sur l\'ardoise par une lettre.</p>' : `
      <div class="field"><span class="lab">Niveaux de difficulté <small>(un ou plusieurs)</small></span><div class="chips">${[1, 2, 3].map(lv).join('')}</div>
        <label class="switch" style="margin-top:10px"><input type="checkbox" data-t="side" ${cfg.side ? 'checked' : ''} ${cfg.levels.length > 1 ? '' : 'disabled'}> Afficher les questions des niveaux choisis côte à côte sur le même écran (même document, affiché une seule fois)</label>
        ${cfg.levels.length > 1 ? '' : '<p class="vnote">Coche au moins deux niveaux pour afficher plusieurs exercices sur le même écran.</p>'}</div>
      ${LEN_FIELD((g, v, label) => chip(g, v, label), cfg.len)}
      ${cfg.side && cfg.levels.length > 1 ? '<p class="vnote">Sur un même document, un niveau sans question est sauté : l’écran peut alors montrer moins de niveaux.</p>' : ''}`}
      <div class="field"><span class="lab">${ecrit ? 'Nombre de tâches' : qcm ? 'Nombre de questions' : cfg.side && cfg.levels.length > 1 ? "Nombre d'écrans" : "Nombre d'exercices"}</span>
        <div class="stepper"><button type="button" data-step="count" data-d="-1" aria-label="Un exercice de moins">−</button><output aria-live="polite">${cfg.count}</output><button type="button" data-step="count" data-d="1" aria-label="Un exercice de plus">+</button></div>
        <div class="chips" style="margin-top:8px">${[5, 10, 15, 20].map((v) => chip('count', v, v)).join('')}</div></div>
      <div class="field"><span class="lab">Temps de réponse par écran</span>
        <div class="chips">${TIMES.map((v) => chip('time', v, v ? `${v} s` : 'Sans limite')).join('')}</div>
        <div class="stepper" style="margin-top:8px"><button type="button" data-step="time" data-d="-1" aria-label="Une seconde de moins">−</button><output aria-live="polite">${cfg.time ? cfg.time + ' s' : '∞'}</output><button type="button" data-step="time" data-d="1" aria-label="Une seconde de plus">+</button></div></div>
      <label class="switch"><input type="checkbox" data-t="auto" ${cfg.auto ? 'checked' : ''}> Montrer la réponse automatiquement à la fin du temps</label>
      <label class="switch"><input type="checkbox" data-t="sound" ${cfg.sound ? 'checked' : ''}> Signal sonore à la fin du temps</label>
      <label class="switch"><input type="checkbox" data-t="fullscreen" ${cfg.fullscreen ? 'checked' : ''}> Passer en plein écran au lancement</label>
      <label class="switch"><input type="checkbox" data-t="block" ${cfg.spread === 'block' ? 'checked' : ''}> Une notion après l'autre (au lieu de mélanger)</label>
    </div>`;
    $$('#panel .chip[data-g]').forEach((b) => b.addEventListener('click', () => {
      const g = b.dataset.g, v = b.dataset.v;
      cfg[g] = g === 'mode' || g === 'len' ? v : Number(v);
      persist(); panel();
      if (g === 'mode') repick();
    }));
    $$('#panel [data-lv]').forEach((b) => b.addEventListener('click', () => {
      const v = Number(b.dataset.lv), has = cfg.levels.includes(v);
      if (has && cfg.levels.length === 1) return;
      cfg.levels = (has ? cfg.levels.filter((x) => x !== v) : [...cfg.levels, v]).sort();
      persist(); panel();
    }));
    $$('#panel [data-step]').forEach((b) => b.addEventListener('click', () => {
      const g = b.dataset.step, d = Number(b.dataset.d);
      if (g === 'count') cfg.count = clamp(cfg.count + d, 1, 60);
      else cfg.time = clamp(cfg.time + d * (cfg.time >= 15 ? 5 : 1), 0, 300);
      persist(); panel();
    }));
    $$('#panel [data-t]').forEach((i) => i.addEventListener('change', () => {
      const t = i.dataset.t;
      if (t === 'block') cfg.spread = i.checked ? 'block' : 'mix'; else cfg[t] = i.checked;
      persist();
      if (t === 'side') panel();
    }));
  }
  panel();

  const upd = () => {
    const n = selected.size;
    $('.count').textContent = n ? `${n} notion${n > 1 ? 's' : ''}` : 'Aucune notion choisie';
    $('#launch').disabled = !n;
    $('#res').innerHTML = resSetupHtml(orderedIds(selected));
    persist();
  };
  const repick = () => { $('#pk').innerHTML = pickerHtml(selected, cfg.mode === 'qcm' ? 'concept' : 'proc'); wirePicker(app(), selected, upd); upd(); };
  wirePicker(app(), selected, upd);
  upd();
  $('#launch').addEventListener('click', () => { persist(); play({ ...cfg, ids: orderedIds(selected) }, ctx); });
  $('#copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(link()); $('#copied').textContent = 'Lien copié !'; }
    catch { $('#copied').textContent = link(); }
  });
}
const app = () => document.getElementById('app');

// ───────────────────────── Ressources complémentaires (liens du manuel) ─────────────────────────
const docTitre = Object.fromEntries(DOCS.map((d) => [d.id, d.titre]));
const escR = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
function resLink(r, withDoc = true) {
  const t = TYPES[r.type] || TYPES.video;
  return `<li><a class="res" href="${escR(r.url)}" target="_blank" rel="noopener noreferrer">
    <span class="res-ico" aria-hidden="true">${t.ico}</span>
    <span class="res-t">${r.titre}<small>${t.label} · ${r.source}${withDoc && r.doc ? ` · avec « ${docTitre[r.doc] || r.doc} »` : ''}</small>${r.note ? `<em>${r.note}</em>` : ''}</span>
    <span class="res-go" aria-hidden="true">↗</span><span class="sr-only"> (nouvel onglet)</span></a></li>`;
}
function resSetupHtml(ids) {
  const groups = ids.map((id) => [id, RESSOURCES.filter((r) => r.notion === id)]).filter(([, l]) => l.length);
  if (!groups.length) return '<p class="vnote">Choisis une notion pour voir ses ressources.</p>';
  return groups.map(([id, l]) => `<details class="res-group"${groups.length <= 2 ? ' open' : ''}><summary><b>${byId[id].n}</b> ${byId[id].short} <small>(${l.length})</small></summary><ul class="res-list">${l.map((r) => resLink(r)).join('')}</ul></details>`).join('');
}

// ───────────────────────── Affichage TNI ─────────────────────────
let audio = null;
function beep(freq = 880, dur = 0.3) {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq; o.type = 'sine';
    g.gain.setValueAtTime(0.2, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch { /* pas de son : tant pis */ }
}

const answerOf = (ex) => (ex.kind === 'choice' && !ex.noLetters && ex.choices.length > 2 ? `<span>${letter(ex.correct[0])} — ${ex.choices[ex.correct[0]]}</span>` : ex.answerHtml);
/** Document affiché au tableau : le plus complet des cartes de l'écran (même document pour tous les niveaux). */
const boardText = (cards) => {
  const withMarks = cards.filter((c) => c.retext);
  if (withMarks.length) return withMarks[0].retext(withMarks.flatMap((c) => c.marks || []));
  return cards.map((c) => c.textFull || c.texte || (c.kind === 'pick' ? pickHtml(c, { buttons: false }) : '')).sort((x, y) => y.length - x.length)[0] || '';
};

function play(cfg, ctx) {
  const qcm = cfg.mode === 'qcm', ecrit = cfg.mode === 'ecrit';
  const build = () => (ecrit ? buildEcritGroups({ ids: cfg.ids.filter((id) => ecritTasks(id).length), count: cfg.count, spread: cfg.spread })
    : qcm
    ? buildConceptSet({ ids: cfg.ids, count: cfg.count, spread: cfg.spread }).map((ex) => ({ notion: ex.notion, cards: [ex] }))
    : buildGroups({ ids: cfg.ids, count: cfg.count, levels: cfg.levels, side: cfg.side, spread: cfg.spread, len: cfg.len || 'toutes' }));
  let items = build();
  const flat = () => items.flatMap((g) => g.cards);
  const S = { reveal: 0, i: 0, state: 'question', remaining: cfg.time, total: cfg.time, timeUp: false, paused: false, method: false, endAt: 0, timer: null, wake: null };
  let dialogOpen = false, resOpen = false;

  if (cfg.fullscreen) document.documentElement.requestFullscreen?.().catch(() => {});
  navigator.wakeLock?.request('screen').then((w) => { S.wake = w; }).catch(() => {});
  if (cfg.sound) beep(660, 0.08); // débloque l'audio (geste utilisateur)

  const stopTimer = () => { clearInterval(S.timer); S.timer = null; };
  const left = () => (S.paused || !S.endAt ? S.remaining : Math.max(0, (S.endAt - Date.now()) / 1000));

  function startTimer() {
    stopTimer();
    if (S.remaining <= 0) return;
    S.endAt = Date.now() + S.remaining * 1000;
    let lastSec = Math.ceil(S.remaining);
    S.timer = setInterval(() => {
      if (S.paused) return;
      const r = left();
      S.remaining = r;
      paintTimer(r);
      const sec = Math.ceil(r);
      if (sec !== lastSec && sec <= 3 && sec > 0 && cfg.sound) beep(520, 0.08);
      lastSec = sec;
      if (r <= 0) timeIsUp();
    }, 100);
  }

  function timeIsUp() {
    stopTimer(); S.remaining = 0; S.timeUp = true;
    if (cfg.sound) beep(880, 0.5);
    if (cfg.auto) showAnswer(); else draw();
  }

  function paintTimer(r) {
    const fill = $('#ftimer i'), clock = $('#clock'), bar = $('#ftimer');
    if (!fill) return;
    fill.style.width = `${Math.min(100, (r / (S.total || 1)) * 100)}%`;
    bar.classList.toggle('low', r <= 3);
    clock.textContent = Math.ceil(r);
    clock.classList.toggle('low', r <= 3);
  }

  function enter(i) {
    stopTimer();
    Object.assign(S, { reveal: 0, i, state: 'question', timeUp: false, paused: false, method: false, total: cfg.time, remaining: cfg.time, endAt: 0 });
    draw();
    if (cfg.time > 0) startTimer();
  }

  function showAnswer() { stopTimer(); S.state = 'answer'; S.reveal = 1; S.timeUp = false; S.paused = false; draw(); }
  function next() { if (S.i >= items.length - 1) return end(); enter(S.i + 1); }
  function prev() { if (S.i === 0) return; stopTimer(); Object.assign(S, { i: S.i - 1, state: 'answer', timeUp: false, paused: false, method: false }); draw(); }
  /** En mode « J'écris », la réponse type s'affiche paragraphe par paragraphe (①, puis ②, puis ③). */
  function primary() { if (S.state === 'question') return showAnswer(); if (ecrit && S.reveal < 3) { S.reveal++; return draw(); } next(); }
  function pause() {
    if (S.state !== 'question' || !(S.total > 0) || S.timeUp) return;
    if (S.paused) { S.paused = false; startTimer(); } else { S.remaining = left(); S.paused = true; }
    draw();
  }
  function adjust(d) {
    if (S.state !== 'question') return;
    const r = Math.max(0, left()) + d;
    if (r <= 0) { if (S.total > 0) timeIsUp(); return; }
    S.remaining = r; S.total = Math.max(S.total, r); S.timeUp = false;
    draw();
    if (!S.paused) startTimer(); else paintTimer(r);
  }

  // Une carte = une question (un niveau). Le texte est affiché une seule fois au-dessus des cartes (shared).
  function cardHtml(ex, multi) {
    if (ex.kind === 'ecrit') {
      const ans = S.state === 'answer' ? `<div class="fans ec-fans"><p class="lab">Réponse type</p>${parasHtml(ex.task, S.reveal, 3)}${S.reveal >= 3 ? '<p class="fwhy">Comparez avec votre réponse : ★ un peu · ★★ l’essentiel · ★★★ presque tout.</p>' : ''}</div>` : '';
      return `<section class="fcard ecard"><p class="ec-sf">✍️ ${ex.sf.n}. ${ex.sf.titre}</p><div class="fq qtext fquest" role="heading" aria-level="2">${ex.q}</div>${S.state === 'question' ? `<div class="ec-board-aide">${ex.aideHtml}</div>` : ''}${ans}</section>`;
    }
    const pick = ex.kind === 'pick';
    const answer = S.state === 'answer' ? `<div class="fans"><p class="lab">Réponse</p><div class="val smaller${pick ? ' phrase-ans' : ''}">${pick ? (ex.pick.mode === 'preuve' ? `${ex.answerHtml}` : pickHtml(ex, { show: new Set(ex.pick.correct) })) : answerOf(ex)}</div>${ex.concept ? `<p class="fwhy">${ex.why}</p>` : ''}</div>` : '';
    const method = S.state === 'answer' && S.method && !ex.concept ? `<div class="fmethod"><ol class="sol">${ex.solution.map((x) => `<li>${x}</li>`).join('')}</ol></div>` : '';
    const qHtml = ex.concept ? ex.q : ex.q || (pick || ex.kind === 'order' ? ex.instr : '');
    return `<section class="fcard${multi ? ' multi' : ''}">${multi ? `<span class="lvl l${ex.level}">Niveau ${ex.level}</span>` : ''}
      ${qHtml ? `<div class="fq qtext${ex.concept ? '' : ' fquest'}" role="heading" aria-level="2">${qHtml}</div>` : ''}${boardChoices(ex)}${answer}${method}</section>`;
  }

  function boardChoices(ex) {
    if (ex.kind !== 'choice') return '';
    const letters = !ex.noLetters && ex.choices.length > 2;
    return `<div class="fchoices${ex.stack ? ' stack' : ''}${ex.imgChoices ? ' imgs' : ''}">${ex.choices.map((c, k) => `<span>${letters ? `<b class="lt">${letter(k)}</b>` : ''}${c}</span>`).join('')}</div>`;
  }

  function draw() {
    const g = items[S.i], n = byId[g.notion], last = S.i === items.length - 1;
    const resHere = ressourcesOf(g.notion, g.cards.flatMap((c) => String(c.tkey || '').split('+')).filter((x) => /^d\d\d-/.test(x)));
    const timed = S.total > 0 && S.state === 'question';
    const multi = g.cards.length > 1;
    const text = qcm ? '' : boardText(g.cards);
    const src = g.cards.find((c) => c.src)?.src;
    const withMethod = g.cards.some((c) => !c.concept && c.kind !== 'ecrit');
    app().innerHTML = `<div class="flash">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion"><b aria-hidden="true">${n.n}</b>${n.short}${qcm ? ' · QCM' : ecrit ? ' · J’écris' : ''}</span>
        <span class="fclock" id="clock" aria-hidden="true">${timed ? Math.ceil(S.remaining) : ''}</span><span class="fcount">${S.i + 1} / ${items.length}</span></div>
      <div class="ftimer ${timed ? '' : 'none'}" id="ftimer"><i style="width:${S.total ? Math.min(100, (S.remaining / S.total) * 100) : 100}%"></i></div>
      <main class="fmain${S.state === 'answer' && S.method ? ' compact' : ''}${multi ? ` multi n${g.cards.length}` : ''}">
        ${text ? `<div class="ftexte">${text}${src ? `<p class="fsrc">${src}</p>` : ''}</div>` : ''}
        <div class="fcards" style="--n:${g.cards.length}">${g.cards.map((c) => cardHtml(c, multi)).join('')}</div>
        ${S.state === 'question' && S.timeUp ? '<div class="fstop" role="alert">✋ Ardoises ! Montrez vos réponses.</div>' : ''}
        ${S.paused ? '<div class="fstop" role="status">⏸ Pause</div>' : ''}
      </main>
      <footer class="fctrl">
        <button class="btn ghost" data-act="prev" ${S.i === 0 ? 'disabled' : ''} title="Exercice précédent (←)">◀</button>
        ${S.state === 'question' ? `
          <button class="btn ghost" data-act="pause" ${!timed || S.timeUp ? 'disabled' : ''} title="Pause (P)">${S.paused ? '▶ Reprendre' : '⏸ Pause'}</button>
          <button class="btn ghost" data-act="minus" title="Moins de temps (−)">− 5 s</button>
          <button class="btn ghost" data-act="plus" title="Plus de temps (+)">+ 5 s</button>
          <button class="btn go" data-act="primary">Montrer la réponse <kbd>Espace</kbd></button>` : `
          ${withMethod ? `<button class="btn ghost" data-act="method" aria-pressed="${S.method}" title="Méthode (M)">${S.method ? 'Masquer la méthode' : 'Voir la méthode'}</button>` : ''}
          <button class="btn go" data-act="primary">${ecrit && S.reveal < 3 ? `Paragraphe ${'①②③'[S.reveal]} →` : last ? 'Terminer' : 'Exercice suivant →'} <kbd>Espace</kbd></button>`}
        <button class="btn ghost" data-act="next" ${last ? 'disabled' : ''} title="Passer à l'exercice suivant (→)">▶</button>
        ${g.cards.some((c) => /figure class="doc"/.test(c.texte || '')) ? '<button class="btn ghost" data-act="zoom" title="Agrandir le document (Z) — ou touchez le document">🔍</button>' : ''}
        ${resHere.here.length + resHere.other.length ? `<button class="btn ghost" data-act="res" title="Ressources complémentaires (R)">🎬${resHere.here.length ? ` <small class="res-n">${resHere.here.length}</small>` : ''}</button>` : ''}
        <button class="btn ghost" data-act="settings" title="Réglages">⚙</button>
        <button class="btn ghost" data-act="fs" title="Plein écran (F)">⛶</button>
        <button class="btn ghost" data-act="quit" title="Quitter (Échap)">✕ Quitter</button>
      </footer></div>
      <dialog class="set" id="dlg" aria-labelledby="dlg-t"><h2 id="dlg-t">Réglages rapides</h2>
        <div class="field"><span class="lab">Temps par écran</span><div class="chips">${TIMES.map((v) => `<button type="button" class="chip" data-time="${v}" aria-pressed="${cfg.time === v}">${v ? v + ' s' : 'Sans limite'}</button>`).join('')}</div></div>
        <label class="switch"><input type="checkbox" data-t="auto" ${cfg.auto ? 'checked' : ''}> Réponse automatique à la fin du temps</label>
        <label class="switch"><input type="checkbox" data-t="sound" ${cfg.sound ? 'checked' : ''}> Signal sonore</label>
        <div class="actions"><button class="btn" data-close>Fermer</button></div></dialog>
      <dialog class="set resdlg" id="resdlg" aria-labelledby="res-t"><h2 id="res-t">🎬 Ressources · ${n.short}</h2>
        ${resHere.here.length ? `<h3>Pour le document à l’écran</h3><ul class="res-list">${resHere.here.map((r) => resLink(r, false)).join('')}</ul>` : ''}
        ${resHere.other.length ? `<h3>${resHere.here.length ? 'Autres ressources de la notion' : 'Ressources de la notion'}</h3><ul class="res-list">${resHere.other.map((r) => resLink(r)).join('')}</ul>` : ''}
        <p class="vnote">Les liens s’ouvrent dans un nouvel onglet ; la séance reste ici.</p>
        <div class="actions"><button class="btn" data-close>Fermer</button></div></dialog>`;
    wire();
    fit();
    requestAnimationFrame(() => setTimeout(fit, 60));
    $$('.fmain img').forEach((im) => { if (!im.complete) im.addEventListener('load', fit, { once: true }); });
    if (timed && S.remaining <= 3) paintTimer(S.remaining);
  }

  // Ajuste le zoom du contenu pour occuper au mieux l'écran sans débordement.
  function fit() {
    const m = $('.fmain');
    if (!m) return;
    // Téléphone : taille fixe et lisible, la page défile (pas d'ajustement au zoom).
    if (innerWidth < 700) { m.style.setProperty('--z', 1); return; }
    const grow = !!m.querySelector('.qtext, .stack, .phrase-ans, .fcard.multi, .ftexte');
    const ok = (z) => { m.style.setProperty('--z', z); return m.scrollHeight <= m.clientHeight && m.scrollWidth <= m.clientWidth; };
    // Avec la méthode affichée, on garde une taille confortable et on laisse défiler si besoin.
    let lo = m.classList.contains('compact') ? 0.75 : 0.4, hi = (m.classList.contains('multi') ? 1.6 : grow ? 1.35 : 1.1) * (innerHeight > innerWidth * 1.1 ? 1.5 : 1);
    // Téléphone avec plusieurs niveaux : on ne descend pas sous une taille lisible, la page défile.
    if (innerWidth < 700 && m.classList.contains('multi')) lo = Math.max(lo, 0.95);
    if (ok(hi)) return;
    if (!ok(lo)) return;
    for (let k = 0; k < 8; k++) { const mid = (lo + hi) / 2; if (ok(mid)) lo = mid; else hi = mid; }
    m.style.setProperty('--z', (lo * 0.985).toFixed(3));
  }

  function wire() {
    $$('.fctrl [data-act]').forEach((b) => b.addEventListener('click', () => act(b.dataset.act)));
    const dlg = $('#dlg');
    dlg.addEventListener('close', () => { dialogOpen = false; });
    $('[data-close]', dlg).addEventListener('click', () => dlg.close());
    $$('[data-time]', dlg).forEach((b) => b.addEventListener('click', () => {
      cfg.time = Number(b.dataset.time); saveCfg(cfg);
      $$('[data-time]', dlg).forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
      if (S.state === 'question') { S.total = cfg.time; S.remaining = cfg.time; S.timeUp = false; S.paused = false; stopTimer(); if (cfg.time) startTimer(); }
    }));
    $$('[data-t]', dlg).forEach((i) => i.addEventListener('change', () => { cfg[i.dataset.t] = i.checked; saveCfg(cfg); }));
    if (dialogOpen) dlg.showModal();
    const rd = $('#resdlg');
    if (rd) {
      rd.addEventListener('close', () => { resOpen = false; dialogOpen = false; });
      $('[data-close]', rd).addEventListener('click', () => rd.close());
      if (resOpen) { dialogOpen = true; rd.showModal(); }
    }
  }
  function openRes() { const rd = $('#resdlg'); if (!rd) return; resOpen = true; dialogOpen = true; rd.showModal(); }

  function act(a) {
    if (a === 'primary') primary();
    else if (a === 'prev') prev();
    else if (a === 'next') next();
    else if (a === 'pause') pause();
    else if (a === 'minus') adjust(-5);
    else if (a === 'plus') adjust(5);
    else if (a === 'method') { S.method = !S.method; draw(); }
    else if (a === 'settings') { dialogOpen = true; $('#dlg').showModal(); }
    else if (a === 'fs') toggleFs();
    else if (a === 'zoom') zoomDoc();
    else if (a === 'res') openRes();
    else if (a === 'quit') quit();
  }
  const zoomDoc = () => { const im = document.querySelector('.fmain figure.doc img'); if (im) openZoom(im); };
  const toggleFs = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}));

  function end() {
    stopTimer(); S.state = 'end';
    app().innerHTML = `<div class="flash fend"><div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion">Séance · correction</span></div>
      <h1>Séance terminée ✓</h1>
      <p class="lead" style="text-align:center;margin:0 auto 18px">${items.length} ${qcm ? 'questions' : ecrit ? 'tâches d’écriture' : 'écran' + (items.length > 1 ? 's' : '')} · notions : ${cfg.ids.map((id) => byId[id].n).join(', ')}</p>
      <div class="recap">${items.flatMap((g, k) => g.cards.map((ex) => `<div><small>${k + 1}. ${byId[ex.notion].short}${g.cards.length > 1 ? ` · niv. ${ex.level}` : ''}</small><span class="rq">${ex.concept ? ex.q : esc(ex.qPlain ?? stripHtml(ex.q))}</span><span class="ra">${ex.concept ? answerOf(ex) : ex.kind === 'table' ? `→ ${esc(ex.answerLine)}` : `→ ${answerOf(ex)}`}</span></div>`)).join('')}</div>
      <footer class="fctrl"><button class="btn go" data-act="again">↺ Rejouer une séance</button><button class="btn ghost" data-act="print">🖨 Imprimer la correction</button>
        <button class="btn ghost" data-act="setup">Réglages</button><button class="btn ghost" data-act="home">Quitter</button></footer></div>`;
    $$('[data-act]').forEach((b) => b.addEventListener('click', () => {
      const a = b.dataset.act;
      if (a === 'again') { items = build(); enter(0); }
      else if (a === 'print') window.print();
      else if (a === 'setup') quit();
      else { cleanup(); location.hash = '#accueil'; }
    }));
  }

  function key(e) {
    if (dialogOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (S.state === 'end') return;
    const k = e.key;
    if (k === ' ' || k === 'Enter') { if (e.target.closest?.('button')) return; e.preventDefault(); primary(); }
    else if (k === 'ArrowRight') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft') { e.preventDefault(); prev(); }
    else if (k === 'p' || k === 'P') pause();
    else if (k === '+' || k === 'ArrowUp') { e.preventDefault(); adjust(5); }
    else if (k === '-' || k === 'ArrowDown') { e.preventDefault(); adjust(-5); }
    else if ((k === 'm' || k === 'M') && S.state === 'answer') { S.method = !S.method; draw(); }
    else if (k === 'f' || k === 'F') toggleFs();
    else if (k === 'z' || k === 'Z') zoomDoc();
    else if (k === 'r' || k === 'R') openRes();
    else if (k === 'Escape' && !document.fullscreenElement) quit();
  }
  document.addEventListener('keydown', key);
  let fitT = 0;
  const refit = () => { clearTimeout(fitT); fitT = setTimeout(fit, 80); };
  window.addEventListener('resize', refit);
  document.fonts?.ready.then(refit);

  function cleanup() {
    stopTimer();
    document.removeEventListener('keydown', key);
    window.removeEventListener('resize', refit);
    S.wake?.release?.().catch(() => {});
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    document.body.classList.remove('tni-play');
  }
  function quit() { cleanup(); mountClassSetup({ ...ctx, params: new URLSearchParams() }); }

  ctx.mount({ destroy: cleanup });
  document.body.classList.add('tni-play');
  document.title = (qcm ? 'QCM' : ecrit ? 'J’écris' : 'Documents et leçon') + ' · Histoire CM2';
  enter(0);
}
