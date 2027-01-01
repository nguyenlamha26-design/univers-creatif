// =====================================================================
//  Univers créatif de Lam Ha — tout le contenu modifiable est ici.
//
//  Ajouter une création : copier un bloc de CREATIONS et changer les champs.
//    lien      : adresse en local (relative à ce dossier, ou https://…)
//    enLigne   : adresse publique, utilisée sur le site publié (GitHub Pages)
//    planete   : deux couleurs du dégradé de la planète + couleur de l'anneau
//    categories: sert aux filtres (Jeux, Apprendre, Entrepreneuriat, Voyage…)
//    garder    : champs à ne jamais remplacer par ceux du site en ligne, ex. ['accroche']
//
//  Mise à jour automatique : le nom, l'accroche et la description affichés viennent
//  du site publié lui-même (titre de sa page et balise description), relus chaque
//  heure par outils/maj-fiches.mjs. Les textes ci-dessous ne servent que de secours.
//  Les nouveaux sites GitHub Pages du compte s'ajoutent seuls (sauf ceux d'AUTO.exclus) ;
//  pour leur donner une planète, des couleurs et des catégories, ajoute-les ici.
//  Langues : le site s'affiche en FR, EN, VI, ES. Après avoir changé un texte ici,
//  ajoute sa traduction dans i18n.js (TEXTES), sinon il s'affiche tel quel dans les 4 langues.
//  Ajouter une vidéo : ajouter une ligne dans VIDEOS (fichier dans /videos).
//  Ces vidéos ne sont lues qu'en local : la salle de projection est masquée sur le
//  site publié, sauf pour les vidéos qui ont une adresse enLigne: 'https://…'.
// =====================================================================

const CREATRICE = {
  nom: 'Lam Ha',
  nomComplet: 'Lam Ha Nguyen',
  ville: 'Rimouski, Québec',
  devise: 'Des jeux, des simulateurs et des histoires pour apprendre en s’amusant.',
};

const AUTO = {
  compteGitHub: 'nguyenlamha26-design',
  exclus: ['univers-creatif', 'nguyenlamha26-design.github.io'], // le hub et la page racine qui y mène
  // Compteur de visites (Supabase) : voir compteur.js et outils/visites.sql. Clé publique, faite pour le navigateur.
  visites: { url: 'https://zcqrcxnudltzxeuuaidl.supabase.co', cle: 'sb_publishable_QkfPwvBMJ1iA__2I-u6hJg_0mdyRDll' },
};

const CREATIONS = [
  {
    id: 'simulentreprise',
    nom: 'SimulEntreprise Québec',
    accroche: 'Bâtir son entreprise, de l’idée à la relève',
    description:
      'Un simulateur entrepreneurial pour les 17 régions du Québec : six parcours guidés (démarrage, acquisition, fusion, succursale, succession, redressement), un coach virtuel propulsé par l’IA, le plan de son local en 2D et en 3D, et une simulation-jeu d’entreprise.',
    emoji: '🚀',
    planete: ['#ffb347', '#e0582b', '#ffd98a'],
    categories: ['Entrepreneuriat', 'Apprendre', 'Jeux'],
    chiffres: [
      ['17', 'régions'],
      ['6', 'parcours'],
      ['15', 'scénarios de jeu'],
    ],
    points: ['Mon commerce : plan 2D et 3D', 'Coach IA', 'Simulation-jeu en 3 niveaux', 'Jeu Castor & Harfang'],
    langues: ['FR', 'VI'],
    avec: 'Cocréé avec Cedrick Proulx',
    lien: 'https://simulentreprise.onrender.com',
    enLigne: 'https://simulentreprise.onrender.com',
  },
  {
    id: 'cap-etudes',
    nom: 'Orion',
    accroche: 'Choisir son programme au cégep et à l’université',
    description:
      'Un site d’orientation pour les élèves du secondaire et du cégep : fiches de programmes, d’écoles et de résidences, bourses d’admission, budget, dates à retenir, et une simulation animée d’une session (horaire, examens, imprévus, saisons).',
    emoji: '🎓',
    planete: ['#7fd4ff', '#3b5bdb', '#b9e6ff'],
    categories: ['Apprendre', 'Jeux'],
    chiffres: [
      ['12', 'critères de classement'],
      ['6', 'thèmes de couleurs'],
      ['38+', 'imprévus simulés'],
    ],
    points: ['Fiches DEC et baccalauréats', 'Bourses et budget', 'Simulation d’une session', 'Modes clair et sombre'],
    langues: ['FR'],
    lien: '../orientation/',
    enLigne: 'https://nguyenlamha26-design.github.io/Cap-etudes/',
  },
  {
    id: 'chambres-secretes',
    nom: 'Les Chambres Secrètes',
    accroche: 'Jeu d’évasion et jeu d’enquête',
    description:
      'Explorer, fouiller, déduire : vingt scénarios d’évasion, de la baie d’Hạ Long au train de nuit entre Rimouski et Mont-Joli, et des dossiers d’enquête à résoudre pièce par pièce, dont deux légendes du Vietnam d’autrefois.',
    emoji: '🗝️',
    planete: ['#c084fc', '#5b21b6', '#e9d5ff'],
    categories: ['Jeux', 'Récits'],
    chiffres: [
      ['20', 'scénarios'],
      ['143', 'énigmes'],
      ['3', 'langues'],
    ],
    points: ['3 niveaux de difficulté', 'Mode enquête', 'Classement des joueurs', 'Commentaires'],
    langues: ['FR', 'EN', 'VI'],
    lien: '../jeu-evasion/',
    enLigne: 'https://nguyenlamha26-design.github.io/les-chambres-secretes/',
    garder: ['accroche'], // son titre est trilingue : l'accroche reste celle d'ici
  },
  {
    id: 'ptit-glouton',
    nom: 'Le P’tit Glouton',
    accroche: 'Du coin de la rue à l’autre bout du monde',
    description:
      'Un site immersif en 3D : un globe magique part de Rimouski, des arcs dorés relient les pays, et chaque sucette ouvre l’histoire d’un pays et de ses friandises. Avec Glou la mascotte, des films animés pour chaque escale et un passeport gourmand.',
    emoji: '🍭',
    planete: ['#ffd166', '#c8553d', '#fff1c1'],
    categories: ['Voyage', 'Récits'],
    chiffres: [
      ['3D', 'globe interactif'],
      ['1', 'mascotte : Glou'],
      ['🛂', 'passeport gourmand'],
    ],
    points: ['Histoires par pays', 'Films animés', 'Paniers cadeaux', 'Zone Insolite'],
    langues: ['FR'],
    lien: '../le-ptit-glouton/',
    enLigne: 'https://nguyenlamha26-design.github.io/le-ptit-glouton/',
  },
  {
    id: 'glou-vadrouille',
    nom: 'Glou en vadrouille',
    accroche: 'Trouve ta prochaine destination de vacances',
    description:
      'Glou compare 200 destinations, tous les pays du monde, selon tes intérêts, ton budget, ton passeport et la saison : classement personnalisé, palmarès par thème, comparateur côte à côte et fiches détaillées (visa, budget, saisons, ce qu’il faut faire et éviter sur place, eau du robinet, numéros d’urgence, plats à goûter). Photos Wikipédia, météo et taux de change en direct, un quiz pour se décider et un passeport de rêve à tamponner. En français, en anglais et en vietnamien.',
    emoji: '🧳',
    planete: ['#8fd3ff', '#e8843a', '#f5c97a'],
    categories: ['Voyage', 'Apprendre'],
    chiffres: [
      ['200', 'destinations'],
      ['490+', 'conseils à faire et à éviter'],
      ['🌦️', 'données en direct'],
    ],
    points: ['Classement personnalisé', 'À faire et à éviter sur place', 'Visa selon le passeport', 'Météo et taux du jour'],
    langues: ['FR', 'EN', 'VI'],
    lien: '../glou-vadrouille/',
    enLigne: 'https://nguyenlamha26-design.github.io/glou-en-vadrouille/',
  },
  {
    id: 'contes-pop-up',
    nom: 'Contes pop-up',
    accroche: 'Des livres qui s’ouvrent et se racontent',
    description:
      'Quarante contes et légendes en livres pop-up animés : Cendrillon, Blanche-Neige, le Petit Chaperon rouge, le Chat botté, la Belle au bois dormant, Jack et le haricot magique… et vingt légendes du Vietnam (Cây khế, Tấm Cám, Thánh Gióng, Hồ Gươm, Sọ Dừa, Thạch Sanh, Cóc kiện trời…). On tourne les pages, on touche le décor pour l’animer et une voix lit l’histoire.',
    emoji: '📖',
    planete: ['#9fe0b8', '#2f6b4a', '#f6c454'],
    categories: ['Récits', 'Apprendre'],
    chiffres: [
      ['40', 'contes'],
      ['200', 'scènes animées'],
      ['3', 'langues lues à voix haute'],
    ],
    points: ['Livres pop-up en 3D', 'Lecture à voix haute', 'Lecture continue', 'Pistes pour raconter'],
    langues: ['FR', 'EN', 'VI'],
    lien: '../contes-pop-up/',
    enLigne: 'https://nguyenlamha26-design.github.io/contes-pop-up/',
  },
  {
    id: 'agecr-executif',
    nom: 'Espace exécutif AGECR',
    accroche: 'L’outil de travail du comité exécutif étudiant',
    description:
      'Un espace privé pour l’association étudiante du Cégep de Rimouski : organigrammes modifiables, plan d’action de l’année, calendrier d’activités, horaire des disponibilités, carnet de mémoire avec photos, responsables des programmes et procédures pour défendre les droits étudiants.',
    emoji: '🏛️',
    planete: ['#6fb3e8', '#1f5fa8', '#c9e4ff'],
    categories: ['Engagement', 'Apprendre'],
    chiffres: [
      ['10', 'sections'],
      ['34', 'programmes'],
      ['6', 'thèmes de couleurs'],
    ],
    points: ['Organigrammes modifiables', 'Plan d’action et calendrier', 'Meilleurs moments pour se réunir', 'Accès protégé'],
    langues: ['FR'],
    // Site avec serveur et accès protégé (identifiant et mot de passe de l'exécutif).
    // En local : node agecr/serveur.js ; en ligne : Render + Neon (voir agecr/MISE-EN-LIGNE.md).
    lien: 'http://localhost:8771',
    enLigne: 'https://agecr-executif.onrender.com',
    prive: true,
    garder: ['nom', 'accroche'], // sa page publique est celle de connexion
  },
  {
    id: 'vi-khon',
    nom: 'Ví Khôn',
    accroche: 'Quản lý tài chính thông minh',
    description:
      'Un site de finances personnelles en vietnamien : on téléverse une facture et l’IA détaille chaque article, la catégorie et le compte débité ; une fiche de paie est classée (salaire, impôts, assurances, retraite) et le site demande si le classement convient ; patrimoine (immobilier, placements, or, argent) avec cours automatiques ; budgets mensuels avec alertes, flux d’entrées et de sorties, calendrier des soldes des marques, meilleur prix sur 3 mois, conseiller « faut-il l’acheter ? » et classement des enseignes (prix, écologie, livraison, distance, achat local).',
    emoji: '👛',
    planete: ['#5fd3ae', '#0f7a5c', '#f6c454'],
    categories: ['Apprendre', 'Finances'],
    chiffres: [
      ['9', 'outils'],
      ['2', 'pays : Vietnam et Québec'],
      ['6', 'couleurs, clair et sombre'],
    ],
    points: ['Factures et fiches de paie', 'Patrimoine : or, argent, placements', 'Budgets mensuels', 'Meilleur prix sur 3 mois'],
    langues: ['VI'],
    // Site avec serveur et comptes (inscription ouverte).
    // En local : node vi-khon/serveur.js ; en ligne : Render + Neon (voir vi-khon/MISE-EN-LIGNE.md).
    lien: 'http://localhost:8773',
    enLigne: 'https://vi-khon.onrender.com',
    garder: ['accroche'],
  },
  {
    id: 'bien-xanh',
    nom: 'Mer Bleue Apaisante',
    accroche: 'Confier sa peine à une bouteille à la mer',
    description:
      'Un lieu anonyme pour déposer ce qu’on n’ose dire à personne : on écrit sa peine dans une bouteille et on la jette à la mer, ou on repêche au hasard la bouteille d’un inconnu pour lui renvoyer quelques mots doux. Sans compte, sans nom, sans adresse IP enregistrée ; les réponses reviennent dans « Mes bouteilles » grâce à une clé gardée par le navigateur. Bruit des vagues apaisant créé en direct, et un ciel qui change de couleur selon la vraie position du soleil au Québec : aube, midi, coucher et nuit étoilée.',
    emoji: '🍾',
    planete: ['#7fd6e8', '#1f4f8f', '#ffd9aa'],
    categories: ['Bien-être'],
    chiffres: [
      ['100 %', 'anonyme'],
      ['🌊', 'vagues en direct'],
      ['🌅', 'ciel à l’heure du Québec'],
    ],
    points: ['Bouteilles à la mer', 'Mots de réconfort', 'Bruit des vagues', 'Ressources d’aide 24/7'],
    langues: ['FR'],
    // Site avec serveur (bouteilles partagées entre visiteurs).
    // En local : node bien-xanh/serveur.js ; en ligne : Render + Neon, comme Ví Khôn.
    lien: 'http://localhost:8776',
    enLigne: 'https://mer-bleue-apaisante.onrender.com',
    garder: ['accroche'],
  },
  {
    id: 'galerine',
    nom: 'Galerine',
    accroche: 'Des fonds d’écran vivants, à toucher et à personnaliser',
    description:
      'Quarante fonds d’écran mignons et apaisants à télécharger gratuitement : vingt-trois fonds animés et dix-sept dessins, en images pour l’ordinateur (jusqu’en 4K), le cellulaire, le clavier et la tablette, ou en version animée. Un outil les adapte à n’importe quel écran, même une montre. Les plus récents se touchent vraiment : des mochis tout mous à lancer, des bulles de savon à souffler, une galaxie qui suit la souris, un jardin qui pousse sous tes clics, une pluie qui joue de la musique et une forêt pleine de lucioles. Et aussi une chambre lo-fi, un chat qui dort, une ruelle de Tokyo sous la pluie, le Fuji en fleurs, une ville au crépuscule, des méduses, un océan au couchant, un café sous la pluie, une campagne d’été, un ciel en barbe à papa, un étang koï, un jardin zen et d’autres. Chacun cache un petit outil : radio lo-fi composée en direct, kana japonais, humeur du jour, gratitude, lecture, objectifs, tâches, minuteur ou respiration guidée. Et un atelier pour créer le sien : six modèles pour démarrer, sa photo avec des filtres, un calendrier, ses tâches, ses habitudes, du texte et des stickers, quatre polices, des effets qui réagissent à la souris, et ses créations gardées pour plus tard.',
    emoji: '🌸',
    planete: ['#ffc6d9', '#c86b98', '#ffe3c4'],
    categories: ['Bien-être', 'Jeux'],
    chiffres: [
      ['40', 'fonds d’écran'],
      ['23', 'outils cachés'],
      ['0 $', 'à télécharger'],
    ],
    points: ['Ordinateur, cellulaire, clavier, tablette', 'Atelier : modèles, photo, habitudes', 'Version animée à toucher', 'Windows, Mac, iPhone et Android'],
    langues: ['FR', 'EN'],
    lien: '../galerine/',
    enLigne: 'https://nguyenlamha26-design.github.io/galerine/',
  },
  {
    id: 'entrevo',
    nom: 'Entrevo',
    accroche: 'Le simulateur d’entretien d’embauche',
    description:
      'Assieds-toi face à un recruteur virtuel et réponds à ses questions : 136 scénarios classés en 18 domaines (santé, technologies, sciences, soins aux animaux, vente, restauration, éducation, bénévolat, logistique, services publics, environnement, culture et tourisme, beauté et sport, métiers, gestion, premier emploi…), par niveau et type d’entretien. Chaque réponse est analysée (structure STAR, exemples, chiffres, longueur, clarté) avec un conseil ciblé et un bilan à la fin. Aussi : 32 questions fréquentes avec guide de réponse et exemple, des guides pratiques, et un atelier pour préparer son CV, ses lettres (emploi, stage, bénévolat) et ses papiers, avec 12 guides de rédaction et leurs modèles. En français, anglais et vietnamien, thème clair ou sombre.',
    emoji: '💼',
    planete: ['#a5b4fc', '#ec4899', '#5eead4'],
    categories: ['Apprendre', 'Emploi'],
    chiffres: [
      ['136', 'scénarios'],
      ['32', 'questions fréquentes'],
      ['3', 'langues'],
    ],
    points: ['Recruteurs animés', 'Analyse de chaque réponse', 'Atelier CV (7 modèles) et lettres', 'Plan de préparation et suivi des candidatures', 'Guides de rédaction', 'Recherche rapide (Ctrl K)'],
    langues: ['FR', 'EN', 'VI'],
    lien: '../entrevo/',
    enLigne: 'https://nguyenlamha26-design.github.io/entrevo/',
  },
  {
    id: 'mosaico',
    nom: 'AppreÑOL',
    accroche: 'Apprendre l’espagnol en français, en anglais et en vietnamien',
    description:
      'Un site gratuit et sans compte pour apprendre l’espagnol du niveau A1 au C1, avec le français, l’anglais ou le vietnamien comme langue d’appui (les cinq niveaux sont entièrement traduits). 86 leçons illustrées avec quiz et exercices, un conjugueur de 159 verbes sur 11 temps, plus de 16 700 mots à apprendre en six jeux et 95 lectures annotées, légendes traditionnelles comprises. 210 conversations se jouent en 3D dans 18 lieux (boulangerie, école, banque, hôpital, avion, plage, gare…) : les personnages se déplacent, ont une voix de leur genre et de leur âge, et l’on se promène pour trouver et étudier les mots. Ñico, un ajolote mascotte, explique les erreurs ; quêtes du jour, badge du mois et boutique donnent envie de revenir. Aussi : un atelier d’écriture de 70 sujets avec correcteur, 136 expressions et leur histoire, 98 verbes à préposition, les fiches de 21 pays et un test de niveau.',
    emoji: '🧩',
    planete: ['#f2a516', '#e8553d', '#0fa3a3'],
    categories: ['Apprendre', 'Voyage'],
    chiffres: [
      ['86', 'leçons'],
      ['159', 'verbes'],
      ['16 700+', 'mots'],
    ],
    points: ['Mascotte Ñico, quêtes et badge du mois', '86 scènes jouées après les leçons', 'Conjugueur avec exercices', 'Vocabulaire en jeux et chasse aux mots en 3D', 'Lecture du jour annotée', 'Expressions et leur histoire', 'Atelier d’écriture : 70 sujets et un correcteur', '2 222 exercices de neuf types', '210 conversations, en 3D dans 18 lieux ou en mode classique', 'Gratuit, sans compte'],
    langues: ['FR', 'EN', 'VI'],
    lien: '../mosaico/',
    enLigne: 'https://nguyenlamha26-design.github.io/apprenol/',
  },
  {
    id: 'quizzeria',
    nom: 'Quizzeria',
    accroche: 'Transforme tes cours en quiz',
    description:
      'Un site pour réviser : on colle son cours ou on dépose un PDF ou un fichier Word, et Quizzeria en tire un quiz. Sept types de questions (définitions, phrases à trous, dates et nombres, vrai ou faux, listes à citer, remettre dans l’ordre, association), en choix multiples, en réponse écrite ou en cartes mémoire. La correction est tolérante (juste, presque, faux : accents et fautes de frappe pardonnés), chaque réponse montre le passage du cours qui l’explique, et une question floue se signale, se corrige ou se retire en un clic. Aussi : modes entraînement, examen blanc avec minuteur et « à revoir », partage d’un quiz par lien, 16 méthodes pour réviser efficacement, un minuteur Pomodoro et un planning de révisions espacées. L’onglet Outils assemble des PDF, convertit un Word en PDF, crée des graphiques et en tire d’un document, avec une carte mentale. Comptes sur l’appareil ou accès libre en invité, en français, anglais et vietnamien, thème clair ou sombre et six palettes de couleurs.',
    emoji: '🍕',
    planete: ['#f6c453', '#e4572e', '#5b5bd6'],
    categories: ['Apprendre'],
    chiffres: [
      ['7', 'types de questions'],
      ['16', 'méthodes'],
      ['3', 'langues'],
    ],
    points: ['PDF, Word ou texte collé', 'Correction tolérante et expliquée', 'Questions floues à signaler', 'Examen blanc et cartes mémoire', 'Méthodes, Pomodoro et planning', 'Outils PDF, Word et graphiques'],
    langues: ['FR', 'EN', 'VI'],
    lien: '../quizzeria/',
    enLigne: 'https://nguyenlamha26-design.github.io/quizzeria/',
  },
  {
    id: 'preciosa',
    nom: 'Preciosa',
    accroche: 'Le journal de tes petites choses précieuses',
    description:
      'Un journal personnel en verre dépoli : les pages web qu’on a aimé lire, les films vus avec une note sur 10, un podium et un classement personnel, des albums photo, les pays visités sur une carte de drapeaux avec la progression par continent, les prix remportés dans une vitrine de médailles, et autant de rubriques personnelles qu’on veut (livres, recettes, concerts…) avec ses propres champs. Vingt-sept trophées et des niveaux d’expérience récompensent chaque ajout. Profils protégés par un code ou accès invité, sauvegarde dans un fichier, six thèmes de couleurs, en vietnamien, français et anglais.',
    emoji: '💎',
    planete: ['#ffb3c7', '#7c5cf0', '#a8e6f0'],
    categories: ['Bien-être', 'Voyage'],
    chiffres: [
      ['27', 'trophées'],
      ['∞', 'rubriques à créer'],
      ['6', 'thèmes'],
    ],
    points: ['Pages lues et films vus', 'Classement personnel', 'Albums photo', 'Pays visités', 'Prix remportés', 'Rubriques personnalisées', 'Profils protégés par un code'],
    langues: ['VI', 'FR', 'EN'],
    lien: '../preciosa/',
    enLigne: 'https://nguyenlamha26-design.github.io/preciosa/',
  },
  {
    id: 'cinephile',
    nom: 'Cinephile',
    accroche: 'Trouve ton prochain film, note ceux que tu as vus',
    description:
      'Cinephile aide à choisir un film selon l’humeur, la durée, l’époque et la plateforme. Plus de 1 000 films iconiques et grandes sagas, des classements, et une bibliothèque personnelle avec des notes en demi-étoiles, des avis, une liste à voir, la progression dans chaque saga et des statistiques. En anglais, avec un compte simple : un pseudo et un code.',
    emoji: '🎬',
    planete: ['#e0576b', '#7d1526', '#f0c978'],
    categories: ['Bien-être'],
    chiffres: [
      ['1 000+', 'films'],
      ['100+', 'sagas'],
      ['5 ★', 'notes en demi-étoiles'],
    ],
    points: ['Choix selon l’humeur', 'Classements', 'Bibliothèque personnelle', 'Progression des sagas', 'Import depuis Preciosa'],
    langues: ['EN'],
    lien: '../cinephile/',
    enLigne: 'https://nguyenlamha26-design.github.io/cinephile/',
    garder: ['accroche', 'description'], // le site est en anglais : on garde les textes traduits d'ici
  },
  {
    id: 'sagio',
    nom: 'SAGIO',
    accroche: 'Les grandes questions « Pourquoi ? »',
    description:
      'Une encyclopédie des « pourquoi ? » dans l’esprit des « 10 vạn câu hỏi vì sao » : pourquoi le ciel est bleu, pourquoi les chats ronronnent, pourquoi la glace flotte… 3 522 questions en soixante-dix-sept catégories (espace, animaux, dinosaures, corps humain, sommeil, technologie, transports, architecture, mais aussi histoire, Vietnam, littérature, mode, crime, psychologie, cuisine, sports, jeux, musique, école et langues), expliquées simplement, chacune avec une petite animation qui montre la réponse, un fait étonnant et un lien vers la source (NASA, NOAA, Wikipédia). En verre dépoli, thème clair ou sombre, avec recherche, question au hasard et favoris.',
    emoji: '❓',
    planete: ['#a99bff', '#6d5cf5', '#ff9ccf'],
    categories: ['Apprendre'],
    chiffres: [
      ['3 522', 'questions'],
      ['77', 'catégories'],
      ['4', 'langues'],
    ],
    points: ['Espace, dinosaures, monuments, Vietnam, sommeil…', 'Une animation par réponse', 'Un fait étonnant par question', 'Sources vérifiables', 'Recherche sans accents', 'Favoris et question au hasard'],
    langues: ['FR', 'EN', 'VI', 'ES'],
    lien: '../sagio/',
    enLigne: 'https://nguyenlamha26-design.github.io/sagio/',
  },
  {
    id: 'bop-pop',
    nom: 'BÓP POP',
    accroche: 'Jouets ASMR à écraser, éclater et craquer',
    description:
      'Une étagère de jouets relaxants à toucher du bout des doigts : squishies qui remontent tout doucement, slimes à étirer, papier bulle, pop-it, clavier clic-clac, savon en cubes, billes d’eau, œufs surprise, sable magique, crème fouettée, gelées à trancher, dominos, déchiqueteuse à papier, nettoyage au jet, film à peler, presse, sceaux de cire, thé aux perles, crème brûlée, pop-corn, ballons, fermeture éclair, toupie à main, planche de boutons, poterie, carillon, taille-crayon, tonte du mouton, cascade de billes, pendule de Newton, boule à neige, jardin zen, piñata, machine à pince, tape-taupes, peinture tourbillon, broderie diamant, maïs à égrener, carte à gratter, tondeuse à gazon, perceuse, poupées gigognes et feux d’artifice. De vrais sons enregistrés, des ambiances (pluie, mer, feu, ronron, forêt) et des images créées dans Blender. Jouable au doigt, à la souris ou au clavier, avec un mode mains libres et des bruits écrits, en français, anglais et vietnamien.',
    emoji: '🫧',
    planete: ['#ff9ac8', '#ff4f8b', '#ffd84a'],
    categories: ['Bien-être', 'Jeux'],
    chiffres: [
      ['43', 'jouets'],
      ['175', 'modèles'],
      ['3', 'langues'],
    ],
    points: ['Squishies, slime et papier bulle', 'Vrais sons enregistrés', 'Cinq ambiances relaxantes', 'Mode mains libres', 'Jouable au clavier', 'Images créées dans Blender'],
    langues: ['FR', 'EN', 'VI'],
    lien: '../bop-pop/',
    enLigne: 'https://nguyenlamha26-design.github.io/bop-pop/',
  },
  {
    id: 'toot-lab',
    nom: 'TOOT LAB',
    accroche: 'La science des pets et des rots',
    description:
      'Un simulateur de pets et de rots qui explique la digestion. On donne à manger à Pip (haricots, durian, phở, eau pétillante… quatre-vingt-seize aliments), on suit le repas organe par organe par une fenêtre dans son ventre, puis on règle le muscle et la poussée pour laisser sortir le gaz. Chaque repas donne un son différent, calculé en direct, et une fiche explique la hauteur, le volume, la durée, la texture, l’odeur et la composition du gaz. Images créées dans Blender, bruits écrits à l’écran, jouable au clavier. En anglais.',
    emoji: '💨',
    planete: ['#ffd257', '#ffab2e', '#ff6f9d'],
    categories: ['Apprendre', 'Jeux'],
    chiffres: [
      ['96', 'aliments'],
      ['56', 'sortes de sons'],
      ['11', 'étapes de digestion'],
    ],
    points: ['Un son différent selon le repas', 'Le pourquoi de chaque son', 'Voyage dans le système digestif', 'Bruits écrits à l’écran', 'Jouable au clavier', 'Images créées dans Blender'],
    langues: ['EN'],
    lien: '../toot-lab/',
    enLigne: 'https://nguyenlamha26-design.github.io/toot-lab/',
  },
];

const VIDEOS = [
  { fichier: 'promo-20s.mp4', titre: 'Promo en 20 secondes' },
  { fichier: 'guide-simulentreprise.mp4', titre: 'Guide de SimulEntreprise' },
  { fichier: 'guide-mon-commerce.mp4', titre: 'Guide de Mon commerce' },
  { fichier: 'arene-vr.mp4', titre: 'Arène VR' },
  { fichier: 'vr-decors-modulaires.mp4', titre: 'Décors modulaires en VR' },
  { fichier: 'equipement-joueur.mp4', titre: 'Équipement du joueur' },
  { fichier: 'demolition-et-vr.mp4', titre: 'Démolition et VR' },
  { fichier: 'salle-demolition-bureau.mp4', titre: 'Salle de démolition : le bureau' },
  { fichier: 'cycle-de-vie-miroir.mp4', titre: 'Cycle de vie du miroir' },
];
