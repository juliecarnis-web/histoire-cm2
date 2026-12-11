// Tests de la banque de QCM (mode Réviser et mode QCM au TNI) : node tests/qcm.mjs (inclus dans npm test).
// 1. Taille : 40 questions par chapitre, au moins un tiers de vocabulaire (type 'v').
// 2. Format : 4 propositions distinctes (casse, espaces, ponctuation, apostrophes ignorées), une seule bonne réponse, explication.
// 3. Bonne réponse jamais trahie par sa longueur : au plus 10 % plus longue que la plus longue des mauvaises ;
//    dans toute la banque, la bonne réponse n'est la plus longue que dans 30 % des questions au plus.
// 4. Doublons : aucune question identique ou presque (mêmes mots dans l'énoncé), dans toute la banque.
// 5. Typographie française, longueurs (énoncé <= 45 mots, proposition <= 18 mots).
// 6. Couverture : chaque mot-clé de la leçon (dates, événements, personnages, vocabulaire) est testé par au moins une question
//    (dans l'énoncé ou la bonne réponse) ; aucune question ne s'appuie sur un nom absent de la leçon.
// 7. Rotation : les questions jamais vues ou vues il y a le plus longtemps passent d'abord ; l'ordre change d'une série à l'autre.
import { QCM, buildConceptSet } from '../public/js/content/qcm.js';
import { createRng } from '../public/js/lib.js';

let failures = 0, total = 0;
const ok = (cond, where, msg) => { total++; if (!cond) { failures++; if (failures < 80) console.error(`✗ ${where} — ${msg}`); } };
const flat = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/[  ]/g, ' ');
const norm = (s) => flat(s).replace(/[^a-z0-9]/g, '');
const words = (s) => String(s).trim().split(/\s+/).length;
const all = Object.entries(QCM).flatMap(([id, qs]) => qs.map((q, i) => ({ id, i, code: `H${id}-${i + 1}`, q })));

// 1-3, 5
let longest = 0;
for (const [id, qs] of Object.entries(QCM)) {
  ok(qs.length === 40, id, `${qs.length} questions au lieu de 40`);
  const voc = qs.filter((q) => q[4] === 'v').length;
  ok(voc * 3 >= qs.length, id, `${voc} questions de vocabulaire, moins d’un tiers`);
  qs.forEach((q, i) => {
    const where = `H${id}-${i + 1}`, [s, good, bad, why, type] = q;
    ok(Array.isArray(bad) && bad.length === 3, where, 'il faut 3 mauvaises réponses');
    ok(new Set([good, ...bad].map(norm)).size === 4, where, 'propositions identiques');
    ok(why && why.trim().length > 10, where, 'explication vide');
    ok(['', 'v', 'e'].includes(type), where, `type inconnu « ${type} »`);
    const L = good.length, M = Math.max(...bad.map((b) => b.length));
    ok(L <= M * 1.1, where, `bonne réponse trop longue (${L} contre ${M})`);
    if (L > M) longest++;
    ok(words(s) <= 45, where, 'énoncé de plus de 45 mots');
    for (const o of [good, ...bad]) ok(words(o) <= 18, where, `proposition de plus de 18 mots : ${o}`);
    for (const t of [s, good, ...bad, why]) {
      ok(!t.includes("'"), where, `apostrophe droite : ${t}`);
      ok(!/ [?!:;]/.test(t) && !/[^\s  \d][?!;]/.test(t), where, `espace insécable manquante avant ? ! : ; : ${t}`);
      ok(!/«(?! )|(?<! )»/.test(t), where, `espace insécable manquante dans les guillemets : ${t}`);
    }
    ok(/^[A-ZÀÂÉÈÊÎÔÙÛÇŒ«0-9]/.test(s) && /[?.]$/.test(s), where, 'l’énoncé commence par une majuscule et finit par ? ou .');
    ok(/^[A-ZÀÂÉÈÊÎÔÙÛÇŒ«0-9]/.test(why) && /[.!»)]$/.test(why), where, 'l’explication commence par une majuscule et finit par un point');
  });
}
ok(longest / all.length <= 0.3, 'banque', `la bonne réponse est la plus longue dans ${longest} questions sur ${all.length}`);

// 4. Doublons
const toks = (s) => new Set(flat(s).replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter((w) => w.length > 2));
for (let a = 0; a < all.length; a++) {
  for (let b = a + 1; b < all.length; b++) {
    const A = all[a], B = all[b], x = toks(A.q[0]), y = toks(B.q[0]);
    const inter = [...x].filter((w) => y.has(w)).length, jac = inter / (x.size + y.size - inter);
    ok(norm(A.q[0]) !== norm(B.q[0]), `${A.code} / ${B.code}`, 'même énoncé');
    ok(jac < 0.8, `${A.code} / ${B.code}`, `énoncés presque identiques (${jac.toFixed(2)})`);
    ok(!(jac >= 0.5 && norm(A.q[1]) === norm(B.q[1])), `${A.code} / ${B.code}`, 'même question, même réponse');
  }
}

// 6. Couverture des mots-clés de la leçon (énoncé ou bonne réponse d'au moins une question du chapitre)
const KEYS = {
  '00': ['Ancien Regime', 'trois ordres', 'tiers etat', 'monarchie absolue', 'Etats generaux', '5 mai', 'Jeu de paume', 'Assemblee nationale', '14 juillet', 'Bastille', '4 aout', 'privilege', '26 aout', 'Declaration des droits', '5 et 6 octobre', 'marche des femmes', 'Revolution', 'citoyen', 'cahier de doleances', 'Louis XVI', 'Robespierre', 'Olympe de Gouges', 'La Fayette'],
  '01': ['10 aout 1792', 'Tuileries', '20 septembre 1792', 'Valmy', 'Premiere Republique', 'republique', 'Convention', '21 janvier 1793', 'Terreur', '1793-1794', '9 novembre 1799', "coup d'etat", 'Consulat', 'Code civil', '2 decembre 1804', 'sacre', 'Empire', '1815', 'Waterloo', 'emigre', 'suspect', 'Robespierre', 'Joséphine', 'Premier consul'],
  '02': ['industrialisation', '1780', 'Angleterre', '1830', 'charbon', 'machine a vapeur', 'James Watt', 'Stephenson', 'chemin de fer', '1837', 'Saint-Germain', 'exode rural', 'urbanisation', '1850-1880', 'acier, l\'electricite et la chimie', 'societe de masse', 'ouvrier', 'bourgeoisie', 'usine', 'greve', 'progres technique', 'Zola', 'Schneider', 'textile'],
  '03': ['4 septembre 1870', 'Troisieme Republique', 'Marianne', 'Marseillaise', 'Liberte, Egalite, Fraternite', 'Jules Ferry', '1881', 'gratuit', '1882', 'obligatoire', 'laique', 'Belle Epoque', 'Vers 1880', '1889', 'tour Eiffel', '1900', 'Exposition universelle', '1914', 'droit de vote', 'progres technique', 'symbole', 'Gambetta', 'Louise Michel', 'Marie Curie'],
  '04': ['colonie', 'metropole', 'empire colonial', 'colonisation', 'population colonisee', '1870-1914', 'conference de Berlin', '1884-1885', 'matiere', 'mission civilisatrice', 'travail force', 'resistance', 'exploitation', 'Samory Toure', 'Cecil Rhodes', 'Jules Ferry', 'Livingstone', 'Rani Lakshmibai', '1492', 'XVIIᵉ et XVIIIᵉ', 'Afrique et l\'Asie', 'coton', 'marche'],
  '05': ['28 juin 1914', 'Sarajevo', '28 juillet 1914', '3 aout 1914', 'mobilis', 'front', 'arriere', 'tranchee', 'Poilu', 'fin de 1914', 'Verdun', '1916', 'effort de guerre', 'guerre totale', 'colonies', 'mondiale', '1915', 'genocide', 'Armeniens', '11 novembre 1918', 'armistice', 'monument aux morts'],
  '06': ['1922', 'Mussolini', 'fascisme', '1929', 'krach', 'crise economique', '1931-1932', 'chomeur', '1933', 'Hitler', 'nazisme', 'dictature', 'democratie', 'totalitarisme', 'propagande', 'Staline', 'antisemit', 'Nuremberg', '1936', 'Front populaire', 'Leon Blum', 'conges payes', 'guerre civile espagnole', '1er septembre 1939', 'Pologne'],
  '07': ['Pologne', '18 juin', 'de Gaulle', '22 juin', 'armistice', 'occupation', 'regime de Vichy', 'Petain', 'collaboration', 'Resistance', 'France libre', 'deportation', '1942', 'Shoah', 'Justes', '6 juin 1944', 'debarquement', 'Liberation', '8 mai 1945', '2 septembre 1945', 'Japon', 'Axe', 'Allies', 'CECA', 'CEE', 'traites de Rome', 'Churchill', 'Roosevelt', 'Adenauer', 'Schuman'],
};
for (const [id, keys] of Object.entries(KEYS)) {
  const hay = QCM[id].map((q) => flat(`${q[0]} ${q[1]}`)).join(' | ');
  for (const k of keys) ok(hay.includes(flat(k)), `${id} couverture`, `mot-clé de la leçon jamais testé : ${k}`);
}
const HORS_LECON = ['François-Ferdinand', 'Guernica', 'Goulag'];
for (const { code, q } of all) for (const n of HORS_LECON) ok(!flat(`${q[0]} ${q[1]}`).includes(flat(n)), code, `nom absent de la leçon : ${n}`);

// 7. Rotation : 4 séries de 10 questions d'une notion de 40 → les 40 questions, chacune une fois ; l'ordre change selon le tirage.
{
  const seen = {}; const got = []; let tick = 0;
  for (let s = 0; s < 4; s++) {
    const set = buildConceptSet({ ids: ['03'], count: 10, rng: createRng(11 + s), seen, mark: false });
    tick++; for (const ex of set) { seen[ex.key] = tick; got.push(ex.key); }
  }
  ok(new Set(got).size === 40, 'rotation', `4 séries de 10 devraient couvrir les 40 questions (${new Set(got).size})`);
  const a = buildConceptSet({ ids: ['03'], count: 10, rng: createRng(1), seen: {}, mark: false }).map((e) => e.key).join();
  const b = buildConceptSet({ ids: ['03'], count: 10, rng: createRng(2), seen: {}, mark: false }).map((e) => e.key).join();
  ok(a !== b, 'rotation', 'deux tirages donnent la même série dans le même ordre');
  const mix = buildConceptSet({ ids: Object.keys(QCM), count: 16, rng: createRng(4), seen: {}, mark: false });
  ok(new Set(mix.map((e) => e.notion)).size === 8, 'rotation', 'une série de 16 sur 8 chapitres doit toucher les 8 chapitres');
}

const voc = all.filter((x) => x.q[4] === 'v').length, ex = all.filter((x) => x.q[4] === 'e').length;
console.log(`QCM : ${all.length} questions (${voc} de vocabulaire, ${ex} à exemple) ; bonne réponse la plus longue : ${longest} (${Math.round((longest * 100) / all.length)} %)`);
console.log(failures ? `✗ QCM : ${failures} échec(s) sur ${total} contrôles.` : `✓ QCM : ${total} contrôles, 0 échec(s).`);
process.exit(failures ? 1 : 0);
