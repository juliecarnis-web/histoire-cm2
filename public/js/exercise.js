// Composant « un exercice » : texte support, question, réponse (choix, clic dans le texte, ordre), retour ciblé, méthode, chrono.
import { check } from './gen/index.js';
import { solutionHtml, letter } from './ui.js';
import { esc } from './lib.js';
import { parasHtml, STARS } from './gen/ecrit.js';

/** Texte aux mots (ou phrases) cliquables (type « pick »). */
export function pickHtml(ex, { buttons = true, show = null } = {}) {
  const P = ex.pick;
  const body = P.toks.map((t, k) => {
    const sp = k && t.sp ? ' ' : '';
    let w = esc(t.w).replace(/'/g, '’');
    if (P.mode === 'preuve') {
      if (P.boldAt && P.boldAt.s === k) w = `${esc(t.w.slice(0, P.boldAt.a))}<b>${esc(t.w.slice(P.boldAt.a, P.boldAt.b))}</b>${esc(t.w.slice(P.boldAt.b))}`.replace(/'/g, '’');
      const num = `<span class="pn" aria-hidden="true">${k + 1}</span>`;
      if (show) return `${sp}<span class="tok sent${show.has(k) ? ' good' : ''}">${num}${w}</span>`;
      return buttons ? `${sp}<button type="button" class="tok sent" data-k="${k}" aria-pressed="false" aria-label="Phrase ${k + 1}">${num}${w}</button>` : `${sp}<span class="ph">${num}${w}</span>`;
    }
    if (!t.word) return `${sp}<span class="punct${t.sp ? ' ps' : ''}">${w}</span>`;
    const glue = (k && !t.sp && P.toks[k - 1].word ? ' glue' : '') + (/['’]$/.test(t.w) ? ' elid' : '');
    if (show) return `${sp}<span class="tok${glue}${show.has(k) ? ' good' : ''}">${w}</span>`;
    return buttons ? `${sp}<button type="button" class="tok${glue}" data-k="${k}" aria-pressed="false">${w}</button>` : `${sp}<span class="${glue.trim()}">${w}</span>`;
  }).join('');
  return P.mode === 'preuve' ? `<div class="texte toks">${body}</div>` : `<div class="texte toks words">${body}</div>`;
}

/** Les lettres à cliquer dans l'ordre (type « order »). */
const orderHtml = (ex) => `<div class="order" role="group" aria-label="Passages à remettre dans l'ordre">
  <div class="oslots" aria-live="polite">${ex.order.map((_, i) => `<span class="oslot" data-i="${i}"><small>${i + 1}</small><b></b></span>`).join('<span class="oarrow" aria-hidden="true">→</span>')}</div>
  <div class="ochoices">${ex.items.map((L) => `<button type="button" class="choice olet" data-l="${L}" aria-pressed="false"><span class="sr-only">Passage </span>${L}</button>`).join('')}
  <button type="button" class="btn ghost small" data-undo>↶ Effacer</button></div>
  <div class="ex-form"><button type="button" class="btn big" data-validate>Valider</button></div></div>`;

/**
 * opts : { attempts = 1, timeLimit = 0 (s), hintBtn = false, nextLabel = 'Suivant →', onDone(result) }
 * result : { ok, tries, ms, timedOut, response }
 * Retourne { destroy() }.
 */
export function mountExercise(root, ex, opts = {}) {
  const { attempts = 1, hintBtn = false, nextLabel = 'Suivant →', onDone = () => {} } = opts;
  const ecrit = ex.kind === 'ecrit';
  const timeLimit = ecrit ? 0 : opts.timeLimit || 0; // pas de chrono pour une tâche d'écriture
  const t0 = Date.now();
  let tries = 0, finished = false, timer = null, keyHandler = null, lastResponse = null, result = null;
  const selected = new Set();
  let seq = [];

  const body = (() => {
    if (ex.kind === 'pick') return `${pickHtml(ex)}<div class="ex-form" style="margin-top:8px"><button type="button" class="btn big" data-validate>Valider</button><span class="vnote">${ex.pick.mode === 'preuve' ? 'Clique sur une phrase, puis valide.' : 'Clique sur les mots, puis valide. Reclique sur un mot pour l\'enlever.'}</span></div>`;
    if (ex.kind === 'order') return orderHtml(ex);
    if (ecrit) return `<div class="ecrit">
      <p class="ec-goal">${ex.goal}</p>
      <p class="ec-cahier">Écris ta réponse dans ton cahier. Quand tu as fini, compare-la avec la réponse type.</p>
      <div class="ex-form"><button type="button" class="btn ghost small" data-aide aria-expanded="false">💡 La méthode et des mots pour t’aider</button></div>
      <div class="ec-aide" hidden>${ex.aideHtml}</div>
      <div class="ex-form"><button type="button" class="btn big" data-reveal>J’ai fini : voir la réponse type</button></div>
      <div class="ec-rep" hidden><h3>La réponse type</h3>${parasHtml(ex.task, 3, ex.level)}
        <p class="ec-ask">Compare avec ta réponse. Combien d’étoiles te donnes-tu ?</p>
        <div class="choices stack ec-stars" role="group" aria-label="Mes étoiles">${STARS.map(([n, t]) => `<button type="button" class="choice" data-star="${n}" aria-pressed="false"><span class="st" aria-label="${n} étoile${n > 1 ? 's' : ''}">${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span></span><span>${t}</span></button>`).join('')}</div></div></div>`;
    const letters = !ex.noLetters && ex.choices.length > 2;
    const items = ex.choices.map((c, i) => `<button type="button" class="choice" data-i="${i}" aria-pressed="false">${letters ? `<span class="lt" aria-hidden="true">${letter(i)}</span>` : ''}<span>${c}</span></button>`).join('');
    return `<div class="choices${ex.concept || ex.stack ? ' stack' : ''}${ex.imgChoices ? ' imgs' : ''}" role="group" aria-label="Réponses possibles">${items}</div>`;
  })();

  root.innerHTML = `<div class="ex${ex.texte || ex.kind === 'pick' ? ' with-text' : ''}">
    <p class="ex-instr">${ex.instr}</p>
    ${ex.texte && !(ex.kind === 'pick' && ex.textInPick) ? ex.texte : ''}
    ${ex.src ? `<p class="src">${ex.src}</p>` : ''}
    ${ex.q ? `<div class="ex-q${ex.concept ? ' concept' : ''} qline">${ex.q}</div>` : ''}
    ${timeLimit ? `<div class="timer" aria-hidden="true"><i></i></div><p class="timer-txt" aria-live="off"></p>` : ''}
    ${body}
    <div class="ex-fb" aria-live="polite"></div>
    <div class="ex-sol"></div>
    <div class="ex-actions"></div></div>`;

  const q = (s) => root.querySelector(s);
  root.querySelector('.ex').__ex = ex; // accessible aux tests automatiques
  const fb = q('.ex-fb'), sol = q('.ex-sol'), actions = q('.ex-actions');
  const setFb = (cls, html) => { fb.innerHTML = html ? `<div class="fb ${cls}">${html}</div>` : ''; };

  if (hintBtn && ex.hint && !ecrit) {
    actions.innerHTML = '<button type="button" class="btn ghost small" data-hint>💡 Un coup de pouce</button>';
    q('[data-hint]').addEventListener('click', (e) => {
      setFb('info', `<strong class="v">Un coup de pouce</strong>${ex.hint}`);
      e.currentTarget.disabled = true;
    });
  }

  // ─── chrono ───
  if (timeLimit) {
    const bar = q('.timer'), fill = q('.timer i'), txt = q('.timer-txt');
    const end = t0 + timeLimit * 1000;
    const tick = () => {
      const left = Math.max(0, end - Date.now());
      fill.style.width = `${(left / (timeLimit * 1000)) * 100}%`;
      txt.textContent = `${Math.ceil(left / 1000)} s`;
      bar.classList.toggle('low', left < 3000);
      if (left <= 0) finish(false, true);
    };
    timer = setInterval(tick, 100);
    tick();
  }

  function lock() {
    root.querySelectorAll('button.choice, button.tok, [data-validate], [data-undo]').forEach((el) => { el.disabled = true; });
    root.querySelector('[data-hint]')?.setAttribute('disabled', '');
  }

  function finish(ok, timedOut = false, msg = null, stars = 0) {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    lock();
    markChoices();
    if (ecrit) {
      const words = { 3: 'Excellent ! Ta réponse est complète.', 2: 'Bien ! Pour aller plus loin, ajoute les idées du paragraphe suivant de la réponse type.', 1: 'Relis la réponse type et la méthode, puis réécris ta réponse en t’aidant des mots proposés.' };
      setFb(stars >= 2 ? 'ok' : 'info', `<strong class="v">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</strong>${words[stars]}`);
      actions.innerHTML = `<button type="button" class="btn big" data-next>${nextLabel}</button>`;
      q('[data-next]').addEventListener('click', go);
      q('[data-next]').focus({ preventScroll: true });
      result = { ok, stars, tries: 1, ms: Date.now() - t0, timedOut: false, response: stars };
      return;
    }
    const why = ex.concept ? `<div class="why"><b>À retenir :</b> ${ex.why}</div>` : '';
    if (ok) setFb('ok', `<strong class="v">Bravo !</strong>Bonne réponse.${why}`);
    else setFb('ko', `<strong class="v">${timedOut ? 'Temps écoulé' : 'Pas tout à fait'}</strong>${msg ? msg + '<br>' : ''}La bonne réponse est <span class="ans">${ex.answerHtml}</span>${why}`);
    sol.innerHTML = ex.concept ? '' : ok
      ? '<div class="ex-actions"><button type="button" class="btn ghost small" data-show>Voir la méthode</button></div>'
      : solutionHtml(ex, { title: 'Voici la méthode' });
    sol.querySelector('[data-show]')?.addEventListener('click', () => { sol.innerHTML = solutionHtml(ex); });
    actions.innerHTML = `<button type="button" class="btn big" data-next>${nextLabel}</button>`;
    const next = q('[data-next]');
    next.addEventListener('click', go);
    next.focus({ preventScroll: true });
    setTimeout(() => {
      keyHandler = (e) => { if (e.key === 'Enter' && !e.repeat && document.activeElement?.tagName !== 'BUTTON') { e.preventDefault(); go(); } };
      document.addEventListener('keydown', keyHandler);
    }, 0);
    result = { ok, tries: Math.max(tries, 1), ms: Date.now() - t0, timedOut, response: lastResponse };
  }
  function go() { destroy(); onDone(result); }

  function markChoices() {
    if (ecrit) { root.querySelectorAll('[data-star]').forEach((b) => { if (selected.has(Number(b.dataset.star))) b.classList.add('chosen'); }); return; }
    if (ex.kind === 'order') {
      root.querySelectorAll('.oslot').forEach((sl, i) => {
        const b = sl.querySelector('b');
        const okHere = seq[i] === ex.order[i];
        sl.classList.add(okHere ? 'good' : 'bad');
        if (!okHere) b.innerHTML = `${seq[i] ? `<s>${seq[i]}</s> ` : ''}${ex.order[i]}`;
      });
      return;
    }
    if (ex.kind === 'pick') {
      root.querySelectorAll('button.tok').forEach((b) => {
        const k = Number(b.dataset.k), chosen = selected.has(k), good = ex.pick.correct.includes(k) || (chosen && (ex.pick.optional || []).includes(k));
        b.setAttribute('aria-pressed', 'false');
        if (good && chosen) b.classList.add('good'); else if (good) b.classList.add('miss'); else if (chosen) b.classList.add('bad');
      });
      return;
    }
    root.querySelectorAll('button.choice').forEach((b) => {
      const i = Number(b.dataset.i), good = ex.correct.includes(i), chosen = selected.has(i);
      b.setAttribute('aria-pressed', 'false');
      if (good) b.classList.add('good'); else if (chosen) b.classList.add('bad');
    });
  }

  function submit(response) {
    lastResponse = response;
    const res = check(ex, response);
    if (!res.valid) { setFb('info', res.msg); return; }
    tries++;
    if (ecrit) return finish(res.ok, false, null, res.stars);
    if (res.ok) return finish(true);
    if (tries < attempts) {
      setFb('ko', `<strong class="v">Pas tout à fait, essaie encore !</strong>${res.msg || 'Relis bien le texte et la question.'}`);
      if (ex.kind === 'choice') root.querySelectorAll('button.choice').forEach((b) => { if (selected.has(Number(b.dataset.i))) { b.disabled = true; b.classList.add('bad'); } });
      if (ex.kind === 'pick') root.querySelectorAll('button.tok').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      if (ex.kind === 'order') { seq = []; paintOrder(); }
      selected.clear();
      return;
    }
    finish(false, false, res.msg);
  }

  function paintOrder() {
    root.querySelectorAll('.oslot').forEach((sl, i) => { sl.querySelector('b').textContent = seq[i] || ''; sl.classList.toggle('on', !!seq[i]); });
    root.querySelectorAll('button.olet').forEach((b) => { const used = seq.includes(b.dataset.l); b.setAttribute('aria-pressed', String(used)); b.disabled = used; });
  }

  if (ecrit) {
    q('[data-aide]').addEventListener('click', (e) => { const box = q('.ec-aide'); box.hidden = !box.hidden; e.currentTarget.setAttribute('aria-expanded', String(!box.hidden)); });
    q('[data-reveal]').addEventListener('click', (e) => { q('.ec-rep').hidden = false; e.currentTarget.closest('.ex-form').remove(); q('[data-star]').focus({ preventScroll: false }); });
    root.querySelectorAll('[data-star]').forEach((b) => b.addEventListener('click', () => { const n = Number(b.dataset.star); selected.add(n); b.setAttribute('aria-pressed', 'true'); submit(n); }));
  } else if (ex.kind === 'pick') {
    root.querySelectorAll('button.tok').forEach((b) => b.addEventListener('click', () => {
      const k = Number(b.dataset.k);
      if (ex.pick.mode === 'preuve') { // une seule phrase à la fois
        root.querySelectorAll('button.tok').forEach((o) => o.setAttribute('aria-pressed', 'false'));
        const had = selected.has(k); selected.clear(); if (!had) selected.add(k);
      } else selected.has(k) ? selected.delete(k) : selected.add(k);
      b.setAttribute('aria-pressed', String(selected.has(k)));
    }));
    q('[data-validate]').addEventListener('click', () => submit([...selected]));
  } else if (ex.kind === 'order') {
    root.querySelectorAll('button.olet').forEach((b) => b.addEventListener('click', () => { if (seq.length < ex.order.length && !seq.includes(b.dataset.l)) { seq.push(b.dataset.l); paintOrder(); } }));
    q('[data-undo]').addEventListener('click', () => { seq.pop(); paintOrder(); });
    q('[data-validate]').addEventListener('click', () => submit([...seq]));
  } else {
    root.querySelectorAll('button.choice').forEach((b) => b.addEventListener('click', () => { selected.add(Number(b.dataset.i)); submit(Number(b.dataset.i)); }));
  }

  function destroy() {
    clearInterval(timer);
    if (keyHandler) document.removeEventListener('keydown', keyHandler);
  }
  return { destroy };
}
