// Met à jour fiches.json : ce que chaque création affiche aujourd'hui en ligne.
//  (+ statistiques : état, temps de réponse, disponibilité sur 7 jours, activité GitHub)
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

// ---- Statistiques : état de chaque site (en ligne ou non, temps de réponse) et activité
//      de son dépôt GitHub public (dernière mise à jour, nombre de mises à jour).
const enTetes = { 'User-Agent': 'univers-creatif' };
const enTetesGH = {
  ...enTetes,
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};
const mesures = {};

async function lirePage(url, id) {
  const debut = performance.now();
  let r;
  try {
    r = await fetch(url, { headers: enTetes, signal: AbortSignal.timeout(90_000) });
  } catch (e) {
    mesures[id] = { etat: 'hors-ligne', code: 0, ms: null, erreur: e.name === 'TimeoutError' ? 'Aucune réponse en 90 s' : 'Site injoignable' };
    throw e;
  }
  mesures[id] = { etat: r.ok ? 'en-ligne' : 'hors-ligne', code: r.status, ms: Math.round(performance.now() - debut) };
  if (!r.ok) {
    mesures[id].erreur = `Erreur ${r.status}`;
    throw new Error(`HTTP ${r.status}`);
  }
  return r.text();
}

const sortie = { majLe: new Date().toISOString(), fiches: {}, nouvelles: [], stats: {} };

// Pages dont le titre et la description sont ceux de la plateforme, pas de la création
// (ex. claude.ai affiche « Claude Artifact ») : on garde le texte de data.js. Leur état
// n'est pas vérifiable non plus (la plateforme refuse les robots).
const generiques = /^https:\/\/([^/]+\.)?claude\.ai\//i;

// Dépôts publics du compte (pour l'activité et les nouvelles créations)
let depots = [];
if (AUTO?.compteGitHub) {
  try {
    const r = await fetch(`https://api.github.com/users/${AUTO.compteGitHub}/repos?per_page=100`, { headers: enTetesGH });
    const liste = await r.json();
    if (Array.isArray(liste)) depots = liste;
    else throw new Error(liste.message || `HTTP ${r.status}`);
  } catch (e) {
    console.warn(`✘ liste des dépôts GitHub : ${e.message}`);
  }
}
const depotsParNom = new Map(depots.map((d) => [d.name.toLowerCase(), d]));

// Le dépôt d'une création : champ depot de data.js, sinon deviné depuis l'adresse
// (…github.io/NOM/ ou NOM.onrender.com).
function depotDe(c) {
  const nom =
    c.depot ||
    (c.enLigne || '').match(/\.github\.io\/([^/]+)/i)?.[1] ||
    (c.enLigne || '').match(/^https:\/\/([^.]+)\.onrender\.com/i)?.[1];
  return nom ? depotsParNom.get(nom.toLowerCase()) : undefined;
}

async function appelGH(chemin) {
  const r = await fetch(`https://api.github.com/${chemin}`, { headers: enTetesGH });
  if (r.status === 409) return { total: 0, liste: [] }; // dépôt vide
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const liste = await r.json();
  const derniere = (r.headers.get('link') || '').match(/[?&]page=(\d+)>;\s*rel="last"/);
  return { total: derniere ? Number(derniere[1]) : liste.length, liste };
}

const maintenant = new Date();
const debutMois = new Date(Date.UTC(maintenant.getUTCFullYear(), maintenant.getUTCMonth(), 1)).toISOString();

async function activite(d) {
  const racineAPI = `repos/${d.full_name}/commits?per_page=1&sha=${encodeURIComponent(d.default_branch)}`;
  const [tout, mois] = await Promise.all([appelGH(racineAPI), appelGH(`${racineAPI}&since=${debutMois}`)]);
  return {
    depot: d.html_url,
    derniereMaj: tout.liste[0]?.commit?.committer?.date || d.pushed_at,
    majTotal: tout.total,
    majMois: mois.total,
  };
}

// ---- Fiches et état des créations de data.js
await Promise.all(
  CREATIONS.filter((c) => c.enLigne).map(async (c) => {
    if (generiques.test(c.enLigne)) {
      mesures[c.id] = { etat: 'inconnu', erreur: 'Hébergé sur Claude : non vérifiable' };
      return;
    }
    try {
      sortie.fiches[c.id] = lireFiche(await lirePage(c.enLigne, c.id));
      console.log(`✔ ${c.id} (${mesures[c.id].ms} ms)`, sortie.fiches[c.id]);
    } catch (e) {
      console.warn(`✘ ${c.id} (${c.enLigne}) : ${e.message} — on garde le texte de data.js`);
    }
  }),
);

// ---- Nouveaux sites GitHub Pages du compte
if (AUTO?.compteGitHub) {
  const base = `https://${AUTO.compteGitHub.toLowerCase()}.github.io/`;
  const connus = new Set(CREATIONS.map((c) => (c.enLigne || '').toLowerCase().replace(/\/?$/, '/')));
  for (const d of depots) {
    const url = `${base}${d.name}/`;
    if (!d.has_pages || d.fork || d.archived || (AUTO.exclus || []).includes(d.name) || connus.has(url.toLowerCase())) continue;
    try {
      const fiche = lireFiche(await lirePage(url, d.name));
      sortie.nouvelles.push({ id: d.name, enLigne: url, nom: fiche.nom || d.name.replace(/[-_]/g, ' '), ...fiche, description: fiche.description || d.description || '' });
      console.log(`✚ nouvelle création : ${d.name}`);
    } catch (e) {
      delete mesures[d.name];
      console.warn(`✘ ${url} : ${e.message}`);
    }
  }
}

// ---- Historique des 7 derniers jours (repris du fichier déjà publié) pour la disponibilité
const SEPT_JOURS = 7 * 24 * 3600 * 1000;
let ancien = {};
if (AUTO?.compteGitHub) {
  try {
    const r = await fetch(`https://${AUTO.compteGitHub.toLowerCase()}.github.io/univers-creatif/fiches.json`, {
      headers: enTetes, signal: AbortSignal.timeout(20_000),
    });
    if (r.ok) ancien = (await r.json()).stats || {};
  } catch { /* première fois, ou site injoignable : on repart de zéro */ }
}

const tous = [...CREATIONS.filter((c) => c.enLigne), ...sortie.nouvelles];
await Promise.all(
  tous.map(async (c) => {
    const m = mesures[c.id];
    if (!m) return;
    const s = { ...m, verifieLe: sortie.majLe };
    if (m.etat !== 'inconnu') {
      const historique = (ancien[c.id]?.historique || []).filter(([t]) => maintenant - t * 60_000 < SEPT_JOURS);
      historique.push([Math.round(maintenant / 60_000), m.etat === 'en-ligne' ? 1 : 0, m.ms]);
      s.historique = historique;
      s.dispo = Math.round((1000 * historique.filter(([, ok]) => ok).length) / historique.length) / 10;
      s.depuis = new Date(historique[0][0] * 60_000).toISOString();
    }
    const d = depotDe(c);
    if (d) {
      try {
        Object.assign(s, await activite(d));
      } catch (e) {
        console.warn(`✘ activité de ${d.name} : ${e.message}`);
      }
    } else {
      s.prive = true;
    }
    sortie.stats[c.id] = s;
  }),
);

fs.writeFileSync(path.join(racine, 'fiches.json'), JSON.stringify(sortie, null, 2) + '\n');
console.log(`fiches.json écrit (${Object.keys(sortie.stats).length} sites mesurés).`);
