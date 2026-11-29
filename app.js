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
  try {
    const r = await fetch('fiches.json', { cache: 'no-cache' });
    if (r.ok) {
      const { fiches = {}, nouvelles = [] } = await r.json();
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

  // ---- Textes généraux
  $('#devise').textContent = CREATRICE.devise;
  $('#annee').textContent = new Date().getFullYear();
  $('#pied-nom').textContent = CREATRICE.nomComplet;
  $('#apropos-texte').textContent =
    `Je suis ${CREATRICE.nomComplet}, de ${CREATRICE.ville}. J’invente des jeux d’évasion, des simulateurs ` +
    `d’entreprise, des sites pour aider les jeunes à choisir leurs études et des mondes immersifs qui racontent ` +
    `des histoires. Cet univers rassemble toutes mes créations en un seul endroit : bonne exploration !`;

  const videos = VIDEOS.filter((v) => enLocal || v.enLigne);
  if (!videos.length) {
    $('#videos').remove();
    document.querySelector('.barre a[href="#videos"]').remove();
  }

  const langues = new Set(CREATIONS.flatMap((c) => c.langues));
  $('#hero-chiffres').innerHTML = [
    [CREATIONS.length, CREATIONS.length > 1 ? 'créations' : 'création'],
    videos.length ? [videos.length, 'vidéos'] : null,
    [langues.size, 'langues'],
  ].filter(Boolean).map(([n, t]) => `<div><strong>${n}</strong><span>${t}</span></div>`).join('');

  // ---- Cartes-planètes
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
        <div class="anneau"></div>
        <div class="planete">${c.emoji}</div>
        <div class="lune" style="animation-delay:-${i * 2.3}s"></div>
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
          ? '<span class="explorer prive" title="Réservé aux membres de l’exécutif">🔒 Accès réservé</span>'
          : !enLocal && !c.enLigne && /^https?:\/\/localhost/.test(c.lien)
          ? '<span class="explorer prive" title="Ce site n’est pas encore publié">🛠️ Bientôt en ligne</span>'
          : `<a class="explorer" href="${esc(lienDe(c))}"${cible}>Explorer ${externe ? '↗' : '→'}</a>`}
      </div>`;
    grille.append(carte);
  });

  // ---- Filtres
  const categories = ['Tout', ...new Set(CREATIONS.flatMap((c) => c.categories))];
  const filtres = $('#filtres');
  categories.forEach((cat) => {
    const b = el('button', null, esc(cat));
    b.type = 'button';
    b.setAttribute('aria-pressed', cat === 'Tout');
    b.addEventListener('click', () => {
      filtres.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      grille.querySelectorAll('.carte').forEach((carte) => {
        carte.classList.toggle('cachee', cat !== 'Tout' && !carte.dataset.categories.split('|').includes(cat));
      });
    });
    filtres.append(b);
  });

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
