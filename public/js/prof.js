// Espace enseignant (#prof), protégé par mot de passe : manuel complet, études documentaires du manuel
// (sans le QCM) projetées une par une au TNI avec leur correction, et PDF d'une sélection, prêt à imprimer.
import { unlock, resume, lock, unlocked, readJson, readBlob, remembered } from './coffre.js';
import { DOCS } from './content/docs.js';
import { byId } from './content/notions.js';
import { imgSrc, esc } from './lib.js';
import { openZoom, zoomOpen } from './zoom.js';
import * as store from './store.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = () => document.getElementById('app');
const docById = Object.fromEntries(DOCS.map((d) => [d.id, d]));
let DATA = null; // { SF, EXERCICES } une fois déchiffré
const chapOf = (n) => `0${n[0]}`;

// ───────────────────────── Sélection : « 00, 13, 25 », « 20-25 », « 1 » (= chapitre 01 entier) ─────────────────────────
export function parseSelection(text, all) {
  const nums = all.map((e) => e.n), out = [], unknown = [];
  const add = (n) => { if (nums.includes(n)) { if (!out.includes(n)) out.push(n); } else if (!unknown.includes(n)) unknown.push(n); };
  for (const raw of String(text).split(/[\s,;]+/).filter(Boolean)) {
    const r = raw.match(/^(\d{1,2})\s*[-–à]\s*(\d{1,2})$/);
    if (r) { const a = Number(r[1]), b = Number(r[2]); for (let k = Math.min(a, b); k <= Math.max(a, b); k++) add(String(k).padStart(2, '0')); continue; }
    if (/^ch?\d$/i.test(raw)) { const c = raw.replace(/\D/g, ''); const inChap = nums.filter((n) => n[0] === c); if (inChap.length) inChap.forEach(add); else unknown.push(`chapitre 0${c}`); continue; }
    if (/^\d{1,2}$/.test(raw)) add(raw.padStart(2, '0')); else unknown.push(raw);
  }
  return { list: out, unknown };
}

// ───────────────────────── Rendu commun (TNI et impression) ─────────────────────────
function figure(d, k, many) {
  const src = d.app ? imgSrc(d.app) : d.img;
  const leg = d.app ? docById[d.app]?.legende ?? '' : d.legende;
  const alt = d.app ? docById[d.app]?.alt ?? leg : leg;
  return `<figure class="doc pdoc"><img src="${src}" alt="${esc(alt)}" loading="eager"><figcaption>${many ? `<b>Doc. ${k + 1}.</b> ` : ''}${leg}</figcaption></figure>`;
}
const docsHtml = (ex) => ex.docs.map((d, k) => figure(d, k, ex.docs.length > 1)).join('');
const sfLabel = (ex) => DATA.SF[ex.sf] ?? ex.sf;
const flat = (ex) => ex.blocs.flatMap((b, bi) => b.items.map((it, ii) => ({ ...it, bi, ii })));

// ───────────────────────── Écran principal ─────────────────────────
export async function mountProf(ctx) {
  const { setView, mount } = ctx;
  mount(null);
  if (!unlocked()) await resume();
  if (!unlocked()) return loginView(ctx);
  if (!DATA) {
    setView('<h1>Espace enseignant</h1><p class="lead">Ouverture du coffre…</p>', { title: 'Espace enseignant' });
    try { DATA = await readJson('exos.bin'); } catch { lock(); return loginView(ctx, 'Le contenu n’a pas pu être ouvert. Relancez « npm run chiffrer », puis reconnectez-vous.'); }
  }
  homeView(ctx);
}

function loginView(ctx, msg = '') {
  ctx.setView(`<h1>Espace enseignant <span aria-hidden="true">🔒</span></h1>
    <p class="lead">Le manuel d’exercices, les études documentaires à projeter avec leur correction, et vos fiches à imprimer.</p>
    <form class="panel plogin" id="plogin" autocomplete="on">
      <input type="text" name="username" value="enseignant" autocomplete="username" hidden>
      <label class="lab" for="pw">Mot de passe</label>
      <div class="pwrow"><input id="pw" name="password" type="password" autocomplete="current-password" required minlength="1" autocapitalize="off" autocorrect="off" spellcheck="false">
        <button type="button" class="btn ghost pweye" id="pweye" aria-pressed="false" aria-label="Afficher le mot de passe" title="Afficher le mot de passe">👁</button></div>
      <p class="xmsg" id="pcaps" hidden>⇪ La touche Verr. Maj (majuscules) est activée.</p>
      <label class="premember"><input type="checkbox" id="premember"> Rester connectée sur cet ordinateur <span class="vnote">(pas sur un ordinateur partagé)</span></label>
      <div class="actions"><button class="btn big" type="submit" id="pgo">Ouvrir</button></div>
      <p class="vnote" id="pmsg" role="alert">${msg}</p>
      <p class="vnote">Le contenu est chiffré : sans le mot de passe, il est illisible, même pour qui connaît l’adresse des fichiers. Sans « Rester connectée », le mot de passe est oublié quand vous fermez l’onglet.</p>
      <p class="vnote">Si votre navigateur remplit le champ tout seul (fond jaune, petite clé), vérifiez avec 👁 que c’est le bon mot de passe.</p>
    </form>`, { title: 'Espace enseignant' });
  $('#pw').focus();
  $('#pweye').addEventListener('click', () => {
    const show = $('#pw').type === 'password';
    $('#pw').type = show ? 'text' : 'password';
    $('#pweye').setAttribute('aria-pressed', String(show));
    $('#pweye').setAttribute('aria-label', show ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
    $('#pw').focus();
  });
  const caps = (e) => { if (e.getModifierState) $('#pcaps').hidden = !e.getModifierState('CapsLock'); };
  $('#pw').addEventListener('keydown', caps);
  $('#pw').addEventListener('keyup', caps);
  $('#plogin').addEventListener('submit', async (e) => {
    e.preventDefault();
    const b = $('#pgo'); b.disabled = true; $('#pmsg').textContent = 'Vérification…';
    try {
      if (await unlock($('#pw').value, $('#premember').checked)) { $('#pw').value = ''; return mountProf(ctx); }
      $('#pmsg').textContent = `Mot de passe incorrect (${[...$('#pw').value].length} caractères tapés). Vérifiez avec 👁, puis réessayez.`;
    } catch (err) {
      $('#pmsg').textContent = err.message === 'absent' ? 'L’espace enseignant n’est pas encore créé sur ce site : lancez « npm run chiffrer » sur votre ordinateur, puis publiez (voir README).' : 'Ouverture impossible (connexion ?). Réessayez.';
    }
    b.disabled = false; $('#pw').select();
  });
}

function homeView(ctx) {
  const all = DATA.EXERCICES;
  const cfg = { sel: [], order: 'sel', layout: 'suite', lines: true, ...store.getPref('profCfg', {}) };
  cfg.sel = cfg.sel.filter((n) => all.some((e) => e.n === n));
  const save = () => store.setPref('profCfg', cfg);
  const chaps = [...new Set(all.map((e) => chapOf(e.n)))];
  const ordered = () => (cfg.order === 'num' ? [...cfg.sel].sort() : cfg.sel);
  const manuelOk = globalThis.__PROF ? !!globalThis.__PROF['manuel.bin'] : true;

  ctx.setView(`<h1>Espace enseignant</h1>
    <div class="actions ptop"><span class="vnote">${all.length} études documentaires (chapitres ${chaps.join(', ')}).</span><span class="spacer"></span>${remembered() ? '<span class="vnote">Connectée sur cet ordinateur.</span>' : ''}<button class="btn ghost" id="plock" title="Verrouiller (et oublier le mot de passe sur cet ordinateur)">🔒 Verrouiller</button></div>
    <section class="panel"><h2>Le manuel d’exercices</h2>
      ${manuelOk ? `<p>Le manuel complet, en PDF.</p><div class="actions"><button class="btn" id="pman">📖 Ouvrir le manuel</button><button class="btn ghost" id="pdl">⬇ Télécharger</button><span class="vnote" id="pmanmsg" aria-live="polite"></span></div>`
        : '<p class="vnote">Le manuel complet n’est pas inclus dans l’aperçu (fichier trop lourd) ; il est bien disponible sur le site.</p>'}
    </section>
    <section class="panel"><h2>Choisir des exercices</h2>
      <p class="vnote">Seule l’étude documentaire est reprise (pas le QCM). Tapez des numéros, des plages ou des chapitres : « 00, 13, 25 », « 20-25 », « ch1 ».</p>
      <form class="psel" id="psel"><label class="sr-only" for="pnums">Numéros des exercices</label><input id="pnums" placeholder="00, 13, 25" autocomplete="off"><button class="btn" type="submit">Ajouter</button><span class="vnote" id="punk" aria-live="polite"></span></form>
      <div class="pchaps">${chaps.map((c) => `<div class="pchap"><div class="pchap-h"><b>${c}</b> ${byId[c]?.short ?? ''} <button type="button" class="chip" data-chap="${c}">Tout le chapitre</button></div>
        <div class="chips">${all.filter((e) => chapOf(e.n) === c).map((e) => `<button type="button" class="chip pex" data-n="${e.n}" aria-pressed="false" title="${esc(sfLabel(e))}"><b>${e.n}</b> ${sfLabel(e)}</button>`).join('')}</div></div>`).join('')}</div>
    </section>
    <section class="panel" aria-labelledby="pcart-h"><h2 id="pcart-h">Ma sélection</h2>
      <ol class="pcart" id="pcart"></ol>
      <div class="field"><span class="lab">Ordre</span><div class="chips"><button type="button" class="chip" data-g="order" data-v="sel">Ordre de ma sélection</button><button type="button" class="chip" data-g="order" data-v="num">Ordre des numéros</button></div></div>
      <div class="actions"><button class="btn big" id="pplay">▶ Projeter au TNI</button><button class="btn ghost" id="pprint">🖨 Préparer le PDF</button><button class="btn ghost" id="pclear">Tout retirer</button></div>
    </section>`, { title: 'Espace enseignant' });

  function refresh() {
    $$('.pex').forEach((b) => b.setAttribute('aria-pressed', String(cfg.sel.includes(b.dataset.n))));
    $$('[data-g="order"]').forEach((b) => b.setAttribute('aria-pressed', String(cfg.order === b.dataset.v)));
    const list = ordered();
    $('#pcart').innerHTML = list.length ? list.map((n) => { const e = all.find((x) => x.n === n); return `<li><b>${n}</b> <span>${sfLabel(e)} · ${byId[chapOf(n)]?.short ?? ''}</span> <button type="button" class="pdel" data-del="${n}" aria-label="Retirer l’exercice ${n}">✕</button></li>`; }).join('') : '<li class="vnote">Aucun exercice choisi.</li>';
    $$('#pcart [data-del]').forEach((b) => b.addEventListener('click', () => { cfg.sel = cfg.sel.filter((x) => x !== b.dataset.del); save(); refresh(); }));
    $('#pplay').disabled = $('#pprint').disabled = !list.length;
  }
  $('#psel').addEventListener('submit', (e) => {
    e.preventDefault();
    const { list, unknown } = parseSelection($('#pnums').value, all);
    list.forEach((n) => { if (!cfg.sel.includes(n)) cfg.sel.push(n); });
    $('#punk').textContent = unknown.length ? `Pas encore disponible : ${unknown.join(', ')}.` : list.length ? `${list.length} ajouté${list.length > 1 ? 's' : ''}.` : '';
    $('#pnums').value = ''; save(); refresh();
  });
  $$('.pex').forEach((b) => b.addEventListener('click', () => { const n = b.dataset.n; cfg.sel = cfg.sel.includes(n) ? cfg.sel.filter((x) => x !== n) : [...cfg.sel, n]; save(); refresh(); }));
  $$('[data-chap]').forEach((b) => b.addEventListener('click', () => { const ns = all.filter((e) => chapOf(e.n) === b.dataset.chap).map((e) => e.n); const allIn = ns.every((n) => cfg.sel.includes(n)); cfg.sel = allIn ? cfg.sel.filter((n) => !ns.includes(n)) : [...cfg.sel, ...ns.filter((n) => !cfg.sel.includes(n))]; save(); refresh(); }));
  $$('[data-g="order"]').forEach((b) => b.addEventListener('click', () => { cfg.order = b.dataset.v; save(); refresh(); }));
  $('#pclear').addEventListener('click', () => { cfg.sel = []; save(); refresh(); });
  $('#plock').addEventListener('click', () => { lock(); DATA = null; location.hash = '#accueil'; });
  $('#pplay').addEventListener('click', () => play(ctx, ordered().map((n) => all.find((e) => e.n === n))));
  $('#pprint').addEventListener('click', () => printView(ctx, ordered().map((n) => all.find((e) => e.n === n)), cfg, save));
  const manual = async (download) => {
    const w = download ? null : window.open('', '_blank');
    $('#pmanmsg').textContent = 'Ouverture…';
    try {
      const url = URL.createObjectURL(await readBlob('manuel.bin', 'application/pdf'));
      if (download) { const a = Object.assign(document.createElement('a'), { href: url, download: 'Manuel-exercices-Histoire-CM2.pdf' }); document.body.append(a); a.click(); a.remove(); }
      else if (w) w.location = url; else location.href = url;
      $('#pmanmsg').textContent = '';
      setTimeout(() => URL.revokeObjectURL(url), 120000);
    } catch { w?.close(); $('#pmanmsg').textContent = 'Le manuel n’a pas pu être ouvert.'; }
  };
  $('#pman')?.addEventListener('click', () => manual(false));
  $('#pdl')?.addEventListener('click', () => manual(true));
  refresh();
}

// ───────────────────────── Projection au TNI ─────────────────────────
function play(ctx, list) {
  const S = { i: 0, shown: 0, corr: false };
  document.body.classList.add('tni-play');
  const total = () => flat(list[S.i]).length;
  function draw() {
    const ex = list[S.i], items = flat(ex), last = S.i === list.length - 1;
    let k = 0;
    const blocs = ex.blocs.map((b) => {
      const lis = b.items.map((it) => { const idx = k++; if (idx >= S.shown) return ''; return `<li class="${b.mental ? 'mental' : ''}"><span class="pqq">${it.q}</span>${S.corr ? `<span class="pcorr">${it.c}</span>` : ''}</li>`; }).join('');
      const firstIdx = k - b.items.length;
      if (firstIdx >= S.shown) return '';
      return `${b.titre ? `<p class="pbt">${b.titre}</p>` : ''}<ol class="pql${b.items.length === 1 ? ' single' : ''}">${lis}</ol>`;
    }).join('');
    const allShown = S.shown >= items.length;
    app().innerHTML = `<div class="flash pplay">
      <div class="ftop"><span class="logo" aria-hidden="true"></span><span class="fnotion"><b aria-hidden="true">${ex.n}</b>${sfLabel(ex)} · ${byId[chapOf(ex.n)]?.short ?? ''}</span><span class="fcount">${S.i + 1} / ${list.length}</span></div>
      <main class="pmain">
        <section class="pdocs n${ex.docs.length}">${docsHtml(ex)}</section>
        <section class="pq" aria-live="polite"><div class="pqin"><span class="psf">${sfLabel(ex)}</span><p class="pconsigne">${ex.consigne}</p>${blocs}
          ${ex.aide && allShown ? `<div class="paide"><b>${ex.aide.titre} :</b> ${ex.aide.texte}</div>` : ''}
          ${!S.shown ? '<p class="vnote">Espace : afficher la première question.</p>' : ''}</div></section>
      </main>
      <footer class="fctrl">
        <button class="btn ghost" data-a="prev" ${S.i === 0 ? 'disabled' : ''} title="Exercice précédent (←)">◀</button>
        <button class="btn ghost" data-a="all" ${allShown ? 'disabled' : ''} title="Toutes les questions (A)">Tout afficher</button>
        <button class="btn go" data-a="primary">${allShown ? (last ? 'Terminer' : 'Exercice suivant →') : `Question ${S.shown + 1} / ${items.length}`} <kbd>Espace</kbd></button>
        <button class="btn ghost" data-a="corr" aria-pressed="${S.corr}" title="Correction (C)">${S.corr ? 'Masquer la correction' : '✔ Correction'}</button>
        <button class="btn ghost" data-a="next" ${last ? 'disabled' : ''} title="Exercice suivant (→)">▶</button>
        <button class="btn ghost" data-a="zoom" title="Agrandir le document (Z)">🔍</button>
        <button class="btn ghost" data-a="fs" title="Plein écran (F)">⛶</button>
        <button class="btn ghost" data-a="quit" title="Quitter (Échap)">✕ Quitter</button>
      </footer></div>`;
    $$('.fctrl [data-a]').forEach((b) => b.addEventListener('click', () => act(b.dataset.a)));
    $$('.pdocs img').forEach((im) => { im.addEventListener('click', () => openZoom(im)); if (!im.complete) im.addEventListener('load', fit, { once: true }); });
    fit(); requestAnimationFrame(() => setTimeout(fit, 60));
  }
  // Pas de défilement au TNI : la hauteur des images puis la taille du texte s'ajustent à l'écran.
  function fit() {
    const m = $('.pmain'); if (!m) return;
    if (innerWidth < 700) return;
    const d = $('.pdocs'), q = $('.pq'), qi = $('.pqin');
    m.classList.remove('wideq');
    fitIn(m, d, q, qi);
    // Texte trop long pour sa colonne : on élargit la colonne des questions, puis on réajuste.
    if (q.style.overflowY === 'auto' && innerWidth >= 900) { m.classList.add('wideq'); fitIn(m, d, q, qi); }
  }
  function fitIn(m, d, q, qi) {
    const okD = (h) => { d.style.setProperty('--dh', `${h}px`); return d.scrollHeight <= d.clientHeight + 1 && d.scrollWidth <= d.clientWidth + 1; };
    let lo = 80, hi = d.clientHeight;
    if (!okD(hi)) { for (let k = 0; k < 10; k++) { const mid = (lo + hi) / 2; if (okD(mid)) lo = mid; else hi = mid; } okD(lo); }
    // Le texte ne descend pas sous 16 px : sur un petit écran, la colonne des questions défile plutôt.
    q.style.overflowY = 'hidden';
    const okQ = (z) => { qi.style.setProperty('--pz', z); return q.scrollHeight <= q.clientHeight + 1; };
    qi.style.setProperty('--pz', 1);
    const base = parseFloat(getComputedStyle(qi).fontSize) || 20;
    let a = Math.max(0.55, 16 / base), b = 1.6;
    if (okQ(b)) return;
    if (!okQ(a)) { q.style.overflowY = 'auto'; return; }
    for (let k = 0; k < 9; k++) { const mid = (a + b) / 2; if (okQ(mid)) a = mid; else b = mid; }
    okQ(a);
  }
  function act(a) {
    const n = total();
    if (a === 'primary') { if (S.shown < n) S.shown++; else if (S.i < list.length - 1) go(S.i + 1); else return quit(); }
    else if (a === 'all') S.shown = n;
    else if (a === 'corr') { S.corr = !S.corr; if (S.corr && !S.shown) S.shown = n; }
    else if (a === 'next') return go(S.i + 1);
    else if (a === 'prev') return go(S.i - 1);
    else if (a === 'zoom') { const im = $('.pdocs img'); if (im) openZoom(im); return; }
    else if (a === 'fs') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); return; }
    else if (a === 'quit') return quit();
    draw();
  }
  function go(i) { if (i < 0 || i >= list.length) return; S.i = i; S.shown = 0; S.corr = false; draw(); }
  function key(e) {
    if (zoomOpen?.() || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === ' ' || k === 'Enter') { if (e.target.closest?.('button')) return; e.preventDefault(); act('primary'); }
    else if (k === 'ArrowRight') { e.preventDefault(); act('next'); }
    else if (k === 'ArrowLeft') { e.preventDefault(); act('prev'); }
    else if (k === 'c' || k === 'C') act('corr');
    else if (k === 'a' || k === 'A') act('all');
    else if (k === 'z' || k === 'Z') act('zoom');
    else if (k === 'f' || k === 'F') act('fs');
    else if (k === 'Escape' && !document.fullscreenElement) quit();
  }
  let t = 0; const refit = () => { clearTimeout(t); t = setTimeout(fit, 80); };
  function cleanup() { document.removeEventListener('keydown', key); window.removeEventListener('resize', refit); document.body.classList.remove('tni-play'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
  function quit() { cleanup(); homeView(ctx); }
  document.addEventListener('keydown', key);
  window.addEventListener('resize', refit);
  ctx.mount({ destroy: cleanup });
  document.title = 'Exercices du manuel · Histoire CM2';
  draw();
}

// ───────────────────────── PDF prêt à imprimer (sans correction) ─────────────────────────
// L'aperçu publié sur claude.ai s'affiche dans un cadre protégé qui interdit l'impression : on le signale.
const framed = () => { try { return !!globalThis.__PROF && window.top !== window; } catch { return true; } };
const BLOCKED = '<b>L’impression est bloquée dans l’aperçu de claude.ai</b> (protection de l’aperçu). Sur votre site, ce bouton ouvre la fenêtre d’impression. Pour essayer avant de publier : dans le terminal de VS Code, <code>npm start</code>, puis ouvrez l’adresse affichée suivie de <code>#prof</code>.';
function printView(ctx, list, cfg, save) {
  const today = new Date().toLocaleDateString('fr-FR');
  const exHtml = (ex) => {
    const blocs = ex.blocs.map((b) => `${b.titre ? `<p class="xbt">${b.titre}</p>` : ''}<ol class="xql${b.mental ? ' mental' : ''}${b.items.length === 1 ? ' single' : ''}">${b.items.map((it) => `<li>${it.q}</li>`).join('')}</ol>`).join('');
    return `<article class="xex">
      <header class="xh"><span class="xn">${ex.n}</span><span class="xsf">${sfLabel(ex)}</span><span class="xch">${byId[chapOf(ex.n)]?.title ?? byId[chapOf(ex.n)]?.short ?? ''}</span></header>
      <p class="xcons">${ex.consigne}</p>
      <div class="xdocs n${ex.docs.length}">${docsHtml(ex)}</div>
      ${blocs}
      ${ex.aide ? `<div class="xaide"><b>${ex.aide.titre} :</b> ${ex.aide.texte}</div>` : ''}
      ${cfg.lines ? `<div class="xlines" aria-hidden="true">${'<span></span>'.repeat(5)}</div>` : ''}
    </article>`;
  };
  ctx.setView(`<div class="no-print pbar">
      <h1>Aperçu avant impression</h1>
      <p class="lead">${list.length} exercice${list.length > 1 ? 's' : ''} : ${list.map((e) => e.n).join(', ')}. Sans correction.</p>
      <div class="field"><span class="lab">Mise en page</span><div class="chips"><button type="button" class="chip" data-g="layout" data-v="suite">À la suite (sans couper un exercice)</button><button type="button" class="chip" data-g="layout" data-v="page">Un exercice par page</button></div></div>
      <label class="switch"><input type="checkbox" id="xlines" ${cfg.lines ? 'checked' : ''}> Lignes pour répondre sous chaque exercice</label>
      <div class="actions"><button class="btn big" id="xprint">🖨 Imprimer / Enregistrer en PDF</button><button class="btn ghost" id="xback">← Retour</button></div>
      <p class="vnote">Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF » comme imprimante pour obtenir le fichier.</p>
      <p class="xmsg" id="xmsg" role="alert"${framed() ? '' : ' hidden'}>${framed() ? BLOCKED : ''}</p>
    </div>
    <div class="xpaper ${cfg.layout === 'page' ? 'perpage' : ''}" id="xpaper">
      <header class="xtop"><span class="logo" aria-hidden="true"></span><div><b>Histoire CM2</b><span>Exercices du manuel</span></div><div class="xname">Prénom : ____________________ &nbsp; Date : ____________</div></header>
      ${list.map(exHtml).join('')}
      <p class="xfoot">Histoire CM2 · ${today}</p>
    </div>`, { title: 'Impression' });
  document.body.classList.add('printing');
  const re = () => printView(ctx, list, cfg, save);
  $$('[data-g="layout"]').forEach((b) => { b.setAttribute('aria-pressed', String(cfg.layout === b.dataset.v)); b.addEventListener('click', () => { cfg.layout = b.dataset.v; save(); re(); }); });
  $('#xlines').addEventListener('change', (e) => { cfg.lines = e.target.checked; save(); re(); });
  $('#xprint').addEventListener('click', () => {
    // Certains cadres (l'aperçu de claude.ai) ignorent window.print() sans rien dire : on le détecte et on l'explique.
    let fired = false;
    const on = () => { fired = true; };
    window.addEventListener('beforeprint', on, { once: true });
    try { window.print(); } catch { /* refusé */ }
    setTimeout(() => {
      window.removeEventListener('beforeprint', on);
      if (!fired) { const m = $('#xmsg'); if (m) { m.hidden = false; m.innerHTML = BLOCKED; } }
    }, 700);
  });
  $('#xback').addEventListener('click', () => { document.body.classList.remove('printing'); homeView(ctx); });
  ctx.mount({ destroy: () => document.body.classList.remove('printing') });
}
