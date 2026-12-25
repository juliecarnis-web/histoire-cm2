// Ce que « Dans ma classe ! » doit savoir de CETTE appli (Histoire). Le reste est dans pont-prof.js, commun à toutes les applis.
import { NOTIONS } from './content/notions.js';
import * as store from './store.js';
import { DOCS } from './content/docs.js';
import { imgSrc } from './lib.js';
import { typo } from './prof.js';

const docById = Object.fromEntries(DOCS.map((d) => [d.id, d]));
const chapOf = (n) => `0${n[0]}`;
const sf = (coffre, e) => String(coffre.SF[e.sf] ?? e.sf);

export const APPLI = {
  id: 'histoire',
  store,
  /** [[numéro, titre], …] : public, tiré de content/notions.js. */
  chapitres: () => NOTIONS.filter((n) => n.ready).map((n) => [String(n.id), String(n.title)]),
  /** Liste des exercices du coffre ouvert. */
  exercices: (coffre) => coffre.EXERCICES.map((e) => ({ n: e.n, chapitre: chapOf(e.n), titre: sf(coffre, e) })),
  /** Un exercice complet ; docs[].src est remplacé par l'image elle-même dans pont-prof.js. */
  exercice(coffre, n) {
    const e = coffre.EXERCICES.find((x) => x.n === n);
    if (!e) return null;
    return {
      n: e.n, chapitre: chapOf(e.n), titre: sf(coffre, e),
      consigne: typo(e.consigne),
      docs: e.docs.map((d) => {
        const legende = String((d.app ? docById[d.app]?.legende : d.legende) ?? '');
        return { src: d.app ? imgSrc(d.app) : d.img, legende: typo(legende), alt: String((d.app && docById[d.app]?.alt) || legende) };
      }),
      blocs: e.blocs.map((b) => ({ titre: b.titre ? typo(b.titre) : '', mental: !!b.mental, items: b.items.map((it) => ({ q: typo(it.q), c: typo(it.c) })) })),
      aide: e.aide ? { titre: typo(e.aide.titre), texte: typo(e.aide.texte) } : null,
    };
  },
  /** Mise en page « En classe » vue de loin : le document à gauche, les questions en grand à droite.
   *  Ajoutée par pont-prof.js seulement dans « Dans ma classe ! » ; l'appli ouverte normalement n'a pas ces règles. */
  style: `
.in-pont .ftop { padding-top: .8vh; padding-bottom: .6vh; }
.in-pont .fctrl { padding: 6px 12px 10px; gap: 8px; }
.in-pont .fctrl .btn { min-height: 46px; padding-block: 4px; } .in-pont .fctrl [data-act="fs"] { display: none; }
@media (max-width: 1500px) { .in-pont .fctrl .btn { font-size: 1rem; padding-inline: 14px; } .in-pont .fctrl .btn.go { font-size: 1.1rem; min-width: 0; } }
.in-pont .fctrl .btn.go { font-size: 1.25rem; min-width: 10em; }
@supports selector(:has(a)) {
@media (min-width: 900px) and (min-height: 480px) and (min-aspect-ratio: 6/5) {
  .in-pont .fmain:has(.ftexte) { flex-direction: row; align-items: safe center; gap: 1.2vw; padding: .6vh 1.2vw; }
  .in-pont .fmain .ftexte { flex: 0 0 40%; width: 40%; min-width: 0; }
  .in-pont .fmain .ftexte:has(.texte:not(.image)) { flex-basis: 56%; width: 56%; }
  .in-pont .fmain:has(.ftexte) .fcards { flex: 1; min-width: 0; margin: 0; display: flex; flex-direction: column; gap: 1vh; }
  .in-pont .fmain .ftexte .texte.image.docs { padding: .5vh .5vw; }
  .in-pont .fmain .ftexte .texte.image.docs img, .in-pont .fmain .ftexte .texte.image img { max-height: calc(100vh - 330px); }
  .in-pont .fmain .ftexte .docs.two { grid-template-columns: 1fr; gap: 1vh; }
  .in-pont .fmain .ftexte .texte.image.docs.two img { max-height: calc((100vh - 470px) / 2); }
  .in-pont .fmain .ftexte figure.doc figcaption { font-size: max(16px, 1.9vh); line-height: 1.25; }
  .in-pont .fmain:has(.ftexte) .fcard.multi { width: 100%; padding: .6vh .8vw; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .5vh .8vw; align-content: center; }
  .in-pont .fmain:has(.ftexte) .fcard.multi > * { grid-column: 1 / -1; justify-self: center; } .in-pont .fmain:has(.ftexte) .fcard.multi > .lvl { grid-column: 1; align-self: center; } .in-pont .fmain:has(.ftexte) .fcard.multi > .lvl + * { grid-column: 2; }
  .in-pont .fmain:has(.ftexte) .fcard.multi .fchoices.stack { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: 100%; align-items: stretch; }
  .in-pont .fmain:has(.ftexte) .fcard .fchoices.stack span { font-size: calc(var(--z) * clamp(1.1rem, 1.9vw, 2.6rem)); }
  .in-pont .fmain:has(.ftexte) .fcard.multi .fq.qtext { font-size: calc(var(--z) * clamp(1.2rem, 2.1vw, 3rem)); }
} }`,
  /** Écrans ouverts directement sur une notion : l'adresse de l'appli, puis son bouton de lancement. */
  ouvrir: {
    apprendre: { adresse: (id) => `#apprendre?n=${id}`, bouton: '#go:not([disabled])' },
    classe: { adresse: (id) => `#classe?n=${id}`, bouton: '#launch:not([disabled])', prefs: ['classCfg'] },
  },
};
