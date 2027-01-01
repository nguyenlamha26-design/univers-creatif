// =====================================================================
//  Univers créatif — langues du site : français, anglais, vietnamien, espagnol.
//
//  UI      : les textes de l'interface, par clé.
//  TEXTES  : les textes des créations (data.js et fiches.json), chacun avec ses
//            4 versions [fr, en, vi, es]. Un texte est reconnu dans n'importe laquelle
//            de ses versions : si un site change son texte, le nouveau texte s'affiche
//            tel quel (dans sa langue) tant que sa traduction n'est pas ajoutée ici.
// =====================================================================

const LANGUES = {
  fr: { nom: 'Français', court: 'FR', locale: 'fr-CA' },
  en: { nom: 'English', court: 'EN', locale: 'en-CA' },
  vi: { nom: 'Tiếng Việt', court: 'VI', locale: 'vi-VN' },
  es: { nom: 'Español', court: 'ES', locale: 'es-ES' },
};

const LANGUE = (() => {
  const ok = (l) => (l && LANGUES[l.slice(0, 2).toLowerCase()] ? l.slice(0, 2).toLowerCase() : null);
  let choix = ok(new URLSearchParams(location.search).get('lang'));
  try {
    if (choix) localStorage.setItem('univers-langue', choix);
    else choix = ok(localStorage.getItem('univers-langue'));
  } catch { /* stockage bloqué */ }
  return choix || (navigator.languages || [navigator.language]).map(ok).find(Boolean) || 'fr';
})();
const LOCALE = LANGUES[LANGUE].locale;

const UI = {
  titre: ['Univers créatif de Lam Ha', 'Lam Ha’s Creative Universe', 'Vũ trụ sáng tạo của Lam Ha', 'Universo creativo de Lam Ha'],
  metaDescription: [
    'Toutes les créations de Lam Ha Nguyen : jeux, simulateurs, sites d’orientation et histoires immersives.',
    'All of Lam Ha Nguyen’s creations: games, simulators, study-guidance sites and immersive stories.',
    'Tất cả sáng tác của Lam Ha Nguyen: trò chơi, mô phỏng, trang định hướng học tập và những câu chuyện sống động.',
    'Todas las creaciones de Lam Ha Nguyen: juegos, simuladores, sitios de orientación y relatos inmersivos.',
  ],
  marque: ['Univers créatif', 'Creative Universe', 'Vũ trụ sáng tạo', 'Universo creativo'],
  langue: ['Langue', 'Language', 'Ngôn ngữ', 'Idioma'],
  'nav.creations': ['Créations', 'Creations', 'Sáng tác', 'Creaciones'],
  'nav.stats': ['Statistiques', 'Statistics', 'Thống kê', 'Estadísticas'],
  'nav.videos': ['Vidéos', 'Videos', 'Video', 'Vídeos'],
  'nav.apropos': ['À propos', 'About', 'Giới thiệu', 'Acerca de'],
  'hero.sur': ['Bienvenue dans l’', 'Welcome to', 'Chào mừng đến với', 'Bienvenido al'],
  'hero.titre1': ['Univers créatif', 'the creative universe', 'Vũ trụ sáng tạo', 'Universo creativo'],
  'hero.titre2': ['de Lam Ha', 'of Lam Ha', 'của Lam Ha', 'de Lam Ha'],
  'hero.bouton': ['Explorer les planètes ↓', 'Explore the planets ↓', 'Khám phá các hành tinh ↓', 'Explorar los planetas ↓'],
  'hero.creations': [(n) => (n > 1 ? 'créations' : 'création'), (n) => (n > 1 ? 'creations' : 'creation'), () => 'sáng tác', (n) => (n > 1 ? 'creaciones' : 'creación')],
  'hero.videos': ['vidéos', 'videos', 'video', 'vídeos'],
  'hero.langues': ['langues', 'languages', 'ngôn ngữ', 'idiomas'],
  'creations.titre': ['Les planètes', 'The planets', 'Các hành tinh', 'Los planetas'],
  'creations.texte': [
    'Chaque création est un petit monde. Choisis-en un et pars à l’aventure.',
    'Each creation is a little world. Pick one and set off on an adventure.',
    'Mỗi sáng tác là một thế giới nhỏ. Hãy chọn một nơi và bắt đầu cuộc phiêu lưu.',
    'Cada creación es un pequeño mundo. Elige uno y parte a la aventura.',
  ],
  'filtres.aria': ['Filtrer les créations', 'Filter the creations', 'Lọc các sáng tác', 'Filtrar las creaciones'],
  'filtres.tout': ['Tout', 'All', 'Tất cả', 'Todo'],
  'carte.explorer': ['Explorer', 'Explore', 'Khám phá', 'Explorar'],
  'carte.prive': ['🔒 Accès réservé', '🔒 Members only', '🔒 Chỉ dành cho thành viên', '🔒 Acceso reservado'],
  'carte.priveTitre': ['Réservé aux membres de l’exécutif', 'For executive committee members only', 'Chỉ dành cho thành viên ban điều hành', 'Reservado a los miembros del comité ejecutivo'],
  'carte.bientot': ['🛠️ Bientôt en ligne', '🛠️ Coming soon', '🛠️ Sắp ra mắt', '🛠️ Muy pronto en línea'],
  'carte.bientotTitre': ['Ce site n’est pas encore publié', 'This site is not published yet', 'Trang này chưa được công bố', 'Este sitio aún no está publicado'],
  'stats.titre': ['Le tableau de bord', 'The dashboard', 'Bảng điều khiển', 'El panel de control'],
  'stats.texte': [
    'L’état de chaque planète et son activité, relevés automatiquement chaque heure.',
    'The status and activity of each planet, checked automatically every hour.',
    'Tình trạng và hoạt động của từng hành tinh, được kiểm tra tự động mỗi giờ.',
    'El estado y la actividad de cada planeta, comprobados automáticamente cada hora.',
  ],
  'graphe.titre': [
    'Visites par jour, tous les sites, sur les 30 derniers jours',
    'Visits per day, all sites, over the last 30 days',
    'Lượt truy cập mỗi ngày, tất cả các trang, trong 30 ngày qua',
    'Visitas por día, todos los sitios, en los últimos 30 días',
  ],
  'table.legende': ['État et activité de chaque site', 'Status and activity of each site', 'Tình trạng và hoạt động của từng trang', 'Estado y actividad de cada sitio'],
  'col.site': ['Site', 'Site', 'Trang', 'Sitio'],
  'col.visites': ['Visites', 'Visits', 'Lượt truy cập', 'Visitas'],
  'col.7jours': ['7 derniers jours', 'last 7 days', '7 ngày qua', 'últimos 7 días'],
  'col.debut': ['depuis le début', 'since the start', 'từ đầu đến nay', 'desde el inicio'],
  'col.etat': ['État', 'Status', 'Tình trạng', 'Estado'],
  'col.reponse': ['Temps de réponse', 'Response time', 'Thời gian phản hồi', 'Tiempo de respuesta'],
  'col.dispo': ['Disponibilité', 'Uptime', 'Độ sẵn sàng', 'Disponibilidad'],
  'col.derniereMaj': ['Dernière mise à jour', 'Last update', 'Cập nhật gần nhất', 'Última actualización'],
  'col.maj': ['Mises à jour', 'Updates', 'Lần cập nhật', 'Actualizaciones'],
  'col.mois': ['ce mois-ci', 'this month', 'tháng này', 'este mes'],
  'etat.en-ligne': ['En ligne', 'Online', 'Hoạt động', 'En línea'],
  'etat.hors-ligne': ['Hors ligne', 'Offline', 'Ngừng hoạt động', 'Fuera de línea'],
  'etat.inconnu': ['Non vérifiable', 'Can’t be checked', 'Không kiểm tra được', 'No verificable'],
  'tuile.visites30': ['Visites sur 30 jours', 'Visits over 30 days', 'Lượt truy cập trong 30 ngày', 'Visitas en 30 días'],
  'tuile.enLigne': ['Sites en ligne', 'Sites online', 'Trang đang hoạt động', 'Sitios en línea'],
  'tuile.mediane': ['Temps de réponse médian', 'Median response time', 'Thời gian phản hồi trung vị', 'Tiempo de respuesta mediano'],
  'tuile.majMois': ['Mises à jour ce mois-ci', 'Updates this month', 'Lần cập nhật tháng này', 'Actualizaciones este mes'],
  'tuile.majTotal': ['Mises à jour depuis le début', 'Updates since the start', 'Lần cập nhật từ đầu đến nay', 'Actualizaciones desde el inicio'],
  'info.reponse': [(c) => `Réponse ${c}`, (c) => `Response ${c}`, (c) => `Phản hồi ${c}`, (c) => `Respuesta ${c}`],
  'info.reveil': [' (le serveur se réveillait)', ' (the server was waking up)', ' (máy chủ đang khởi động lại)', ' (el servidor se estaba despertando)'],
  'info.releves': [
    (n, d) => `${n} relevé${n > 1 ? 's' : ''} depuis le ${d}`,
    (n, d) => `${n} check${n > 1 ? 's' : ''} since ${d}`,
    (n, d) => `${n} lần kiểm tra kể từ ${d}`,
    (n, d) => `${n} comprobación${n > 1 ? 'es' : ''} desde el ${d}`,
  ],
  'info.prive': ['privé', 'private', 'riêng tư', 'privado'],
  'info.priveTitre': ['Dépôt privé : activité non publique', 'Private repository: activity not public', 'Kho mã riêng tư: hoạt động không công khai', 'Repositorio privado: actividad no pública'],
  'info.sansCompteur': ['Claude ne permet pas d’ajouter un compteur', 'Claude doesn’t allow adding a counter', 'Claude không cho phép thêm bộ đếm', 'Claude no permite añadir un contador'],
  'info.depuis': [(d) => `depuis le ${d}`, (d) => `since ${d}`, (d) => `kể từ ${d}`, (d) => `desde el ${d}`],
  'erreur.claude': ['Hébergé sur Claude : non vérifiable', 'Hosted on Claude: can’t be checked', 'Lưu trữ trên Claude: không kiểm tra được', 'Alojado en Claude: no verificable'],
  'erreur.delai': ['Aucune réponse en 90 s', 'No response within 90 s', 'Không phản hồi trong 90 giây', 'Sin respuesta en 90 s'],
  'erreur.injoignable': ['Site injoignable', 'Site unreachable', 'Không truy cập được trang', 'Sitio inaccesible'],
  'erreur.code': [(c) => `Erreur ${c}`, (c) => `Error ${c}`, (c) => `Lỗi ${c}`, (c) => `Error ${c}`],
  'graphe.aria': [
    (t, m) => `${t} visites en 30 jours ; maximum ${m} en un jour.`,
    (t, m) => `${t} visits in 30 days; at most ${m} in one day.`,
    (t, m) => `${t} lượt truy cập trong 30 ngày; nhiều nhất ${m} trong một ngày.`,
    (t, m) => `${t} visitas en 30 días; máximo ${m} en un día.`,
  ],
  'graphe.visites': [
    (n) => `${n} visite${n === '1' || n === '0' ? '' : 's'}`,
    (n) => `${n} visit${n === '1' ? '' : 's'}`,
    (n) => `${n} lượt truy cập`,
    (n) => `${n} visita${n === '1' ? '' : 's'}`,
  ],
  'graphe.max': [(m) => `max ${m} / jour`, (m) => `max ${m} / day`, (m) => `tối đa ${m} / ngày`, (m) => `máx. ${m} / día`],
  'graphe.vide': ['aucune visite pour l’instant', 'no visits yet', 'chưa có lượt truy cập nào', 'aún no hay visitas'],
  'graphe.aujourdhui': ['aujourd’hui', 'today', 'hôm nay', 'hoy'],
  'note.visites': [
    'Visites : une visite = une ouverture du site dans un onglet, sans cookie ni donnée personnelle ; chiffres en direct. ',
    'Visits: one visit = the site opened in a browser tab, with no cookies or personal data; live figures. ',
    'Lượt truy cập: mỗi lượt = một lần mở trang trong một tab, không dùng cookie hay dữ liệu cá nhân; số liệu trực tiếp. ',
    'Visitas: una visita = el sitio abierto en una pestaña, sin cookies ni datos personales; cifras en directo. ',
  ],
  'note.releve': [(d, r) => `Dernier relevé : ${d} (${r}). `, (d, r) => `Last check: ${d} (${r}). `, (d, r) => `Lần kiểm tra gần nhất: ${d} (${r}). `, (d, r) => `Última comprobación: ${d} (${r}). `],
  'note.suite': [
    'Une mise à jour = une modification enregistrée sur GitHub ; les dépôts privés ne sont pas comptés. Le temps de réponse est mesuré depuis les serveurs de GitHub : un site hébergé sur Render peut mettre plusieurs secondes à se réveiller.',
    'One update = one change saved on GitHub; private repositories are not counted. Response time is measured from GitHub’s servers: a site hosted on Render can take several seconds to wake up.',
    'Mỗi lần cập nhật = một thay đổi được lưu trên GitHub; các kho mã riêng tư không được tính. Thời gian phản hồi được đo từ máy chủ của GitHub: một trang lưu trữ trên Render có thể mất vài giây để khởi động.',
    'Una actualización = un cambio guardado en GitHub; los repositorios privados no se cuentan. El tiempo de respuesta se mide desde los servidores de GitHub: un sitio alojado en Render puede tardar varios segundos en despertar.',
  ],
  'videos.titre': ['La salle de projection', 'The screening room', 'Phòng chiếu phim', 'La sala de proyección'],
  'videos.texte': ['Guides, promos et coulisses en vidéo.', 'Guides, promos and behind-the-scenes videos.', 'Video hướng dẫn, quảng bá và hậu trường.', 'Guías, promociones y entre bastidores en vídeo.'],
  'apropos.titre': ['À propos', 'About', 'Giới thiệu', 'Acerca de'],
  'apropos.texte': [
    (nom, ville) => `Je suis ${nom}, de ${ville}. J’invente des jeux d’évasion, des simulateurs d’entreprise, des sites pour aider les jeunes à choisir leurs études et des mondes immersifs qui racontent des histoires. Cet univers rassemble toutes mes créations en un seul endroit : bonne exploration !`,
    (nom, ville) => `I’m ${nom}, from ${ville}. I invent escape games, business simulators, sites that help young people choose their studies, and immersive worlds that tell stories. This universe brings all my creations together in one place: happy exploring!`,
    (nom, ville) => `Mình là ${nom}, đến từ ${ville}. Mình sáng tạo trò chơi giải đố thoát phòng, mô phỏng kinh doanh, các trang giúp bạn trẻ chọn ngành học và những thế giới sống động kể chuyện. Vũ trụ này tập hợp mọi sáng tác của mình ở một nơi: chúc bạn khám phá vui vẻ!`,
    (nom, ville) => `Soy ${nom}, de ${ville}. Invento juegos de escape, simuladores de empresa, sitios para ayudar a los jóvenes a elegir sus estudios y mundos inmersivos que cuentan historias. Este universo reúne todas mis creaciones en un solo lugar: ¡buena exploración!`,
  ],
  fermer: ['Fermer', 'Close', 'Đóng', 'Cerrar'],
};

const IDX = { fr: 0, en: 1, vi: 2, es: 3 }[LANGUE];

// Texte de l'interface, dans la langue choisie (les valeurs peuvent être des fonctions).
function t(cle, ...args) {
  const v = UI[cle]?.[IDX] ?? UI[cle]?.[0] ?? cle;
  return typeof v === 'function' ? v(...args) : v;
}

// Textes des créations : [fr, en, vi, es]
const TEXTES = [
  // Général
  ['Des jeux, des simulateurs et des histoires pour apprendre en s’amusant.', 'Games, simulators and stories to learn while having fun.', 'Trò chơi, mô phỏng và những câu chuyện để vừa học vừa chơi.', 'Juegos, simuladores e historias para aprender divirtiéndose.'],
  ['Rimouski, Québec', 'Rimouski, Quebec', 'Rimouski, Québec', 'Rimouski, Quebec'],
  // Catégories
  ['Entrepreneuriat', 'Entrepreneurship', 'Khởi nghiệp', 'Emprendimiento'],
  ['Apprendre', 'Learning', 'Học tập', 'Aprender'],
  ['Jeux', 'Games', 'Trò chơi', 'Juegos'],
  ['Récits', 'Stories', 'Truyện kể', 'Relatos'],
  ['Voyage', 'Travel', 'Du lịch', 'Viajes'],
  ['Engagement', 'Community', 'Hoạt động cộng đồng', 'Compromiso'],
  ['Finances', 'Finance', 'Tài chính', 'Finanzas'],
  ['Bien-être', 'Well-being', 'Sống khỏe', 'Bienestar'],
  ['Emploi', 'Jobs', 'Việc làm', 'Empleo'],
  ['Nouveautés', 'New', 'Mới', 'Novedades'],

  // Odyssa
  ['Entreprendre au Québec', 'Starting a business in Quebec', 'Khởi nghiệp tại Québec', 'Emprender en Quebec'],
  ['Bâtir son entreprise, de l’idée à la relève', 'Building your business, from the idea to the succession', 'Xây dựng doanh nghiệp, từ ý tưởng đến chuyển giao', 'Construir tu empresa, de la idea al relevo'],
  ['Un simulateur entrepreneurial pour les 17 régions du Québec : six parcours guidés (démarrage, acquisition, fusion, succursale, succession, redressement), un coach virtuel propulsé par l’IA, le plan de son local en 2D et en 3D, et une simulation-jeu d’entreprise.',
    'A business simulator for Quebec’s 17 regions: six guided paths (start-up, acquisition, merger, new branch, succession, turnaround), an AI-powered virtual coach, a 2D and 3D floor plan of your premises, and a business simulation game.',
    'Một trình mô phỏng khởi nghiệp cho 17 vùng của Québec: sáu lộ trình có hướng dẫn (khởi sự, mua lại, sáp nhập, mở chi nhánh, chuyển giao, phục hồi), một huấn luyện viên ảo dùng AI, sơ đồ mặt bằng 2D và 3D, và một trò chơi mô phỏng doanh nghiệp.',
    'Un simulador empresarial para las 17 regiones de Quebec: seis recorridos guiados (creación, adquisición, fusión, sucursal, sucesión, reflotamiento), un coach virtual impulsado por IA, el plano de tu local en 2D y 3D, y un juego de simulación empresarial.'],
  ['Odyssa : parcours guidés, simulations et outils pour entreprendre partout au Québec.', 'Odyssa: guided journeys, simulations and tools to do business anywhere in Quebec.', 'Odyssa: lộ trình có hướng dẫn, mô phỏng và công cụ để khởi nghiệp ở mọi nơi tại Québec.', 'Odyssa: recorridos guiados, simulaciones y herramientas para emprender en cualquier lugar de Quebec.', 'Odyssa : parcours guidés, simulations et outils pour entreprendre partout au Québec. Guided journeys, simulations and tools to do business anywhere in Québec.'],
  ['régions', 'regions', 'vùng', 'regiones'],
  ['parcours', 'paths', 'lộ trình', 'recorridos'],
  ['scénarios de jeu', 'game scenarios', 'kịch bản trò chơi', 'escenarios de juego'],
  ['Mon commerce : plan 2D et 3D', 'My business: 2D and 3D plan', 'Cửa hàng của tôi: sơ đồ 2D và 3D', 'Mi comercio: plano 2D y 3D'],
  ['Coach IA', 'AI coach', 'Huấn luyện viên AI', 'Coach con IA'],
  ['Simulation-jeu en 3 niveaux', 'Simulation game with 3 levels', 'Trò chơi mô phỏng 3 cấp độ', 'Juego de simulación en 3 niveles'],
  ['Jeu Castor & Harfang', 'Castor & Harfang game', 'Trò chơi Castor & Harfang', 'Juego Castor & Harfang'],
  ['Cocréé avec Cedrick Proulx', 'Co-created with Cedrick Proulx', 'Đồng sáng tạo với Cedrick Proulx', 'Cocreado con Cedrick Proulx'],

  // Orion
  ['Choisir son programme au cégep et à l’université', 'Choosing your program at CEGEP and university', 'Chọn ngành học ở cégep và đại học', 'Elegir tu programa en el cégep y la universidad'],
  ['Tests d’intérêts et de personnalité, parcours, préalables, calculateur de cote R et comparateur d’universités pour les élèves du secondaire et du cégep au Québec.',
    'Interest and personality tests, pathways, prerequisites, an R-score calculator and a university comparison tool for high school and CEGEP students in Quebec.',
    'Trắc nghiệm sở thích và tính cách, lộ trình học, điều kiện tiên quyết, công cụ tính điểm cote R và so sánh các trường đại học cho học sinh trung học và cégep ở Québec.',
    'Tests de intereses y de personalidad, itinerarios, requisitos previos, calculadora de la cote R y comparador de universidades para estudiantes de secundaria y de cégep en Quebec.'],
  ['critères de classement', 'ranking criteria', 'tiêu chí xếp hạng', 'criterios de clasificación'],
  ['thèmes de couleurs', 'colour themes', 'chủ đề màu sắc', 'temas de colores'],
  ['imprévus simulés', 'simulated surprises', 'tình huống bất ngờ được mô phỏng', 'imprevistos simulados'],
  ['Fiches DEC et baccalauréats', 'DEC and bachelor’s program sheets', 'Thông tin chương trình DEC và cử nhân', 'Fichas de DEC y licenciaturas'],
  ['Bourses et budget', 'Scholarships and budget', 'Học bổng và ngân sách', 'Becas y presupuesto'],
  ['Simulation d’une session', 'Simulation of a semester', 'Mô phỏng một học kỳ', 'Simulación de un semestre'],
  ['Modes clair et sombre', 'Light and dark modes', 'Chế độ sáng và tối', 'Modos claro y oscuro'],

  // Les Chambres Secrètes
  ['Jeu d’évasion et jeu d’enquête', 'Escape game and detective game', 'Trò chơi thoát phòng và phá án', 'Juego de escape y juego de investigación'],
  ['Explorer, fouiller, déduire : vingt scénarios d’évasion, de la baie d’Hạ Long au train de nuit entre Rimouski et Mont-Joli, et des dossiers d’enquête à résoudre pièce par pièce, dont deux légendes du Vietnam d’autrefois.',
    'Explore, search, deduce: twenty escape scenarios, from Hạ Long Bay to the night train between Rimouski and Mont-Joli, plus case files to solve room by room, including two legends of old Vietnam.',
    'Khám phá, lục tìm, suy luận: hai mươi kịch bản thoát phòng, từ vịnh Hạ Long đến chuyến tàu đêm giữa Rimouski và Mont-Joli, cùng những hồ sơ phá án cần giải từng phòng một, trong đó có hai truyền thuyết Việt Nam xưa.',
    'Explorar, registrar, deducir: veinte escenarios de escape, de la bahía de Hạ Long al tren nocturno entre Rimouski y Mont-Joli, y casos de investigación que resolver sala por sala, entre ellos dos leyendas del Vietnam de antaño.'],
  ['Jeu d’évasion gratuit en ligne : vingt scénarios d’évasion et dossiers d’enquête, de la baie d’Hạ Long à Rimouski, en français, anglais et vietnamien.', 'Free online escape game: twenty escape scenarios and case files, from Hạ Long Bay to Rimouski, in French, English and Vietnamese.', 'Trò chơi thoát phòng trực tuyến miễn phí: hai mươi kịch bản thoát phòng và hồ sơ phá án, từ vịnh Hạ Long đến Rimouski, bằng tiếng Pháp, tiếng Anh và tiếng Việt.', 'Juego de escape gratuito en línea: veinte escenarios de escape y casos de investigación, de la bahía de Hạ Long a Rimouski, en francés, inglés y vietnamita.'],
  ['scénarios', 'scenarios', 'kịch bản', 'escenarios'],
  ['énigmes', 'puzzles', 'câu đố', 'enigmas'],
  ['langues', 'languages', 'ngôn ngữ', 'idiomas'],
  ['3 niveaux de difficulté', '3 difficulty levels', '3 cấp độ khó', '3 niveles de dificultad'],
  ['Mode enquête', 'Detective mode', 'Chế độ phá án', 'Modo investigación'],
  ['Classement des joueurs', 'Player leaderboard', 'Bảng xếp hạng người chơi', 'Clasificación de jugadores'],
  ['Commentaires', 'Comments', 'Bình luận', 'Comentarios'],

  // Le P'tit Glouton
  ['Du coin de la rue à l’autre bout du monde', 'From around the corner to the other side of the world', 'Từ góc phố đến tận nửa kia thế giới', 'De la esquina al otro lado del mundo'],
  ['Boutique de collations, bonbons et gourmandises du Québec et du monde entier, à La Grande Place de Rimouski. Faites le tour du monde, une bouchée à la fois.',
    'A shop of snacks, candy and treats from Quebec and all over the world, at La Grande Place in Rimouski. Travel around the world, one bite at a time.',
    'Cửa hàng đồ ăn vặt, kẹo và bánh ngọt từ Québec và khắp thế giới, tại La Grande Place ở Rimouski. Vòng quanh thế giới, từng miếng một.',
    'Tienda de aperitivos, golosinas y dulces de Quebec y de todo el mundo, en La Grande Place de Rimouski. Da la vuelta al mundo, bocado a bocado.'],
  ['globe interactif', 'interactive globe', 'quả địa cầu tương tác', 'globo interactivo'],
  ['mascotte : Glou', 'mascot: Glou', 'linh vật: Glou', 'mascota: Glou'],
  ['passeport gourmand', 'foodie passport', 'hộ chiếu ẩm thực', 'pasaporte goloso'],
  ['Histoires par pays', 'Stories by country', 'Câu chuyện theo từng nước', 'Historias por país'],
  ['Films animés', 'Animated films', 'Phim hoạt hình', 'Películas animadas'],
  ['Paniers cadeaux', 'Gift baskets', 'Giỏ quà', 'Cestas de regalo'],
  ['Zone Insolite', 'Oddities zone', 'Góc độc lạ', 'Zona Insólita'],

  // Glou en vadrouille
  ['Trouve ta prochaine destination de vacances', 'Find your next holiday destination', 'Tìm điểm đến cho kỳ nghỉ tiếp theo của bạn', 'Encuentra tu próximo destino de vacaciones'],
  ['Choisis ta prochaine destination selon tes intérêts, ton budget, ton passeport et la saison : classements, photos, visas, météo et taux de change en direct.',
    'Choose your next destination based on your interests, budget, passport and the season: rankings, photos, visas, live weather and exchange rates.',
    'Chọn điểm đến tiếp theo theo sở thích, ngân sách, hộ chiếu và mùa: bảng xếp hạng, hình ảnh, thị thực, thời tiết và tỷ giá trực tiếp.',
    'Elige tu próximo destino según tus intereses, tu presupuesto, tu pasaporte y la temporada: clasificaciones, fotos, visados, tiempo y tipos de cambio en directo.'],
  ['destinations', 'destinations', 'điểm đến', 'destinos'],
  ['conseils à faire et à éviter', 'dos and don’ts', 'lời khuyên nên và không nên', 'consejos de qué hacer y evitar'],
  ['données en direct', 'live data', 'dữ liệu trực tiếp', 'datos en directo'],
  ['Classement personnalisé', 'Personalized ranking', 'Xếp hạng theo cá nhân', 'Clasificación personalizada'],
  ['À faire et à éviter sur place', 'Dos and don’ts on site', 'Nên và không nên làm tại chỗ', 'Qué hacer y evitar allí'],
  ['Visa selon le passeport', 'Visa by passport', 'Thị thực theo hộ chiếu', 'Visado según el pasaporte'],
  ['Météo et taux du jour', 'Today’s weather and rates', 'Thời tiết và tỷ giá hôm nay', 'Tiempo y tipo de cambio del día'],

  // Contes pop-up
  ['Des livres qui s’ouvrent et se racontent', 'Books that open up and tell their own story', 'Những cuốn sách tự mở ra và tự kể chuyện', 'Libros que se abren y se cuentan solos'],
  ['Quarante contes et légendes en livres animés qui se déplient, lus à voix haute en français, en anglais et en vietnamien.',
    'Forty tales and legends in animated pop-up books, read aloud in French, English and Vietnamese.',
    'Bốn mươi truyện cổ tích và truyền thuyết trong những cuốn sách hoạt hình tự mở ra, được đọc to bằng tiếng Pháp, tiếng Anh và tiếng Việt.',
    'Cuarenta cuentos y leyendas en libros animados que se despliegan, leídos en voz alta en francés, inglés y vietnamita.'],
  ['contes', 'tales', 'truyện', 'cuentos'],
  ['scènes animées', 'animated scenes', 'cảnh hoạt hình', 'escenas animadas'],
  ['langues lues à voix haute', 'languages read aloud', 'ngôn ngữ đọc thành tiếng', 'idiomas leídos en voz alta'],
  ['Livres pop-up en 3D', '3D pop-up books', 'Sách pop-up 3D', 'Libros pop-up en 3D'],
  ['Lecture à voix haute', 'Read-aloud', 'Đọc thành tiếng', 'Lectura en voz alta'],
  ['Lecture continue', 'Continuous reading', 'Đọc liên tục', 'Lectura continua'],
  ['Pistes pour raconter', 'Storytelling tips', 'Gợi ý để kể chuyện', 'Ideas para contar'],

  // Espace exécutif AGECR
  ['Espace exécutif AGECR', 'AGECR Executive Space', 'Không gian ban điều hành AGECR', 'Espacio ejecutivo AGECR'],
  ['L’outil de travail du comité exécutif étudiant', 'The student executive committee’s work tool', 'Công cụ làm việc của ban điều hành sinh viên', 'La herramienta de trabajo del comité ejecutivo estudiantil'],
  ['Un espace privé pour l’association étudiante du Cégep de Rimouski : organigrammes modifiables, plan d’action de l’année, calendrier d’activités, horaire des disponibilités, carnet de mémoire avec photos, responsables des programmes et procédures pour défendre les droits étudiants.',
    'A private space for the Cégep de Rimouski student association: editable org charts, the year’s action plan, an activity calendar, an availability schedule, a memory book with photos, program representatives and procedures to defend students’ rights.',
    'Một không gian riêng cho hội sinh viên Cégep de Rimouski: sơ đồ tổ chức có thể chỉnh sửa, kế hoạch hành động trong năm, lịch hoạt động, lịch rảnh của các thành viên, sổ kỷ niệm kèm hình ảnh, người phụ trách từng chương trình và quy trình bảo vệ quyền lợi sinh viên.',
    'Un espacio privado para la asociación estudiantil del Cégep de Rimouski: organigramas editables, plan de acción del año, calendario de actividades, horario de disponibilidad, cuaderno de recuerdos con fotos, responsables de los programas y procedimientos para defender los derechos estudiantiles.'],
  ['sections', 'sections', 'mục', 'secciones'],
  ['programmes', 'programs', 'chương trình', 'programas'],
  ['Organigrammes modifiables', 'Editable org charts', 'Sơ đồ tổ chức có thể chỉnh sửa', 'Organigramas editables'],
  ['Plan d’action et calendrier', 'Action plan and calendar', 'Kế hoạch hành động và lịch', 'Plan de acción y calendario'],
  ['Meilleurs moments pour se réunir', 'Best times to meet', 'Thời điểm họp phù hợp nhất', 'Mejores momentos para reunirse'],
  ['Accès protégé', 'Protected access', 'Truy cập có bảo vệ', 'Acceso protegido'],

  // Ví Khôn (textes d'origine en vietnamien)
  ['Gérer ses finances intelligemment', 'Smart money management', 'Quản lý tài chính thông minh', 'Gestiona tus finanzas con inteligencia'],
  ['Gérer ses revenus et dépenses personnels : téléverser factures et fiches de paie pour un classement automatique, suivre son patrimoine (immobilier, actions, or, argent), fixer des plafonds de dépenses mensuels, suivre les soldes, comparer les prix sur 3 mois, demander à un expert s’il faut acheter, et évaluer les marques selon plusieurs critères.',
    'Manage your personal income and spending: upload receipts and pay slips to sort them automatically, track your assets (real estate, stocks, gold, silver), set monthly spending limits, follow sales, compare prices over 3 months, ask an expert whether to buy, and rate brands on several criteria.',
    'Quản lý thu chi cá nhân: tải hóa đơn và phiếu lương lên để tự phân loại, theo dõi tài sản (nhà đất, cổ phiếu, vàng, bạc), đặt hạn mức chi tiêu hằng tháng, theo dõi giảm giá, so sánh giá 3 tháng, hỏi chuyên gia có nên mua không, và đánh giá nhãn hàng theo nhiều tiêu chí.',
    'Gestiona tus ingresos y gastos personales: sube facturas y nóminas para clasificarlas automáticamente, sigue tu patrimonio (inmuebles, acciones, oro, plata), fija límites de gasto mensuales, sigue las rebajas, compara precios durante 3 meses, pregunta a un experto si conviene comprar y evalúa las marcas según varios criterios.'],
  ['outils', 'tools', 'công cụ', 'herramientas'],
  ['pays : Vietnam et Québec', 'countries: Vietnam and Quebec', 'quốc gia: Việt Nam và Québec', 'países: Vietnam y Quebec'],
  ['couleurs, clair et sombre', 'colours, light and dark', 'màu, sáng và tối', 'colores, claro y oscuro'],
  ['Factures et fiches de paie', 'Receipts and pay slips', 'Hóa đơn và phiếu lương', 'Facturas y nóminas'],
  ['Patrimoine : or, argent, placements', 'Assets: gold, silver, investments', 'Tài sản: vàng, bạc, đầu tư', 'Patrimonio: oro, plata, inversiones'],
  ['Budgets mensuels', 'Monthly budgets', 'Ngân sách hằng tháng', 'Presupuestos mensuales'],
  ['Meilleur prix sur 3 mois', 'Best price over 3 months', 'Giá tốt nhất trong 3 tháng', 'Mejor precio en 3 meses'],

  // Mer Bleue Apaisante
  ['Confier sa peine à une bouteille à la mer', 'Entrust your sorrow to a message in a bottle', 'Gửi nỗi buồn vào chai thả trôi ra biển', 'Confiar tu pena a una botella en el mar'],
  ['Écris ta peine dans une bouteille et jette-la à la mer, ou repêche celle d’un inconnu pour lui envoyer quelques mots doux. Un lieu anonyme et sûr pour se confier, au son des vagues, sous un ciel qui change de couleur avec l’heure du Québec.',
    'Write your sorrow in a bottle and throw it into the sea, or fish out a stranger’s bottle and send them a few kind words. An anonymous, safe place to confide, to the sound of the waves, under a sky that changes colour with the time in Quebec.',
    'Viết nỗi buồn vào một chiếc chai rồi thả ra biển, hoặc vớt chai của một người lạ để gửi họ vài lời dịu dàng. Một nơi ẩn danh và an toàn để tâm sự, trong tiếng sóng, dưới bầu trời đổi màu theo giờ ở Québec.',
    'Escribe tu pena en una botella y lánzala al mar, o pesca la de un desconocido para enviarle unas palabras dulces. Un lugar anónimo y seguro para desahogarse, con el sonido de las olas, bajo un cielo que cambia de color con la hora de Quebec.'],
  ['anonyme', 'anonymous', 'ẩn danh', 'anónimo'],
  ['vagues en direct', 'live waves', 'sóng biển trực tiếp', 'olas en directo'],
  ['ciel à l’heure du Québec', 'sky on Quebec time', 'bầu trời theo giờ Québec', 'cielo a la hora de Quebec'],
  ['Bouteilles à la mer', 'Messages in bottles', 'Chai thả biển', 'Botellas al mar'],
  ['Mots de réconfort', 'Words of comfort', 'Lời an ủi', 'Palabras de consuelo'],
  ['Bruit des vagues', 'Sound of the waves', 'Tiếng sóng biển', 'Sonido de las olas'],
  ['Ressources d’aide 24/7', '24/7 help resources', 'Nguồn hỗ trợ 24/7', 'Recursos de ayuda 24/7'],

  // Galerine
  ['Fonds d’écran vivants', 'Living wallpapers', 'Hình nền sống động', 'Fondos de pantalla vivos'],
  ['Des fonds d’écran animés, calmes et interactifs, avec un petit outil caché dans chacun.',
    'Calm, interactive animated wallpapers, each with a little tool hidden inside.',
    'Những hình nền động êm dịu và tương tác, mỗi hình giấu một công cụ nhỏ.',
    'Fondos de pantalla animados, tranquilos e interactivos, con una pequeña herramienta escondida en cada uno.'],
  ['fonds d’écran', 'wallpapers', 'hình nền', 'fondos de pantalla'],
  ['outils cachés', 'hidden tools', 'công cụ ẩn', 'herramientas ocultas'],
  ['à télécharger', 'to download', 'để tải về', 'para descargar'],
  ['Ordinateur, cellulaire, clavier, tablette', 'Computer, phone, keyboard, tablet', 'Máy tính, điện thoại, bàn phím, máy tính bảng', 'Ordenador, móvil, teclado, tableta'],
  ['Atelier : modèles, photo, habitudes', 'Workshop: templates, photo, habits', 'Xưởng sáng tạo: mẫu, ảnh, thói quen', 'Taller: plantillas, foto, hábitos'],
  ['Version animée à toucher', 'Touchable animated version', 'Phiên bản động có thể chạm', 'Versión animada para tocar'],
  ['Windows, Mac, iPhone et Android', 'Windows, Mac, iPhone and Android', 'Windows, Mac, iPhone và Android', 'Windows, Mac, iPhone y Android'],

  // Entrevo
  ['Simulateur d’entretien d’embauche', 'Job interview simulator', 'Mô phỏng phỏng vấn xin việc', 'Simulador de entrevista de trabajo'],
  ['Le simulateur d’entretien d’embauche', 'The job interview simulator', 'Trình mô phỏng phỏng vấn xin việc', 'El simulador de entrevista de trabajo'],
  ['Entraîne-toi à l’entretien d’embauche avec des recruteurs virtuels : scénarios par métier, questions fréquentes, guide de réponse et atelier CV, en français, anglais et vietnamien.',
    'Practise job interviews with virtual recruiters: scenarios by profession, frequent questions, an answer guide and a CV workshop, in French, English and Vietnamese.',
    'Luyện phỏng vấn xin việc với nhà tuyển dụng ảo: kịch bản theo ngành nghề, câu hỏi thường gặp, hướng dẫn trả lời và xưởng viết CV, bằng tiếng Pháp, tiếng Anh và tiếng Việt.',
    'Practica la entrevista de trabajo con reclutadores virtuales: escenarios por oficio, preguntas frecuentes, guía de respuesta y taller de CV, en francés, inglés y vietnamita.'],
  ['questions fréquentes', 'frequent questions', 'câu hỏi thường gặp', 'preguntas frecuentes'],
  ['Recruteurs animés', 'Animated recruiters', 'Nhà tuyển dụng hoạt hình', 'Reclutadores animados'],
  ['Analyse de chaque réponse', 'Analysis of every answer', 'Phân tích từng câu trả lời', 'Análisis de cada respuesta'],
  ['Atelier CV et lettres', 'CV and letter workshop', 'Xưởng viết CV và thư', 'Taller de CV y cartas'],
  ['Guides de rédaction', 'Writing guides', 'Hướng dẫn viết', 'Guías de redacción'],
  ['Recherche rapide (Ctrl K)', 'Quick search (Ctrl K)', 'Tìm kiếm nhanh (Ctrl K)', 'Búsqueda rápida (Ctrl K)'],

  // AppreÑOL
  ['Apprendre l’espagnol en français, en anglais et en vietnamien', 'Learn Spanish in French, English and Vietnamese', 'Học tiếng Tây Ban Nha qua tiếng Pháp, tiếng Anh và tiếng Việt', 'Aprender español en francés, en inglés y en vietnamita'],
  ['Un site gratuit et sans compte pour apprendre l’espagnol du niveau A1 au C1, avec le français, l’anglais ou le vietnamien comme langue d’appui (les cinq niveaux sont entièrement traduits). 86 leçons illustrées avec quiz et exercices, un conjugueur de 159 verbes sur 11 temps, plus de 16 700 mots à apprendre en six jeux et 95 lectures annotées, légendes traditionnelles comprises. 210 conversations se jouent en 3D dans 18 lieux (boulangerie, école, banque, hôpital, avion, plage, gare…) : les personnages se déplacent, ont une voix de leur genre et de leur âge, et l’on se promène pour trouver et étudier les mots. Ñico, un ajolote mascotte, explique les erreurs ; quêtes du jour, badge du mois et boutique donnent envie de revenir. Aussi : un atelier d’écriture de 70 sujets avec correcteur, 136 expressions et leur histoire, 98 verbes à préposition, les fiches de 21 pays et un test de niveau.',
    'A free site, no account needed, for learning Spanish from level A1 to C1, with French, English or Vietnamese as the support language (all five levels are fully translated). 86 illustrated lessons with quizzes and exercises, a conjugator of 159 verbs in 11 tenses, over 16,700 words to learn through six games and 95 annotated readings, traditional legends included. 210 conversations can be played in 3D in 18 places (bakery, school, bank, hospital, plane, beach, station…): the characters move around, have a voice that matches their gender and age, and you walk around to find and study words. Ñico, an axolotl mascot, explains mistakes; daily quests, a badge of the month and a shop make you want to come back. Also: a writing workshop with 70 topics and a corrector, 136 idioms and their history, 98 verbs with prepositions, profiles of 21 countries and a level test.',
    'Một trang miễn phí, không cần tài khoản, để học tiếng Tây Ban Nha từ trình độ A1 đến C1, với tiếng Pháp, tiếng Anh hoặc tiếng Việt làm ngôn ngữ hỗ trợ (cả năm trình độ đều đã dịch trọn). 86 bài học có minh họa kèm câu đố và bài tập, công cụ chia 159 động từ ở 11 thì, hơn 16 700 từ để học qua sáu trò chơi và 95 bài đọc có chú thích, gồm cả truyền thuyết dân gian. 210 cuộc hội thoại diễn ra trong không gian 3D ở 18 địa điểm (tiệm bánh, trường học, ngân hàng, bệnh viện, máy bay, bãi biển, nhà ga…): các nhân vật di chuyển, có giọng nói hợp với giới tính và tuổi, và bạn đi dạo để tìm và học từ. Ñico, linh vật kỳ giông Mexico, giải thích các lỗi; nhiệm vụ mỗi ngày, huy hiệu của tháng và cửa hàng khiến bạn muốn quay lại. Ngoài ra: xưởng viết với 70 chủ đề và công cụ sửa lỗi, 136 thành ngữ cùng nguồn gốc, 98 cụm động từ, thông tin về 21 quốc gia và bài kiểm tra trình độ.',
    'Un sitio gratuito y sin cuenta para aprender español del nivel A1 al C1, con el francés, el inglés o el vietnamita como lengua de apoyo (los cinco niveles están traducidos por completo). 86 lecciones ilustradas con cuestionarios y ejercicios, un conjugador de 159 verbos en 11 tiempos, más de 16 700 palabras para aprender con seis juegos y 95 lecturas anotadas, leyendas tradicionales incluidas. 210 conversaciones se juegan en 3D en 18 lugares (panadería, escuela, banco, hospital, avión, playa, estación…): los personajes se mueven, tienen una voz acorde con su género y su edad, y uno pasea para encontrar y estudiar las palabras. Ñico, un ajolote mascota, explica los errores; las misiones del día, la insignia del mes y la tienda dan ganas de volver. Además: un taller de escritura con 70 temas y corrector, 136 expresiones y su historia, 98 verbos con preposición, las fichas de 21 países y una prueba de nivel.'],
  ['Mascotte Ñico, quêtes et badge du mois', 'Ñico the mascot, quests and a badge of the month', 'Linh vật Ñico, nhiệm vụ và huy hiệu của tháng', 'Mascota Ñico, misiones e insignia del mes'],
  ['86 scènes jouées après les leçons', '86 short scenes after the lessons', '86 cảnh diễn ngắn sau các bài học', '86 escenas después de las lecciones'],
  ['Vocabulaire en jeux et chasse aux mots en 3D', 'Vocabulary games and a 3D word hunt', 'Trò chơi từ vựng và săn từ trong 3D', 'Juegos de vocabulario y caza de palabras en 3D'],
  ['Atelier d’écriture : 70 sujets et un correcteur', 'Writing workshop: 70 topics and a corrector', 'Xưởng viết: 70 chủ đề và công cụ sửa lỗi', 'Taller de escritura: 70 temas y un corrector'],
  ['2 222 exercices de neuf types', '2,222 exercises of nine types', '2 222 bài tập thuộc chín dạng', '2 222 ejercicios de nueve tipos'],
  ['210 conversations, en 3D dans 18 lieux ou en mode classique', '210 conversations, in 3D in 18 places or in classic mode', '210 cuộc hội thoại, 3D ở 18 địa điểm hoặc chế độ cổ điển', '210 conversaciones, en 3D en 18 lugares o en modo clásico'],
  ['Gratuit, sans compte', 'Free, no account', 'Miễn phí, không cần tài khoản', 'Gratis, sin cuenta'],
  ['leçons', 'lessons', 'bài học', 'lecciones'],
  ['verbes', 'verbs', 'động từ', 'verbos'],
  ['mots', 'words', 'từ', 'palabras'],
  ['Conjugueur avec exercices', 'Conjugator with exercises', 'Công cụ chia động từ kèm bài tập', 'Conjugador con ejercicios'],
  ['Vocabulaire en jeux', 'Vocabulary games', 'Học từ vựng qua trò chơi', 'Vocabulario con juegos'],
  ['Lecture du jour annotée', 'Annotated daily reading', 'Bài đọc mỗi ngày có chú thích', 'Lectura del día anotada'],
  ['Expressions et leur histoire', 'Expressions and their history', 'Thành ngữ và nguồn gốc', 'Expresiones y su historia'],
  ['Exercices en fin de leçon', 'End-of-lesson exercises', 'Bài tập cuối bài', 'Ejercicios al final de la lección'],
  ['68 conversations, réponses libres ou au choix', '68 conversations, free or multiple-choice answers', '68 cuộc hội thoại, trả lời tự do hoặc chọn sẵn', '68 conversaciones, respuestas libres o a elegir'],
  ['Progrès sauvegardés sur le compte Claude', 'Progress saved on your Claude account', 'Lưu tiến độ trên tài khoản Claude', 'Progreso guardado en la cuenta de Claude'],

  // Quizzeria
  ['Transforme tes cours en quiz', 'Turn your notes into quizzes', 'Biến bài học thành câu đố', 'Convierte tus apuntes en cuestionarios'],
  ['Quizzeria transforme un document de révision (texte, PDF, Word) en quiz : définitions, phrases à trous, dates, vrai ou faux, listes, ordre, association. Correction tolérante, explications et méthodes pour réviser efficacement. En français, anglais et vietnamien.',
    'Quizzeria turns a study document (text, PDF, Word) into a quiz: definitions, fill-in-the-blanks, dates, true or false, lists, ordering, matching. Forgiving marking, explanations and methods to study effectively. In French, English and Vietnamese.',
    'Quizzeria biến tài liệu ôn tập (văn bản, PDF, Word) thành câu đố: định nghĩa, điền vào chỗ trống, ngày tháng, đúng hay sai, liệt kê, sắp xếp, ghép cặp. Chấm bài linh hoạt, có giải thích và phương pháp ôn tập hiệu quả. Bằng tiếng Pháp, tiếng Anh và tiếng Việt.',
    'Quizzeria convierte un documento de repaso (texto, PDF, Word) en un cuestionario: definiciones, frases con huecos, fechas, verdadero o falso, listas, orden, asociación. Corrección tolerante, explicaciones y métodos para repasar con eficacia. En francés, inglés y vietnamita.'],
  ['types de questions', 'question types', 'dạng câu hỏi', 'tipos de preguntas'],
  ['méthodes', 'methods', 'phương pháp', 'métodos'],
  ['PDF, Word ou texte collé', 'PDF, Word or pasted text', 'PDF, Word hoặc văn bản dán vào', 'PDF, Word o texto pegado'],
  ['Correction tolérante et expliquée', 'Forgiving, explained marking', 'Chấm bài linh hoạt, có giải thích', 'Corrección tolerante y explicada'],
  ['Questions floues à signaler', 'Flag unclear questions', 'Báo cáo câu hỏi chưa rõ', 'Señalar preguntas confusas'],
  ['Examen blanc et cartes mémoire', 'Mock exam and flashcards', 'Thi thử và thẻ ghi nhớ', 'Examen de prueba y tarjetas de memoria'],
  ['Méthodes, Pomodoro et planning', 'Methods, Pomodoro and schedule', 'Phương pháp, Pomodoro và lịch ôn', 'Métodos, Pomodoro y planificación'],

  // Cinephile
  ['Trouve ton prochain film, note ceux que tu as vus', 'Find your next film, rate the ones you’ve watched', 'Tìm bộ phim tiếp theo, chấm điểm những phim đã xem', 'Encuentra tu próxima película y puntúa las que has visto'],
  ['Cinephile aide à choisir un film selon l’humeur, la durée, l’époque et la plateforme. Plus de 1 000 films iconiques et grandes sagas, des classements, et une bibliothèque personnelle avec des notes en demi-étoiles, des avis, une liste à voir, la progression dans chaque saga et des statistiques. En anglais, avec un compte simple : un pseudo et un code.', 'Cinephile helps you pick a film by mood, length, era and streaming service. More than 1,000 iconic films and great franchises, rankings, and a personal library with half-star ratings, notes, a watchlist, progress through each franchise and stats. In English, with a simple account: a username and a code.', 'Cinephile giúp bạn chọn phim theo tâm trạng, độ dài, thời kỳ và nền tảng xem phim. Hơn 1.000 phim kinh điển và loạt phim lớn, các bảng xếp hạng, và thư viện riêng với điểm nửa sao, cảm nhận, danh sách muốn xem, tiến độ từng loạt phim và thống kê. Bằng tiếng Anh, với tài khoản đơn giản: một tên và một mã.', 'Cinephile te ayuda a elegir una película según el ánimo, la duración, la época y la plataforma. Más de 1000 películas icónicas y grandes sagas, clasificaciones y una biblioteca personal con medias estrellas, opiniones, lista de pendientes, progreso en cada saga y estadísticas. En inglés, con una cuenta sencilla: un nombre y un código.'],
  ['films', 'films', 'phim', 'películas'],
  ['sagas', 'franchises', 'loạt phim', 'sagas'],
  ['notes en demi-étoiles', 'half-star ratings', 'chấm điểm nửa sao', 'notas con medias estrellas'],
  ['Choix selon l’humeur', 'Picks for your mood', 'Chọn phim theo tâm trạng', 'Elección según el ánimo'],
  ['Classements', 'Rankings', 'Bảng xếp hạng', 'Clasificaciones'],
  ['Bibliothèque personnelle', 'Personal library', 'Thư viện cá nhân', 'Biblioteca personal'],
  ['Progression des sagas', 'Franchise progress', 'Tiến độ các loạt phim', 'Progreso de las sagas'],
  ['Import depuis Preciosa', 'Import from Preciosa', 'Nhập từ Preciosa', 'Importación desde Preciosa'],

  // Preciosa (son accroche en ligne est trilingue)
  ['Journal personnel', 'Personal journal', 'Nhật ký cá nhân', 'Diario personal', 'Nhật ký cá nhân · Journal personnel · Personal journal'],
  ['Le journal de tes petites choses précieuses', 'The journal of your precious little things', 'Cuốn nhật ký những điều nhỏ bé quý giá của bạn', 'El diario de tus pequeñas cosas preciosas'],
  ['Preciosa, un journal personnel : pages web lues, films vus avec classement personnel et trophées, albums photo, pays visités, prix remportés et rubriques personnalisées à volonté. En vietnamien, français et anglais, six thèmes de couleurs et des profils protégés par un code.',
    'Preciosa, a personal journal: web pages you’ve read, films you’ve watched with a personal ranking and trophies, photo albums, countries visited, awards won and as many custom sections as you like. In Vietnamese, French and English, with six colour themes and code-protected profiles.',
    'Preciosa, một cuốn nhật ký cá nhân: các trang web đã đọc, phim đã xem với bảng xếp hạng riêng và cúp, album ảnh, các nước đã đến, giải thưởng đã đạt và bao nhiêu mục tùy chỉnh tùy thích. Bằng tiếng Việt, tiếng Pháp và tiếng Anh, sáu chủ đề màu và hồ sơ được bảo vệ bằng mã.',
    'Preciosa, un diario personal: páginas web leídas, películas vistas con clasificación personal y trofeos, álbumes de fotos, países visitados, premios ganados y tantas secciones personalizadas como quieras. En vietnamita, francés e inglés, seis temas de colores y perfiles protegidos con un código.'],
  ['trophées', 'trophies', 'cúp', 'trofeos'],
  ['rubriques à créer', 'sections to create', 'mục tự tạo', 'secciones para crear'],
  ['thèmes', 'themes', 'chủ đề', 'temas'],
  ['Pages lues et films vus', 'Pages read and films watched', 'Trang đã đọc và phim đã xem', 'Páginas leídas y películas vistas'],
  ['Classement personnel', 'Personal ranking', 'Bảng xếp hạng riêng', 'Clasificación personal'],
  ['Albums photo', 'Photo albums', 'Album ảnh', 'Álbumes de fotos'],
  ['Pays visités', 'Countries visited', 'Các nước đã đến', 'Países visitados'],
  ['Prix remportés', 'Awards won', 'Giải thưởng đã đạt', 'Premios ganados'],
  ['Rubriques personnalisées', 'Custom sections', 'Mục tùy chỉnh', 'Secciones personalizadas'],
  ['Profils protégés par un code', 'Code-protected profiles', 'Hồ sơ bảo vệ bằng mã', 'Perfiles protegidos con un código'],

  // SAGIO
  ['Les grandes questions « Pourquoi ? »', 'The big “Why?” questions', 'Những câu hỏi lớn « Vì sao? »', 'Las grandes preguntas «¿Por qué?»'],
  ['Une encyclopédie des « pourquoi ? » dans l’esprit des « 10 vạn câu hỏi vì sao » : pourquoi le ciel est bleu, pourquoi les chats ronronnent, pourquoi la glace flotte… 3 522 questions en soixante-dix-sept catégories (espace, animaux, dinosaures, corps humain, sommeil, technologie, transports, architecture, mais aussi histoire, Vietnam, littérature, mode, crime, psychologie, cuisine, sports, jeux, musique, école et langues), expliquées simplement, chacune avec une petite animation qui montre la réponse, un fait étonnant et un lien vers la source (NASA, NOAA, Wikipédia). En verre dépoli, thème clair ou sombre, avec recherche, question au hasard et favoris.',
    'An encyclopedia of “why?” questions in the spirit of “10 vạn câu hỏi vì sao”: why the sky is blue, why cats purr, why ice floats… 3,522 questions in seventy-seven categories (space, animals, dinosaurs, the human body, sleep, technology, transport, architecture, but also history, Vietnam, literature, fashion, crime, psychology, food, sports, games, music, school and languages), explained simply, each with a small animation that shows the answer, a surprising fact and a link to the source (NASA, NOAA, Wikipedia). Frosted glass look, light or dark theme, with search, random question and favourites.',
    'Một bộ bách khoa các câu hỏi « vì sao? » theo tinh thần « 10 vạn câu hỏi vì sao »: vì sao trời xanh, vì sao mèo kêu gừ gừ, vì sao băng nổi… 3 522 câu hỏi trong bảy mươi bảy chuyên mục (vũ trụ, động vật, khủng long, cơ thể người, giấc ngủ, công nghệ, giao thông, kiến trúc, và cả lịch sử, Việt Nam, văn học, thời trang, tội phạm, tâm lý, ẩm thực, thể thao, trò chơi, âm nhạc, trường học và ngôn ngữ), giải thích đơn giản, mỗi câu có một hình động minh họa câu trả lời, một điều thú vị và đường dẫn đến nguồn (NASA, NOAA, Wikipedia). Giao diện kính mờ, sáng hoặc tối, có tìm kiếm, câu hỏi ngẫu nhiên và mục yêu thích.',
    'Una enciclopedia de «¿por qué?» en el espíritu de «10 vạn câu hỏi vì sao»: por qué el cielo es azul, por qué ronronean los gatos, por qué flota el hielo… 3 522 preguntas en setenta y siete categorías (espacio, animales, dinosaurios, cuerpo humano, sueño, tecnología, transportes, arquitectura, pero también historia, Vietnam, literatura, moda, crimen, psicología, cocina, deportes, juegos, música, escuela e idiomas), explicadas de forma sencilla, cada una con una pequeña animación que muestra la respuesta, un dato sorprendente y un enlace a la fuente (NASA, NOAA, Wikipedia). Estilo de cristal esmerilado, tema claro u oscuro, con búsqueda, pregunta al azar y favoritos.'],
  ['Espace, dinosaures, monuments, Vietnam, sommeil…', 'Space, dinosaurs, monuments, Vietnam, sleep…', 'Vũ trụ, khủng long, công trình, Việt Nam, giấc ngủ…', 'Espacio, dinosaurios, monumentos, Vietnam, sueño…'],
  ['questions', 'questions', 'câu hỏi', 'preguntas'],
  ['catégories', 'categories', 'chuyên mục', 'categorías'],
  ['Espace, Terre, animaux, corps humain…', 'Space, Earth, animals, the human body…', 'Vũ trụ, Trái Đất, động vật, cơ thể người…', 'Espacio, Tierra, animales, cuerpo humano…'],
  ['Une animation par réponse', 'An animation for every answer', 'Mỗi câu trả lời một hoạt hình', 'Una animación por respuesta'],
  ['Un fait étonnant par question', 'A surprising fact for every question', 'Mỗi câu hỏi một sự thật thú vị', 'Un dato sorprendente por pregunta'],
  ['Sources vérifiables', 'Verifiable sources', 'Nguồn có thể kiểm chứng', 'Fuentes verificables'],
  ['Recherche sans accents', 'Accent-free search', 'Tìm kiếm không cần dấu', 'Búsqueda sin tildes'],
  ['Favoris et question au hasard', 'Favourites and random question', 'Mục yêu thích và câu hỏi ngẫu nhiên', 'Favoritos y pregunta al azar'],

  // BÓP POP
  ['Jouets ASMR à écraser, éclater et craquer', 'ASMR toys to squish, pop and crack', 'Đồ chơi ASMR để bóp, nổ và làm vỡ', 'Juguetes ASMR para aplastar, explotar y romper'],
  ['Une étagère de jouets relaxants à toucher du bout des doigts : squishies qui remontent tout doucement, slimes à étirer, papier bulle, pop-it, clavier clic-clac, savon en cubes, billes d’eau, œufs surprise, sable magique, crème fouettée, gelées à trancher, dominos, déchiqueteuse à papier, nettoyage au jet, film à peler, presse, sceaux de cire, thé aux perles, crème brûlée, pop-corn, ballons, fermeture éclair, toupie à main, planche de boutons, poterie, carillon, taille-crayon, tonte du mouton, cascade de billes, pendule de Newton, boule à neige, jardin zen, piñata, machine à pince, tape-taupes, peinture tourbillon, broderie diamant, maïs à égrener, carte à gratter, tondeuse à gazon, perceuse, poupées gigognes et feux d’artifice. De vrais sons enregistrés, des ambiances (pluie, mer, feu, ronron, forêt) et des images créées dans Blender. Jouable au doigt, à la souris ou au clavier, avec un mode mains libres et des bruits écrits, en français, anglais et vietnamien.',
    'A shelf of relaxing toys at your fingertips: slow-rising squishies, stretchy slimes, bubble wrap, pop-its, a clicky keyboard, soap cubes, water beads, surprise eggs, magic sand, whipped cream, jelly slicing, dominoes, a paper shredder, power washing, film peeling, a crush press, wax seals, bubble tea, crème brûlée, popcorn, balloons, a zipper, a fidget spinner, a button board, pottery, chimes, a pencil sharpener, sheep shearing, a marble drop, Newton’s cradle, a snow globe, a zen garden, a piñata, a claw machine, whack-a-mole, spin painting, diamond painting, corn popping, a scratch card, lawn mowing, a power drill, nesting dolls and fireworks. Real recorded sounds, ambiences (rain, sea, fire, purring, forest) and images made in Blender. Play by touch, mouse or keyboard, with a hands-free mode and written sounds, in French, English and Vietnamese.',
    'Một kệ đồ chơi thư giãn ngay đầu ngón tay: squishy phồng lại từ từ, slime kéo giãn, giấy bong bóng, pop-it, bàn phím lách cách, xà phòng cắt khối, hạt nở, trứng bất ngờ, cát ma thuật, kem tươi, cắt thạch, domino, máy hủy giấy, xịt rửa, bóc màng dán, máy ép bẹp, con dấu sáp, trà sữa trân châu, kem cháy, bắp rang, bong bóng, khóa kéo, con quay, bảng nút bấm, nặn gốm, chuông ngân, gọt bút chì, cạo lông cừu, thác bi, con lắc Newton, quả cầu tuyết, vườn thiền, piñata, máy gắp thú, đập chuột chũi, tranh xoay màu, tranh đính đá, tách hạt bắp, thẻ cào, cắt cỏ, máy khoan, búp bê lồng nhau và pháo hoa. Âm thanh thu thật, âm nền (mưa, biển, lửa, mèo gừ gừ, rừng) và hình ảnh làm bằng Blender. Chơi bằng tay, chuột hoặc bàn phím, có chế độ rảnh tay và hiện chữ tiếng động, bằng tiếng Pháp, tiếng Anh và tiếng Việt.',
    'Un estante de juguetes relajantes al alcance de los dedos: squishies que suben despacio, slimes para estirar, plástico de burbujas, pop-its, un teclado que hace clic, jabón en cubos, perlas de agua, huevos sorpresa, arena mágica, nata montada, gelatinas para cortar, dominós, trituradora de papel, limpieza a presión, película para despegar, prensa, sellos de cera, té con perlas, crema quemada, palomitas, globos, cremallera, spinner, tablero de botones, alfarería, carillón, sacapuntas, esquila de oveja, cascada de canicas, péndulo de Newton, bola de nieve, jardín zen, piñata, máquina de garra, golpea al topo, pintura giratoria, pintura de diamantes, desgranar maíz, tarjeta de rascar, cortacésped, taladro, muñecas rusas y fuegos artificiales. Sonidos reales grabados, ambientes (lluvia, mar, fuego, ronroneo, bosque) e imágenes creadas en Blender. Se juega con el dedo, el ratón o el teclado, con modo manos libres y sonidos escritos, en francés, inglés y vietnamita.'],
  ['jouets', 'toys', 'món đồ chơi', 'juguetes'],
  ['modèles', 'styles', 'mẫu', 'modelos'],
  ['Squishies, slime et papier bulle', 'Squishies, slime and bubble wrap', 'Squishy, slime và giấy bong bóng', 'Squishies, slime y plástico de burbujas'],
  ['Vrais sons enregistrés', 'Real recorded sounds', 'Âm thanh thu thật', 'Sonidos reales grabados'],
  ['Cinq ambiances relaxantes', 'Five relaxing ambiences', 'Năm âm nền thư giãn', 'Cinco ambientes relajantes'],
  ['Mode mains libres', 'Hands-free mode', 'Chế độ rảnh tay', 'Modo manos libres'],
  ['Jouable au clavier', 'Playable with a keyboard', 'Chơi được bằng bàn phím', 'Se juega con el teclado'],
  ['Images créées dans Blender', 'Images made in Blender', 'Hình ảnh làm bằng Blender', 'Imágenes creadas en Blender'],
  // description publiée par le site (reprise par maj-fiches.mjs)
  ['Jouets ASMR gratuits à écraser dans le navigateur : squishies, slime, papier bulle, pop-it, savon en cubes, billes d’eau, œufs surprise, sable magique, crème fouettée, gelées à trancher, dominos, déchiqueteuse à papier, nettoyage au jet, film à peler, presse, sceaux de cire, thé aux perles, crème brûlée, pop-corn, ballons, fermeture éclair, toupie à main, planche de boutons, poterie, carillon, taille-crayon, tonte du mouton, cascade de billes, pendule de Newton, boule à neige, jardin zen, piñata, machine à pince, tape-taupes, peinture tourbillon, broderie diamant, maïs à égrener, carte à gratter, tondeuse à gazon, perceuse, poupées gigognes et feux d’artifice, avec de vrais sons, en français, anglais et vietnamien.',
    'Free ASMR toys to squish in your browser: squishies, slime, bubble wrap, pop-its, soap cubes, water beads, surprise eggs, magic sand, whipped cream, jelly slicing, dominoes, a paper shredder, power washing, film peeling, a crush press, wax seals, bubble tea, crème brûlée, popcorn, balloons, a zipper, a fidget spinner, a button board, pottery, chimes, a pencil sharpener, sheep shearing, a marble drop, Newton’s cradle, a snow globe, a zen garden, a piñata, a claw machine, whack-a-mole, spin painting, diamond painting, corn popping, a scratch card, lawn mowing, a power drill, nesting dolls and fireworks, with real sounds, in French, English and Vietnamese.',
    'Đồ chơi ASMR miễn phí để bóp ngay trên trình duyệt: squishy, slime, giấy bong bóng, pop-it, xà phòng cắt khối, hạt nở, trứng bất ngờ, cát ma thuật, kem tươi, cắt thạch, domino, máy hủy giấy, xịt rửa, bóc màng dán, máy ép bẹp, con dấu sáp, trà sữa trân châu, kem cháy, bắp rang, bong bóng, khóa kéo, con quay, bảng nút bấm, nặn gốm, chuông ngân, gọt bút chì, cạo lông cừu, thác bi, con lắc Newton, quả cầu tuyết, vườn thiền, piñata, máy gắp thú, đập chuột chũi, tranh xoay màu, tranh đính đá, tách hạt bắp, thẻ cào, cắt cỏ, máy khoan, búp bê lồng nhau và pháo hoa, với âm thanh thật, bằng tiếng Pháp, tiếng Anh và tiếng Việt.',
    'Juguetes ASMR gratuitos para aplastar en el navegador: squishies, slime, plástico de burbujas, pop-its, jabón en cubos, perlas de agua, huevos sorpresa, arena mágica, nata montada, gelatinas para cortar, dominós, trituradora de papel, limpieza a presión, película para despegar, prensa, sellos de cera, té con perlas, crema quemada, palomitas, globos, cremallera, spinner, tablero de botones, alfarería, carillón, sacapuntas, esquila de oveja, cascada de canicas, péndulo de Newton, bola de nieve, jardín zen, piñata, máquina de garra, golpea al topo, pintura giratoria, pintura de diamantes, desgranar maíz, tarjeta de rascar, cortacésped, taladro, muñecas rusas y fuegos artificiales, con sonidos reales, en francés, inglés y vietnamita.'],

  // TOOT LAB
  ['La science des pets et des rots', 'The science of farts and burps', 'Khoa học về đánh rắm và ợ hơi', 'La ciencia de los pedos y los eructos'],
  ['Un simulateur de pets et de rots qui explique la digestion. On donne à manger à Pip (haricots, durian, phở, eau pétillante… quatre-vingt-seize aliments), on suit le repas organe par organe par une fenêtre dans son ventre, puis on règle le muscle et la poussée pour laisser sortir le gaz. Chaque repas donne un son différent, calculé en direct, et une fiche explique la hauteur, le volume, la durée, la texture, l’odeur et la composition du gaz. Images créées dans Blender, bruits écrits à l’écran, jouable au clavier. En anglais.', 'A fart and burp simulator that explains digestion. Feed Pip (beans, durian, phở, sparkling water… ninety-six foods), follow the meal organ by organ through a window in the belly, then set the muscle and the push to let the gas out. Every meal gives a different sound, computed live, and a card explains the pitch, loudness, length, texture, smell and make-up of the gas. Images made in Blender, sounds written on screen, playable with a keyboard. In English.', 'Trò mô phỏng đánh rắm và ợ hơi giải thích quá trình tiêu hóa. Cho Pip ăn (đậu, sầu riêng, phở, nước có ga… chín mươi sáu món), theo dõi bữa ăn qua từng cơ quan nhờ ô cửa trên bụng, rồi chỉnh cơ và lực đẩy để xả hơi. Mỗi bữa ăn cho một âm thanh khác nhau, được tính trực tiếp, kèm phần giải thích cao độ, độ lớn, độ dài, kết cấu, mùi và thành phần khí. Hình ảnh làm bằng Blender, âm thanh hiện thành chữ, chơi được bằng bàn phím. Bằng tiếng Anh.', 'Un simulador de pedos y eructos que explica la digestión. Da de comer a Pip (judías, durián, phở, agua con gas… noventa y seis alimentos), sigue la comida órgano por órgano por una ventana en la barriga y ajusta el músculo y el empuje para dejar salir el gas. Cada comida da un sonido distinto, calculado al momento, y una ficha explica el tono, el volumen, la duración, la textura, el olor y la composición del gas. Imágenes creadas en Blender, sonidos escritos en pantalla, se juega con el teclado. En inglés.'],
  ['aliments', 'foods', 'món ăn', 'alimentos'],
  ['sortes de sons', 'kinds of sounds', 'kiểu âm thanh', 'tipos de sonidos'],
  ['étapes de digestion', 'digestion stops', 'chặng tiêu hóa', 'etapas de la digestión'],
  ['Un son différent selon le repas', 'A different sound for each meal', 'Mỗi bữa ăn một âm thanh', 'Un sonido distinto según la comida'],
  ['Le pourquoi de chaque son', 'The reason behind every sound', 'Lý do của từng âm thanh', 'El porqué de cada sonido'],
  ['Voyage dans le système digestif', 'A trip through the digestive system', 'Hành trình qua hệ tiêu hóa', 'Un viaje por el sistema digestivo'],
  ['Bruits écrits à l’écran', 'Sounds written on screen', 'Âm thanh hiện thành chữ', 'Sonidos escritos en pantalla'],
  ['TOOT LAB — La science des pets : nourris Pip et écoute les pets et les rots', 'TOOT LAB — Feed Pip, hear the science of farts and burps', 'TOOT LAB — Cho Pip ăn và nghe khoa học về đánh rắm và ợ hơi', 'TOOT LAB — Alimenta a Pip y escucha la ciencia de los pedos y los eructos'],
  ['Nourris Pip, écoute la science des pets et des rots', 'Feed Pip, hear the science of farts and burps', 'Cho Pip ăn, nghe khoa học về đánh rắm và ợ hơi', 'Alimenta a Pip, escucha la ciencia de los pedos y los eructos'],
  ['Un simulateur de pets gratuit qui explique la digestion : nourris Pip parmi 96 aliments, suis le repas dans un corps en 3D, entends 56 sortes de pets et de rots, et apprends pourquoi ils sonnent et sentent ainsi.', 'A free fart simulator that teaches digestion: feed Pip 96 foods, follow the meal through a 3D body, hear 56 kinds of toots and burps, and learn exactly why they sounded and smelled that way.', 'Trò mô phỏng đánh rắm miễn phí dạy về tiêu hóa: cho Pip ăn 96 món, theo bữa ăn qua cơ thể 3D, nghe 56 kiểu đánh rắm và ợ hơi, và hiểu vì sao chúng kêu và có mùi như vậy.', 'Un simulador de pedos gratuito que enseña la digestión: da a Pip 96 alimentos, sigue la comida por un cuerpo en 3D, oye 56 tipos de pedos y eructos, y aprende por qué suenan y huelen así.'],

  // Vidéos
  ['Promo en 20 secondes', '20-second promo', 'Quảng bá trong 20 giây', 'Promo en 20 segundos'],
  ['Guide de SimulEntreprise', 'SimulEntreprise guide', 'Hướng dẫn SimulEntreprise', 'Guía de SimulEntreprise'],
  ['Guide de Mon commerce', 'My business guide', 'Hướng dẫn Cửa hàng của tôi', 'Guía de Mi comercio'],
  ['Arène VR', 'VR arena', 'Đấu trường VR', 'Arena VR'],
  ['Décors modulaires en VR', 'Modular VR sets', 'Bối cảnh mô-đun trong VR', 'Decorados modulares en VR'],
  ['Équipement du joueur', 'Player equipment', 'Trang bị của người chơi', 'Equipo del jugador'],
  ['Démolition et VR', 'Demolition and VR', 'Phá dỡ và VR', 'Demolición y VR'],
  ['Salle de démolition : le bureau', 'Demolition room: the office', 'Phòng phá dỡ: văn phòng', 'Sala de demolición: la oficina'],
  ['Cycle de vie du miroir', 'Life cycle of the mirror', 'Vòng đời của chiếc gương', 'Ciclo de vida del espejo'],
];

// Index : chaque version de chaque texte mène à ses 4 versions.
const normaliser = (s) => String(s).replace(/[’‘`]/g, "'").replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const INDEX_TEXTES = new Map();
for (const versions of TEXTES) for (const v of versions) if (!INDEX_TEXTES.has(normaliser(v))) INDEX_TEXTES.set(normaliser(v), versions);

// Traduit un texte de création ; sans traduction connue, il reste tel quel.
function tr(texte) {
  if (texte == null || texte === '') return texte;
  const versions = INDEX_TEXTES.get(normaliser(texte));
  return versions ? versions[IDX] : texte;
}
