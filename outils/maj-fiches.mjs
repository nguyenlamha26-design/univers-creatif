// Met à jour fiches.json : ce que chaque création affiche aujourd'hui en ligne.
//
//  - Pour chaque création de data.js qui a une adresse enLigne, lit la page publiée
//    et en tire le nom (titre de la page) et la description (balise description).
//  - Cherche aussi les sites GitHub Pages du compte qui ne sont pas encore dans
//    data.js : ils deviennent de nouvelles planètes, sans rien avoir à écrire.
//
// Un site peut choisir précisément ce qu'il montre dans l'Univers avec ces balises
// (toutes facultatives), dans le <head> de sa page d'accueil :
//    <meta name="univers:nom" content="Odyssa">
//    <meta name="univers:accroche" content="Entreprendre au Québec">
//    <meta name="univers:description" content="…">
//
// Lancer en local : node univers-creatif/outils/maj-fiches.mjs
// En ligne : le workflow GitHub le lance chaque heure et à chaque publication.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ici = path.dirname(fileURLToPath(import.meta.url));
const racine = path.resolve(ici, '..');
const { CREATIONS, AUTO } = vm.runInNewContext(
  fs.readFileSync(path.join(racine, 'data.js'), 'utf8') + ';({ CREATIONS, AUTO })',
);

const entites = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', eacute: 'é', egrave: 'è', agrave: 'à' };
const decoder = (t) =>
  t.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) =>
    e[0] === '#' ? String.fromCodePoint(parseInt(e.slice(e[1] === 'x' ? 2 : 1), e[1] === 'x' ? 16 : 10)) : entites[e.toLowerCase()] ?? m,
  ).replace(/\s+/g, ' ').trim();

function meta(html, nom) {
  for (const balise of html.match(/<meta\b[^>]*>/gi) || []) {
    const n = /(?:name|property)\s*=\s*["']([^"']+)["']/i.exec(balise);
    const c = /content\s*=\s*"([^"]*)"|content\s*=\s*'([^']*)'/i.exec(balise);
    if (n && c && n[1].toLowerCase() === nom) return decoder(c[1] ?? c[2]);
  }
  return '';
}

// « Odyssa · Entreprendre au Québec » → nom « Odyssa », accroche « Entreprendre au Québec »
function lireFiche(html) {
  const titre = decoder((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || '');
  const [debut, ...reste] = titre.split(/\s+[·:—–|-]\s+/);
  const fiche = {
    nom: meta(html, 'univers:nom') || meta(html, 'og:site_name') || meta(html, 'application-name') || debut || '',
    accroche: meta(html, 'univers:accroche') || (reste.length ? reste.join(' · ') : ''),
    description: meta(html, 'univers:description') || meta(html, 'og:description') || meta(html, 'description'),
  };
  if (fiche.accroche) fiche.accroche = fiche.accroche[0].toUpperCase() + fiche.accroche.slice(1);
  // Un titre de page technique (ex. « simulentreprise » d'un gabarit) n'est pas un nom.
  if (/^[a-z0-9-]+$/.test(fiche.nom)) fiche.nom = '';
  if (/^A new Flutter project\.?$/i.test(fiche.description)) fiche.description = '';
  for (const k of Object.keys(fiche)) if (!fiche[k]) delete fiche[k];
  return fiche;
}

async function lirePage(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'univers-creatif' }, signal: AbortSignal.timeout(90_000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.text();
}

const sortie = { majLe: new Date().toISOString(), fiches: {}, nouvelles: [] };

// Pages dont le titre et la description sont ceux de la plateforme, pas de la création
// (ex. claude.ai affiche « Claude Artifact ») : on garde le texte de data.js.
const generiques = /^https:\/\/([^/]+\.)?claude\.ai\//i;

await Promise.all(
  CREATIONS.filter((c) => c.enLigne && !generiques.test(c.enLigne)).map(async (c) => {
    try {
      sortie.fiches[c.id] = lireFiche(await lirePage(c.enLigne));
      console.log(`✔ ${c.id}`, sortie.fiches[c.id]);
    } catch (e) {
      console.warn(`✘ ${c.id} (${c.enLigne}) : ${e.message} — on garde le texte de data.js`);
    }
  }),
);

// Nouveaux sites GitHub Pages du compte
if (AUTO?.compteGitHub) {
  const base = `https://${AUTO.compteGitHub.toLowerCase()}.github.io/`;
  const connus = new Set(CREATIONS.map((c) => (c.enLigne || '').toLowerCase().replace(/\/?$/, '/')));
  try {
    const r = await fetch(`https://api.github.com/users/${AUTO.compteGitHub}/repos?per_page=100`, {
      headers: { 'User-Agent': 'univers-creatif', ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) },
    });
    const depots = await r.json();
    for (const d of Array.isArray(depots) ? depots : []) {
      const url = `${base}${d.name}/`;
      if (!d.has_pages || d.fork || d.archived || (AUTO.exclus || []).includes(d.name) || connus.has(url.toLowerCase())) continue;
      try {
        const fiche = lireFiche(await lirePage(url));
        sortie.nouvelles.push({ id: d.name, enLigne: url, nom: fiche.nom || d.name.replace(/[-_]/g, ' '), ...fiche, description: fiche.description || d.description || '' });
        console.log(`✚ nouvelle création : ${d.name}`);
      } catch (e) {
        console.warn(`✘ ${url} : ${e.message}`);
      }
    }
  } catch (e) {
    console.warn(`✘ liste des dépôts GitHub : ${e.message}`);
  }
}

fs.writeFileSync(path.join(racine, 'fiches.json'), JSON.stringify(sortie, null, 2) + '\n');
console.log('fiches.json écrit.');
