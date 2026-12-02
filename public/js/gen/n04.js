// Notion 04 — généré sur le modèle des notions 00 à 02 : documents, frise, connaissances (gen/hist.js), exemple guidé DANSS.
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './hist.js';

export const all = () => notionAll('04', createRng(1804));

/** Exemple guidé : la caricature « L'Europe se partage la Chine » (carte 4 « Je présente et j'interroge le document »). */
export const model = () => danssModel('d04-chine', createRng(4), [
  '<b>D — Date</b> : <b>16 janvier 1898</b>. <b>A — Auteur</b> : <b>Henri Meyer</b>. <b>S — Source</b> : le journal <b>Le Petit Journal</b>.',
  '<b>N — Nature</b> : une <b>caricature</b> : un dessin qui exagère pour faire passer un message.',
  '<b>S — Sujet</b> : je décris — cinq personnages découpent un gâteau où est écrit « Chine » ; derrière, un Chinois lève les bras, furieux.',
  'J’interroge le document : quel message ? <b>Des puissances se partagent la Chine comme un gâteau</b>, sans demander l’avis des Chinois.',
]);
