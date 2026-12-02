// Notion 01 — La Première République et Napoléon.
// Documents : Louis XVI face aux émeutiers (gravure), trois journées de 1792, le Sacre (David),
// décret des suspects (1793), portraits de Robespierre et de Danton, page de titre du Code civil (1804).
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './hist.js';

export const all = () => notionAll('01', createRng(1792));

/** Exemple guidé : le Sacre de Napoléon, présenté avec la méthode DANSS (carte « Je présente un document »). */
export const model = () => danssModel('d01-sacre', createRng(4), [
  '<b>D — Date</b> : la légende indique <b>1805-1807</b>. Attention : c’est la date du tableau ; le sacre a eu lieu le <b>2 décembre 1804</b>.',
  '<b>A — Auteur</b> : <b>Jacques-Louis David</b>, le peintre. <b>N — Nature</b> : une <b>peinture</b> (huile sur toile).',
  '<b>S — Source</b> : je lis la légende. <b>S — Sujet</b> : je décris ce que je vois — Napoléon, debout, tient une couronne au-dessus de Joséphine, agenouillée.',
  'Je relie à la leçon : <b>le sacre de Napoléon, le 2 décembre 1804</b>. « Ce document est une peinture… Il a été réalisé par… en… Il représente… »',
]);
