// node tests/pont.mjs : le pont avec « Dans ma classe ! » (js/pont-prof.js, js/pont-appli.js).
import { readFileSync } from 'node:fs';
let ok = 0, ko = 0; const t = (c, m) => { if (c) ok++; else { ko++; console.log('✗', m); } };
const lire = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const src = lire('public/js/pont-prof.js'), code = src.replace(/^\s*\/\/.*$/gm, '');
t(!/['"]\*['"]/.test(code), 'jamais de message vers *');
t(!/localStorage|sessionStorage|document\.cookie|console\./.test(code), 'rien n’est enregistré ni affiché');
const orig = JSON.parse(src.match(/ORIGINES = (\[.*?\])/)[1].replaceAll("'", '"'));
t(orig.length >= 1 && orig.every((o) => /^https:\/\/[a-z0-9.-]+$/.test(o)), 'origines exactes, en https');
t(/e\.source !== window\.parent \|\| !ORIGINES\.includes\(e\.origin\)/.test(code), 'source et origine vérifiées');
t((lire('public/js/app.js').match(/pont-prof/g) || []).length === 1, 'une seule ligne ajoutée dans app.js');
// L'adaptateur, avec un coffre inventé
const { APPLI } = await import('../public/js/pont-appli.js');
const { NOTIONS } = await import('../public/js/content/notions.js');
t(APPLI.chapitres().length === NOTIONS.filter((n) => n.ready).length && APPLI.chapitres().every((c) => c.length === 2 && c.every((x) => typeof x === 'string')), 'chapitres');
const C = { SF: { a: 'Décrire' }, EXERCICES: [{ n: '13', sf: 'a', consigne: "L'essai", docs: [{ app: 'd01-sacre' }, { img: 'data:image/jpeg;base64,AA==', legende: 'x' }], blocs: [{ items: [{ q: 'Quoi ?', c: 'Ça', cahier: 'secret' }] }] }] };
t(JSON.stringify(APPLI.exercices(C)) === '[{"n":"13","chapitre":"01","titre":"Décrire"}]', 'liste des exercices');
const e = APPLI.exercice(C, '13'); t(e.consigne === 'L’essai' && e.docs.length === 2 && e.docs[0].src.includes('d01-sacre') && e.docs[0].legende.length > 5 && e.blocs[0].items[0].c === 'Ça' && e.aide === null, 'exercice complet');
t(APPLI.exercice(C, '99') === null, 'exercice inconnu');
t(APPLI.ouvrir.classe.prefs.length > 0 && typeof APPLI.store.setPref === 'function' && /function simple\(/.test(code) && /simple\(reglages\.prefs/.test(code), '« En classe » : réglages contrôlés avant d’être appliqués');
console.log(`${ko ? '' : '✓ '}${ok} contrôles, ${ko} échec(s).`); process.exit(ko ? 1 : 0);
