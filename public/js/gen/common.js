// Outils communs aux générateurs.
import { shuffle } from '../lib.js';

/** Choix mélangés : { choices, correct }. */
export function mix(rng, good, bad) {
  const choices = shuffle(rng, [good, ...bad]);
  return { choices, correct: [choices.indexOf(good)] };
}

export const quote = (s) => `« ${String(s).replace(/'/g, '’')} »`;
