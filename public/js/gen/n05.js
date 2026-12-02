// Notion 05 — La Première Guerre mondiale : documents, frise, connaissances (gen/hist.js), exemple guidé DANSS.
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './hist.js';

export const all = () => notionAll('05', createRng(1805));

/** Exemple guidé : « Le Départ des poilus, août 1914 » (carte 4 « Je présente un document »). */
export const model = () => danssModel('d05-depart', createRng(5), [
  '<b>D — Date</b> : le tableau est peint en <b>1926</b> ; il représente un événement d’<b>août 1914</b>. <b>A — Auteur</b> : <b>Albert Herter</b> (sa signature est en bas à droite).',
  '<b>N — Nature</b> : une <b>peinture</b>, réalisée douze ans après l’événement : ce n’est pas une photographie.',
  '<b>S — Sujet</b> : je décris — devant un train, des soldats mobilisés disent au revoir à leurs familles ; au centre, un soldat lève les bras, un fusil orné de fleurs à la main.',
  'Ce que le document nous apprend : en <b>août 1914</b>, la <b>mobilisation</b> sépare les soldats de leurs familles ; ils partent au front.',
]);
