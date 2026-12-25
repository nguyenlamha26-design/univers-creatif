// Univers créatif de Lam Ha — affichage (le contenu est dans data.js)
(async () => {
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  // En local (serveur du projet) on ouvre les dossiers voisins ; une fois publié, les adresses publiques.
  const enLocal = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  const lienDe = (x) => (enLocal ? x.lien : x.enLigne || x.lien);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---- Mise à jour automatique : nom, accroche et description tels que publiés par chaque site
  //      (fiches.json, régénéré chaque heure par outils/maj-fiches.mjs). Sans ce fichier, data.js suffit.
  let releve = null;
  // Icônes 3D (icones/<id>.webp, rendues par outils/icones3d.py) : pour les créations de data.js seulement ;
  // un site ajouté tout seul garde la planète dessinée avec son emoji.
  const avecIcone = new Set(CREATIONS.map((c) => c.id));
  // Visites (Supabase), chargées en parallèle ; null si le compteur n'est pas encore en place.
  const chargerVisites = async () => {
    const cfg = AUTO?.visites;
    if (!cfg) return null;
    const appel = (fn, corps) => fetch(`${cfg.url}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: cfg.cle, 'Content-Type': 'application/json' },
      body: JSON.stringify(corps),
      signal: AbortSignal.timeout(8000),
    }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))));
    try {
      const [parJour, totaux] = await Promise.all([appel('visites_par_jour', { nb_jours: 30 }), appel('visites_totales', {})]);
      return { parJour, totaux };
    } catch { return null; }
  };
  const visitesPromesse = chargerVisites();
  try {
    const r = await fetch('fiches.json', { cache: 'no-cache' });
    if (r.ok) {
      const { fiches = {}, nouvelles = [], stats, majLe } = await r.json();
      if (stats && Object.keys(stats).length) releve = { stats, majLe };
      for (const c of CREATIONS) {
        for (const [champ, valeur] of Object.entries(fiches[c.id] || {})) {
          if (valeur && !(c.garder || []).includes(champ)) c[champ] = valeur;
        }
      }
      const teintes = [['#7ee0c3', '#13795b', '#c8f5e8'], ['#ff9ec7', '#b5306f', '#ffd6e8'], ['#a5b4fc', '#3730a3', '#e0e7ff']];
      nouvelles.forEach((n, i) => CREATIONS.push({
        emoji: '✨', planete: teintes[i % teintes.length], categories: ['Nouveautés'],
        chiffres: [], points: [], langues: [], accroche: '', description: '',
        ...n, lien: n.enLigne,
      }));
    }
  } catch { /* hors ligne ou fichier absent : on garde data.js */ }

  // ---- Langue : textes de la page, des créations et choix de la langue (i18n.js)
  document.documentElement.lang = LANGUE;
  document.title = t('titre');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('metaDescription'));
  document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach((n) => n.setAttribute('aria-label', t(n.dataset.i18nAria)));
  for (const c of CREATIONS) {
    for (const champ of ['nom', 'accroche', 'description', 'avec']) if (c[champ]) c[champ] = tr(c[champ]);
    c.categories = c.categories.map(tr);
    c.points = c.points.map(tr);
    c.chiffres = c.chiffres.map(([n, l]) => [n, tr(l)]);
  }
  VIDEOS.forEach((v) => { v.titre = tr(v.titre); });
  const choix = $('#langues-choix');
  choix.setAttribute('aria-label', t('langue'));
  for (const [code, l] of Object.entries(LANGUES)) {
    const b = el('button', null, l.court);
    b.type = 'button';
    b.lang = code;
    b.title = l.nom;
    b.setAttribute('aria-pressed', code === LANGUE);
    b.addEventListener('click', () => {
      if (code === LANGUE) return;
      try { localStorage.setItem('univers-langue', code); sessionStorage.setItem('univers-defilement', String(scrollY)); } catch {}
      const u = new URL(location.href);
      u.searchParams.delete('lang');
      location.replace(u);
    });
    choix.append(b);
  }
  try {
    const y = sessionStorage.getItem('univers-defilement');
    if (y) { sessionStorage.removeItem('univers-defilement'); requestAnimationFrame(() => scrollTo(0, Number(y))); }
  } catch {}

  // ---- Textes généraux
  $('#devise').textContent = tr(CREATRICE.devise);
  $('#annee').textContent = new Date().getFullYear();
  $('#pied-nom').textContent = CREATRICE.nomComplet;
  $('#apropos-texte').textContent = t('apropos.texte', CREATRICE.nomComplet, tr(CREATRICE.ville));

  const videos = VIDEOS.filter((v) => enLocal || v.enLigne);
  if (!videos.length) {
    $('#videos').remove();
    document.querySelector('.barre a[href="#videos"]').remove();
  }

  const langues = new Set(CREATIONS.flatMap((c) => c.langues));
  $('#hero-chiffres').innerHTML = [
    [CREATIONS.length, t('hero.creations', CREATIONS.length)],
    videos.length ? [videos.length, t('hero.videos')] : null,
    [langues.size, t('hero.langues')],
  ].filter(Boolean).map(([n, t]) => `<div><strong>${n}</strong><span>${t}</span></div>`).join('');

  // ---- Cartes-planètes
  const planeteDessinee = (c, i) => `<div class="anneau"></div><div class="planete">${c.emoji}</div><div class="lune" style="animation-delay:-${i * 2.3}s"></div>`;
  const grille = $('#grille');
  CREATIONS.forEach((c, i) => {
    const carte = el('article', 'carte');
    carte.dataset.categories = c.categories.join('|');
    carte.style.setProperty('--c1', c.planete[0]);
    carte.style.setProperty('--c2', c.planete[1]);
    carte.style.setProperty('--c3', c.planete[2]);
    carte.style.animationDelay = `${i * 0.08}s`;
    const externe = /^https?:/.test(lienDe(c));
    const cible = externe ? ' target="_blank" rel="noopener"' : '';
    carte.innerHTML = `
      <div class="planete-zone" aria-hidden="true">
        ${avecIcone.has(c.id) ? `<img class="icone3d" src="icones/${c.id}.webp" alt="" width="480" height="480" loading="lazy" decoding="async" style="animation-delay:-${i * 1.3}s">` : planeteDessinee(c, i)}
      </div>
      <h3>${esc(c.nom)}</h3>
      ${c.accroche ? `<p class="accroche">${esc(c.accroche)}</p>` : ''}
      ${c.description ? `<p class="description">${esc(c.description)}</p>` : ''}
      ${c.chiffres.length ? `<div class="chiffres">${c.chiffres.map(([n, t]) => `<div><strong>${esc(n)}</strong><span>${esc(t)}</span></div>`).join('')}</div>` : ''}
      ${c.points.length ? `<ul class="points">${c.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      <div class="carte-pied">
        ${c.avec ? `<p class="avec">${esc(c.avec)}</p>` : ''}
        <div class="langues">${c.langues.map((l) => `<span>${l}</span>`).join('')}</div>
        ${c.prive && !enLocal && !c.enLigne
          ? `<span class="explorer prive" title="${esc(t('carte.priveTitre'))}">${t('carte.prive')}</span>`
          : !enLocal && !c.enLigne && /^https?:\/\/localhost/.test(c.lien)
          ? `<span class="explorer prive" title="${esc(t('carte.bientotTitre'))}">${t('carte.bientot')}</span>`
          : `<a class="explorer" href="${esc(lienDe(c))}"${cible}>${t('carte.explorer')} ${externe ? '↗' : '→'}</a>`}
      </div>`;
    // Image manquante : on revient à la planète dessinée
    carte.querySelector('.icone3d')?.addEventListener('error', (e) => { e.target.parentElement.innerHTML = planeteDessinee(c, i); });
    grille.append(carte);
  });

  // ---- Filtres
  const tout = t('filtres.tout');
  const categories = [tout, ...new Set(CREATIONS.flatMap((c) => c.categories))];
  const filtres = $('#filtres');
  categories.forEach((cat) => {
    const b = el('button', null, esc(cat));
    b.type = 'button';
    b.setAttribute('aria-pressed', cat === tout);
    b.addEventListener('click', () => {
      filtres.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      grille.querySelectorAll('.carte').forEach((carte) => {
        carte.classList.toggle('cachee', cat !== tout && !carte.dataset.categories.split('|').includes(cat));
      });
    });
    filtres.append(b);
  });

  // ---- Tableau de bord : état et activité de chaque site (stats de fiches.json)
  if (releve) {
    const { stats, majLe } = releve;
    const lignes = CREATIONS.filter((c) => stats[c.id]).map((c) => ({ c, s: stats[c.id] }));
    const fmt = new Intl.NumberFormat(LOCALE);
    const rel = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto' });
    const dateLongue = (d) => new Date(d).toLocaleString(LOCALE, { dateStyle: 'long', timeStyle: 'short' });
    const ilYa = (d) => {
      const min = (new Date(d) - Date.now()) / 60_000;
      if (min > -60) return rel.format(Math.round(min), 'minute');
      if (min > -1440) return rel.format(Math.round(min / 60), 'hour');
      if (min > -1440 * 45) return rel.format(Math.round(min / 1440), 'day');
      return rel.format(Math.round(min / 43_200), 'month');
    };
    const duree = (ms) => (ms < 1000 ? `${fmt.format(ms)} ms` : `${fmt.format(Math.round(ms / 100) / 10)} s`);
    // Messages d'erreur écrits en français par outils/maj-fiches.mjs
    const erreur = (s) => {
      if (!s.erreur) return '';
      if (/Claude/.test(s.erreur)) return t('erreur.claude');
      if (/90 s/.test(s.erreur)) return t('erreur.delai');
      if (/injoignable/.test(s.erreur)) return t('erreur.injoignable');
      const code = s.erreur.match(/\d+/);
      return code ? t('erreur.code', code[0]) : s.erreur;
    };
    const ETATS = {
      'en-ligne': ['●', t('etat.en-ligne')],
      'hors-ligne': ['✕', t('etat.hors-ligne')],
      inconnu: ['?', t('etat.inconnu')],
    };

    // Visites : par site (7 jours, total) et par jour (30 jours)
    const visites = await visitesPromesse;
    const jourLocal = (dt) => new Date(dt).toLocaleDateString('en-CA', { timeZone: 'America/Toronto' });
    const aujourdhui = jourLocal(Date.now());
    const ilYaJours = (n) => jourLocal(Date.now() - n * 86_400_000);
    const v7 = {}, vTotal = {}, vDepuis = {}, parJour = {};
    if (visites) {
      for (const { site, jour, visites: n } of visites.parJour) {
        if (jour > ilYaJours(7)) v7[site] = (v7[site] || 0) + n;
        (parJour[jour] ||= {})[site] = n;
      }
      for (const { site, visites: n, depuis } of visites.totaux) { vTotal[site] = n; vDepuis[site] = depuis; }
    }
    const somme30 = Object.values(parJour).reduce((t, j) => t + Object.values(j).reduce((x, y) => x + y, 0), 0);

    // Tuiles de synthèse
    const verifies = lignes.filter(({ s }) => s.etat !== 'inconnu');
    const enLigneN = verifies.filter(({ s }) => s.etat === 'en-ligne').length;
    const temps = verifies.map(({ s }) => s.ms).filter((m) => m != null).sort((x, y) => x - y);
    const mediane = temps.length ? temps[Math.floor((temps.length - 1) / 2)] : null;
    const publics = lignes.filter(({ s }) => s.majTotal != null);
    const somme = (k) => publics.reduce((t, { s }) => t + s[k], 0);
    $('#stats-tuiles').innerHTML = [
      visites ? [t('tuile.visites30'), fmt.format(somme30)] : null,
      [t('tuile.enLigne'), `${enLigneN}<small> / ${verifies.length}</small>`],
      [t('tuile.mediane'), mediane != null ? duree(mediane) : '—'],
      [t('tuile.majMois'), fmt.format(somme('majMois'))],
      [t('tuile.majTotal'), fmt.format(somme('majTotal'))],
    ].filter(Boolean).map(([lib, val]) => `<div class="tuile"><span>${lib}</span><strong>${val}</strong></div>`).join('');

    // Une ligne par site ; la barre du temps de réponse est à l'échelle du plus lent
    const max = Math.max(...temps, 1);
    $('#stats-lignes').innerHTML = lignes.map(({ c, s }) => {
      const [icone, libelle] = ETATS[s.etat] || ETATS.inconnu;
      const etat = `<span class="etat ${s.etat}" title="${esc(erreur(s) || t('info.reponse', s.code))}"><i aria-hidden="true">${icone}</i>${libelle}</span>`;
      const reponse = s.ms != null
        ? `<div class="jauge" title="${esc(`${c.nom} : ${duree(s.ms)}${s.ms > 10_000 ? t('info.reveil') : ''}`)}"><span class="piste"><b style="width:${Math.max(3, (100 * s.ms) / max)}%"></b></span><span>${duree(s.ms)}</span></div>`
        : '<span class="vide">—</span>';
      const dispo = s.dispo != null
        ? `<span title="${esc(t('info.releves', s.historique.length, dateLongue(s.depuis)))}">${fmt.format(s.dispo)} %</span>`
        : '<span class="vide">—</span>';
      const prive = `<span class="vide" title="${esc(t('info.priveTitre'))}">${t('info.prive')}</span>`;
      const maj = s.derniereMaj ? `<time datetime="${s.derniereMaj}" title="${esc(dateLongue(s.derniereMaj))}">${ilYa(s.derniereMaj)}</time>` : s.prive ? prive : '<span class="vide">—</span>';
      const nb = (k) => (s[k] != null ? fmt.format(s[k]) : s.prive ? prive : '<span class="vide">—</span>');
      const lien = lienDe(c);
      return `<tr>
        <th scope="row">${avecIcone.has(c.id) ? `<img class="mini3d" src="icones/${c.id}.webp" alt="" width="30" height="30" loading="lazy">` : `<span class="pastille" style="--p:${c.planete?.[0] || '#ffd27a'}" aria-hidden="true"></span>`}${lien ? `<a href="${esc(lien)}" target="_blank" rel="noopener">${esc(c.nom)}</a>` : esc(c.nom)}</th>
        ${visites ? (/claude\.ai\//.test(c.enLigne || '') ? `<td class="nombre"><span class="vide" title="${esc(t('info.sansCompteur'))}">—</span></td><td class="nombre"><span class="vide">—</span></td>` : `<td class="nombre">${fmt.format(v7[c.id] || 0)}</td><td class="nombre"${vDepuis[c.id] ? ` title="${esc(t('info.depuis', new Date(vDepuis[c.id] + 'T12:00').toLocaleDateString(LOCALE, { dateStyle: 'long' })))}"` : ''}>${fmt.format(vTotal[c.id] || 0)}</td>`) : ''}
        <td>${etat}</td><td>${reponse}</td><td class="nombre">${dispo}</td><td>${maj}</td>
        <td class="nombre">${nb('majMois')}</td><td class="nombre">${nb('majTotal')}</td>
      </tr>`;
    }).join('');

    // Graphique : une barre par jour (30 jours), infobulle avec le détail par site
    if (visites) {
      const noms = Object.fromEntries(CREATIONS.map((c) => [c.id, c.nom]));
      const jours = Array.from({ length: 30 }, (_, i) => ilYaJours(29 - i));
      const totaux = jours.map((j) => Object.values(parJour[j] || {}).reduce((x, y) => x + y, 0));
      const haut = Math.max(...totaux, 1);
      const court = (j) => new Date(j + 'T12:00').toLocaleDateString(LOCALE, { day: 'numeric', month: 'short' });
      const barres = $('#visites-barres');
      barres.setAttribute('aria-label', t('graphe.aria', fmt.format(somme30), fmt.format(haut)));
      barres.innerHTML = jours.map((j, i) => `<button type="button" class="barre-jour${j === aujourdhui ? ' auj' : ''}" data-i="${i}" aria-label="${esc(`${court(j)} : ${t('graphe.visites', fmt.format(totaux[i]))}`)}"><b style="height:${totaux[i] ? Math.max(2, (100 * totaux[i]) / haut) : 0}%"></b></button>`).join('');
      $('#visites-axe').innerHTML = `<span>${court(jours[0])}</span><span>${Math.max(...totaux) ? t('graphe.max', fmt.format(haut)) : t('graphe.vide')}</span><span>${t('graphe.aujourdhui')}</span>`;
      const bulle = $('#visites-bulle');
      const montrer = (bouton) => {
        const i = Number(bouton.dataset.i), j = jours[i];
        const detail = Object.entries(parJour[j] || {}).sort((x, y) => y[1] - x[1]).slice(0, 5)
          .map(([s, n]) => `<li><span>${esc(noms[s] || s)}</span><b>${fmt.format(n)}</b></li>`).join('');
        bulle.innerHTML = `<strong>${court(j)} · ${t('graphe.visites', fmt.format(totaux[i]))}</strong>${detail ? `<ul>${detail}</ul>` : ''}`;
        bulle.hidden = false;
        const g = $('#visites-graphe').getBoundingClientRect(), b = bouton.getBoundingClientRect();
        bulle.style.left = `${Math.min(Math.max(b.left - g.left + b.width / 2, 90), g.width - 90)}px`;
      };
      barres.addEventListener('pointerover', (e) => e.target.closest('.barre-jour') && montrer(e.target.closest('.barre-jour')));
      barres.addEventListener('focusin', (e) => e.target.closest('.barre-jour') && montrer(e.target.closest('.barre-jour')));
      barres.addEventListener('pointerleave', () => { bulle.hidden = true; });
      barres.addEventListener('focusout', () => { bulle.hidden = true; });
      $('#visites-graphe').hidden = false;
    } else {
      document.querySelectorAll('.col-visites').forEach((th) => th.remove());
    }

    $('#stats-note').innerHTML =
      (visites ? esc(t('note.visites')) : '') +
      t('note.releve', `<time datetime="${majLe}">${esc(dateLongue(majLe))}</time>`, ilYa(majLe)) +
      esc(t('note.suite'));
    $('#stats').hidden = false;
  } else {
    document.querySelector('.barre a[href="#stats"]')?.remove();
  }

  // ---- Vidéos
  const lecteur = $('#lecteur');
  const video = $('#lecteur-video');
  const liste = $('#liste-videos') || document.createElement('div');
  videos.forEach((v) => {
    const src = enLocal ? `../videos/${encodeURI(v.fichier)}` : v.enLigne;
    const b = el('button', 'video');
    b.type = 'button';
    b.innerHTML = `<div class="video-image"><video src="${src}#t=2" preload="metadata" muted></video></div><p>${esc(v.titre)}</p>`;
    b.addEventListener('click', () => {
      $('#lecteur-titre').textContent = v.titre;
      video.src = src;
      lecteur.showModal();
      video.play().catch(() => {});
    });
    liste.append(b);
  });
  const fermer = () => { video.pause(); video.removeAttribute('src'); video.load(); };
  $('#fermer-lecteur').addEventListener('click', () => lecteur.close());
  lecteur.addEventListener('close', fermer);
  lecteur.addEventListener('click', (e) => { if (e.target === lecteur) lecteur.close(); });

  // ---- Ciel étoilé (étoiles scintillantes et étoiles filantes)
  const canvas = $('#ciel');
  const ctx = canvas.getContext('2d');
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let etoiles = [], filantes = [], L = 0, H = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function redimensionner() {
    L = innerWidth; H = innerHeight;
    canvas.width = L * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((L * H) / 4500);
    etoiles = Array.from({ length: n }, () => ({
      x: Math.random() * L, y: Math.random() * H,
      r: Math.random() * 1.3 + 0.2,
      p: Math.random() * Math.PI * 2, v: 0.5 + Math.random() * 1.5,
      teinte: Math.random() < 0.15 ? '255,210,122' : Math.random() < 0.1 ? '192,160,255' : '255,255,255',
    }));
  }

  function dessiner(t) {
    ctx.clearRect(0, 0, L, H);
    const decalage = scrollY * 0.05;
    for (const e of etoiles) {
      const a = calme ? 0.7 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 1000 * e.v + e.p));
      ctx.fillStyle = `rgba(${e.teinte},${a})`;
      ctx.beginPath();
      ctx.arc(e.x, (e.y - decalage * e.r + H) % H, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!calme && Math.random() < 0.004) {
      filantes.push({ x: Math.random() * L, y: Math.random() * H * 0.4, vx: 6 + Math.random() * 4, vy: 2 + Math.random() * 2, vie: 1 });
    }
    filantes = filantes.filter((f) => f.vie > 0);
    for (const f of filantes) {
      const g = ctx.createLinearGradient(f.x, f.y, f.x - f.vx * 14, f.y - f.vy * 14);
      g.addColorStop(0, `rgba(255,240,210,${f.vie})`);
      g.addColorStop(1, 'rgba(255,240,210,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x - f.vx * 14, f.y - f.vy * 14); ctx.stroke();
      f.x += f.vx; f.y += f.vy; f.vie -= 0.018;
    }
    if (!calme) requestAnimationFrame(dessiner);
  }

  addEventListener('resize', () => { redimensionner(); if (calme) dessiner(0); });
  redimensionner();
  calme ? dessiner(0) : requestAnimationFrame(dessiner);
})();
