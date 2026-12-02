// Notion 03 — généré sur le modèle des notions 00 à 02 : documents, frise, connaissances (gen/hist.js), exemple guidé DANSS.
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './hist.js';

export const all = () => notionAll('03', createRng(1803));

/** Exemple guidé : l'affiche de l'Exposition universelle de 1889 (carte 4 « Je présente un document »). */
export const model = () => danssModel('d03-affiche', createRng(3), [
  '<b>D — Date</b> : <b>1889</b>, à la fin du XIXᵉ siècle, pendant la Belle Époque. <b>A — Auteur</b> : la légende nomme la compagnie des Chemins de fer Paris-Lyon-Méditerranée, pas le dessinateur : <b>je ne l’invente pas</b>.',
  '<b>N — Nature</b> : une <b>affiche</b>, faite pour être vue de tous. <b>S — Source</b> : je lis la légende.',
  '<b>S — Sujet</b> : je décris ce que je vois — la tour Eiffel, les palais de l’Exposition, « 25 % de réduction » sur les billets de train : elle <b>annonce l’Exposition universelle de Paris</b>.',
  'Je relie à la leçon : l’affiche veut attirer des visiteurs ; elle montre les <b>progrès techniques</b> de la Belle Époque (la tour Eiffel, le chemin de fer).',
]);
