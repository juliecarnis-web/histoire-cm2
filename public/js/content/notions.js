// Contenus pédagogiques : leçon (« Je retiens »), méthode en 4 étapes.
// Sources : mémos de la classe (Histoire CM2) et cartes « savoir-faire » (images dans assets/slides/nXX-1.jpg … nXX-4.jpg).
// « Je retiens » : repris des mémos, avec les corrections listées dans le README (cas litigieux) — À VALIDER.
// Une notion sans contenu est affichée « Bientôt » (ready: false).
import { H } from './histoire.js';
import { DOCS, byDoc } from './docs.js';
import { imgSrc, lecSrc } from '../lib.js';

// Progression de la classe (00 à 07).
const PROG = [
  ['00', '1789, une année sans pareille', '1789, une année sans pareille'],
  ['01', 'La Première République et Napoléon', 'République et Napoléon'],
  ['02', 'La révolution industrielle', 'La révolution industrielle'],
  ['03', 'La Belle Époque et Jules Ferry', 'Belle Époque et Jules Ferry'],
  ['04', 'L’Europe coloniale', 'L’Europe coloniale'],
  ['05', 'La Première Guerre mondiale', 'La Première Guerre mondiale'],
  ['06', 'La crise des années 30 et la montée des dictatures', 'Crise des années 30, dictatures'],
  ['07', 'La Seconde Guerre mondiale et la construction européenne', 'Seconde Guerre mondiale, Europe'],
];

const slide = (id, k, alt) => ({ t: 'html', html: `<figure class="slide"><img src="assets/slides/${id}-${k}.jpg" alt="${alt}" loading="lazy" width="1000" height="710"></figure>` });

/** Frise de la leçon (dates à connaître par cœur). */
const frise = (id) => ({ t: 'html', html: `<div class="hfrise-wrap"><p class="hf-title">Frise chronologique — dates à connaître par cœur</p><ol class="hfrise">${H[id].frise.map(([d, , , e], k) => `<li>${H[id].ico?.[k] ? `<img class="hf-ico" src="${lecSrc(H[id].ico[k])}" alt="" loading="lazy">` : '<span class="hf-ico" aria-hidden="true"></span>'}<b>${d}</b><span>${e}</span></li>`).join('')}</ol></div>` });
/** Les personnages importants (portraits dessinés du mémo). */
const persos = (id) => ({ t: 'html', html: `<div class="hpersos"><p class="hf-title">Les personnages importants</p><ul>${H[id].persos.map(([p, r], k) => `<li><img src="${lecSrc(`${id}-p${k + 1}.jpg`)}" alt="${p}" loading="lazy"><b>${p}</b><span>${r}</span></li>`).join('')}</ul></div>` });
/** « Le savais-tu ? » */
const savais = (id) => ({ t: 'html', html: `<div class="hsavais${H[id].savais[0] ? '' : ' noimg'}">${H[id].savais[0] ? `<img src="${lecSrc(H[id].savais[0])}" alt="" loading="lazy">` : ''}<div><p class="hf-title">Le savais-tu ?</p><p>${H[id].savais[1]}</p></div></div>` });
/** Les documents étudiés de la notion, en vignettes. */
const docs = (id) => ({ t: 'html', html: `<div class="hdocs"><p class="hf-title">Les documents de la leçon</p><ul>${DOCS.filter((d) => d.notion === id).map((d) => `<li><img src="${imgSrc(d.id)}" alt="${d.alt.replace(/"/g, '&quot;')}" loading="lazy"><span>${d.titre}</span></li>`).join('')}</ul></div>` });
/** Vignette d'un document à côté d'un point de la leçon. */
const th = (docId) => `<img class="pt-thumb" src="${imgSrc(docId)}" alt="${byDoc[docId].titre.replace(/"/g, '&quot;')}" loading="lazy">`;
/** Tableau « avant / après ». */
const change = (title, a, b, rows) => ({ t: 'html', html: `<table class="table hchange"><caption>${title}</caption><thead><tr><th>${a}</th><th>${b}</th></tr></thead><tbody>${rows.map(([x, y]) => `<tr><td>${x}</td><td>${y}</td></tr>`).join('')}</tbody></table>` });

const CONTENT = {
  // ───────────────────────── 00
  '00': {
    retiens: {
      points: [
        `${th('d00-caricature')}En 1789, le peuple français en a assez des injustices. La société d’<b>Ancien Régime</b> est divisée en <b>trois ordres</b> : le clergé, la noblesse et le <b>tiers état</b>. Le roi Louis XVI a tous les pouvoirs : c’est une <b>monarchie absolue</b>.`,
        `${th('d00-serment')}Le <b>5 mai</b>, les <b>États généraux</b> sont réunis pour trouver des solutions. Le <b>20 juin</b>, au <b>serment du Jeu de paume</b>, les députés du tiers état, qui se sont proclamés <b>Assemblée nationale</b>, jurent de donner une Constitution à la France.`,
        `${th('d00-bastille')}Le <b>14 juillet</b>, le peuple de Paris prend la <b>Bastille</b>, prison royale, symbole du pouvoir absolu du roi.`,
        `${th('d00-ddhc-tableau')}Dans la nuit du <b>4 août</b>, les <b>privilèges</b> sont supprimés. Le <b>26 août</b>, la <b>Déclaration des droits de l’homme et du citoyen</b> proclame que les hommes naissent et demeurent libres et égaux en droits.`,
        `Les <b>5 et 6 octobre</b>, des femmes marchent sur Versailles pour réclamer du pain ; le roi est ramené à Paris.`,
      ],
      idea: `1789 est une année décisive : les Français se révoltent contre l’Ancien Régime, obtiennent des droits nouveaux et commencent à construire une société plus libre et plus égale.`,
      top: [frise('00')],
      viz: [persos('00'), savais('00'), docs('00'), change('Ce qui change après 1789', 'Avant 1789', 'Après 1789', [
        ['Le roi a tous les pouvoirs.', 'Le roi doit partager le pouvoir avec les représentants de la nation.'],
        ['La société est divisée en trois ordres, avec des privilèges.', 'Les privilèges sont supprimés. Tous les citoyens sont égaux devant la loi.'],
        ['Il n’existe pas de droits pour tous.', 'Les droits de l’homme et du citoyen sont proclamés.'],
        ['Les impôts ne sont pas les mêmes pour tous.', 'Les impôts sont répartis plus équitablement.'],
      ])],
      traps: [
        `Ne confonds pas le <b>14 juillet</b> (prise de la Bastille) et le <b>4 août</b> (abolition des privilèges).`,
        `En 1789, la France a toujours un roi : la République n’est proclamée qu’en <b>1792</b>.`,
        `L’égalité reste incomplète : les femmes n’obtiennent pas le droit de vote.`,
        `La date de création d’une image peut être différente de la date de l’événement : le Serment du Jeu de paume est peint en 1791, l’événement a lieu en 1789.`,
      ],
    },
    procedure: [
      { title: 'J’identifie et je situe', text: `Je nomme l’événement ou le personnage, puis je donne sa date et son rôle. Toutes ces dates sont en 1789, au XVIIIᵉ siècle. <i>Exemple : Louis XVI est le roi de France en 1789.</i>`, viz: [slide('n00', 1, 'Carte 1 : les six dates de 1789 et un exemple.')] },
      { title: 'Je décris et je raconte', text: `Je réponds à : qui ? où ? quand ? que se passe-t-il ? Je raconte dans l’ordre avec des phrases complètes (d’abord, puis, enfin). Pour décrire une image, je dis ce que je vois ; pour raconter, j’ajoute ce que j’ai appris.`, viz: [slide('n00', 2, 'Carte 2 : raconter la prise de la Bastille ; la marche des femmes sur Versailles.')] },
      { title: 'Je justifie avec des faits', text: `Je réponds à la question, puis j’apporte un fait précis de la leçon ou un indice du document, avec « car » ou « parce que ». <i>1789 transforme la société car l’Assemblée vote l’abolition des privilèges le 4 août et adopte la Déclaration le 26 août.</i>`, viz: [slide('n00', 3, 'Carte 3 : pourquoi 1789 est-elle une année de rupture ? Réponse modèle, lexique et nuance.')] },
      { title: 'Je présente un document', text: `Je lis le titre, la légende et la source. Je repère sa <b>nature</b>, son <b>auteur</b>, sa <b>date</b> et son <b>sujet</b> (méthode DANSS). <i>Ce document est… Il a été écrit ou réalisé par… en… Il parle de…</i> Si une information manque, je ne l’invente pas.`, viz: [slide('n00', 4, 'Carte 4 : présenter la Déclaration des droits de l’homme et du citoyen.')] },
    ],
  },
  // ───────────────────────── 01
  '01': {
    retiens: {
      points: [
        `En <b>septembre 1792</b>, la monarchie est remplacée par la <b>Première République</b>. Une assemblée de députés, la <b>Convention</b>, dirige la France de 1792 à 1795.`,
        `${th('d01-louis')}Louis XVI est jugé, puis exécuté le <b>21 janvier 1793</b>.`,
        `${th('d01-decret')}La République affronte des guerres et des révoltes. Pendant la <b>Terreur</b> (1793-1794), de nombreux ennemis de la Révolution sont condamnés ; Robespierre y joue un rôle majeur.`,
        `${th('d01-codecivil')}Le <b>9 novembre 1799</b> (18 brumaire an VIII), le général Bonaparte prend le pouvoir par un <b>coup d’État</b> et établit le <b>Consulat</b>. En 1804, il fait adopter le <b>Code civil</b>.`,
        `${th('d01-sacre')}Le <b>2 décembre 1804</b>, Napoléon Iᵉʳ est sacré empereur : c’est l’<b>Empire</b>. Il conserve certains acquis de la Révolution, mais il limite les libertés. Après plusieurs défaites, il perd le pouvoir en <b>1815</b> (Waterloo).`,
      ],
      idea: `De 1792 à 1815, la France passe de la Première République à l’Empire. La Révolution a supprimé les privilèges et proclamé l’égalité en droits, et Napoléon a organisé durablement le pays.`,
      top: [frise('01')],
      viz: [persos('01'), savais('01'), docs('01'), change('Ce qui change', 'Avant 1792', 'Sous Napoléon', [
        ['Le pouvoir appartient au roi. La monarchie est héréditaire.', 'Le pouvoir est concentré entre les mains de Napoléon, Premier consul puis empereur.'],
        ['Les lois varient selon les personnes et les régions.', 'Le Code civil (1804) établit les mêmes lois pour tous les Français.'],
        ['La société est divisée en trois ordres, avec des privilèges.', 'Les privilèges ont été supprimés ; les citoyens sont égaux devant la loi.'],
        ['Les libertés sont limitées par l’arbitraire royal.', 'Des libertés sont reconnues, mais limitées sous l’Empire (presse contrôlée).'],
      ])],
      traps: [
        `Ne confonds pas le <b>Consulat</b> (1799-1804, Bonaparte Premier consul) et l’<b>Empire</b> (à partir de 1804, Napoléon Iᵉʳ empereur).`,
        `Le Sacre est peint par David en 1805-1807 : l’événement, lui, a lieu le <b>2 décembre 1804</b>.`,
        `Un coup d’État est une prise du pouvoir par la force, sans respecter les règles : ce n’est pas une élection.`,
      ],
    },
    procedure: [
      { title: 'J’identifie et je situe', text: `Je nomme le personnage ou l’événement, puis je lui donne sa date et son rôle. 1792 et 1799 : XVIIIᵉ siècle ; 1804 et 1815 : XIXᵉ siècle.`, viz: [slide('n01', 1, 'Carte 1 : les dates de 1792 à 1815.')] },
      { title: 'Je décris et je raconte', text: `Je raconte dans l’ordre : qui ? quand ? que se passe-t-il ? quelles conséquences ? <i>En 1792, la République remplace la monarchie. En 1799, Bonaparte prend le pouvoir par un coup d’État. En 1804, Napoléon devient empereur. Après sa défaite à Waterloo, il perd le pouvoir en 1815.</i>`, viz: [slide('n01', 2, 'Carte 2 : raconter de la République à l’Empire.')] },
      { title: 'Je justifie avec des faits', text: `Je réponds à la question, puis j’utilise « car » ou « parce que » et un fait précis. <i>Napoléon conserve certains acquis de la Révolution (le Code civil, l’égalité devant la loi), mais son pouvoir est autoritaire : il limite les libertés.</i>`, viz: [slide('n01', 3, 'Carte 3 : Napoléon conserve-t-il les acquis de la Révolution ?')] },
      { title: 'Je présente un document', text: `Je lis le titre, la légende et la source pour trouver sa nature, son auteur, sa date et son sujet. Pour une image du sacre, je décris ce que je vois, puis je relie la scène au sacre de Napoléon, le 2 décembre 1804. <i>Ce document est… Il a été réalisé par… en… Il représente…</i>`, viz: [slide('n01', 4, 'Carte 4 : présenter le tableau du sacre ; rappels et petit contrôle.')] },
    ],
  },
  // ───────────────────────── 02
  '02': {
    retiens: {
      points: [
        `${th('d02-menzel')}Au XIXᵉ siècle, les machines remplacent peu à peu le travail artisanal dans les usines : c’est l’<b>industrialisation</b>. Elle commence <b>vers 1780</b> en Angleterre et se développe en France <b>vers 1830</b>.`,
        `Le <b>charbon</b> et la <b>machine à vapeur</b> (perfectionnée par James Watt) fournissent l’énergie nécessaire à l’industrie et aux transports. Les industries du textile, du fer et de l’acier se développent.`,
        `${th('d02-monet')}Le <b>chemin de fer</b> transporte plus vite les voyageurs et les marchandises. En 1837, la ligne Paris – Saint-Germain ouvre : le trajet ne dure plus que 30 minutes.`,
        `${th('d02-exode')}De nombreux habitants quittent les campagnes pour travailler en ville : c’est l’<b>exode rural</b>. Les usines et les gares transforment les paysages et font grandir les villes (<b>urbanisation</b>). Pourtant, la France reste majoritairement rurale au XIXᵉ siècle.`,
        `${th('d02-girardet')}Les <b>ouvriers</b> travaillent beaucoup pour de faibles salaires. L’industrialisation enrichit une partie de la <b>bourgeoisie</b> et transforme profondément la société.`,
      ],
      idea: `L’industrialisation transforme la production, les transports, les paysages et la société française au XIXᵉ siècle. Elle apporte des progrès, mais aussi de nouvelles difficultés pour une grande partie de la population.`,
      top: [frise('02')],
      viz: [persos('02'), savais('02'), docs('02'), change('Ce qui change au XIXᵉ siècle', 'Avant (fin du XVIIIᵉ siècle)', 'Après (fin du XIXᵉ siècle)', [
        ['La production est artisanale et réalisée à la main.', 'La production se fait dans les usines, avec des machines.'],
        ['On utilise surtout la force humaine ou animale.', 'Les machines à vapeur et le charbon fournissent l’énergie.'],
        ['Les transports sont lents et peu nombreux.', 'Le chemin de fer et les bateaux à vapeur se développent.'],
        ['La majorité des habitants vit à la campagne.', 'Les villes grandissent, mais la France reste majoritairement rurale.'],
        ['La société est organisée en ordres (Ancien Régime).', 'La société est divisée en classes sociales (bourgeoisie, ouvriers…).'],
      ])],
      traps: [
        `Ne confonds pas l’<b>exode rural</b> (le départ des campagnes) et l’<b>urbanisation</b> (la croissance des villes).`,
        `L’industrialisation ne profite pas à tous de la même façon : des progrès, mais aussi la pauvreté de nombreux ouvriers.`,
        `Je distingue ce que je vois dans un document de ce que je sais grâce à la leçon.`,
      ],
    },
    procedure: [
      { title: 'J’identifie et je situe', text: `Je nomme une invention, un personnage ou une transformation, et je la situe dans le temps. <i>Vers 1780 : industrialisation en Angleterre. Vers 1830 : essor en France. 1837 : ligne Paris – Saint-Germain. Au XIXᵉ siècle : usines, chemin de fer, villes.</i>`, viz: [slide('n02', 1, 'Carte 1 : repères de la révolution industrielle et James Watt.')] },
      { title: 'Je décris et je raconte', text: `Je décris ce que je vois, puis j’explique les changements avec les mots de la leçon. <i>Le charbon chauffe l’eau. La vapeur fait fonctionner les machines et les locomotives. La production augmente et les transports deviennent plus rapides.</i>`, viz: [slide('n02', 2, 'Carte 2 : décrire un paysage industriel ; l’exode rural.')] },
      { title: 'Je justifie avec des faits', text: `Je donne une réponse, puis une preuve avec « car » ou « parce que ». <i>Les progrès ne profitent pas à tous de la même façon, car les conditions de travail de nombreux ouvriers restent difficiles.</i>`, viz: [slide('n02', 3, 'Carte 3 : l’industrialisation améliore-t-elle la vie de tous ?')] },
      { title: 'Je présente un document', text: `Je lis le titre, la légende et la source. Je cherche la nature, l’auteur, la date et le sujet. Devant une image d’usine, je repère les machines, les ouvriers et leurs gestes. Je distingue ce que je vois de ce que je sais ; si une information manque, je ne l’invente pas.`, viz: [slide('n02', 4, 'Carte 4 : présenter une image d’usine.')] },
    ],
  },
  // ───────────────────────── 03
  '03': {
    retiens: {
      top: [frise('03')],
      points: [
        `${th('d03-monument')}Le <b>4 septembre 1870</b>, la <b>Troisième République</b> est proclamée. Elle se construit autour des libertés et de <b>symboles</b> : le drapeau tricolore, Marianne, la Marseillaise, la devise « Liberté, Égalité, Fraternité ».`,
        `${th('d03-ecole')}<b>Jules Ferry</b> fait voter les lois scolaires : en <b>1881</b>, l’école primaire publique devient <b>gratuite</b> ; en <b>1882</b>, l’<b>instruction</b> devient <b>obligatoire</b> de 6 à 13 ans, pour les filles et les garçons, et l’enseignement public devient <b>laïque</b>.`,
        `${th('d03-ferry')}L’école apprend à lire, écrire, compter, mais aussi la langue française et les valeurs républicaines. L’instruction religieuse appartient aux familles ; l’école publique est indépendante des religions.`,
        `${th('d03-affiche')}Avant 1914, les <b>progrès techniques</b> (électricité, téléphone, transports, cinéma, médecine) transforment la vie quotidienne. Les Expositions universelles de Paris (1889, 1900) les font découvrir : c’est la <b>Belle Époque</b>.`,
        `${th('d03-femmes')}Malgré ces progrès, tout le monde n’en profite pas de la même façon : la pauvreté persiste, et les femmes n’ont pas le droit de vote. La Première Guerre mondiale (<b>1914</b>) met fin à la Belle Époque.`,
      ],
      idea: `La Belle Époque est une période de progrès et de paix avant 1914. La Troisième République développe l’école et les libertés pour construire une société plus juste.`,
      viz: [persos('03'), savais('03'), docs('03'), change('Ce qui change à la Belle Époque', 'Avant 1870', 'À la Belle Époque (vers 1880-1914)', [
        ['La France est un empire : Napoléon III la dirige.', 'La Troisième République est installée en 1870.'],
        ['L’école n’est pas obligatoire et coûte souvent de l’argent.', 'L’école primaire publique est gratuite et laïque ; l’instruction est obligatoire de 6 à 13 ans.'],
        ['Les moyens de transport sont lents et peu nombreux.', 'Trains, tramways, automobiles et bateaux à vapeur se développent.'],
        ['L’électricité, le téléphone et le cinéma n’existent pas encore.', 'L’électricité, le téléphone et le cinéma transforment la vie.'],
        ['La plupart des habitants vivent dans les campagnes.', 'Les villes s’agrandissent et attirent de plus en plus d’habitants.'],
      ])],
      traps: [
        `Ne confonds pas <b>1881</b> (école primaire publique gratuite) et <b>1882</b> (instruction obligatoire de 6 à 13 ans, enseignement public laïque).`,
        `C’est l’<b>instruction</b> qui est obligatoire : elle peut aussi être donnée dans la famille.`,
        `La gratuité de 1881 concerne l’école <b>primaire publique</b>, pas toutes les études.`,
        `Marianne est un symbole de la République : ce n’est ni une reine ni une personne réelle.`,
      ],
    },
    procedure: [
      { title: 'J’identifie et je situe', text: `Je nomme le personnage ou l’événement et je donne son rôle ou sa date. <i>4 septembre 1870 : proclamation de la Troisième République. 1881 : école primaire publique gratuite. 1882 : instruction obligatoire de 6 à 13 ans et enseignement public laïque. 1900 : Exposition universelle de Paris. 1914 : début de la Première Guerre mondiale.</i> La Belle Époque : fin du XIXᵉ siècle et début du XXᵉ, avant 1914.`, viz: [slide('n03', 1, 'Carte 1 : repères chronologiques de la Belle Époque et Jules Ferry.')] },
      { title: 'Je décris et je raconte', text: `Je réponds à : qui ? quand ? qu’est-ce qui change ? J’utilise les mots de la leçon. <i>Avec les lois de Jules Ferry, l’école primaire publique devient gratuite et son enseignement laïque. Les filles et les garçons de 6 à 13 ans doivent recevoir une instruction.</i>`, viz: [slide('n03', 2, 'Carte 2 : texte modèle sur l’école de Jules Ferry ; gratuité, laïcité.')] },
      { title: 'Je justifie avec des faits', text: `Je réponds, puis j’apporte un exemple précis avec « car » ou « parce que ». <i>On parle d’une période de progrès car l’électricité, le téléphone, les transports et le cinéma se développent.</i> Mais ces progrès ne profitent pas à tous de la même façon.`, viz: [slide('n03', 3, 'Carte 3 : pourquoi parle-t-on d’une période de progrès ?')] },
      { title: 'Je présente un document', text: `Je lis le titre, la légende et la source : nature, auteur, date, sujet. Devant une photographie de classe, je décris les élèves, le mobilier et le matériel visibles, puis je relie à mes connaissances sur l’école. Je distingue ce que je vois de ce que je sais ; si une information manque, je ne l’invente pas.`, viz: [slide('n03', 4, 'Carte 4 : présenter une photographie de classe.')] },
    ],
  },
  // ───────────────────────── 04
  '04': {
    retiens: {
      top: [frise('04')],
      points: [
        `${th('d04-carte')}À la fin du XIXᵉ siècle, surtout <b>vers 1870-1914</b>, l’Europe domine une grande partie de l’<b>Afrique</b> et de l’<b>Asie</b>. Chaque puissance (France, Royaume-Uni, Allemagne, Belgique…) construit un <b>empire colonial</b> : la <b>métropole</b> dirige ses <b>colonies</b>.`,
        `${th('d04-chine')}En <b>1884-1885</b>, la <b>conférence de Berlin</b> fixe des règles pour le partage de l’Afrique entre Européens.`,
        `${th('d04-domination')}Les Européens veulent des <b>matières premières</b> (coton, caoutchouc…), des marchés pour vendre leurs produits et plus de puissance. Ils justifient aussi la colonisation par l’idée de « <b>mission civilisatrice</b> ».`,
        `${th('d04-travail')}Les populations colonisées sont soumises et n’ont pas les mêmes droits que les Européens : leurs ressources et leur travail sont exploités, parfois par le <b>travail forcé</b>.`,
        `${th('d04-propagande')}Des <b>résistances</b> s’organisent pour refuser la domination et défendre l’indépendance, comme celle de Samory Touré en Afrique de l’Ouest.`,
      ],
      idea: `Les puissances européennes ont conquis et dominé de nombreux territoires en Afrique et en Asie. Cette domination a transformé les sociétés locales et a profité aux métropoles, mais elle a aussi provoqué des résistances.`,
      viz: [persos('04'), savais('04'), docs('04'), change('Ce qui change au XIXᵉ siècle', 'Avant (jusqu’au XVIIIᵉ siècle)', 'Au XIXᵉ siècle', [
        ['Quelques comptoirs et colonies, surtout sur les côtes.', 'Conquête de vastes territoires à l’intérieur des continents (Afrique, Asie).'],
        ['Colonies surtout en Amérique et en Asie.', 'Nouvelle colonisation massive de l’Afrique et d’une partie de l’Asie.'],
        ['Transports lents et difficiles.', 'Bateaux à vapeur et chemins de fer facilitent la conquête et les échanges.'],
        ['Exploitation déjà forte des populations, notamment par l’esclavage en Amérique.', 'Exploitation intensive des matières premières, des terres et du travail.'],
        ['Des sociétés locales souvent indépendantes.', 'Domination politique, administrative et culturelle des populations locales.'],
      ])],
      traps: [
        `Ne confonds pas la <b>métropole</b> (le pays qui dirige) et la <b>colonie</b> (le territoire dominé).`,
        `La « mission civilisatrice » est un <b>argument</b> de l’époque, pas un fait : je distingue les faits du discours.`,
        `Une image de <b>propagande</b> montre ce que veut faire croire son auteur, pas toute la réalité.`,
        `La colonisation ne commence pas au XIXᵉ siècle : c’est une <b>nouvelle</b> colonisation, massive.`,
      ],
    },
    procedure: [
      { title: 'J’identifie et je situe', text: `Je nomme les territoires, les acteurs et la période étudiée. <i>Au XIXᵉ siècle, surtout entre 1870 et 1914, les puissances européennes étendent leurs empires en Afrique et en Asie. 1884-1885 : la conférence de Berlin fixe des règles pour les conquêtes en Afrique.</i>`, viz: [slide('n04', 1, 'Carte 1 : repères de l’Europe coloniale, Samory Touré.')] },
      { title: 'Je décris et je raconte', text: `Je précise : qui domine ? quel territoire ? comment ? avec quelles conséquences ? <i>Les puissances coloniales imposent leur autorité, exploitent les ressources et le travail des habitants. Les populations colonisées subissent des violences et des inégalités de droits. Elles résistent aussi à la domination.</i>`, viz: [slide('n04', 2, 'Carte 2 : définitions et texte modèle ; domination, exploitation, résistance.')] },
      { title: 'Je justifie avec des faits', text: `Je réponds, puis j’apporte une preuve avec « car » ou « parce que ». <i>La colonisation est une domination, car les populations colonisées ne disposent pas des mêmes droits que les colonisateurs.</i> Je distingue les faits (ressources, débouchés, puissance) du discours de l’époque (« mission civilisatrice »).`, viz: [slide('n04', 3, 'Carte 3 : pourquoi les puissances européennes veulent-elles des colonies ?')] },
      { title: 'Je présente et j’interroge le document', text: `Je lis le titre, la légende et la source : nature, auteur, date, sujet. Je me demande : qui a produit ce document ? à qui s’adresse-t-il ? quel message veut-il faire passer ? Je distingue les informations du document et son point de vue. Si l’auteur ou la date manque, je ne les invente pas.`, viz: [slide('n04', 4, 'Carte 4 : présenter et interroger une affiche coloniale.')] },
    ],
  },
  '05': {
    retiens: {
      top: [frise('05')],
      points: [
        `${th('d05-depart')}Le <b>28 juin 1914</b>, l’attentat de <b>Sarajevo</b> déclenche une suite de déclarations de guerre. Le <b>3 août 1914</b>, l’Allemagne déclare la guerre à la France. Les hommes sont <b>mobilisés</b> : ils partent au front.`,
        `${th('d05-tranchee')}Dès la fin de 1914, le <b>front</b> se fige : les soldats, comme les <b>Poilus</b> français, combattent dans des <b>tranchées</b>. Ils subissent les bombardements, la boue, le froid, la peur et la fatigue. En <b>1916</b>, la bataille de <b>Verdun</b> dure presque toute l’année.`,
        `${th('d05-usine')}À l’<b>arrière</b>, les civils participent à l’<b>effort de guerre</b> : les femmes remplacent les hommes dans les champs et les usines d’armement. C’est une <b>guerre totale</b>.`,
        `${th('d05-mondiale')}Des soldats venus des <b>colonies</b> et des pays de plusieurs continents participent aussi : c’est une guerre <b>mondiale</b>. En <b>1915</b>, les Arméniens de l’Empire ottoman sont victimes d’un <b>génocide</b>.`,
        `${th('d05-plaque')}Le <b>11 novembre 1918</b>, l’<b>armistice</b> arrête les combats. La guerre a fait des millions de morts : les communes construisent des <b>monuments aux morts</b> pour garder leur mémoire.`,
      ],
      idea: `La Première Guerre mondiale (1914-1918) est une guerre mondiale et totale : elle mobilise les soldats sur le front et les civils à l’arrière. Elle fait des millions de victimes, dont on garde la mémoire.`,
      viz: [persos('05'), savais('05'), docs('05'), change('Ce que change la guerre', 'Avant la guerre (1914)', 'Pendant et après la guerre', [
        ['Les hommes travaillent aux champs, à l’usine, à l’école.', 'Les hommes sont mobilisés et partent au front.'],
        ['Les usines fabriquent surtout des objets de la vie quotidienne.', 'Les usines fabriquent des armes et des obus ; les femmes y travaillent.'],
        ['On pense que la guerre sera courte.', 'La guerre dure plus de quatre ans, dans les tranchées.'],
        ['Les colonies sont loin des combats.', 'Des soldats venus des colonies combattent en Europe.'],
        ['Les villages n’ont pas de monument aux morts.', 'Presque chaque commune construit un monument aux morts.'],
      ])],
      traps: [
        `Ne confonds pas le <b>front</b> (la zone des combats) et l’<b>arrière</b> (là où vivent les civils).`,
        `L’<b>armistice</b> arrête les combats ; ce n’est pas un traité de paix.`,
        `Verdun, c’est <b>1916</b> ; le génocide des Arméniens commence en <b>1915</b>, avant Verdun.`,
        `Une peinture faite après l’événement (1926 pour août 1914) n’est pas une photographie de l’événement.`,
      ],
    },
    procedure: [
      { title: 'J’identifie et je situe', text: `Je nomme l’événement ou l’acteur, puis je donne sa date ou son rôle. <i>28 juin 1914 : attentat de Sarajevo. 3 août 1914 : l’Allemagne déclare la guerre à la France. 1916 : bataille de Verdun. 11 novembre 1918 : armistice. La guerre dure de 1914 à 1918, au XXᵉ siècle.</i>`, viz: [slide('n05', 1, 'Carte 1 : les dates de la Première Guerre mondiale.')] },
      { title: 'Je décris et je raconte', text: `Je réponds à : qui ? où ? quand ? comment ? Je distingue ce que je vois de ce que je sais. <i>Sur le front, les soldats combattent dans des tranchées. À l’arrière, les civils travaillent pour l’effort de guerre et subissent les pénuries et les deuils.</i>`, viz: [slide('n05', 2, 'Carte 2 : le front et l’arrière.')] },
      { title: 'Je justifie avec des faits', text: `Je réponds, puis j’apporte des faits précis avec « car » ou « parce que ». <i>C’est une guerre totale, car les usines fabriquent des armes, les femmes travaillent dans les usines et les champs, et les populations participent au financement de la guerre.</i>`, viz: [slide('n05', 3, 'Carte 3 : pourquoi parle-t-on d’une guerre mondiale et totale ?')] },
      { title: 'Je présente un document', text: `Je lis le titre, la légende et la source : nature, auteur, date et sujet. <i>Ce document est… Il a été réalisé par… en… Il nous apprend que…</i> Si une information manque, je ne l’invente pas. Un monument aux morts conserve la mémoire des victimes : je repère les dates et les inscriptions.`, viz: [slide('n05', 4, 'Carte 4 : présenter un document.')] },
    ],
  },
  '06': {
    retiens: {
      top: [frise('06')],
      points: [
        `En <b>1922</b>, <b>Mussolini</b> arrive au pouvoir en Italie et installe une dictature <b>fasciste</b>. Toutes les dictatures ne naissent donc pas de la crise de 1929.`,
        `${th('d06-graphique')}En <b>1929</b>, un <b>krach</b> boursier aux États-Unis déclenche une grave <b>crise économique</b>. Elle s’étend à l’Europe : des entreprises ferment, le <b>chômage</b> et la pauvreté augmentent. Ces difficultés fragilisent les démocraties.`,
        `${th('d06-revue')}En <b>1933</b>, <b>Hitler</b> devient chancelier de l’Allemagne et installe une dictature <b>nazie</b>. Dans une dictature, le pouvoir est concentré, les libertés sont supprimées, les opposants sont réprimés et la <b>propagande</b> impose les idées du régime. En URSS, <b>Staline</b> dirige une dictature communiste.`,
        `${th('d06-ideologie')}Le régime nazi est <b>raciste</b> et <b>antisémite</b> : il persécute notamment les Juifs. En 1935, les lois de Nuremberg les privent de la citoyenneté allemande.`,
        `En France, la <b>démocratie</b> se maintient. En <b>1936</b>, le <b>Front populaire</b> de Léon Blum obtient notamment les <b>congés payés</b> et la semaine de 40 heures. Mais en Europe, les agressions des dictatures mènent à la guerre : le <b>1er septembre 1939</b>, l’Allemagne envahit la Pologne.`,
      ],
      idea: `Dans les années 1930, la crise économique fragilise les démocraties et favorise la montée des dictatures, comme l’Allemagne nazie. Leurs agressions conduisent à la Seconde Guerre mondiale, en 1939.`,
      viz: [persos('06'), savais('06'), docs('06'), change('Démocratie ou dictature ?', 'Dans une démocratie (France)', 'Dans une dictature (Italie, URSS, Allemagne)', [
        ['Le peuple élit ses représentants ; plusieurs partis existent.', 'Un chef ou un parti unique a tous les pouvoirs.'],
        ['Les journaux peuvent critiquer le gouvernement.', 'La presse est censurée ; la propagande impose les idées du régime.'],
        ['Les opposants peuvent s’exprimer.', 'Les opposants sont surveillés, emprisonnés ou tués.'],
        ['Les droits des citoyens sont protégés.', 'Des populations sont persécutées, comme les Juifs en Allemagne nazie.'],
      ])],
      traps: [
        `Mussolini arrive au pouvoir en <b>1922</b>, avant la crise de 1929.`,
        `Hitler devient chancelier en <b>1933</b>, pas en 1929.`,
        `Le Front populaire (<b>1936</b>) est un gouvernement <b>élu</b> : la France reste une démocratie.`,
        `Un graphique montre des évolutions en même temps ; il ne dit pas comment vote chaque chômeur.`,
      ],
    },
    procedure: [
      { title: 'Je situe les événements', text: `Je place les dates dans l’ordre et dans le XXᵉ siècle. <i>1929 : début de la crise aux États-Unis. 1933 : Hitler devient chancelier en Allemagne. 1936 : le Front populaire arrive au pouvoir en France. 1939 : l’Allemagne nazie envahit la Pologne ; la Seconde Guerre mondiale commence en Europe.</i>`, viz: [slide('n06', 1, 'Carte 1 : je situe les événements des années 1930.')] },
      { title: 'Je comprends la crise', text: `J’enchaîne les causes et les conséquences. <i>La crise économique s’étend : des entreprises ferment, le chômage et la pauvreté augmentent. Ces difficultés fragilisent les démocraties et favorisent la progression de mouvements autoritaires.</i> Attention : Mussolini arrive au pouvoir dès 1922.`, viz: [slide('n06', 2, 'Carte 2 : je comprends la crise.')] },
      { title: 'Je reconnais une dictature', text: `Je cherche les indices : pouvoir concentré, libertés supprimées, opposants réprimés, propagande. <i>Mussolini : Italie, dictature fasciste. Staline : URSS, dictature communiste. Hitler : Allemagne, dictature nazie. Le régime nazi est raciste et antisémite.</i>`, viz: [slide('n06', 3, 'Carte 3 : je reconnais une dictature.')] },
      { title: 'J’explique et je justifie', text: `Je présente le document (nature, auteur, date s’ils sont connus, ce qu’il montre), puis je justifie avec une date ou un fait précis. <i>En France, la démocratie se maintient : en 1936, le Front populaire obtient les congés payés et la semaine de 40 heures.</i>`, viz: [slide('n06', 4, 'Carte 4 : j’explique et je justifie.')] },
    ],
  },
  '07': {
    retiens: {
      top: [frise('07')],
      points: [
        `La Seconde Guerre mondiale oppose les <b>Alliés</b> (Royaume-Uni, puis URSS et États-Unis…) aux pays de l’<b>Axe</b> : Allemagne nazie, Italie fasciste et Japon. Elle commence le <b>1er septembre 1939</b>, quand l’Allemagne envahit la Pologne.`,
        `${th('d07-appel')}En <b>1940</b>, la France est vaincue. Le <b>18 juin 1940</b>, de Gaulle appelle depuis Londres à poursuivre le combat. Le <b>22 juin 1940</b>, l’<b>armistice</b> est signé : la France est en partie <b>occupée</b>.`,
        `${th('d07-montoire')}Le <b>régime de Vichy</b>, dirigé par le maréchal <b>Pétain</b>, choisit la <b>collaboration</b> avec l’Allemagne nazie. Des femmes et des hommes entrent dans la <b>Résistance</b> pour lutter contre l’occupant et le régime de Vichy.`,
        `${th('d07-varsovie')}Les civils subissent les bombardements, les pénuries, les déportations et les massacres. Les nazis et leurs complices organisent le <b>génocide</b> des Juifs d’Europe (la <b>Shoah</b>) et celui des Tsiganes. Des <b>Justes</b> ont caché et sauvé des persécutés.`,
        `${th('d07-europe')}Le <b>6 juin 1944</b>, les Alliés débarquent en Normandie. La guerre se termine en Europe le <b>8 mai 1945</b>, et dans le monde le <b>2 septembre 1945</b>. Pour éviter une nouvelle guerre, des pays européens coopèrent : <b>CECA</b> en <b>1951</b>, traités de Rome et <b>CEE</b> en <b>1957</b>.`,
      ],
      idea: `La Seconde Guerre mondiale est une guerre d’une violence extrême, marquée par le génocide des Juifs et des Tsiganes. En France, certains collaborent, d’autres résistent. Après 1945, des pays européens choisissent de coopérer pour construire une paix durable.`,
      viz: [persos('07'), savais('07'), docs('07'), change('De la guerre à la coopération', 'Pendant la guerre (1939-1945)', 'Après la guerre', [
        ['La France et l’Allemagne sont ennemies.', 'La France et l’Allemagne de l’Ouest se réconcilient et coopèrent.'],
        ['L’Europe est ravagée par les combats et les bombardements.', 'Les pays européens reconstruisent leurs économies.'],
        ['Les nazis persécutent et assassinent des millions de personnes.', 'On juge les crimes nazis et on garde la mémoire des victimes.'],
        ['Chaque pays produit pour la guerre.', '1951 : six pays mettent en commun le charbon et l’acier (CECA).'],
        ['Les frontières sont des lignes de front.', '1957 : traités de Rome, la CEE développe les échanges.'],
      ])],
      traps: [
        `L’appel du général de Gaulle (<b>18 juin</b>) a lieu <b>avant</b> l’armistice (<b>22 juin 1940</b>).`,
        `La <b>collaboration</b>, c’est aider l’occupant ; la <b>Résistance</b>, c’est lutter contre lui.`,
        `Le 8 mai 1945, c’est la fin de la guerre <b>en Europe</b> ; elle se termine le 2 septembre 1945 dans le monde.`,
        `La CECA (<b>1951</b>) est créée avant la CEE (<b>1957</b>).`,
      ],
    },
    procedure: [
      { title: 'Je situe la guerre', text: `Je nomme les camps et je place les dates. <i>La guerre oppose les Alliés aux pays de l’Axe : Allemagne nazie, Italie fasciste et Japon. 1er septembre 1939 : l’Allemagne envahit la Pologne. 6 juin 1944 : débarquement allié en Normandie. 8 mai 1945 : fin de la guerre en Europe. 2 septembre 1945 : capitulation du Japon.</i>`, viz: [slide('n07', 1, 'Carte 1 : je situe la guerre.')] },
      { title: 'Je distingue les choix en France', text: `Je compare les choix des acteurs. <i>En 1940, la France est vaincue et en partie occupée. 18 juin 1940 : de Gaulle appelle à poursuivre le combat. 22 juin 1940 : l’armistice est signé. Collaboration : le régime de Vichy aide l’Allemagne nazie. Résistance : des femmes et des hommes luttent contre l’occupant et le régime de Vichy.</i>`, viz: [slide('n07', 2, 'Carte 2 : collaboration et Résistance.')] },
      { title: 'Je comprends les violences', text: `Je distingue les faits historiques et je respecte la mémoire des victimes. <i>Les civils subissent les bombardements, les pénuries, les déportations et les massacres. Les nazis et leurs complices organisent le génocide des Juifs d’Europe et celui des Tsiganes.</i> Un génocide est la destruction organisée d’un groupe humain en raison de son origine ou de sa religion.`, viz: [slide('n07', 3, 'Carte 3 : je comprends les violences.')] },
      { title: 'J’explique la construction européenne', text: `Je justifie mon explication avec une date et un fait. <i>Après 1945, des pays européens veulent reconstruire et éviter une nouvelle guerre : ils choisissent de coopérer. 1951 : la CECA met en commun le charbon et l’acier. 1957 : les traités de Rome créent la CEE.</i> La réconciliation franco-allemande doit favoriser une paix durable.`, viz: [slide('n07', 4, 'Carte 4 : j’explique la construction européenne.')] },
    ],
  },
};

export const NOTIONS = PROG.map(([id, title, short]) => ({ id, n: id, title, short, ready: !!CONTENT[id], ...CONTENT[id] }));
export const READY = NOTIONS.filter((n) => n.ready);
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
