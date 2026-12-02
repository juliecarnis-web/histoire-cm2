// Notion 07 — La Seconde Guerre mondiale et la construction européenne : documents, frise, connaissances, exemple guidé DANSS.
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './hist.js';

export const all = () => notionAll('07', createRng(1807));

/** Exemple guidé : l’affiche « À tous les Français » (carte 2 « Je distingue les choix en France »). */
export const model = () => danssModel('d07-appel', createRng(7), [
  '<b>D — Date</b> : <b>1940</b>. <b>A — Auteur</b> : le <b>général de Gaulle</b>, qui signe l’affiche.',
  '<b>N — Nature</b> : une <b>affiche</b>, publiée à <b>Londres</b> (quartier général, Carlton Gardens).',
  '<b>S — Sujet</b> : je lis — « La France a perdu une bataille ! Mais la France n’a pas perdu la guerre ! » De Gaulle appelle tous les Français à s’unir à lui dans l’action.',
  'J’explique : c’est un appel à la <b>Résistance</b>, dans l’esprit de l’appel du <b>18 juin 1940</b>, alors que le régime de Vichy choisit la collaboration.',
]);
