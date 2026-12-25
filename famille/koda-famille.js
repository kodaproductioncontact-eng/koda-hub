/* La famille Koda (22-12-2026) : la barre MENU et le pied de page, les mêmes
   sur tous les sites. Réglage par le script lui-même :
   <script src="/famille/koda-famille.js" data-accueil="https://kodaprod.space/" defer></script>
   Le lien de la page en cours reçoit « ici ». Aucun texte de la page ne change. */
(function () {
  var moi = document.currentScript;
  var accueil = (moi && moi.dataset.accueil) || '/';
  var root = document.documentElement;
  root.setAttribute('data-famille', '');
  // Jour / Nuit (Erwan, 22-12-2026 : « il faut possibilité jour/nuit ») : la nuit
  // par défaut, comme kodaprod.com ; le choix est gardé (même clé que l'ancien bouton).
  var heure = function (h) {
    root.setAttribute('data-theme', h === 'jour' ? 'light' : 'dark');
    if (h === 'jour') root.setAttribute('data-jour', ''); else root.removeAttribute('data-jour');
    document.querySelectorAll('.kf-jour button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.h === h)); });
  };
  var lu = null; try { lu = localStorage.getItem('koda-theme'); } catch (x) {}
  heure(lu === 'light' ? 'jour' : 'nuit');

  var LANGUE = (root.lang || 'fr').slice(0, 2);
  var MOTS = {
    fr: ['Portfolio', 'photos', 'Mariage', 'offres', 'Immobilier', 'tarifs', 'Vidéo', 'drone', 'Contact', 'ici', 'Menu', 'Fermer', 'Sur cette page', 'photographe et vidéaste', 'Offres mariage', 'Tarifs immobilier', 'Vidéo et drone', 'Jour', 'Nuit', 'Rendez-vous en visio'],
    en: ['Portfolio', 'photos', 'Wedding', 'offers', 'Real estate', 'rates', 'Video', 'drone', 'Contact', 'here', 'Menu', 'Close', 'On this page', 'photographer and videographer', 'Wedding offers', 'Real estate rates', 'Video and drone', 'Day', 'Night', 'Book a video call'],
    de: ['Portfolio', 'Fotos', 'Hochzeit', 'Angebote', 'Immobilien', 'Preise', 'Video', 'Drohne', 'Kontakt', 'hier', 'Menü', 'Schließen', 'Auf dieser Seite', 'Fotograf und Videograf', 'Hochzeitsangebote', 'Immobilienpreise', 'Video und Drohne', 'Tag', 'Nacht', 'Videotermin buchen'],
    it: ['Portfolio', 'foto', 'Matrimonio', 'offerte', 'Immobiliare', 'tariffe', 'Video', 'drone', 'Contatti', 'qui', 'Menu', 'Chiudi', 'In questa pagina', 'fotografo e videomaker', 'Offerte matrimonio', 'Tariffe immobiliare', 'Video e drone', 'Giorno', 'Notte', 'Prenota una videochiamata'],
    es: ['Portfolio', 'fotos', 'Boda', 'ofertas', 'Inmobiliaria', 'tarifas', 'Vídeo', 'dron', 'Contacto', 'aquí', 'Menú', 'Cerrar', 'En esta página', 'fotógrafo y videógrafo', 'Ofertas de boda', 'Tarifas inmobiliaria', 'Vídeo y dron', 'Día', 'Noche', 'Reservar videollamada'],
  };
  var M = MOTS[LANGUE] || MOTS.fr;
  // Rendez-vous en visio (23-12-2026) : le module partagé, posé à côté de ce fichier
  if (moi && moi.src && !window.KodaRdv) {
    var rdv = document.createElement('script');
    window.KODA_RDV_API = 'https://script.google.com/macros/s/AKfycbyoZdpawyIB3-s5Z3nH8tgjg0pfO27P0dgRYwudBQ_k4Iewxrk5oNrU1WFKwQioJJ45qQ/exec';
    rdv.src = '/rdv/koda-rdv.js'; rdv.defer = true;
    document.head.appendChild(rdv);
  }
  var ENTREES = [
    [M[0], 'https://kodaprod.com/portfolio/', M[1]],
    [M[2], 'https://mariage.kodaprod.com/', M[3]],
    [M[4], 'https://kodaprod.space/tarifs/', M[5]],
    [M[6], 'https://kodaprod.space/video/', M[7]],
    [M[8], 'https://kodaprod.com/contact/', ''],
  ];
  // Ce que la page apporte d'elle-même (réglé sur la balise du script) :
  //   data-liens=".header-nav a"   ses liens internes, repris dans le panneau
  //   data-langues=".sl-pop a"     son choix de langue, repris dans le panneau
  //   data-devis=".header-cta"     un bouton à déclencher depuis la barre
  //   data-devis-href="mailto:…"   ou un lien, quand la page n'a pas ce bouton
  //   data-cacher=".header"        son ancienne barre, que la nouvelle remplace
  var opt = (moi && moi.dataset) || {};
  var KODA = { nom: 'Koda Production', fondateur: 'Erwan Chapuis', rue: '11 rue Henri Clouzot', cp: '79000', ville: 'Niort',
    tel: '06 25 88 90 88', telIntl: '+33625889088', email: 'kodaproduction.contact@gmail.com', siret: '842 080 400 00067' };
  var e = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function devisHtml() {
    var src = opt.devis && document.querySelector(opt.devis);
    if (src) return '<button class="kf-devis" type="button">' + e(src.textContent.trim()) + '</button>';
    if (opt.devisHref) return '<a class="kf-devis" href="' + e(opt.devisHref) + '">' + e(opt.devisTexte || 'Demander un devis') + '</a>';
    return '';
  }
  function liensHtml() {
    var ls = opt.liens ? [].slice.call(document.querySelectorAll(opt.liens)) : [];
    if (!ls.length) return '';
    return '<div class="kf-petit kf-liens"><span>' + e(M[12]) + '</span><span>' + ls.map(function (a) {
      return '<a href="' + e(a.getAttribute('href')) + '">' + e(a.textContent.trim()) + '</a>';
    }).join('') + '</span></div>';
  }
  function languesHtml() {
    var ls = opt.langues ? [].slice.call(document.querySelectorAll(opt.langues)) : [];
    if (!ls.length) return '';
    return '<div class="kf-petit kf-langues">' + ls.map(function (a) {
      var b = a.querySelector('b'), code = (b ? b.textContent : a.textContent).trim();
      return '<a href="' + e(a.getAttribute('href')) + '" hreflang="' + e(a.getAttribute('hreflang') || '') + '"' + (a.getAttribute('aria-current') ? ' aria-current="true"' : '') + '>' + e(code) + '</a>';
    }).join('') + '</div>';
  }

  function barre() {
    if (opt.cacher) document.querySelectorAll(opt.cacher).forEach(function (x) { x.setAttribute('data-kf-cache', ''); });
    var d = document.createElement('div');
    d.className = 'kf-barre';
    d.innerHTML =
      '<div class="kf-voile"></div>' +
      '<div class="kf-col">' +
        '<nav class="kf-nav" aria-label="Sites Koda">' +
          '<a class="kf-logo" href="' + e(accueil) + '" aria-label="Koda Production, accueil"><span aria-hidden="true"></span></a>' +
          devisHtml() +
          '<button class="kf-menu" type="button" aria-expanded="false"><b>' + e(M[10]) + '</b></button>' +
        '</nav>' +
        '<div class="kf-panneau">' +
          '<div class="kf-grand"><ul>' + ENTREES.map(function (x, k) {
            var u = new URL(x[1]);
            var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
            var est = u.host === 'mariage.kodaprod.com'
              ? location.host === 'mariage.kodaprod.com'
              : (u.host === location.host || local) && u.pathname === location.pathname.replace(/index\.html$/, '');
            var sup = est ? M[9] : x[2];
            return '<li style="transition-delay:' + (0.12 + k * 0.04) + 's"><a href="' + x[1] + '"' + (est ? ' aria-current="page"' : '') + '>' + e(x[0]) + (sup ? '<sup>' + e(sup) + '</sup>' : '') + '</a></li>';
          }).join('') + '</ul></div>' +
          liensHtml() +
          languesHtml() +
          '<div class="kf-petit kf-jour"><button type="button" data-h="jour">' + e(M[17]) + '</button><button type="button" data-h="nuit">' + e(M[18]) + '</button></div>' +
          '<div class="kf-petit kf-rdv"><button type="button" data-koda-rdv>' + e(M[19]) + ' →</button><span>30 min · Google Meet</span></div>' +
          '<div class="kf-petit"><a href="mailto:' + KODA.email + '">' + KODA.email + '</a><a href="tel:' + KODA.telIntl + '">' + KODA.tel + '</a></div>' +
        '</div>' +
      '</div>';
    document.body.prepend(d);
    var btn = d.querySelector('.kf-menu'), mot = btn.querySelector('b'), voile = d.querySelector('.kf-voile');
    var ouvrir = function (o) {
      d.classList.toggle('kf-ouvert', o);
      btn.setAttribute('aria-expanded', String(o));
      mot.style.transform = 'translateY(100%)';
      setTimeout(function () { mot.textContent = o ? M[11] : M[10]; mot.style.transform = ''; }, 130);
    };
    btn.addEventListener('click', function () { ouvrir(!d.classList.contains('kf-ouvert')); });
    voile.addEventListener('click', function () { ouvrir(false); });
    d.querySelector('.kf-rdv button').addEventListener('click', function () { ouvrir(false); });   // l'île prend la place du menu
    d.querySelectorAll('.kf-liens a').forEach(function (a) { a.addEventListener('click', function () { ouvrir(false); }); });
    d.querySelectorAll('.kf-jour button').forEach(function (b) {
      b.addEventListener('click', function () { heure(b.dataset.h); try { localStorage.setItem('koda-theme', b.dataset.h === 'jour' ? 'light' : 'dark'); } catch (x) {} });
    });
    heure(root.hasAttribute('data-jour') ? 'jour' : 'nuit');
    var dv = d.querySelector('button.kf-devis');
    if (dv) dv.addEventListener('click', function () { var cible = document.querySelector(opt.devis); if (cible) cible.click(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && d.classList.contains('kf-ouvert')) ouvrir(false); });
  }

  function pied() {
    if (document.querySelector('.kf-pied')) return;
    var f = document.createElement('footer');
    f.className = 'kf-pied';
    f.innerHTML =
      '<div class="kf-pied-grille">' +
        '<address><strong>' + KODA.nom + '</strong><br>' + KODA.fondateur + ', ' + M[13] + '<br>' + KODA.rue + ', ' + KODA.cp + ' ' + KODA.ville + '<br>' +
          '<a href="tel:' + KODA.telIntl + '">' + KODA.tel + '</a><br><a href="mailto:' + KODA.email + '">' + KODA.email + '</a></address>' +
        '<ul>' + ENTREES.map(function (x) { return '<li><a href="' + x[1] + '">' + e(x[0]) + '</a></li>'; }).join('') + '</ul>' +
        '<ul><li><a href="https://mariage.kodaprod.com/">' + M[14] + '</a></li><li><a href="https://kodaprod.space/tarifs/">' + M[15] + '</a></li>' +
          '<li><a href="https://kodaprod.space/video/">' + M[16] + '</a></li><li><a href="https://www.instagram.com/koda.production/" rel="me">Instagram</a></li>' +
          '<li class="kf-siret">SIRET ' + KODA.siret + '</li></ul>' +
      '</div>' +
      '<p class="kf-mot" aria-hidden="true">Koda©</p>';
    document.body.appendChild(f);
  }

  var go = function () { barre(); if (!moi || moi.dataset.pied !== 'non') pied(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
