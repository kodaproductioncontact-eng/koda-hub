/* La carte de visite de Koda : bascule 3D, retournement vers le QR, partage, et Koda assis dessus. */
(() => {
  const $ = (i) => document.getElementById(i), carte = $('carte'), socle = $('socle'), koda = $('koda'), devant = $('devant'), dos = $('dos');
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // La carte se penche sous la souris (3d-card)
  if (!calme && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    socle.addEventListener('mousemove', (e) => {
      const r = socle.getBoundingClientRect();
      carte.style.setProperty('--ry', (e.clientX - r.left - r.width / 2) / 25 + 'deg');
      carte.style.setProperty('--rx', -(e.clientY - r.top - r.height / 2) / 25 + 'deg');
    });
    socle.addEventListener('mouseleave', () => { carte.style.setProperty('--ry', '0deg'); carte.style.setProperty('--rx', '0deg'); });
  }

  // Un appui la retourne ; Koda saute le temps qu'elle passe
  let qr = false, fin = 0;
  const tourner = (clavier) => {
    qr = !qr;
    clearTimeout(fin); carte.classList.add('tourne'); fin = setTimeout(() => carte.classList.remove('tourne'), 800);
    carte.style.setProperty('--tour', qr ? '180deg' : '0deg');
    carte.classList.toggle('montre', qr); devant.inert = qr; dos.inert = !qr;
    if (!calme) koda.animate([{ transform: 'none' }, { transform: 'scale(1.12,.86)', offset: .15 }, { transform: 'translateY(-46px) scale(.94,1.08)', offset: .48 }, { transform: 'scale(1.12,.88)', offset: .85 }, { transform: 'none' }], { duration: 700 });
    if (clavier) (qr ? $('versCarte') : $('versQr')).focus({ preventScroll: true });
  };
  carte.addEventListener('click', (e) => { if (!e.target.closest('a')) tourner(e.detail === 0); });

  // Partager : la feuille du téléphone, sinon le lien est copié
  const avis = $('avis'); let effacer = 0;
  const dire = (t) => { avis.textContent = t; avis.classList.add('vu'); clearTimeout(effacer); effacer = setTimeout(() => avis.classList.remove('vu'), 2400); };
  $('partager').addEventListener('click', async () => {
    const url = 'https://kodaprod.space/carte/';
    if (navigator.share) { try { await navigator.share({ title: 'Erwan Chapuis · Koda Production', url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); dire('Lien copié'); } catch { dire('kodaprod.space/carte'); }
  });

  // Rendez-vous : Koda quitte la carte pour l'île, puis revient (un seul Koda à l'écran)
  addEventListener('koda-rdv', (e) => {
    const r = koda.getBoundingClientRect(); e.detail.place = { x: r.left, y: r.top, h: r.height };
    if (e.detail.sorti !== undefined) koda.style.visibility = e.detail.sorti ? 'hidden' : '';
  });

  // Son regard, repris de l'île (koda-ile.js) : les yeux partent, la tête suit. Lignes = têtes, colonnes = pupilles.
  let tete = 2, but = 2, ox = 1, oy = 0, cible = null, vu = 0, prevu = 0, pas = 0, ferme = false;
  const peins = () => { koda.style.backgroundPosition = `${-64 * (ferme ? 6 : ox + 3 * oy)}px ${-110 * (tete - 1)}px`; };
  const vise = () => {
    prevu = 0;
    if (!cible) { but = 2; ox = 1; oy = 0; } else {
      const r = koda.getBoundingClientRect(), dx = cible.x - r.left - 32, dy = cible.y - r.top - 42, t = dx / (70 + Math.abs(dy) * .55), m = .1;
      but = t > 1.55 + (but === 1 ? -m : m) ? 1 : t > .4 + (but <= 2 ? -m : m) ? 2 : t > -.55 + (but <= 3 ? -m : m) ? 3 : 4;
      oy = dy < -24 - Math.abs(dx) * .12 ? 1 : 0;
      ox = but < tete ? 2 : but > tete ? 0 : tete === 2 ? (t < .75 ? 0 : 1) : tete === 3 ? (t < -.25 ? 0 : t > .12 ? 2 : 1) : tete === 4 ? (t > -.85 ? 2 : 1) : 1;
    }
    peins(); if (but !== tete && !pas) pas = setTimeout(tourneTete, 90);
  };
  const tourneTete = () => { pas = 0; if (tete === but) return; tete += Math.sign(but - tete); peins(); if (tete !== but) pas = setTimeout(tourneTete, 75); else vise(); };
  const bouge = (e) => { cible = { x: e.clientX, y: e.clientY }; vu = performance.now(); prevu ||= requestAnimationFrame(vise); };
  addEventListener('pointermove', bouge, { passive: true }); addEventListener('pointerdown', bouge, { passive: true });
  setInterval(() => {
    if (document.hidden) return;
    if (cible && performance.now() - vu > 4500) { cible = null; vise(); }
    if (Math.random() < .4) { ferme = true; peins(); setTimeout(() => { ferme = false; peins(); }, 130); }
  }, 1400);
})();
