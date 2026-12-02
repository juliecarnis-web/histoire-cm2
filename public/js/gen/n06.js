// Notion 06 — La crise des années 1930 et la montée des dictatures : documents, frise, connaissances, exemple guidé DANSS.
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './hist.js';

export const all = () => notionAll('06', createRng(1806));

/** Exemple guidé : « Hitler passant ses troupes en revue », 1935 (carte 4 « J’explique et je justifie »). */
export const model = () => danssModel('d06-revue', createRng(6), [
  '<b>D — Date</b> : <b>1935</b>. <b>A — Auteur</b> : la légende ne le donne pas : <b>je ne l’invente pas</b>.',
  '<b>N — Nature</b> : une <b>photographie</b>.',
  '<b>S — Sujet</b> : je décris — Hitler, debout dans une voiture, tend le bras devant des troupes en uniforme ; drapeaux et brassards portent la croix gammée.',
  'J’explique : le régime nazi est une <b>dictature</b> qui met en scène la puissance de son chef ; défilés et drapeaux servent la <b>propagande</b>.',
]);
