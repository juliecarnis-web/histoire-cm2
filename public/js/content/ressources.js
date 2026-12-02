// Ressources complémentaires du manuel de l'enseignante (liens du PDF « C3-CM2-MANUEL-HIST »).
// Affichées seulement dans le mode « En classe » : l'enseignante choisit quand les montrer.
// Champs : notion, doc (document de l'appli auquel le manuel rattache le lien, ou null), type, titre, source, url, note (facultatif).
// Les titres des liens Lumni sont tirés de leur adresse : Lumni n'a pas pu être consulté pour les vérifier (voir README).

export const TYPES = {
  video: { ico: '🎬', label: 'Vidéo' },
  quiz: { ico: '❓', label: 'Quiz' },
  article: { ico: '📄', label: 'Article' },
  dossier: { ico: '🗂', label: 'Dossier' },
  serie: { ico: '📺', label: 'Série' },
};

const L = (notion, doc, type, titre, url, note) => ({ notion, doc, type, titre, source: /youtu/.test(url) ? 'YouTube' : /canope/.test(url) ? 'Canopé' : /enseignants\.lumni/.test(url) ? 'Lumni Enseignants' : 'Lumni', url: url.replace(/^http:/, 'https:'), note });
const YT = 'Vidéo d’ouverture du chapitre';

export const RESSOURCES = [
  // 00 · 1789
  L('00', null, 'video', 'La Révolution française CM1-CM2 (Maître Lucas, 8 min 53)', 'https://youtu.be/D8fel30lK78'),
  L('00', 'd00-caricature', 'video', '1789, la Révolution française', 'http://www.lumni.fr/video/1789-la-revolution-francaise-2-avril'),
  L('00', null, 'article', 'La Révolution française (pour la frise)', 'http://www.lumni.fr/article/la-revolution-francaise'),
  L('00', 'd00-bastille', 'video', 'La prise de la Bastille', 'http://www.lumni.fr/video/la-prise-de-la-bastille'),
  L('00', 'd00-doleances', 'quiz', 'Révolution : les fondations d’une France nouvelle', 'http://www.lumni.fr/quiz/revolution-les-fondations-d-une-france-nouvelle'),
  L('00', 'd00-ddhc-texte', 'video', 'La Déclaration des droits de l’homme en 1789', 'http://www.lumni.fr/video/la-declaration-des-droits-de-l-homme-en-1789'),
  L('00', 'd00-serment', 'video', 'Le Serment du Jeu de paume', 'http://www.lumni.fr/video/le-serment-du-jeu-de-paume-1'),
  // 01 · République et Napoléon
  L('01', null, 'video', YT, 'https://www.youtube.com/watch?v=6UDWVNKzq4c&list=PLrxRB4eFSfEmGOyS7zSh16pjK7nplcVMu&index=11'),
  L('01', 'd01-louis', 'video', 'Révolution française : la chute de la monarchie en août 1792', 'http://www.lumni.fr/video/revolution-francaise-la-chute-de-la-monarchie-en-aout-1792'),
  L('01', null, 'article', 'Fin XVIIIᵉ – début XXᵉ : les grandes dates de l’histoire de France (pour la frise)', 'http://www.lumni.fr/article/fin-xviiie-debut-xxe-les-grandes-dates-de-l-histoire-de-france'),
  L('01', 'd01-sacre', 'video', 'Le sacre de l’empereur Napoléon Iᵉʳ', 'http://www.lumni.fr/video/le-sacre-de-l-empereur-napoleon-1er'),
  L('01', null, 'video', 'Bonaparte devient Napoléon Iᵉʳ, empereur des Français', 'http://www.lumni.fr/video/bonaparte-devient-napolon-ier-empereur-des-franais'),
  L('01', 'd01-codecivil', 'video', '21 mars 1804 : Napoléon promulgue le Code civil', 'http://www.lumni.fr/video/21-mars-1804-napoleon-promulgue-le-code-civil'),
  L('01', 'd01-robespierre', 'video', 'Vidéo YouTube placée à côté du portrait de Robespierre', 'https://youtu.be/PWGtumuBKQc'),
  L('01', 'd01-decret', 'quiz', 'La République et la Terreur (1792-1794)', 'http://www.lumni.fr/quiz/la-republique-et-la-terreur-1792-1794'),
  L('01', 'd01-danton', 'article', 'La Révolution française : les personnages clés', 'https://www.lumni.fr/article/la-revolution-francaise-les-personnages-cles'),
  L('01', 'd01-codecivil', 'video', 'L’incroyable héritage de Napoléon', 'http://www.lumni.fr/video/l-incroyable-heritage-de-napoleon'),
  // 02 · Révolution industrielle
  L('02', null, 'video', YT, 'https://youtu.be/M6SMA7H2fEY'),
  L('02', 'd02-menzel', 'quiz', 'Progrès, innovations et inventions', 'http://www.lumni.fr/quiz/progres-innovations-et-inventions'),
  L('02', 'd02-monet', 'video', 'Le chemin de fer', 'http://www.lumni.fr/video/le-chemin-de-fer'),
  L('02', 'd02-adler', 'video', '1864 : le droit de grève et le monde ouvrier', 'http://www.lumni.fr/video/1864-le-droit-de-greve-et-le-monde-ouvrier'),
  // 03 · Belle Époque et Jules Ferry
  L('03', null, 'video', YT, 'https://youtu.be/DffHiTe5vEw'),
  L('03', 'd03-monument', 'video', 'L’origine de la IIIᵉ République', 'http://www.lumni.fr/video/lorigine-de-la-iiie-rpublique'),
  L('03', 'd03-ecole', 'video', 'La IIIᵉ République et l’école', 'http://www.lumni.fr/video/la-iiie-republique-et-lecole'),
  L('03', 'd03-ferry', 'video', 'Comment Jules Ferry a-t-il rendu l’école obligatoire ?', 'http://www.lumni.fr/video/comment-jules-ferry-a-t-il-rendu-l-ecole-obligatoire'),
  L('03', 'd03-femmes', 'video', 'Les suffragettes et le droit des femmes', 'http://www.lumni.fr/video/les-suffragettes-et-le-droit-des-femmes'),
  L('03', 'd03-affiche', 'video', 'Les Expositions universelles de 1889 et 1900', 'http://www.lumni.fr/video/les-expositions-universelles-de-1889-et-1900'),
  // 04 · L'Europe coloniale
  L('04', null, 'video', 'Les douze mots de l’histoire : colonisation (Les Fondamentaux)', 'https://lesfondamentaux.reseau-canope.fr/video/francais/vocabulaire/les-douze-mots-de-lhistoire/colonisation'),
  L('04', 'd04-carte', 'video', 'De la fin des empires coloniaux à nos jours', 'http://www.lumni.fr/video/de-la-fin-des-empires-coloniaux-a-nos-jours-1'),
  L('04', 'd04-travail', 'video', 'Comment fonctionnaient les colonies ?', 'http://www.lumni.fr/video/comment-fonctionnaient-les-colonies-1'),
  L('04', 'd04-propagande', 'video', 'Indigènes et code de l’indigénat (1830-1887)', 'http://www.lumni.fr/video/indigenes-et-code-de-l-indigenat-1830-1887'),
  L('04', 'd04-chine', 'video', 'Saïgon, ville coloniale d’Indochine française à la fin du XIXᵉ siècle', 'http://www.lumni.fr/video/saigon-ville-coloniale-d-indochine-francaise-a-la-fin-du-xixe-siecle'),
  // 05 · Première Guerre mondiale
  L('05', null, 'video', YT, 'https://www.youtube.com/watch?v=KLfROnjiYhc&list=PLrxRB4eFSfEmGOyS7zSh16pjK7nplcVMu&index=2'),
  L('05', 'd05-tranchee', 'video', 'Pourquoi appelle-t-on les soldats de la Première Guerre mondiale les Poilus ?', 'http://www.lumni.fr/video/pourquoi-appelle-t-on-les-soldats-de-la-premiere-guerre-mondiale-les-poilus'),
  L('05', null, 'dossier', 'La guerre de 1914-1918 (pour la frise)', 'http://www.lumni.fr/dossier/la-guerre-de-1914-1918-premiere-guerre-mondiale'),
  L('05', 'd05-depart', 'video', 'Été 1914, l’insouciance à la veille de la guerre (Apocalypse)', 'http://www.lumni.fr/video/ete-1914-l-insouciance-a-la-veille-de-la-guerre-apoclaypse-la-1ere-guerre-mondiale', 'Série documentaire avec images d’archives de guerre : à visionner avant.'),
  L('05', 'd05-usine', 'video', 'Les paysannes dans la guerre', 'http://www.lumni.fr/video/les-paysannes-dans-la-guerre'),
  L('05', 'd05-plaque', 'video', 'À quoi ça sert de se souvenir de la Première Guerre mondiale ?', 'http://www.lumni.fr/video/a-quoi-ca-sert-de-se-souvenir-de-la-1re-guerre-mondiale'),
  L('05', 'd05-mondiale', 'video', 'Un camp d’entraînement de tirailleurs sénégalais sur la Côte d’Azur (muet)', 'https://enseignants.lumni.fr/fiche-media/00000001031/un-camp-d-entrainement-de-tirailleurs-senegalais-sur-la-cote-d-azur-muet.html', 'Espace enseignants : une connexion peut être demandée.'),
  // 06 · Crise des années 30, dictatures
  L('06', null, 'video', YT, 'https://youtu.be/ZnJfjjpWwfQ'),
  L('06', 'd06-portraits', 'video', 'Qui était Adolf Hitler ?', 'http://www.lumni.fr/video/qui-etait-adolf-hitler'),
  L('06', 'd06-portraits', 'serie', 'Mussolini, l’homme qui voulait être César', 'http://www.lumni.fr/programme/mussolini-l-homme-qui-voulait-etre-cesar'),
  L('06', 'd06-portraits', 'serie', 'Face à l’histoire : Léon Blum, une vie héroïque', 'http://www.lumni.fr/serie/face-a-l-histoire-leon-blum-une-vie-heroique'),
  L('06', null, 'video', 'Guernica', 'http://www.lumni.fr/video/guernica-ndash-0318', 'Le tableau n’est pas dans l’appli (droits) : cette vidéo permet de le montrer en classe.'),
  L('06', 'd06-graphique', 'video', 'Seconde Guerre mondiale : de la montée du parti nazi à la fuite des cerveaux', 'http://www.lumni.fr/video/seconde-guerre-mondiale-de-la-montee-du-parti-nazi-a-la-fuite-des-cerveaux'),
  L('06', 'd06-ideologie', 'video', 'Le régime nazi sous Hitler', 'http://www.lumni.fr/video/un-regime-fasciste-sous-hitler', 'Titre Lumni : « Un régime fasciste sous Hitler ». La leçon distingue fascisme (Italie) et nazisme (Allemagne).'),
  L('06', 'd06-revue', 'video', 'Adolf Hitler, la fulgurante ascension nazie', 'http://www.lumni.fr/video/adolf-hitler-la-fulgurante-ascension-nazie'),
  // 07 · Seconde Guerre mondiale, Europe
  L('07', null, 'video', YT, 'https://youtu.be/JHgwlJSxBuw'),
  L('07', 'd07-montoire', 'video', 'Le régime de Vichy', 'http://www.lumni.fr/video/le-regime-de-vichy'),
  L('07', 'd07-varsovie', 'video', 'La rafle du Vel d’Hiv : des familles entières arrêtées', 'http://www.lumni.fr/video/la-rafle-du-vel-d-hiv-des-familles-entieres-arretees', 'Sujet sensible : à visionner avant, de préférence en classe entière.'),
  L('07', 'd07-appel', 'video', 'L’appel du 18 juin', 'http://www.lumni.fr/video/l-appel-du-18-juin'),
  L('07', 'd07-justes', 'video', 'Comment on se souvient de la Shoah', 'http://www.lumni.fr/video/comment-on-se-souvient-de-la-shoah', 'Sujet sensible : à visionner avant, de préférence en classe entière.'),
  L('07', 'd07-europe', 'video', 'C’est quoi l’Union européenne ?', 'http://www.lumni.fr/video/c-est-quoi-l-union-europeenne'),
];

/** Ressources d'une notion, celles du document affiché en premier. */
export function ressourcesOf(notion, docIds = []) {
  const list = RESSOURCES.filter((r) => r.notion === notion);
  const here = list.filter((r) => r.doc && docIds.includes(r.doc));
  return { here, other: list.filter((r) => !here.includes(r)) };
}
