// Agrandir les documents.
//  • Souris : une loupe ronde suit le pointeur sur le document (×2,5).
//  • Clic, toucher (TNI, tablette, téléphone) ou Entrée sur une image : le document s'ouvre en grand, en plein écran,
//    avec zoom (+ / −, molette, pincement à deux doigts), déplacement en faisant glisser, ↺ pour revenir, ✕ ou Échap pour fermer.
// Images concernées : documents (figure.doc img), vignettes de la leçon (.pt-thumb, .hdocs img), cartes de méthode (figure.slide img).

const SEL = 'figure.doc img, .pt-thumb, .hdocs img, figure.slide img';
const LOUPE = 2.5, SIZE = 230;
let lens = null, box = null, st = null;

const caption = (img) => img.closest('figure')?.querySelector('figcaption')?.textContent || img.closest('li')?.textContent?.trim() || img.alt || '';

// ───────────────── Loupe (souris) ─────────────────
function lensOn(img, e) {
  if (!img.matches('figure.doc img')) return; // la loupe seulement sur les documents en grand
  lens ??= Object.assign(document.body.appendChild(document.createElement('div')), { className: 'loupe' });
  lens.setAttribute('aria-hidden', 'true');
  const r = img.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  if (x < 0 || y < 0 || x > r.width || y > r.height) return lensOff();
  lens.style.cssText = `display:block;width:${SIZE}px;height:${SIZE}px;left:${e.clientX - SIZE / 2}px;top:${e.clientY - SIZE / 2}px;`
    + `background-image:url("${img.currentSrc || img.src}");background-size:${r.width * LOUPE}px ${r.height * LOUPE}px;`
    + `background-position:${-(x * LOUPE - SIZE / 2)}px ${-(y * LOUPE - SIZE / 2)}px;`;
}
const lensOff = () => { if (lens) lens.style.display = 'none'; };

// ───────────────── Plein écran (clic, toucher, clavier) ─────────────────
export function openZoom(img) {
  lensOff();
  closeZoom();
  const back = document.activeElement;
  box = document.createElement('div');
  box.className = 'zoomer';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Document agrandi');
  box.innerHTML = `<div class="zstage"><img alt=""></div>
    <p class="zcap"></p>
    <div class="zbar" role="toolbar" aria-label="Zoom">
      <button type="button" class="btn ghost" data-z="-" aria-label="Rétrécir">−</button>
      <button type="button" class="btn ghost" data-z="0" aria-label="Taille de départ">↺</button>
      <button type="button" class="btn ghost" data-z="+" aria-label="Agrandir">+</button>
      <button type="button" class="btn go" data-z="x" aria-label="Fermer (Échap)">✕ Fermer</button>
    </div>`;
  const big = box.querySelector('img');
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  box.querySelector('.zcap').textContent = caption(img);
  document.body.appendChild(box);
  st = { s: 1, x: 0, y: 0, back, pts: new Map(), last: null, pinch: null };
  paint();
  box.querySelector('[data-z="x"]').focus();

  box.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => {
    const z = b.dataset.z;
    if (z === 'x') return closeZoom();
    if (z === '0') Object.assign(st, { s: 1, x: 0, y: 0 });
    else st.s = clamp(st.s * (z === '+' ? 1.4 : 1 / 1.4));
    paint();
  }));
  const stage = box.querySelector('.zstage');
  stage.addEventListener('wheel', (e) => { e.preventDefault(); st.s = clamp(st.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15)); paint(); }, { passive: false });
  stage.addEventListener('dblclick', () => { st.s = st.s > 1.2 ? 1 : 2.5; if (st.s === 1) st.x = st.y = 0; paint(); });
  stage.addEventListener('pointerdown', (e) => { stage.setPointerCapture(e.pointerId); st.pts.set(e.pointerId, [e.clientX, e.clientY]); st.last = [e.clientX, e.clientY]; st.pinch = null; });
  stage.addEventListener('pointermove', (e) => {
    if (!st.pts.has(e.pointerId)) return;
    st.pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (st.pts.size === 2) { // pincement
      const [a, b] = [...st.pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (st.pinch) st.s = clamp(st.s * (d / st.pinch));
      st.pinch = d;
    } else if (st.last) { st.x += e.clientX - st.last[0]; st.y += e.clientY - st.last[1]; }
    st.last = [e.clientX, e.clientY];
    paint();
  });
  const up = (e) => { st.pts.delete(e.pointerId); st.pinch = null; st.last = null; };
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
  // clic sur le fond (hors image et hors barre) : fermer
  box.addEventListener('click', (e) => { if (e.target === box) closeZoom(); });
}
const clamp = (s) => Math.min(6, Math.max(1, s));
function paint() {
  if (!box) return;
  if (st.s === 1) { st.x = 0; st.y = 0; }
  box.querySelector('.zstage img').style.transform = `translate(${st.x}px, ${st.y}px) scale(${st.s})`;
  box.classList.toggle('zoomed', st.s > 1);
}
export function closeZoom() {
  if (!box) return;
  box.remove();
  box = null;
  st?.back?.focus?.({ preventScroll: true });
}
export const zoomOpen = () => !!box;

// ───────────────── Branchement (délégation : marche pour tous les écrans, même redessinés) ─────────────────
export function initZoom() {
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || box) return lensOff();
    const img = e.target.closest?.(SEL);
    if (img) lensOn(img, e); else lensOff();
  }, { passive: true });
  document.addEventListener('scroll', lensOff, { passive: true, capture: true });
  document.addEventListener('click', (e) => {
    const img = e.target.closest?.(SEL);
    if (img && !box) { e.preventDefault(); openZoom(img); }
  });
  // Clavier : rendre les images atteignables (Tab) et ouvrables (Entrée / Espace).
  new MutationObserver(() => {
    document.querySelectorAll(SEL).forEach((img) => {
      if (img.hasAttribute('tabindex')) return;
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', `Agrandir : ${img.alt || 'document'}`);
    });
  }).observe(document.body, { childList: true, subtree: true });
  // En phase de capture, avant les raccourcis du mode En classe (Espace, Échap…).
  window.addEventListener('keydown', (e) => {
    if (box) {
      if (e.key === 'Escape') { e.preventDefault(); closeZoom(); }
      else if (e.key === '+' || e.key === '=') { st.s = clamp(st.s * 1.4); paint(); }
      else if (e.key === '-') { st.s = clamp(st.s / 1.4); paint(); }
      else if (e.key === 'Tab') return; // la barre reste utilisable au clavier
      else if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('.zoomer button')) return;
      e.stopImmediatePropagation();
      if (e.key === ' ' || e.key.startsWith('Arrow')) e.preventDefault();
      return;
    }
    const img = e.target.closest?.(SEL);
    if (img && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopImmediatePropagation(); openZoom(img); }
  }, true);
}
