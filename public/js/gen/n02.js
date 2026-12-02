// Notion 02 — La révolution industrielle.
// Documents : le Laminoir (Menzel), la Gare Saint-Lazare (Monet), l'exode rural en Belgique,
// la pauvreté dans les villes (Girardet), la grève au Creusot (Adler).
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './hist.js';

export const all = () => notionAll('02', createRng(1837));

/** Exemple guidé : l'usine de Menzel, présentée avec la méthode DANSS (carte « Je présente un document »). */
export const model = () => danssModel('d02-menzel', createRng(2), [
  '<b>D — Date</b> : <b>1875</b>, au XIXᵉ siècle. <b>A — Auteur</b> : le peintre <b>Adolph Menzel</b> (sa signature est en bas à gauche).',
  '<b>N — Nature</b> : une <b>peinture</b> (huile sur toile). <b>S — Source</b> : je lis la légende.',
  '<b>S — Sujet</b> : devant une image d’usine, je repère les machines, les ouvriers et leurs gestes : des ouvriers déplacent un bloc de métal brûlant.',
  'Je relie à la leçon : c’est l’<b>industrialisation</b>. Je distingue ce que je vois de ce que je sais (le charbon fait fonctionner les machines).',
]);
