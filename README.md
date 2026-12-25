# Histoire CM2

Application web d'entraînement en histoire pour le CM2. C'est la jumelle de « Orthographe CM2 », « Étude de la langue CM2 » et « Lecture-compréhension CM2 » : même architecture, mêmes modes, même charte. Seuls le logo et la couleur changent : bleu marine **#1f3f75** en couleur principale, bleu pastel **#a9cbee** en accent (décor uniquement). Elle suit la progression d'histoire de la classe (notions 00 à 07), les mémos, les cartes « savoir-faire » en 4 étapes, la méthode DANSS, les documents en grand, le manuel de la classe et les QCM Wooflah.

**État : étape 3 validée, les 8 notions sont prêtes** (leçon illustrée, « J’écris », loupe) : **00** 1789, une année sans pareille · **01** La Première République et Napoléon · **02** La révolution industrielle · **03** La Belle Époque et Jules Ferry · **04** L’Europe coloniale · **05** La Première Guerre mondiale · **06** La crise des années 30 et la montée des dictatures · **07** La Seconde Guerre mondiale et la construction européenne.

- **Apprendre** : choix d'une ou plusieurs notions → *Je retiens* (frise illustrée, leçon avec les vignettes des documents, portraits des personnages, « Le savais-tu ? », documents de la leçon, « ce qui change ») → *Ma méthode* (les 4 cartes savoir-faire de la classe) → *Exemple guidé* (présenter un document avec DANSS) → *À toi de jouer* (5 exercices, coup de pouce, 2 essais, correction en 4 étapes, puis 1 tâche « J’écris »).
- **Réviser** : 40 questions par notion (les 20 QCM Wooflah de la classe, retouchés, et 20 questions ajoutées), « À retenir » après chaque réponse, bilan. Les questions jamais vues ou vues il y a le plus longtemps passent d’abord, dans un ordre tiré au hasard : deux séries de suite ne reprennent pas les mêmes questions.
- **S'entraîner** : séries adaptatives (≥ 80 % → niveau suivant, < 50 % → niveau précédent), réglage **Documents**, réglage **J’écris** (sans / avec, 1 tâche sur 5 / seulement des tâches d’écriture), chrono facultatif (jamais sur une tâche d’écriture), bilan avec les étoiles, « Refaire mes erreurs ».
- **En classe (TNI)** : plein écran. Le **document s'affiche une seule fois, en grand**, et les questions des niveaux 1, 2 et 3 sont côte à côte en dessous, sur **le même document**. Réglage **Documents**. Mode « QCM de la leçon ». Mode **« J’écris (cahier) »** : le document et la consigne, puis la réponse type paragraphe par paragraphe (① ② ③) à chaque appui sur Espace. Minuteur (30 s à 3 min, ou sans limite), auto-réponse, son, lien de séance, récapitulatif imprimable.

Application 100 % statique : pas de serveur, pas de compte, aucune donnée envoyée. La progression reste dans le navigateur (`localStorage`, clé `cm2-histoire-v1`, différente de celles des autres applications).

## « J’écris » : passer à l’écrit

Une tâche = un document (ou deux, ou aucun) + une consigne ciblée sur un savoir-faire des cartes de la classe : **1. J’identifie et je situe**, **2. Je décris et je raconte**, **3. Je justifie avec des faits**, **4. Je présente un document**. Pas de choix multiple :
1. l’élève lit la consigne et l’objectif de son niveau ; il peut afficher la méthode et « des mots pour t’aider » (repris du manuel) ;
2. il **écrit dans son cahier** ;
3. il affiche la **réponse type en 3 paragraphes** : ① réponse minimum, ② réponse enrichie, ③ réponse experte. L’objectif dépend du niveau : ① au niveau 1, ① + ② au niveau 2, ① + ② + ③ au niveau 3 (les paragraphes au-delà sont marqués « pour aller plus loin ») ;
4. il compare et se donne **1, 2 ou 3 étoiles** (★ un peu, ★★ l’essentiel, ★★★ presque tout). À partir de 2 étoiles, la tâche compte comme réussie ; le bilan liste les étoiles de chaque tâche.

| Notion | Tâches | Situer | Raconter | Justifier | Présenter |
|---|---|---|---|---|---|
| 00 | 7 | 1 | 1 | 3 | 2 |
| 01 | 8 | 1 | 2 | 3 | 2 |
| 02 | 7 | 1 | 1 | 3 | 2 |
| 03 | 7 | 1 | 1 | 3 | 2 |
| 04 | 7 | 1 | 1 | 3 | 2 |

Chaque tâche existe aux 3 niveaux (seul l’objectif change) : 108 tâches différentes (36 × 3).

## Agrandir un document

Partout (Apprendre, S'entraîner, En classe, leçon) : **à la souris**, une loupe ronde suit le pointeur sur le document (×2,5) ; **au clic ou au toucher** (TNI, tablette, téléphone), le document s'ouvre en grand sur tout l'écran avec sa légende : boutons − / ↺ / +, molette, pincement à deux doigts, glisser pour se déplacer, double-clic pour zoomer, ✕ ou Échap pour fermer. Au TNI : bouton 🔍 ou touche **Z**. Au clavier : Tab jusqu'à l'image, puis Entrée.

## Deux réglages indépendants

Le **niveau** (1, 2, 3) règle la difficulté de la question. Le réglage **Documents** règle le support.

| Palier « Documents » | Ce qui est demandé |
|---|---|
| **Un document** | La réponse est dans la légende (nature, auteur, date, titre) ou dans le texte du document. |
| **Un document à explorer** | Il faut observer l'image : détails, et « ce que montre le document / ce que je sais / ce que j'imagine ». |
| **Deux documents croisés** | Relier, comparer, compléter un document par l'autre. |

La frise, les dates, les personnages, le vocabulaire et « Je justifie » n'ont pas de document : ils sont proposés avec tous les réglages.

### Grille des niveaux

| Type | Niveau 1 | Niveau 2 | Niveau 3 |
|---|---|---|---|
| Frise | 3 événements à ordonner, dates affichées | 4 ou 5 événements, sans les dates | 5 événements de **toute la période étudiée** (notions mélangées) ; « entre … et … » ; « avant / après » |
| Dates | date ↔ événement | — | — |
| Personnages | — | personnage ↔ rôle (dans les deux sens) | — |
| Conséquences | — | événement → ce qu'il change | ce qu'il change → quel événement |
| Vocabulaire | mot → définition | définition → mot | — |
| Identifier (DANSS) | nature, date, auteur, titre lus dans la légende | sujet, lieu, titre à interpréter | date de création ≠ date de l'événement ; « la légende ne le dit pas : je ne l'invente pas » |
| Prélever | un détail bien visible, une phrase du texte | un détail à chercher ; un article à retrouver | relier deux informations ; expliquer |
| Montre / sait / imagine | — | classer une phrase (3 choix) | trouver la seule phrase qui invente, ou la seule qui décrit le document |
| Documents croisés | « lequel des deux… ? » | relier un détail de l'un à l'autre | comparer, conclure, dater l'un par rapport à l'autre |
| Je justifie | — | choisir le fait qui répond | choisir la meilleure preuve parmi plusieurs |

### Exercices différents (étapes 1 à 3)

Niveau 1 / 2 / 3 :

| Notion | Un document | À explorer | Croisés | Sans document | **Total** | QCM Réviser | Documents |
|---|---|---|---|---|---|---|---|
| 00 · 1789 | 14 / 8 / 8 | 4 / 34 / 13 | 2 / 3 / 5 | 32 / 38 / 24 | **52 / 83 / 50 (185)** | 40 | 7 |
| 01 · République et Napoléon | 11 / 6 / 6 | 1 / 16 / 6 | 1 / 3 / 2 | 54 / 90 / 28 | **67 / 115 / 42 (224)** | 40 | 7 |
| 02 · Révolution industrielle | 9 / 4 / 1 | 3 / 39 / 18 | 2 / 2 / 3 | 32 / 37 / 23 | **46 / 82 / 45 (173)** | 40 | 5 |
| 03 · Belle Époque et Jules Ferry | 8 / 3 / 2 | 7 / 32 / 20 | 1 / 2 / 2 | 32 / 37 / 14 | **48 / 74 / 38 (160)** | 40 | 5 |
| 04 · L’Europe coloniale | 6 / 4 / 3 | 6 / 29 / 18 | 1 / 2 / 2 | 29 / 32 / 16 | **42 / 67 / 39 (148)** | 40 | 5 |
| 05 · Première Guerre mondiale | 4 / 1 / 3 | 6 / 33 / 17 | 1 / 2 / 2 | 42 / 57 / 27 | **53 / 93 / 49 (195)** | 40 | 5 |
| 06 · Crise des années 30, dictatures | 5 / 6 / 3 | 3 / 10 / 6 | 1 / 2 / 1 | 44 / 57 / 27 | **53 / 75 / 37 (165)** | 40 | 4 |
| 07 · Seconde Guerre mondiale, Europe | 4 / 1 / 3 | 6 / 25 / 5 | 1 / 2 / 2 | 69 / 129 / 26 | **80 / 157 / 36 (273)** | 40 | 5 |

« J’écris » : 7 tâches par notion (8 pour la 01), soit 57 tâches × 3 niveaux.

Quand un niveau n'existe pas dans le palier choisi, l'appli propose le niveau le plus proche dans ce palier. Au TNI, avec plusieurs niveaux côte à côte, l'appli choisit le document qui a des questions pour le plus de niveaux ; un niveau sans question sur ce document est sauté.

## Déployer (GitHub + Vercel)

Le dossier du projet est dans Google Drive : on travaille dans VS Code, puis on pousse sur GitHub. Remplacez le chemin par le vôtre (dans le Finder : clic droit sur le dossier, puis maintenir ⌥ → « Copier … comme nom de chemin »).

```bash
cd "$HOME/Library/CloudStorage/GoogleDrive-VOTRE-ADRESSE/Mon Drive/histoire-cm2"
git init
git add .
git commit -m "Histoire CM2 : étape 1 (notions 00, 01, 02)"
git branch -M main
git remote add origin https://github.com/juliecarnis-web/histoire-cm2.git
git push -u origin main
```

Sur [vercel.com](https://vercel.com) : **Add New… → Project**, importez le dépôt. `vercel.json` indique déjà **Output Directory = `public`**, sans commande de build. Cliquez sur **Deploy**. Chaque `git push` sur `main` redéploie le site.

Pour tester en local : `npm start` (ou `python3 -m http.server -d public 8080`), puis ouvrez http://localhost:8080. `npm run apercu` fabrique `dist/apercu.html`, toute l'application dans un seul fichier (images comprises).

## Espace enseignant (🔒, mot de passe)

Lien discret « 🔒 Espace enseignant » en bas de chaque page (adresse : `#prof`). Après le mot de passe :
- **Le manuel d’exercices complet** (PDF) : l’ouvrir dans un nouvel onglet, ou le télécharger.
- **Les études documentaires du manuel**, sans le QCM : choisissez des exercices de n’importe quels chapitres, en tapant « 00, 13, 25 », une plage « 20-25 » ou un chapitre « ch1 », ou en cliquant dans la liste. L’ordre suit votre sélection ou les numéros.
- **Projeter au TNI** : document en grand (🔍 / Z pour agrandir), consigne, puis les questions une par une (Espace), ou toutes d’un coup (A). **C** affiche ou masque la correction. ← → pour changer d’exercice, F plein écran, Échap pour revenir.
- **Préparer le PDF** : aperçu A4 avec votre logo, une ligne « Prénom / Date », les exercices à la suite (aucun n’est coupé entre deux pages) ou un par page, des lignes pour répondre si vous le souhaitez. **Jamais de correction.** Cliquez sur « Imprimer / Enregistrer en PDF », puis choisissez « Enregistrer au format PDF ». Les numéros de page s’impriment avec Chrome ou Edge.

**Exercices disponibles** : les 48 études documentaires du manuel, chapitres 00 à 07 (exercices 00 à 05, 10 à 15… 70 à 75).

Au TNI, le texte s’ajuste pour que tout tienne sans défilement, correction comprise (vérifié pour les 48 exercices en 1920 × 1080). Sur un petit écran d’ordinateur, le texte ne descend jamais sous 16 px : si besoin, la colonne des questions s’élargit, puis défile.

### Protection : comment ça marche

Le dépôt GitHub est public : tout ce qui est dans `public/` peut être lu par n’importe qui. Le contenu de l’espace enseignant est donc **chiffré** (AES-256, clé tirée de votre mot de passe) :
- `prive/` contient les originaux : `manuel.pdf`, `exercices.mjs` (études documentaires et corrections), `img/` (frises et textes recadrés). **Ce dossier n’est jamais envoyé sur GitHub** (il est dans `.gitignore`).
- `npm run chiffrer` fabrique `public/prof/` (cle.json, exos.bin, manuel.bin) : ces fichiers sont publiés, mais illisibles sans le mot de passe.
- Le mot de passe n’est écrit nulle part : ni dans le code, ni sur GitHub, ni sur Vercel. Il est oublié quand vous fermez l’onglet, sauf si vous cochez « Rester connectée sur cet ordinateur » (à éviter sur un ordinateur partagé ; « 🔒 Verrouiller » l’oublie à nouveau).
- Écran de connexion : 👁 affiche le mot de passe tapé, un avertissement signale la touche Verr. Maj, une espace tapée par erreur au début ou à la fin est tolérée. Si le navigateur remplit le champ tout seul (fond jaune, petite clé), vérifiez avec 👁 que c’est le bon mot de passe, puis mettez à jour celui qu’il a enregistré.

**Première mise en place** (une seule fois, dans le terminal de VS Code, dans le dossier du projet) :
1. Vérifiez que Node est installé : `node -v` doit afficher v18 ou plus. Sinon, installez la version « LTS » depuis nodejs.org.
2. `npm run chiffrer` : tapez votre mot de passe (au moins 10 caractères ; une petite phrase est idéale). **Il s’affiche en clair** pendant la frappe, avec son nombre de caractères, pour que vous voyiez exactement ce qui est enregistré ; répondez `o` s’il est exact. Le script vérifie ensuite lui-même que ce mot de passe ouvre bien l’espace. Notez-le, puis tapez `clear` pour effacer l’écran.
3. `git add .`, puis `git commit -m "Espace enseignant"`, puis `git push`.

**Vérifier un mot de passe** : `npm run verifier` vous dit si un mot de passe ouvre la version chiffrée de votre dossier, et si cette version est bien celle envoyée sur GitHub (donc celle du site).

**Changer de mot de passe, ou après une mise à jour des exercices** : relancez `npm run chiffrer`, puis `git add .`, `git commit`, `git push`. Si vous oubliez le mot de passe, rien n’est perdu : les originaux sont dans `prive/`, il suffit de rechiffrer avec un nouveau mot de passe.

**Attention** : si vous supprimez le dossier `prive/` de votre ordinateur, vous perdez les originaux. Gardez une copie du zip.

L’aperçu publié sur claude.ai utilise un mot de passe de test, et le manuel complet n’y est pas inclus (fichier trop lourd). Le zip ne contient pas `public/prof/` : c’est votre commande `npm run chiffrer` qui le crée, avec votre mot de passe.

## Banque d’exercices (BEX) : A4 paysage, correction au verso en cursive

Dans l’espace enseignant, « 🖨 Préparer le PDF » propose trois mises en page (comme dans Calcul mental CM2) :
- **Fiche A4 portrait, à la suite** (sans couper un exercice), sans correction ;
- **Fiche A4 portrait, un exercice par page**, avec si vous le cochez la correction de l’enseignante sur la page qui suit ;
- **Banque d’exercices (BEX)** : une feuille A4 paysage par exercice. Recto : l’exercice. Verso : ce que l’élève écrit dans son cahier, en cursive bleue (Playwrite FR Moderne, police libre OFL, fichier local `public/fonts/`, aucun appel extérieur) sur papier Seyès, avec le titre « Histoire : titre de la leçon (n°) » en rouge souligné sur la première ligne. Imprimez en **recto verso, retournement sur le bord court**, orientation « Paysage ».

**Recto** : document à gauche (ou en haut pour une frise ou un document très large), consigne et questions à droite ; la disposition est choisie automatiquement pour que les documents soient les plus grands possible, puis le texte est grossi au maximum (jamais sous 14 pt, légendes comprises), sans débordement. Une image n’est jamais affichée à moins de 150 points par pouce (au-delà, elle serait floue). S’il reste de la place, des lignes pour répondre au crayon sont ajoutées (12 au plus ; option « Lignes pour répondre »).

**Verso** : une ligne par question (numéro dans la marge), une réponse longue s’écrit en phrases sur plusieurs lignes ; une frise s’écrit une ligne par jalon (« 5 mai 1789 : ouverture des États généraux »). Les questions « dans ta tête » ne figurent pas au verso. Le texte est le plus gros possible : zoom de ×4 à ×1 (carreaux, écriture et marge agrandis ensemble), chaque ligne posée sur une grande ligne du Seyès. Si une correction ne tenait pas, même à ×1, rien n’est coupé : l’exercice est signalé en orange au-dessus de l’aperçu.

**Champ `cahier`** (dans `prive/exercices.mjs`, facultatif) : ce que l’élève recopie, quand ce n’est pas la correction `c` (rédigée pour vous). Texte, ou liste de lignes pour une frise : `cahier: ["5 mai 1789 : …", "20 juin 1789 : …"]`. Sans `cahier`, le verso reprend `c`.

Tests : `npm test` (dont `tests/bex.mjs` : versos des 48 exercices, aucune question « dans ta tête » au verso, fidélité au texte du manuel, dates et durées recalculées, typographie, fichiers chiffrés) et `npm run test:bex` (Playwright : 48 rectos et versos, dans l’aperçu et sur le site servi normalement ; impression réelle par le moteur de Chrome, comme « Enregistrer au format PDF » : 96 pages exactement, toutes en A4 paysage 297 × 210 mm, aucune page blanche, chaque verso juste après son exercice, rien à moins de 5 mm du bord). Le test de fidélité utilise `prive/manuel.txt`, obtenu par `pdftotext prive/manuel.pdf prive/manuel.txt`. Dernier passage (05/12, étape 2) : `tests/bex.mjs` **4 800 contrôles, 0 échec** (80 dates vérifiées, 5 durées recalculées) ; `npm run test:bex` **2 897 contrôles, 0 erreur** (06/12, avec le test d’impression réelle) ; aucun recto ni verso qui déborde.

**Imprimer les BEX** : le format A4 paysage sans marge est imposé par l’app (règle `@page`) ; on n’a rien à régler dans la fenêtre d’impression, sauf : recto verso, **retournement sur le bord court** ; échelle 100 % (pas « Ajuster ») ; marges « Par défaut ». Testé avec le moteur de Chrome (Chrome, Edge, Brave). Avec Safari, vérifier dans l’aperçu que les pages sont en paysage avant d’imprimer, ou passer par Chrome.

## Ressources complémentaires (liens du manuel)

Les 53 liens du manuel (vidéos, quiz, articles Lumni, vidéos YouTube, une vidéo Canopé) sont dans `content/ressources.js`. Ils apparaissent **seulement dans le mode « En classe »**, pour que vous choisissiez quand les montrer :
- **dans les réglages de la séance** (partie « 3. Ressources complémentaires ») : les liens des notions choisies, rangés par notion ;
- **pendant la séance** : bouton 🎬 ou touche **R**. Les ressources du document à l’écran viennent en premier (un petit chiffre sur le bouton 🎬 indique combien il y en a).

Chaque lien s’ouvre dans un nouvel onglet, et la séance reste ouverte. Chaque lien est rattaché au document près duquel il se trouve dans le manuel ; les vidéos des premières pages de chaque chapitre sont notées « Vidéo d’ouverture du chapitre ».

| Notion | Liens | Dont rattachés à un document |
|---|---|---|
| 00 | 7 | 5 |
| 01 | 10 | 7 |
| 02 | 4 | 3 |
| 03 | 6 | 5 |
| 04 | 5 | 4 |
| 05 | 7 | 5 |
| 06 | 8 | 6 |
| 07 | 6 | 5 |

**Liens non vérifiés** : Lumni refuse la lecture depuis l’espace de travail de Claude, et YouTube a bloqué les requêtes après la première vidéo. Les titres Lumni sont tirés de l’adresse de chaque page ; seule la vidéo « La Révolution française CM1-CM2 » (Maître Lucas, 8 min 53) a été vérifiée. **À faire avant usage** : ouvrir chaque lien une fois (réglages En classe, notion par notion), et corriger ou supprimer dans `content/ressources.js` les liens morts ou mal titrés.

Pour ajouter un lien : une ligne `L('05', 'd05-usine', 'video', 'Titre', 'https://…')` dans `content/ressources.js` (le document est facultatif : `null`).

## Utilisation en classe (TNI)

| Touche | Action |
|---|---|
| Espace / Entrée | Montrer la réponse, puis écran suivant |
| ← / → | Écran précédent / suivant |
| P | Pause du chronomètre |
| + / − (ou ↑ / ↓) | Ajouter / retirer 5 s |
| M | Voir / masquer la méthode (après la réponse) |
| F | Plein écran |
| Z | Agrandir le document (ou toucher le document) ; Échap pour revenir |
| R | Ressources complémentaires (bouton 🎬) ; Échap pour revenir |

Espace enseignant, projection des exercices du manuel : Espace (question suivante), A (toutes les questions), C (correction), ← → (exercice), Z, F, Échap.
| Échap | Quitter |

**Affichage** : le document occupe le haut de l'écran, en grand, avec sa légende ; les questions et les propositions sont plus petites, en bas. La taille s'ajuste pour que tout tienne sans défilement sur le TNI, images comprises. Sur téléphone, le texte ne descend pas sous 16 à 17 px environ et la page défile. Pas de boutons A−/A+.

## Structure du code

```
public/
  index.html, css/theme.css (couleur + logo), css/style.css (charte commune + documents, frise, personnages)
  assets/logo.png, favicon.png
  assets/docs/*.jpg      documents à étudier (recadrés depuis « Documents en grand »)
  assets/slides/*.jpg    cartes « savoir-faire » de la classe (4 par notion)
  js/app.js              routeur (#accueil, #apprendre, #reviser, #entrainer, #classe) + écrans
  js/classroom.js        mode En classe (document commun + cartes de niveaux)
  js/exercise.js         un exercice : choix, remise en ordre
  js/content/docs.js     les documents (légende, nature, auteur, date, droits) et leurs questions ; les paires de documents croisés
  js/content/histoire.js frise, personnages, vocabulaire, conséquences, « je justifie » de chaque notion
  js/content/notions.js  leçons (Je retiens) + méthodes en 4 étapes (cartes savoir-faire)
  js/content/qcm.js      QCM de la leçon : 40 par notion (Wooflah + ajouts), type v (vocabulaire) / e (exemple)
  js/content/ecrit.js    tâches « J’écris » : consigne, savoir-faire, document(s), mots pour t’aider, réponse type en 3 paragraphes
  js/gen/ecrit.js        une tâche « J’écris » aux 3 niveaux, étoiles
  assets/lecon/          illustrations des mémos (portraits, pictogrammes de la frise, « Le savais-tu ? »)
  js/gen/n00.js … n04.js un générateur par notion (+ son exemple guidé) ; gen/hist.js (fabriques communes) ; gen/index.js (registre, niveau, palier)
  js/session.js, store.js, ui.js, viz.js, lib.js
tools/  bundle.mjs (aperçu en un seul fichier)
tests/  run.mjs (Node), e2e.py (navigateur)
```

### Ajouter une notion
1. Ajouter ses documents dans `assets/docs/` et dans `content/docs.js` (format en tête du fichier), ses paires dans `PAIRS`.
2. Ajouter sa frise, ses personnages, son vocabulaire, ses conséquences et ses « je justifie » dans `content/histoire.js`.
3. Créer `public/js/gen/nXX.js` sur le modèle de `n02.js` (deux lignes + l'exemple guidé) et l'inscrire dans `gen/index.js` (`GENS`).
4. Ajouter sa leçon et sa méthode dans `content/notions.js`, ses 4 cartes dans `assets/slides/`, ses QCM dans `content/qcm.js`.
5. `npm test`, puis `npm run test:navigateur`.

### Tests
`npm test` (Node) contrôle :
- **les documents** : image présente, légende, description, droits ; chaque question a 3 pièges distincts de la réponse ; un auteur ou une date demandés « d'après la légende » sont bien écrits dans la légende ; « la légende ne le dit pas » n'est accepté que si l'auteur est réellement absent ; chaque document a au moins une phrase « montre » et une « imagine » ;
- **les connaissances** : la frise est rangée dans l'ordre, l'année affichée correspond à l'année de tri, pas de doublon ; jamais deux dates qui se recouvrent dans une même question (« septembre 1792 » n'est pas proposé avec « 20 septembre 1792 ») ; une remise en ordre ne contient pas deux périodes qui se chevauchent ;
- **tous les exercices possibles** (582) : la bonne réponse est acceptée, chaque mauvaise réponse est refusée, une seule bonne proposition, 4 propositions distinctes (3 pour « montre / sait / imagine »), méthode en 4 étapes ;
- **les QCM** : 4 options distinctes, une seule bonne réponse, explication non vide ;
- les leçons, les cartes de méthode, les séances, les paliers « Documents » et le TNI (niveaux côte à côte sur le même document).

- **« J’écris »** : 3 paragraphes distincts par réponse type, 4 savoir-faire par notion, au moins 6 tâches par notion, étoiles bien évaluées, « avec » = 2 tâches sur 10, « seulement » = que des tâches ;
- **la place de la bonne réponse** : sur 6 000 questions tirées, A, B, C et D sont chacune la bonne réponse 25 % du temps (± 3 points).

Il vérifie aussi les exercices du manuel (pas de QCM repris, documents existants, chaque question a sa correction), la lecture d’une sélection « 00, 13, 25 », que `prive/` est ignoré par git et que `public/prof/` n’est pas publié en clair. Dernier passage (espace enseignant, 48 exercices) : **32 657 contrôles, 0 échec**.

`npm run test:navigateur` (Python + Playwright) parcourt les 4 modes dans Chrome sur téléphone (390 px), portable (1280 px) et TNI (1920 px) : Apprendre pour chaque notion, Réviser, S'entraîner (niveau mélangé, niveau 3, chaque palier, « Refaire mes erreurs »), En classe (niveaux 1-2-3 côte à côte, niveau 3 seul, niveaux 1-2, chaque palier, QCM). Il vérifie qu'aucune bonne réponse n'est refusée, qu'il n'y a ni erreur JavaScript, ni débordement, ni défilement sur le TNI, que chaque image du document est entière et visible sur le TNI, que le texte reste lisible sur téléphone, que le focus est visible et que les contrastes atteignent 4,5:1. Il fait aussi les tâches « J’écris » (Apprendre, S’entraîner avec / seulement / sans, En classe : les 3 paragraphes affichés sans débordement sur le TNI). Le zoom est vérifié aussi (clic, +, Échap, loupe à la souris, touche Z au TNI), ainsi que les ressources complémentaires (liste dans les réglages En classe, nouvel onglet, fenêtre 🎬 / touche R pendant la séance). L’espace enseignant est testé aussi : mauvais puis bon mot de passe, sélection, questions une par une, correction, aucun défilement au TNI, impression sans correction, verrouillage. Dernier passage (11/12, après la mise à jour des QCM) : **3 975 contrôles, 0 problème**.

`tests/qcm.mjs` (dans `npm test`) contrôle la banque de QCM : 40 questions par notion, au moins un tiers de vocabulaire, 4 propositions distinctes, bonne réponse jamais plus longue de 10 % que la plus longue des mauvaises (et la plus longue dans 30 % des questions au plus), aucun doublon dans toute la banque, typographie française (espaces insécables), longueurs, couverture de chaque mot-clé de la leçon (dates, événements, personnages, vocabulaire), aucun nom absent de la leçon, rotation des questions. Dernier passage : **163 895 contrôles, 0 échec**. `npm run test:qcm` affiche au TNI (1920 × 1080) les 320 questions une par une en mode En classe QCM, la question puis la réponse avec l’explication : aucun défilement, texte d’au moins 16 px. Dernier passage : **1 289 contrôles, 0 erreur**.

## Droits d'auteur

**Publiés dans l'appli** :
- **Œuvres anciennes du domaine public** : la caricature de 1789 ; Houël, « La prise de la Bastille » (1789) ; la peinture de la Déclaration des droits (vers 1789) ; David, « Le Serment du Jeu de paume » (1791) et « Le Sacre de Napoléon » (1805-1807) ; la gravure de Louis XVI ; les portraits de Robespierre et de Danton ; la page de titre du Code civil (1804, Gallica) ; Menzel (1872-1875, mort en 1905) ; Monet (1877, mort en 1926) ; Girardet (1844) ; le tableau de l'exode des paysans belges (fin du XIXᵉ siècle) ; Adler, « La grève au Creusot » (1899 ; Adler est mort en 1952, l'œuvre est libre depuis le 1ᵉʳ janvier 2023). Les reproductions fidèles d'œuvres du domaine public ne créent pas de nouveaux droits (directive européenne de 2019, article 14).
- **Documents de l'enseignante** : les illustrations des mémos reprises dans la leçon (portraits dessinés, pictogrammes de la frise, images « Le savais-tu ? », dans `assets/lecon/`), le cahier de doléances reconstitué, le tableau « avant / après 1789 », la mise en page de la Déclaration et du décret de 1793, les cartes de 1792, les cartes « savoir-faire », la méthode DANSS, le logo, les détails agrandis (Serment, Adler).

- **Étape 2, domaine public** : la carte postale du monument à la République (fin du XIXᵉ siècle) ; la photographie de l’école de Buigny-lès-Gamaches (vers 1900) ; l’affiche PLM de l’Exposition universelle de 1889 ; l’image « Les colonies françaises » (G. Dascher, L. Geisler, vers 1900) ; la caricature d’Henri Meyer (Le Petit Journal, 1898 ; Meyer est mort en 1899).
- **Étape 2, documents de l’enseignante** : la lettre de Jules Ferry reconstituée, le texte « La domination de l’Europe ».
- **Droits confirmés par l’enseignante (02/12)** : la photographie des femmes qui réclament le droit de vote, celle du chantier de chemin de fer (travail forcé) et la carte des empires coloniaux (« elles sont libres de droits, je possède les droits »).
- **Étape 3, domaine public** : Albert Herter, « Le Départ des poilus, août 1914 » (1926 ; Herter est mort en 1950, libre depuis le 1ᵉʳ janvier 2021) ; la photographie des ouvrières dans une usine d’obus et celle des soldats « Une guerre mondiale » (1914-1918) ; la photographie de Varsovie (rapport Stroop, 1943, document officiel allemand produit comme preuve à Nuremberg) ; le portrait de Léon Blum (Agence Meurisse).
- **Étape 3, documents de l’enseignante** : les photographies de la plaque de l’avenue Maurice-Berteaux et de la plaque du Chambon-sur-Lignon, le graphique « Chômage et vote nazi », le texte « L’idéologie nazie », la carte « L’Europe en 1957 », les encadrés et détails agrandis.
- **Étape 3, images en ligne sur Wikipédia / Wikimedia Commons (vérifié par l’enseignante, 02/12)** : les portraits d’Hitler et de Mussolini, « Hitler passant ses troupes en revue » (1935), la photographie de Montoire, « Poilus dans une tranchée », l’affiche « À tous les Français ».
  - Montoire : photographie de Heinrich Hoffmann, Bundesarchiv, Bild 183-H25217, licence **CC BY-SA 3.0 DE**. Le crédit (auteur, source, licence) est affiché dans l’appli, comme l’exige la licence.
  - Règle pour les autres : sur Commons, une image est soit du domaine public, soit sous licence libre (CC BY, CC BY-SA). Si sa page indique CC BY ou CC BY-SA, il faut recopier dans `credit` (dans `content/docs.js`) l’auteur et la licence de la page du fichier. Attention : quelques images de la Wikipédia anglaise sont « non libres » (usage encyclopédique seulement) ; celles de Commons ne le sont jamais.
  - L’affiche « À tous les Français » : premier tirage à Londres fin juillet 1940 (Musée de l’Armée).

**Non publiés** :
- **« Guernica » de Picasso (1937)** : Picasso est mort en 1973, l’œuvre est protégée jusqu’en 2044 (droits gérés par la succession Picasso). L’image n’est pas dans l’appli. La question QCM n° 136, qui en parlait sans la montrer, a été remplacée le 11/12.
- Par choix et non pour des raisons de droits : dans le mémo 06, l’image « Le savais-tu ? » (une affiche de propagande nazie générée par IA) et les pictogrammes croix gammée, étoile de David et « Travail Famille Patrie » ; dans le mémo 07, le pictogramme de l’étoile jaune (voir cas 45 et 51).
- Les parties des mémos qui contiennent une erreur signalée (« En bref », « Ce qui change ») ne sont pas reprises.

Décision de l'enseignante (02/12) : usage de classe, sans diffusion commerciale, sans code d'accès. Les accords sur l'exception pédagogique visent une mise en ligne sur un intranet ou un ENT ; déposer l'appli sur l'ENT de l'école reste possible à tout moment.

## Polices (RGPD)

Titres en cursive scolaire (*Playwrite FR Moderne*) et texte en *Andika*, chargés depuis Google Fonts, comme les applications jumelles. Pour un site sans service tiers : placer les `.woff2` dans `public/fonts/`, supprimer les `<link>` Google Fonts de `index.html` et ajouter les `@font-face` en tête de `style.css` (mêmes noms de familles).

## À valider par l'enseignante

Tout ce qui suit a été rédigé ou décidé par Claude.

**Étape 1 (notions 00, 01, 02)**
- « Je retiens » des trois notions (repris des mémos, corrigés : voir les cas litigieux) et les « Attention au piège ! ».
- Toutes les questions sur les documents (`content/docs.js`), les phrases « montre / sait / imagine », les 23 questions sur deux documents croisés.
- Les « conséquences » de chaque événement, les « je justifie », les exemples guidés (DANSS sur la caricature, le Sacre, l'usine de Menzel).
- Définitions ajoutées (absentes des mémos) : *tiers état*, *cahier de doléances*, *suspect*, *grève*. *Émigré* vient de la note du décret.
- Deux faits ajoutés, absents des sources : la photographie n'existe pas encore en 1789 (question sur Houël) ; « an XII » appartient au calendrier républicain (question sur le Code civil).
- **Étape 2** : toutes les questions des notions 03 et 04, les 10 paires de documents croisés, les 14 tâches « J’écris » ; « Ce qui change » des notions 03 et 04 (réécrit, voir les cas 28 et 29) ; définitions ajoutées : *Exposition universelle*, *droit de vote*, *matière première* ; QCM n° 84 et 99 retouchés.
- **Étape 3** : toutes les questions des notions 05, 06 et 07, les 14 nouvelles paires de documents croisés, les 21 tâches « J’écris » ; les tableaux « Ce que change la guerre », « Démocratie ou dictature ? », « De la guerre à la coopération » ; les trois « Le savais-tu ? » (05 : plus de 30 000 monuments aux morts ; 06 : texte sans image sur les congés payés de 1936 ; 07 : les douze étoiles du drapeau européen) ; les rôles de Roosevelt, Adenauer et Schuman ; QCM n° 132 et 138 retouchés.
- **Espace enseignant** : toutes les corrections des 48 études documentaires (chapitres 00 à 07), dans `prive/exercices.mjs`. Les consignes et questions sont celles du manuel, recopiées sans le QCM.
- **Les 57 réponses types « J’écris »** (`content/ecrit.js`) et les « mots pour t’aider » ajoutés quand le manuel n’en donnait pas.
- Les QCM Wooflah ont été retouchés et complétés le 11/12 (voir « QCM de la leçon — mise à jour du 11/12 »).

## Cas litigieux — étape 1 (notions 00 à 02)

En attendant votre réponse, *mon choix* est appliqué. Répondez du type « 1 ok, 7 retirer ».

1. **Mémo 00, Robespierre « défend la République » en 1789.** *Mon choix* : « il défend l'égalité entre les citoyens » (mémo et explication du QCM n° 20). *Autre option* : texte du mémo.
2. **Mémo 00, les femmes réclament « la fin de la monarchie » (5-6 octobre).** *Mon choix* : « du pain ; le roi est ramené à Paris » (carte savoir-faire). *Autre option* : texte du mémo.
3. **Mémo 00, « après 1789, le pouvoir appartient au peuple ».** *Mon choix* : « le roi doit partager le pouvoir avec les représentants de la nation » ; aucune question sur qui gouverne après 1789. *Autre option* : tableau du mémo.
4. **Proclamation de la République : 22 septembre (mémo) ou 21 septembre (carte de 1792).** *Mon choix* : « septembre 1792 » dans la leçon et la frise ; la carte garde « 21 septembre ». *Autre option* : une seule date partout.
5. **Mémo 01, colonne « Après 1815 »** (le pouvoir vient de la nation…) : après 1815, c'est le retour du roi. *Mon choix* : colonne « Sous Napoléon ». *Autre option* : reformuler « après 1815 ».
6. **Page 11 (« L'avènement de Bonaparte », « L'empire »)** : le franc et les lycées datent du Consulat. *Mon choix* : encadrés non repris. *Autre option* : les reprendre corrigés.
7. **Gravure « Arrestation de Louis XVI aux Tuileries, 10 août 1792 ».** *Mon choix* : légende « Louis XVI face aux émeutiers aux Tuileries, 1792 », aucune question sur la date de la gravure ; QCM n° 34 réécrit à partir de votre carte du 10 août. *Autre option* : retirer la gravure.
8. **Mémo 02, « la population urbaine devient majoritaire » (fin XIXᵉ).** *Mon choix* : « la France reste majoritairement rurale » (carte savoir-faire). *Autre option* : texte du mémo.
9. **Mémo 02, ligne Paris – Saint-Germain « en 1847 ».** *Mon choix* : 1837. *Autre option* : 1847.
10. **Mémo 02, « Paris : 650 000 habitants en 1800 ».** *Mon choix* : chiffre non repris. *Autre option* : le reprendre.
11. **Menzel, « La Fonderie, 1875 ».** *Mon choix* : « Le Laminoir (appelé en classe « La Fonderie »), 1872-1875 » ; aucune question sur le titre ; explication du QCM n° 54 adaptée. *Autre option* : votre titre seul.
12. **Tableau de l'exode des paysans belges sans auteur** (peut-être Eugène Laermans, « Les Émigrants », 1896 : non vérifié). *Mon choix* : seule question d'auteur = « la légende ne le dit pas ». *Autre option* : vous me donnez la source.
13. **Cahier de doléances** : reconstitution moderne. *Mon choix* : légende « Texte inspiré des cahiers de doléances (reconstitution) ». *Autre option* : « Extrait d'un cahier de doléances, 1789 ».
14. **Titre de la caricature** : l'image porte « ben tôt », votre légende « bien tôt ». *Mon choix* : « ben tôt », comme sur l'image ; une question niveau 3 fait traduire le titre. *Autre option* : « bien tôt ».
15. **Adler, « La grève du Creusot »** : le titre de l'œuvre est « La Grève au Creusot ». *Mon choix* : « La grève au Creusot » (légende et QCM n° 58). *Autre option* : votre titre.
16. **« Napoléon devient empereur le 2 décembre 1804 »** : l'Empire est proclamé le 18 mai 1804 ; le 2 décembre, c'est le **sacre**. *Mon choix* : « sacré empereur le 2 décembre 1804 » (frise, leçon, QCM n° 27). *Autre option* : garder « devient empereur ».
17. **« Robespierre dirige le Comité de salut public »** : il en est le membre le plus influent, pas le président en titre. *Mon choix* : « il joue un rôle majeur au Comité de salut public » (QCM n° 30, personnages). *Autre option* : « dirige ».
18. **Erreurs du manuel (frise 01, séance 11)** : « 9 novembre 1789 » au lieu de 1799, « 18 juin 1915 » au lieu de 1815 (Waterloo). Ces consignes ne sont pas dans l'appli ; à corriger dans votre manuel.
19. **Frise niveau 3 sur toute la période** (notions mélangées), proposée avec tous les paliers, au lieu de lier l'étendue de la frise au palier « Documents ». *Autre option* : frise de la seule notion à tous les niveaux.
20. **Palier « Un document à explorer »** = questions d'observation de l'image (plutôt qu'une légende raccourcie), pour que chaque question reste justifiable. *Autre option* : légende réduite.
21. **Portraits de Robespierre et de Danton** : légende sans auteur ni date, donc pas de question DANSS sur eux, sauf « la légende ne le dit pas ». *Autre option* : vous ajoutez l'auteur dans la légende.

## Cas litigieux — étape 1 bis (leçon illustrée, « J’écris »)

22. **« Le savais-tu ? » de 1789** : le dessin du mémo montre un drapeau tricolore sur la Bastille pendant l’attaque, ce qui est anachronique (le drapeau tricolore n’existe pas encore). *Mon choix* : image recadrée sous le drapeau. *Autre option* : image entière.
23. **Frise 01** : le mémo a 6 pictogrammes, la frise de l’appli 8 dates (10 août et Valmy viennent de votre carte de 1792). *Mon choix* : ces deux dates sans pictogramme. *Autre option* : vous me donnez deux pictogrammes.
24. **Étoiles** : la tâche compte comme réussie à partir de 2 étoiles, et elle ne fait pas monter ni descendre l’étiquette « Solide / À revoir » de la notion (seuls les exercices corrigés par l’appli comptent). *Autre option* : compter les étoiles aussi.
25. **Apprendre** : 6 exercices au lieu de 5 (la tâche « J’écris » est au niveau 2). *Autre option* : 4 exercices + 1 tâche.
26. **« Montre / sait / imagine »** : les 3 propositions sont maintenant mélangées (la bonne réponse était trop souvent en A). *Autre option* : ordre fixe, avec plus de phrases « je sais » et « j’imagine ».

## Décisions prises (02/12, après l’étape 1)

- Les trois chapitres tests (00, 01, 02) sont validés, avec mes choix pour les cas 1 à 26. Les chapitres suivants suivent la même procédure.

## Cas litigieux — étape 2 (notions 03 et 04)

27. **Mémo 03, frise** : « 16 juin 1881 : école gratuite, laïque et obligatoire ». En 1881, l’école primaire publique devient seulement gratuite ; l’obligation (6-13 ans) et la laïcité de l’enseignement public datent de la loi du 28 mars 1882. *Mon choix* : votre carte savoir-faire et votre frise « Situer dans le temps ». *Autre option* : texte du mémo.
28. **Mémo 03, « Avant 1870 : la France est une monarchie »** : avant 1870, c’est le Second Empire (Napoléon III). *Mon choix* : « La France est un empire : Napoléon III la dirige » (Napoléon III n’est pas dans vos sources). *Autre option* : « La France n’est pas une république ».
29. **Mémo 03, la radio** transforme la vie à la Belle Époque : la radio n’entre dans les foyers qu’après la Première Guerre mondiale. *Mon choix* : « l’électricité, le téléphone et le cinéma ». *Autre option* : garder la radio.
30. **Bornes de la Belle Époque** : « avant 1914 » (mémo), « 1870-1914 » (mémo, « Ce qui change »), « 1880-1914 » (manuel). *Mon choix* : « vers 1880-1914 », sans question sur la date de début. *Autre option* : 1870-1914.
31. **Monument à la République, « édité entre 1880 et 1883 »** : le monument est inauguré en 1883 ; les cartes photochromes de ce type datent plutôt des années 1890. *Mon choix* : « fin du XIXᵉ siècle », aucune question de date. Le bonnet phrygien n’est pas lisible à cette résolution : pas de question sur la coiffure (question 2 de votre manuel). *Autre option* : votre légende.
32. **Lettre de Jules Ferry (« fac-similé »)** : c’est une reconstitution manuscrite (l’original est une circulaire imprimée) ; le texte reprend fidèlement des extraits de la lettre du 17 novembre 1883. *Mon choix* : légende « reconstitution ». *Autre option* : « fac-similé ».
33. **Photographie des femmes « La femme doit voter »** : sans date ; les tenues font penser aux années 1910-1920, peut-être après 1914. *Mon choix* : question « date → la légende ne le dit pas » ; la tâche « Démontre que… avant 1914 » est gardée (l’affirmation est vraie : les Françaises votent pour la première fois en 1945). *Autre option* : vous me donnez la date.
34. **Carte des empires coloniaux** : l’Islande est en rouge (« Empire anglais ») alors qu’elle dépend du Danemark ; l’Égypte est en bleu (« autres colonies ») alors qu’elle est occupée par les Britanniques dès 1882. *Mon choix* : aucune question sur ces deux territoires. *Autre option* : corriger la carte.
35. **Photographie du travail forcé** : ni date ni lieu ; elle ressemble aux chantiers du chemin de fer Congo-Océan (1921-1934), donc après la période étudiée. *Mon choix* : légende sans date, questions uniquement sur ce qui est visible. *Autre option* : retirer la photographie ou préciser sa source.
36. **Mémo 04, « XIXᵉ siècle (vers 1870-1914) »** : 1901-1914 appartient au XXᵉ siècle. *Mon choix* : « fin du XIXᵉ et début du XXᵉ siècle (vers 1870-1914) » ; QCM n° 84 corrigé. *Autre option* : texte du mémo.
37. **QCM n° 99** : le piège « Une métropole est un territoire sans gouvernement étranger » est vrai, donc défendable. *Mon choix* : remplacé par « Une métropole est un territoire dominé par sa colonie ». *Autre option* : retirer la question.
38. **Rani Lakshmibai** : la naissance est datée de 1828 ou de 1835 selon les sources. *Mon choix* : aucune question sur les dates de naissance des personnages. *Autre option* : —.
39. **Image « Les colonies françaises »** : votre légende « La France apportant le progrès et la civilisation » n’est pas le titre de l’image ; le titre imprimé est « Les colonies françaises » (dessin G. Dascher, gravure L. Geisler). *Mon choix* : les deux dans la légende. *Autre option* : votre légende seule.
40. **Caricature de Meyer** : titre exact « En Chine. Le gâteau des rois et… des empereurs », auteur **Henri** Meyer (et non Henry). *Mon choix* : corrigé dans la légende. *Autre option* : votre légende.

## Cas litigieux — étape 3 (notions 05 à 07)

**Décision de l’enseignante (02/12)** : mes choix sont validés pour les cas 41 à 55.

41. **Mémo 05, frise** : le génocide des Arméniens (1915) est placé après Verdun (1916). *Mon choix* : l’ordre chronologique (1915 avant 1916). *Autre option* : —.
42. **Mémo 05, « plus de 9 millions de morts »** : les estimations varient (de 9 à 10 millions de militaires, sans compter les civils). *Mon choix* : « des millions de morts », sans chiffre ni question sur ce nombre. *Autre option* : garder « plus de 9 millions ».
43. **Manuel 05, la plaque** : le manuel parle d’instituteurs « nés en Seine-et-Oise ». La plaque dit « Aux instituteurs de Seine-et-Oise, aux enfants de la commune, morts pour la patrie. Le département. 1914-1918 ». *Mon choix* : les questions suivent le texte de la plaque. *Autre option* : —.
44. **Photographie « Une guerre mondiale »** : ni auteur, ni date, ni lieu. L’image seule ne permet pas d’affirmer d’où vient le soldat. *Mon choix* : aucune question sur son origine ; la question « que permet de comprendre ce document ? » s’appuie sur la légende et votre carte savoir-faire (« des soldats venus des colonies participent aussi »). *Autre option* : vous me donnez la source et je précise la légende.
45. **Mémo 06, illustrations** : le pictogramme « antisémitisme » est une étoile de David (il associerait le symbole des victimes à la haine qu’elles subissent) ; le pictogramme « propagande » porte « Travail Famille Patrie », la devise de Vichy (1940), anachronique pour les années 1930 ; l’image « Le savais-tu ? » est une affiche nazie générée par IA. *Mon choix* : rien de tout cela n’est repris ; « Le savais-tu ? » réécrit sans image (les congés payés de 1936). *Autre option* : vous fournissez d’autres illustrations.
46. **Graphique chômage / vote nazi** : les valeurs du chômage sont approximatives ; les scores du parti nazi (2,6 %, 18,3 %, 37,3 %, 33,1 %) sont exacts. *Mon choix* : seulement des questions de tendance sur le chômage, et des valeurs précises uniquement pour les scores. *Autre option* : —.
47. **Texte « L’idéologie nazie », « parti fondé en 1919 »** : fondé en 1919 sous le nom de DAP, il devient le NSDAP en 1920. *Mon choix* : votre texte inchangé, aucune question sur 1919. *Autre option* : préciser « fondé en 1919, sous un autre nom ».
48. **« Guernica »** : l’œuvre est exclue (droits, voir plus haut). La QCM n° 136 demande ce que montre le tableau sans que l’élève le voie. *Mon choix* : je la garde, car elle se comprend avec la leçon. *Autre option* : la retirer, ou la garder seulement quand la classe a vu l’œuvre dans un livre.
49. **Mémo 07, frise** : le 18 juin 1940 est placé après le 22 juin. *Mon choix* : 18 juin (appel), puis 22 juin (armistice). *Autre option* : —.
50. **Mémo 07, « 1942-1944 : Résistance et persécutions »** : la Résistance commence dès 1940. *Mon choix* : « 1942-1944 : persécutions et déportations des Juifs de France ; la Résistance se développe ». *Autre option* : texte du mémo.
51. **Mémo 07, illustrations et vocabulaire** : le pictogramme de l’étoile jaune n’est pas repris (la frise garde une case vide), et les définitions reprises de la leçon 06 sont remplacées par le vocabulaire de la leçon 07 (occupation, Vichy, collaboration, Résistance, France libre, déportation, Shoah, Justes, débarquement, Libération, CECA, CEE). *Autre option* : reprendre le pictogramme.
52. **Affiche « À tous les Français »** : ce n’est pas le texte de l’appel radio du 18 juin, mais une affiche imprimée à Londres à l’été 1940. *Mon choix* : légende « elle reprend l’esprit de l’appel du 18 juin » ; aucune question ne la présente comme le discours radio. *Autre option* : —.
53. **Photographies de persécutions (Varsovie)** : *Mon choix* : aucune phrase « j’imagine » sur ces images et aucune question qui inviterait à inventer, pour respecter la mémoire des victimes (votre carte 3). *Autre option* : —.
54. **Fin de la guerre** : le mémo dit « 8 mai 1945 : fin de la guerre ». *Mon choix* : « fin de la guerre en Europe », comme votre carte 1 ; le 2 septembre 1945 (capitulation du Japon) est ajouté à la frise. *Autre option* : 8 mai seul.
55. **QCM n° 138** : l’explication renvoie au « document 7 » du manuel. *Mon choix* : « La légende indique une photographie de 1935… ». **QCM n° 132** : « dans l’exercice sur l’Allemagne » devient « d’après le graphique sur l’Allemagne (1928-1932) ». *Autre option* : textes d’origine.

## Cas litigieux — ressources complémentaires

En attendant votre réponse, *mon choix* est appliqué.

56. **Liens non vérifiés** (voir « Ressources complémentaires ») : Lumni et YouTube n’ont pas pu être consultés d’ici. *Mon choix* : tous les liens sont gardés, avec un titre tiré de leur adresse ; vous les testez une fois. *Autre option* : je ne garde que ceux que vous confirmez.
57. **Titres des vidéos YouTube** : leur titre exact n’a pas pu être lu, sauf pour la première. *Mon choix* : « Vidéo d’ouverture du chapitre », et « Vidéo YouTube placée à côté du portrait de Robespierre » pour celle de la page 15. *Autre option* : vous me donnez les titres.
58. **Vidéo Lumni « Un régime fasciste sous Hitler »** : le titre confond fascisme (Italie) et nazisme (Allemagne), que la leçon 06 distingue. *Mon choix* : affichée sous le titre « Le régime nazi sous Hitler », avec une note qui cite le titre Lumni. *Autre option* : retirer le lien.
59. **Vidéo « Guernica »** : un lien ne pose pas de problème de droits, contrairement à l’image elle-même. *Mon choix* : le lien est gardé dans la notion 06, avec une note. *Autre option* : retirer le lien.
60. **Vel d’Hiv et Shoah** : sujets sensibles. *Mon choix* : liens gardés avec la note « à visionner avant, de préférence en classe entière » ; ils ne sont proposés qu’au TNI, jamais à l’élève seul. *Autre option* : retirer les liens.
61. **« Un camp d’entraînement de tirailleurs sénégalais » (Lumni Enseignants)** : cet espace peut demander une connexion enseignant. *Mon choix* : lien gardé avec une note. *Autre option* : le retirer.
62. **Extrait d’« Apocalypse » (été 1914)** : série documentaire avec des images d’archives de guerre. *Mon choix* : lien gardé avec la note « à visionner avant ». *Autre option* : le retirer.

## Cas litigieux — espace enseignant (exercices 00 à 25)

En attendant votre réponse, *mon choix* est appliqué.

63. **Exercice 11, liste d’événements** : le manuel écrit « 9 novembre 1789 » (coup d’État de Bonaparte) et « 18 juin 1915 » (Waterloo). *Mon choix* : corrigé en 9 novembre 1799 et 18 juin 1815 dans l’exercice projeté et imprimé. *Autre option* : garder le texte du manuel (il faudra alors corriger le manuel).
64. **Exercice 13, document « L’avènement de Bonaparte / L’Empire »** (image de votre manuel) : « le code civile » (faute), « conquiert la grande majorité de l’Europe » et « deux millions d’hommes » sont des formulations fortes. *Mon choix* : l’image est reprise telle quelle ; les corrections ne reprennent pas ces deux affirmations. *Autre option* : vous corrigez l’image et je la remplace.
65. **Exercice 01, « Quel événement se déroule avant la prise de la Bastille ? »** : deux événements conviennent (ouverture des États généraux, serment du Jeu de paume). *Mon choix* : la correction donne les deux. *Autre option* : écrire « Quels événements… ».
66. **Exercice 21, frise** : les questions ne disent pas quoi écrire pour la date du chemin de fer ni pour le fait de « vers 1900 ». *Mon choix* : la correction suit la frise de votre leçon (1837, ligne Paris – Saint-Germain ; vers 1900, société de masse et progrès techniques). *Autre option* : vous me donnez la réponse attendue.
67. **Exercice 20** : le manuel titre le tableau « La Fonderie » ; son titre est « Le Laminoir » (décision de l’étape 1). *Mon choix* : la légende de l’appli (« Le Laminoir », appelé en classe « La Fonderie »). *Autre option* : —.
68. **Exercice 12, correction de la question 4** : j’ai ajouté le lieu, la cathédrale Notre-Dame de Paris, qui n’est pas écrit sur le document. *Mon choix* : gardé entre parenthèses. *Autre option* : le retirer.
69. **Questions à faire « dans ta tête »** (exercices 02, 05, 13, 14, 15) : au TNI et dans le PDF, elles sont affichées sous leur titre d’origine ; au TNI, leur correction s’affiche comme les autres. *Autre option* : ne pas les imprimer.

## Cas litigieux — espace enseignant (exercices 30 à 75)

En attendant votre réponse, *mon choix* est appliqué.

70. **Exercice 62, « Guernica »** : l’œuvre est protégée (Picasso, jusqu’en 2044) et reste absente de l’appli des élèves. *Mon choix* : l’image, recadrée depuis votre manuel, est incluse seulement dans l’espace enseignant chiffré, pour un affichage en classe, avec la mention « Œuvre protégée : affichage réservé à la classe ». *Autre option* : la retirer, et projeter à la place la vidéo Lumni « Guernica » (bouton 🎬 du mode En classe).
71. **Exercice 54** : l’affirmation à démontrer dit « victimes… nées en Seine-et-Oise », mais la plaque dit « aux instituteurs de Seine-et-Oise, aux enfants de la commune » (cas 43). *Mon choix* : affirmation raccourcie en « Cette plaque garde la mémoire des victimes de la guerre 14-18. » *Autre option* : garder votre phrase ; la correction devra dire qu’elle est en partie fausse.
72. **Exercice 61, liste d’événements** : « 1033 » au lieu de 1933, « pologne », « 2nd guerre mondiale ». *Mon choix* : corrigé (1933, Pologne, Seconde Guerre mondiale).
73. **Exercice 41** : la liste donne « 1885 – 1884 », et la phrase à compléter a trois trous pour « avant, après ou entre ». *Mon choix* : « 1884-1885 » ; la correction propose « en 1884-1885, après…, avant… » et accepte « entre ». *Autre option* : reformuler la phrase.
74. **Exercice 45** : les questions passent de 1 à 4 (2 et 3 manquent dans le manuel). *Mon choix* : numérotées de 1 à 5. *Autre option* : vous me donnez les questions 2 et 3.
75. **Exercice 34** : deux questions portent le numéro 4 dans le manuel ; la photographie n’est pas datée (cas 33). *Mon choix* : numérotation de 1 à 6 ; la correction ajoute que les Françaises votent pour la première fois en 1945.
76. **Exercice 30, « Quel symbole Marianne porte-t-elle sur la tête ? »** : le bonnet phrygien est difficile à voir sur la carte postale (cas 31). *Mon choix* : question gardée ; la correction précise qu’on le sait grâce à la leçon. *Autre option* : retirer la question.
77. **Exercice 73** : le manuel appelle l’affiche « L’Appel du 18 juin » ; c’est l’affiche « À tous les Français », imprimée à Londres à l’été 1940 (cas 52). *Mon choix* : la légende de l’appli.
78. **Exercice 71, frise** : pour le jalon « 1942-1944 », la correction reprend le libellé décidé au cas 50 ; pour « Débuts de la construction européenne », elle donne 1951 (CECA) et 1957 (traités de Rome).
79. **Exercice 61, « Le Front populaire gouverne la France ___ la guerre civile espagnole »** : le Front populaire (1936-1938) et la guerre d’Espagne (1936-1939) se chevauchent. *Mon choix* : « pendant ». *Autre option* : « au début de ».
80. **Exercice 72** : la correction s’en tient à ce qui est visible (personnes qui lèvent les mains devant un immeuble, soldats armés), sans nommer l’unité des soldats ni imaginer la suite, comme le demande la consigne.

## QCM de la leçon — mise à jour du 11/12 (audit puis « vas-y »)
Fait, sur les 19 points du rapport d’audit (tous appliqués) :
- **20 questions ajoutées par notion** (320 au total), marquées N1 à N20 dans `qcm.js` ; **14 questions de vocabulaire par notion** (112 sur 320, plus d’un tiers) ; **53 questions à exemple** : une petite situation inventée ou un document décrit, avec l’indice qui prouve la réponse rappelé dans l’explication (« Indice : … »).
- **Tous les mots-clés de la leçon sont testés** : par exemple la marche des femmes, Olympe de Gouges, La Fayette (00) ; l’émigré, Valmy (01) ; 1837, Zola, les Schneider (02) ; la tour Eiffel, Gambetta, Louise Michel (03) ; Rhodes, Livingstone, Rani Lakshmibai, 1492 (04) ; 28 juillet et 3 août 1914, Verdun, soldats des colonies (05) ; 1922, krach, totalitarisme, congés payés, Léon Blum (06) ; Shoah, Justes, France libre, Libération, Axe, 2 septembre 1945, traités de Rome, Churchill, Roosevelt, Adenauer, Schuman (07).
- **Longueurs équilibrées** : la bonne réponse n’est plus jamais nettement plus longue (avant : 76 questions) ; elle est la plus longue dans 15 % des questions et la plus courte dans 15 % (le hasard donnerait 25 %).
- **Mauvaises réponses plausibles** : les propositions absurdes ont été remplacées (pièges de dates, de mots proches, de personnages).
- **Corrections du rapport** : H00-15 et H06-6 (plus de renvoi à une frise non affichée) ; H00-17, H06-17, H07-15 (la réponse ne répète plus l’énoncé ; H07-15 n’a plus de proposition qui banalise la Shoah) ; H02-16 (« les usines d’une ville ») ; H03-14 (phrase de morale) ; H03-11 (nouveaux transports) ; H04-12 (piège choquant retiré) ; H04-13 → Livingstone ; H05-3 (« l’héritier du trône d’Autriche-Hongrie », sans le nom absent de la leçon) ; H05-6 (piège 1916 → 1912) ; H06-11 → la crise en Europe (1931-1932), plus de graphique invisible ; H06-15 → mesures du Front populaire (Guernica retiré, voir cas 48) ; H06-17 → Léon Blum ; H07-11 → la Shoah (doublon de H06-12 supprimé) ; H07-8 → la France libre (3ᵉ question sur la collaboration remplacée) ; frises renommées par période (H05-14, H06-14, H07-14).
- **Typographie** : espaces insécables partout avant ? ! : ; et dans les « ».
- **Rotation** (`content/qcm.js` et `store.js`) : chaque question proposée est notée dans le navigateur (compteur de séries, sans date ni donnée personnelle) ; la série suivante prend d’abord les questions jamais vues, puis les plus anciennes ; à égalité, l’ordre est tiré au hasard. Avec 40 questions par notion, 4 séries de 10 passent toutes les questions avant d’en reprendre une. Au TNI, c’est le navigateur de l’enseignante qui garde ce compteur.

À valider :
1. Les 160 questions ajoutées (N1 à N20 de chaque notion) et les 160 questions Wooflah retouchées (mauvaises réponses réécrites, quelques bonnes réponses raccourcies sans changer le sens).
2. Les exemples inventés (« Une femme de 1789 dit : « Nous avons faim, allons chercher le roi ! » », « Un soldat écrit en 1916… », etc.) : aucun n’est présenté comme une vraie citation.
3. Les distracteurs pris hors de la leçon mais faux sans ambiguïté (ex. « Marie-Antoinette », « Travail, Famille, Patrie », « Le 25 décembre 1944 »).

## Défauts corrigés (05/12, repérés dans l’app de géographie, même code)
1. **Récapitulatif En classe coupé sur un écran peu haut** (portable, TNI 16/9 avec la barre du navigateur) : les boutons « Rejouer / Quitter » sortaient de l’écran. Cause : `.flash { height: 100dvh; overflow: hidden; }` s’appliquait aussi à l’écran de fin. Correction dans `public/css/style.css` : `.flash.fend` reprend une hauteur libre et défile ; la barre de boutons `.fctrl` reste collée en bas (sticky).
2. **Deuxième projection dans l’espace enseignant sans plein écran** : en quittant, l’ancienne séance restait montée ; la séance suivante appelait son nettoyage, qui retirait `tni-play` de la nouvelle (en-tête visible, page qui défile). Correction dans `public/js/prof.js` (`play`) : on se détache en quittant (`ctx.mount(null)`), et la classe et les écouteurs sont posés après `ctx.mount`.
3. Vérifié au passage : au TNI, le texte de la projection ne descend jamais sous 16 px (la taille de départ tient compte des questions et des corrections, pas seulement du conteneur).
Tests ajoutés (`tests/e2e.py`) : taille « fenêtre » 1200 × 650 ; après chaque écran (réponses, En classe, récapitulatif, bilan), un garde vérifie qu’un bouton pour continuer ou quitter est visible ou atteignable en faisant défiler ; deux projections de suite gardent `body.tni-play` sans défilement ; texte ≥ 16 px en projection. Ces tests échouaient avec l’ancien code (8 erreurs) et passent avec la correction. Dernier passage : **3 975 contrôles, 0 problème**.

## BEX — Décisions validées (consignes de l’enseignante, 05/12)
- Même principe que Calcul mental CM2 : A4 paysage, une feuille par exercice, exercice au recto, correction au verso (retournement bord court) ; cursive Playwrite FR Moderne en bleu sur Seyès SVG ; titre rouge #c62828 souligné sur la 1re ligne ; zoom adaptatif ×4 → ×1 ; lignes posées sur les grandes lignes (écart ≤ 0,3 mm) ; fond blanc, traits pleins, logo et Seyès en image/SVG.
- Recto : texte jamais sous 14 pt, aucun débordement ; documents de l’appli ou du coffre (aucune recopie), jamais agrandis jusqu’au flou.
- Verso : questions « dans ta tête » exclues ; champ `cahier` quand la correction n’est pas ce que l’élève écrit ; frise = lignes écrites ; rien n’est tronqué.
- Titre rouge : « Histoire : {titre de la leçon} ({n°}) ».
- **Méthode DANSS au verso** : un court texte du niveau d’un élève de CM2, une phrase par lettre (date, auteur, nature, source, sujet), qui se lit comme un paragraphe ; une information absente de la légende est écrite comme absente (« La légende ne donne pas sa source. »), jamais inventée.
- **Coloriage** : au verso, l’élève colorie : « Je colorie la période : 1880 ▬ 1914 », avec une bande coloriée (dans la couleur demandée, sinon orange) ; champ `cahier: { colorie: [1880, 1914], couleur: 'bleu' }`.
- **Netteté des images** : 150 ppp au moins (choix laissé à Claude, 05/12) : une image n’est jamais agrandie au-delà ; 43 des 48 rectos sont limités par cette règle.
- **Taille minimale du verso** : ×1, c’est-à-dire la taille réelle de l’écriture dans un cahier Seyès (lettres de 2 carreaux, interligne de 8 mm). On ne descend pas en dessous (l’écriture ne correspondrait plus au cahier) : un verso trop long à ×1 est raccourci par un texte `cahier` à valider.

## BEX — À valider (étape 2 : textes du verso des 48 exercices)
1. **Tous les versos sont rédigés** (champ `cahier` dans `prive/exercices.mjs`, chiffré) : phrases complètes, au niveau d’un élève de CM2, sans information absente des documents. Les réponses du manuel déjà rédigées comme l’élève les écrit sont gardées telles quelles.
2. **Réponses « deux parmi… »** : l’élève écrit deux éléments choisis dans une phrase (exemple 60 : « Hitler est associé à l’Allemagne, Mussolini à l’Italie et Léon Blum à la France. »).
3. **Frises** (01, 11, 21, 31, 41, 51, 61, 71) : une ligne par date, dans l’ordre chronologique ; coloriage quand il est demandé (5 frises en orange : 1793-1794, 1880-1914, 1870-1914, 1914-1918, 1936-1939 ; 1939-1945 en bleu, comme le demande la consigne).
4. **DANSS** (05, 15, 25, 35, 45, 55, 65, 75) : une phrase par lettre ; une information absente est écrite comme absente (65 : « Non : la légende ne donne ni l’auteur ni la source. »).
5. **Remises en ordre numérotées** (71, question 3) : l’élève recopie les faits numérotés 1 à 5 dans l’ordre.
6. **Taille d’écriture** : zoom des versos ×2 (7), ×1,75 (4), ×1,5 (12), ×1,25 (21), ×1 (4 : 32, 35, 71, 75). Les 4 à ×1 ont la taille réelle du cahier et tiennent sans coupure : aucun texte à raccourcir.
7. Exercice 70, question 5 : le manuel répond déjà « collaboration » à la question 4 ; la phrase de la question 5 a été tournée autrement pour ne pas se répéter (« Elle montre que le régime de Vichy accepte de travailler avec l’Allemagne nazie. »).

## BEX — Validé à l’étape 1 (« je suis tes choix »)
1. **Netteté des images** : 150 ppp gardés (images de 8 à 13 cm, frises pleine largeur). Pour des documents plus grands, il faudrait des versions plus grandes recadrées depuis le manuel, dans `prive/img/` (chiffrées).
2. **Disposition du recto** : choisie automatiquement parmi « document à gauche » (38 à 62 % de la largeur) et « document en haut » (frises et documents très larges), avec plusieurs dispositions pour 2 ou 3 documents (colonne, ligne, grille) : on garde celle où les documents sont les plus grands.
3. **Légendes des documents à 14 pt** au recto (règle « jamais sous 14 pt »), ce qui prend un peu de place aux images.
4. **Questions « dans ta tête »** : au recto en italique, sans ligne ; exclues du verso.
5. **Textes `cahier` des exemples (00, 01, 25, 31)** : phrases complètes que l’élève écrit, par exemple « Les trois personnages sont un paysan, un noble et un homme d’Église. » ; frises de 01 et 31 en lignes datées, dans l’ordre chronologique ; DANSS de 25 en 5 phrases ; coloriage de 31. Les 44 autres sont rédigés à l’étape 2 (ci-dessus).
6. **Typographie** : apostrophe courbe, espace insécable avant ? ! ; : et dans les guillemets, « 1er » et « ᵉ » en exposant, espace insécable dans les milliers et avant %.
7. **Fidélité au manuel** : 18 écarts voulus, listés et justifiés dans `tests/bex.mjs` (fautes du manuel corrigées : « ce décors », « Répond par une phrase », « en le numérotant… suivant » ; cas 63 et 73 ; reprises de consigne ; coupures de mise en page du PDF). Le texte de l’exercice 21 a été remis exactement comme dans le manuel (« écris les dates et faits historiques qui manquent »).

## Pont avec « Dans ma classe ! »
Trois changements seulement : `public/js/pont-prof.js` (commun à toutes les applis), `public/js/pont-appli.js` (propre à Histoire) et une ligne d'import dans `public/js/app.js`.
Le pont est inactif quand l'appli est ouverte normalement. Il n'obéit qu'à l'adresse écrite dans `ORIGINES` (`pont-prof.js`), et ne donne les exercices qu'avec le mot de passe de l'espace enseignant, qui n'est enregistré nulle part.
Tests : `node tests/pont.mjs`.
Dans « Dans ma classe ! » seulement, `pont-appli.js` présente « En classe » avec le document à gauche et les questions en grand à droite, pour une lecture de loin.
