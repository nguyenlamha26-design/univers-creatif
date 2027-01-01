// Référencement Google de toutes les créations : balises SEO, données structurées et plans de site.
//
//   node univers-creatif/outils/seo.mjs            (tous les sites)
//   node univers-creatif/outils/seo.mjs bop-pop univers-creatif   (seulement ceux-là)
//
// Pour chaque site public, ajoute dans le <head> de sa page d'accueil, entre
// <!-- SEO:debut --> et <!-- SEO:fin --> (relancer remplace ce bloc, rien n'est doublé) :
//   adresse canonique, auteur, balises de partage (Open Graph, Twitter), données
//   structurées schema.org (application web gratuite créée par Lam Ha Nguyen, partie
//   de l'Univers créatif), et lien vers le plan du site.
// Les balises déjà écrites à la main dans la page (description, og:…) sont gardées.
// Écrit aussi sitemap.xml dans le dossier publié de chaque site, et racine-github/
// (robots.txt et plan de site général pour https://nguyenlamha26-design.github.io/).
//
// Changement d'adresse (ex. lamhacreations.com) : modifier les adresses de SITES puis relancer.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const AUTEUR = 'Lam Ha Nguyen';
const UNIVERS = 'https://nguyenlamha26-design.github.io/univers-creatif/';
const RACINE_GITHUB = 'https://nguyenlamha26-design.github.io/';
const aujourdhui = new Date().toISOString().slice(0, 10);

// dossier : page d'accueil (index.html) dans ce dépôt ; publie : dossier où mettre sitemap.xml
// description : seulement pour les pages qui n'en ont pas de bonne
const SITES = [
  { id: 'univers-creatif', page: 'univers-creatif/index.html', url: UNIVERS, nom: 'Univers créatif de Lam Ha', type: 'WebSite',
    langues: ['fr', 'en', 'vi', 'es'], motsCles: 'Lam Ha Nguyen, créations, jeux éducatifs, simulateurs, Rimouski, Québec' },
  { id: 'simulentreprise', page: 'frontend/web/index.html', url: 'https://simulentreprise.onrender.com/', nom: 'Odyssa',
    categorie: 'BusinessApplication', langues: ['fr', 'vi'], lang: 'fr',
    description: 'Odyssa, simulateur gratuit pour entreprendre au Québec : démarrer, acheter ou reprendre une entreprise dans les 17 régions, coach IA, plan du local en 3D et jeu de gestion.',
    noscript: 'Odyssa est un simulateur entrepreneurial gratuit pour les 17 régions du Québec : parcours guidés (démarrage, acquisition, fusion, succursale, succession, redressement), coach virtuel propulsé par l’IA, plan du local en 2D et en 3D, et simulation-jeu d’entreprise. Créé par Lam Ha Nguyen et Cedrick Proulx.' },
  { id: 'cap-etudes', page: 'orientation/index.html', url: 'https://nguyenlamha26-design.github.io/Cap-etudes/', nom: 'Orion',
    categorie: 'EducationalApplication', langues: ['fr'] },
  { id: 'chambres-secretes', page: 'jeu-evasion/index.html', url: 'https://nguyenlamha26-design.github.io/les-chambres-secretes/', nom: 'Les Chambres Secrètes',
    categorie: 'GameApplication', langues: ['fr', 'en', 'vi'],
    description: 'Jeu d’évasion gratuit en ligne : vingt scénarios d’évasion et dossiers d’enquête, de la baie d’Hạ Long à Rimouski, en français, anglais et vietnamien.' },
  { id: 'ptit-glouton', page: 'le-ptit-glouton/index.html', url: 'https://nguyenlamha26-design.github.io/le-ptit-glouton/', nom: 'Le P’tit Glouton',
    categorie: 'LifestyleApplication', langues: ['fr'] },
  { id: 'glou-vadrouille', page: 'glou-vadrouille/index.html', url: 'https://nguyenlamha26-design.github.io/glou-en-vadrouille/', nom: 'Glou en vadrouille',
    categorie: 'TravelApplication', langues: ['fr', 'en', 'vi'] },
  { id: 'contes-pop-up', page: 'contes-pop-up/index.html', url: 'https://nguyenlamha26-design.github.io/contes-pop-up/', nom: 'Contes pop-up',
    categorie: 'EducationalApplication', langues: ['fr', 'en', 'vi'] },
  { id: 'galerine', page: 'galerine/index.html', url: 'https://nguyenlamha26-design.github.io/galerine/', nom: 'Galerine',
    categorie: 'DesignApplication', langues: ['fr', 'en'], sousPages: true },
  { id: 'entrevo', page: 'entrevo/index.html', url: 'https://nguyenlamha26-design.github.io/entrevo/', nom: 'Entrevo',
    categorie: 'EducationalApplication', langues: ['fr', 'en', 'vi'] },
  { id: 'apprenol', page: 'mosaico/index.html', url: 'https://nguyenlamha26-design.github.io/apprenol/', nom: 'AppreÑOL',
    categorie: 'EducationalApplication', langues: ['fr', 'en', 'vi'] },
  { id: 'quizzeria', page: 'quizzeria/index.html', url: 'https://nguyenlamha26-design.github.io/quizzeria/', nom: 'Quizzeria',
    categorie: 'EducationalApplication', langues: ['fr', 'en', 'vi'] },
  { id: 'preciosa', page: 'preciosa/index.html', url: 'https://nguyenlamha26-design.github.io/preciosa/', nom: 'Preciosa',
    categorie: 'LifestyleApplication', langues: ['vi', 'fr', 'en'] },
  { id: 'cinephile', page: 'cinephile/index.html', url: 'https://nguyenlamha26-design.github.io/cinephile/', nom: 'Cinephile',
    categorie: 'EntertainmentApplication', langues: ['en'] },
  { id: 'sagio', page: 'sagio/index.html', url: 'https://nguyenlamha26-design.github.io/sagio/', nom: 'SAGIO',
    categorie: 'EducationalApplication', langues: ['fr', 'en', 'vi', 'es'] },
  { id: 'bop-pop', page: 'bop-pop/index.html', url: 'https://nguyenlamha26-design.github.io/bop-pop/', nom: 'BÓP POP',
    categorie: 'GameApplication', langues: ['fr', 'en', 'vi'] },
  { id: 'toot-lab', page: 'toot-lab/index.html', url: 'https://nguyenlamha26-design.github.io/toot-lab/', nom: 'TOOT LAB',
    categorie: 'EducationalApplication', langues: ['en'] },
  { id: 'vi-khon', page: 'vi-khon/public/index.html', url: 'https://vi-khon.onrender.com/', nom: 'Ví Khôn',
    categorie: 'FinanceApplication', langues: ['vi'] },
  { id: 'bien-xanh', page: 'bien-xanh/public/index.html', url: 'https://mer-bleue-apaisante.onrender.com/', nom: 'Mer Bleue Apaisante',
    categorie: 'LifestyleApplication', langues: ['fr'] },
];

const LOCALES = { fr: 'fr_CA', en: 'en_CA', vi: 'vi_VN', es: 'es_ES' };
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const html = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const decoder = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function lireMeta(tete, cle) {
  const re = new RegExp(`<meta\\s+[^>]*(?:name|property)=["']${cle}["'][^>]*>`, 'i');
  const balise = tete.match(re)?.[0];
  return balise ? decoder(balise.match(/content=(["'])([\s\S]*?)\1/i)?.[2] ?? '') : null;
}

function sitemap(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${html(u)}</loc><lastmod>${aujourdhui}</lastmod></url>`).join('\n') + '\n</urlset>\n';
}

const seulement = process.argv.slice(2);
const plansGithub = [];
for (const s of SITES) {
  if (seulement.length && !seulement.includes(s.id)) { if (s.url.startsWith(RACINE_GITHUB)) plansGithub.push(`${s.url}sitemap.xml`); continue; }
  const fichier = path.join(racine, s.page);
  let page = fs.readFileSync(fichier, 'utf8');
  const crlf = page.includes('\r\n');
  page = page.replace(/\r\n/g, '\n');
  page = page.replace(/\n?[ \t]*<!-- SEO:debut -->[\s\S]*?<!-- SEO:fin -->/, '');
  page = page.replace(/\n?[ \t]*<noscript data-seo>[\s\S]*?<\/noscript>/, '');

  // Description : celle de la page si elle est bonne, sinon celle d'ici (la description
  // générique de Flutter est retirée).
  page = page.replace(/\n?[ \t]*<meta name="description" content="A new Flutter project\.">/, '');
  if (s.lang && !/<html[^>]*\slang=/i.test(page)) page = page.replace(/<html(\s|>)/i, `<html lang="${s.lang}"$1`);
  const tete = page.slice(0, page.search(/<\/head>/i));
  const descPage = lireMeta(tete, 'description');
  const description = descPage && descPage.length >= 80 ? descPage : s.description || descPage || '';
  const titre = decoder(tete.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || s.nom);
  const langue = s.langues[0];

  const b = [];
  const ajouter = (cle, ligne) => { if (cle == null || lireMeta(tete, cle) == null) b.push(ligne); };
  if (!descPage || descPage.length < 80) {
    page = page.replace(/\n?[ \t]*<meta name="description" content="[^"]*">/i, '');
    b.push(`<meta name="description" content="${attr(description)}">`);
  }
  if (!/rel=["']canonical["']/i.test(tete)) b.push(`<link rel="canonical" href="${s.url}">`);
  ajouter('author', `<meta name="author" content="${AUTEUR}">`);
  if (s.motsCles) ajouter('keywords', `<meta name="keywords" content="${attr(s.motsCles)}">`);
  ajouter('og:type', '<meta property="og:type" content="website">');
  ajouter('og:site_name', `<meta property="og:site_name" content="${attr(s.nom)}">`);
  ajouter('og:title', `<meta property="og:title" content="${attr(titre)}">`);
  ajouter('og:description', `<meta property="og:description" content="${attr(description)}">`);
  ajouter('og:url', `<meta property="og:url" content="${s.url}">`);
  ajouter('og:locale', `<meta property="og:locale" content="${LOCALES[langue]}">`);
  for (const l of s.langues.slice(1)) b.push(`<meta property="og:locale:alternate" content="${LOCALES[l]}">`);
  ajouter('twitter:card', '<meta name="twitter:card" content="summary">');
  if (s.id === 'univers-creatif') ajouter('og:image', `<meta property="og:image" content="${UNIVERS}icones/univers.png">`);

  const auteur = { '@type': 'Person', name: AUTEUR, address: { '@type': 'PostalAddress', addressLocality: 'Rimouski', addressRegion: 'QC', addressCountry: 'CA' } };
  const donnees = s.type === 'WebSite'
    ? {
        '@context': 'https://schema.org', '@type': 'WebSite', name: s.nom, url: s.url, description, inLanguage: s.langues,
        author: auteur, creator: auteur,
        hasPart: SITES.filter((x) => x !== s).map((x) => ({ '@type': 'WebApplication', name: x.nom, url: x.url })),
      }
    : {
        '@context': 'https://schema.org', '@type': 'WebApplication', name: s.nom, url: s.url, description, inLanguage: s.langues,
        applicationCategory: s.categorie, operatingSystem: 'Web', browserRequirements: 'Navigateur web récent',
        isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'CAD' },
        author: auteur, creator: auteur,
        isPartOf: { '@type': 'WebSite', name: 'Univers créatif de Lam Ha', url: UNIVERS },
      };
  b.push(`<script type="application/ld+json">${JSON.stringify(donnees).replace(/</g, '\\u003c')}</script>`);
  b.push(`<link rel="sitemap" type="application/xml" href="${s.url}sitemap.xml">`);

  const indent = '  ';
  const bloc = `${indent}<!-- SEO:debut -->\n${b.map((l) => indent + l).join('\n')}\n${indent}<!-- SEO:fin -->\n`;
  page = page.replace(/([ \t]*)<\/head>/i, (m) => bloc + m);
  // Texte lisible par Google pour les pages entièrement dessinées par script (Flutter)
  if (s.noscript) page = page.replace(/<body([^>]*)>/i, `<body$1>\n  <noscript data-seo><h1>${html(s.nom)}</h1><p>${html(s.noscript)}</p></noscript>`);
  fs.writeFileSync(fichier, crlf ? page.replace(/\n/g, '\r\n') : page);

  // Plan du site
  const dossier = path.dirname(fichier);
  const urls = [s.url];
  if (s.sousPages) {
    for (const e of fs.readdirSync(dossier, { withFileTypes: true })) {
      if (e.isDirectory() && fs.existsSync(path.join(dossier, e.name, 'index.html'))) urls.push(`${s.url}${e.name}/`);
    }
  }
  fs.writeFileSync(path.join(dossier, 'sitemap.xml'), sitemap(urls));
  if (s.url.startsWith(RACINE_GITHUB)) plansGithub.push(`${s.url}sitemap.xml`);
  else if (!fs.existsSync(path.join(dossier, 'robots.txt'))) fs.writeFileSync(path.join(dossier, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${s.url}sitemap.xml\n`);
  console.log(`✔ ${s.id} — ${urls.length} adresse(s), description ${description.length} car.`);
}

// Racine de github.io (dépôt nguyenlamha26-design.github.io) : robots.txt avec tous les plans
// de site, et page d'accueil qui mène à l'Univers créatif.
const dossierRacine = path.join(racine, 'univers-creatif', 'racine-github');
fs.mkdirSync(dossierRacine, { recursive: true });
fs.writeFileSync(path.join(dossierRacine, 'robots.txt'), `User-agent: *\nAllow: /\n\n${plansGithub.map((p) => `Sitemap: ${p}`).join('\n')}\n`);
fs.writeFileSync(path.join(dossierRacine, 'index.html'), `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Lam Ha Nguyen — Univers créatif</title>
  <meta name="description" content="Les créations de Lam Ha Nguyen : jeux, simulateurs, sites d’orientation et histoires immersives, réunies dans l’Univers créatif.">
  <link rel="canonical" href="${UNIVERS}">
  <meta http-equiv="refresh" content="0; url=${UNIVERS}">
</head>
<body>
  <p><a href="${UNIVERS}">Univers créatif de Lam Ha</a></p>
  <ul>
${SITES.filter((s) => s.type !== 'WebSite').map((s) => `    <li><a href="${s.url}">${html(s.nom)}</a></li>`).join('\n')}
  </ul>
</body>
</html>
`);
fs.writeFileSync(path.join(dossierRacine, '.nojekyll'), '');
console.log(`✔ racine-github : robots.txt (${plansGithub.length} plans de site) et index.html`);
