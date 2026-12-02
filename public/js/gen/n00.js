// Notion 00 — 1789, une année sans pareille.
// Documents : caricature du tiers état, prise de la Bastille (Houël), cahier de doléances, « avant / après 1789 »,
// Déclaration des droits (texte et tableau), Serment du Jeu de paume (David).
import { createRng } from '../lib.js';
import { notionAll, danssModel } from './hist.js';

export const all = () => notionAll('00', createRng(1789));

/** Exemple guidé : la caricature, présentée avec la méthode DANSS (exemple de l'affiche « La méthode DANSS »). */
export const model = () => danssModel('d00-caricature', createRng(9), [
  '<b>D — Date</b> : je lis la légende → <b>1789</b>, l’année de la Révolution.',
  '<b>A — Auteur et S — Source</b> : la légende ne donne pas de nom : l’auteur est inconnu. <b>Je ne l’invente pas.</b>',
  '<b>N — Nature</b> : c’est une <b>caricature</b>, un dessin qui se moque pour dénoncer une injustice.',
  '<b>S — Sujet</b> : un paysan (le tiers état) porte sur son dos un noble et un membre du clergé : <b>le tiers état porte les ordres privilégiés</b>.',
]);
