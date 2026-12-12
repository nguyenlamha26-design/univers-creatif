// Compteur de visites de l'Univers créatif de Lam Ha.
// À ajouter dans chaque site (une ligne, dans le <head> ou en fin de <body>) :
//   <script defer src="https://nguyenlamha26-design.github.io/univers-creatif/compteur.js" data-site="ID"></script>
// ID = l'identifiant de la création dans data.js (ex. cap-etudes).
// Une visite = une ouverture du site dans un onglet (rechargements et pages suivantes non recomptés).
// Aucun cookie, aucune donnée personnelle : seul le nom du site est envoyé.
(() => {
  const SUPABASE = 'https://zcqrcxnudltzxeuuaidl.supabase.co';
  const CLE = 'sb_publishable_QkfPwvBMJ1iA__2I-u6hJg_0mdyRDll';
  const site = document.currentScript?.dataset.site;
  if (!site || ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname) || navigator.webdriver) return;
  try {
    const marque = `univers-visite-${site}`;
    if (sessionStorage.getItem(marque)) return;
    sessionStorage.setItem(marque, '1');
  } catch { /* stockage bloqué : on compte quand même */ }
  fetch(`${SUPABASE}/rest/v1/visites`, {
    method: 'POST',
    keepalive: true,
    headers: { apikey: CLE, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ site }),
  }).catch(() => {});
})();
