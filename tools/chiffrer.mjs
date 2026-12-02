#!/usr/bin/env node
// Chiffre le contenu de l'espace enseignant avec VOTRE mot de passe.
//   npm run chiffrer            (le mot de passe est demandé deux fois, sans s'afficher)
// Entrée  : prive/exercices.mjs, prive/img/*.jpg, prive/manuel.pdf   (dossier ignoré par git, jamais publié)
// Sortie  : public/prof/cle.json, public/prof/exos.bin, public/prof/manuel.bin   (illisibles sans le mot de passe)
// Pour changer de mot de passe : relancez simplement la commande, puis git add / commit / push.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { webcrypto as crypto } from 'node:crypto';
import readline from 'node:readline';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PRIV = join(ROOT, 'prive'), OUT = join(ROOT, 'public/prof');
const ITER = 310000;

function ask(q) {
  return new Promise((res) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.startsWith(q)) process.stdout.write(q); else if (s.includes('\n')) process.stdout.write('\n'); else process.stdout.write('•'); };
    rl.question(q, (a) => { rl.close(); res(a); });
  });
}

let pw = process.env.MDP;
if (!pw) {
  pw = await ask('Mot de passe de l’espace enseignant : ');
  const pw2 = await ask('Confirmez le mot de passe : ');
  if (pw !== pw2) { console.error('✗ Les deux mots de passe sont différents. Rien n’a été modifié.'); process.exit(1); }
}
if (!pw || pw.length < 10) { console.error('✗ Choisissez un mot de passe d’au moins 10 caractères (une phrase courte, par exemple).'); process.exit(1); }

const salt = crypto.getRandomValues(new Uint8Array(16));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITER }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
async function seal(bytes) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
  const out = new Uint8Array(12 + ct.length); out.set(iv); out.set(ct, 12); return out;
}
const b64 = (u8) => Buffer.from(u8).toString('base64');

// Exercices : les images privées sont incluses dans le fichier chiffré.
const { EXERCICES, SF } = await import(pathToFileURL(join(PRIV, 'exercices.mjs')).href + `?t=${Date.now()}`);
const exos = EXERCICES.map((e) => ({ ...e, docs: e.docs.map((d) => (d.img ? { ...d, img: `data:image/jpeg;base64,${readFileSync(join(PRIV, 'img', d.img)).toString('base64')}` } : d)) }));
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'exos.bin'), await seal(new TextEncoder().encode(JSON.stringify({ SF, EXERCICES: exos }))));
let manuel = false;
if (existsSync(join(PRIV, 'manuel.pdf'))) { writeFileSync(join(OUT, 'manuel.bin'), await seal(readFileSync(join(PRIV, 'manuel.pdf')))); manuel = true; }
writeFileSync(join(OUT, 'cle.json'), JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), check: b64(await seal(new TextEncoder().encode('histoire-cm2'))), manuel, n: exos.length }, null, 1));
console.log(`✓ Espace enseignant chiffré : ${exos.length} exercices${manuel ? ' + le manuel complet' : ''} → public/prof/`);
console.log('  Prochaine étape : git add . && git commit -m "Espace enseignant" && git push');
