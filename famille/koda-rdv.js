/**
 * Rendez-vous en visio avec Koda Production (Erwan, 23-12-2026 : « les
 * clients doivent rester dans la même page, comme Cal.com »).
 *
 * Derrière : l'agenda de réservation Google « Visio avec Koda Production »
 * (30 min, Google Meet, lundi au vendredi 9 h – 17 h, marge 15 min, les
 * créneaux pris disparaissent, sans aucun détail ; compte kodaproduction.contact). Google l'autorise dans un
 * cadre (?gv=true) : la réservation s'ouvre PAR-DESSUS la page, le client ne
 * part pas.
 *
 * Un seul fichier pour tous les sites (kodaprod.com, kodaprod.space,
 * mariage.kodaprod.com, le téléphone de Koda) :
 *  · tout élément [data-koda-rdv] ouvre la fenêtre au clic ;
 *  · tout [data-koda-rdv-carte] devient la carte calendrier (widget Animata
 *    « calendar-event », refait à l'identique, sans React) ;
 *  · window.KodaRdv.ouvrir() / .fermer() pour le reste.
 */
(() => {
  if (window.KodaRdv) return;
  const URL_RDV = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1Vn4VyUXygJmGk3yR-rzbBSszv2S8U3QezingtEu5BTteRbPqoRRvvV1gZp0up3PexqiA-wnh4?gv=true';
  const BLEU = '#3b82f6';
  const T = {
    fr: { titre: 'Rendez-vous en visio', sous: '30 minutes avec Erwan · Google Meet · le lien arrive par e-mail', fermer: 'Fermer', attente: 'Chargement des créneaux…', cadre: 'Choisir un créneau de rendez-vous en visio', duree: 'Visio · 30 min', jours: 'Lundi au vendredi', reserver: 'Réserver', aria: 'Prendre rendez-vous en visio, 30 minutes', loc: 'fr-FR' },
    en: { titre: 'Book a video call', sous: '30 minutes with Erwan · Google Meet · the link arrives by email', fermer: 'Close', attente: 'Loading available times…', cadre: 'Choose a time for a video call', duree: 'Video call · 30 min', jours: 'Monday to Friday', reserver: 'Book', aria: 'Book a 30-minute video call', loc: 'en-GB' },
    de: { titre: 'Videotermin buchen', sous: '30 Minuten mit Erwan · Google Meet · der Link kommt per E-Mail', fermer: 'Schließen', attente: 'Termine werden geladen…', cadre: 'Einen Videotermin wählen', duree: 'Video · 30 Min.', jours: 'Montag bis Freitag', reserver: 'Buchen', aria: 'Einen 30-minütigen Videotermin buchen', loc: 'de-DE' },
    it: { titre: 'Prenota una videochiamata', sous: '30 minuti con Erwan · Google Meet · il link arriva via e-mail', fermer: 'Chiudi', attente: 'Caricamento degli orari…', cadre: 'Scegli un orario per la videochiamata', duree: 'Video · 30 min', jours: 'Dal lunedì al venerdì', reserver: 'Prenota', aria: 'Prenota una videochiamata di 30 minuti', loc: 'it-IT' },
    es: { titre: 'Reservar videollamada', sous: '30 minutos con Erwan · Google Meet · el enlace llega por e-mail', fermer: 'Cerrar', attente: 'Cargando horarios…', cadre: 'Elegir un horario para la videollamada', duree: 'Vídeo · 30 min', jours: 'De lunes a viernes', reserver: 'Reservar', aria: 'Reservar una videollamada de 30 minutos', loc: 'es-ES' },
  };
  const t = () => T[(document.documentElement.lang || 'fr').slice(0, 2)] || T.fr;

  const css = `
  .krdv-voile{position:fixed;inset:0;z-index:2147483000;background:rgba(5,5,8,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
    display:flex;align-items:center;justify-content:center;padding:24px;opacity:0;transition:opacity .25s ease}
  .krdv-voile.ouvert{opacity:1}
  .krdv-boite{position:relative;width:min(1040px,100%);height:min(820px,calc(100dvh - 48px));display:flex;flex-direction:column;
    border-radius:22px;overflow:hidden;background:#141416;color:#f4f4f6;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif;
    box-shadow:0 0 0 1px rgba(255,255,255,.1),inset 0 1px 0 rgba(255,255,255,.08),0 30px 80px -20px rgba(0,0,0,.7);
    transform:translateY(14px) scale(.985);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
  .krdv-voile.ouvert .krdv-boite{transform:none}
  .krdv-tete{display:flex;align-items:center;gap:14px;padding:16px 18px 14px 22px;border-bottom:1px solid rgba(255,255,255,.08)}
  .krdv-pastille{width:40px;height:40px;flex:none;border-radius:12px;background:${BLEU};display:grid;place-items:center}
  .krdv-pastille svg{width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .krdv-titre{flex:1;min-width:0}
  .krdv-titre b{display:block;font-size:17px;font-weight:600;letter-spacing:-.01em}
  .krdv-titre small{display:block;margin-top:2px;font-size:13px;color:rgba(244,244,246,.6)}
  .krdv-fermer{width:44px;height:44px;flex:none;border:0;border-radius:12px;background:rgba(255,255,255,.08);color:#f4f4f6;cursor:pointer;display:grid;place-items:center}
  .krdv-fermer:hover{background:rgba(255,255,255,.14)}
  .krdv-fermer:focus-visible{outline:2px solid ${BLEU};outline-offset:2px}
  .krdv-fermer svg{width:18px;height:18px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}
  .krdv-corps{position:relative;flex:1;background:#fff}
  .krdv-corps iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}
  .krdv-attente{position:absolute;inset:0;display:grid;place-items:center;background:#fff;color:#6b6b72;font-size:14px;transition:opacity .3s}
  .krdv-attente i{display:block;width:28px;height:28px;margin:0 auto 12px;border-radius:50%;border:3px solid #e4e4e8;border-top-color:${BLEU};animation:krdv-tourne .8s linear infinite}
  .krdv-pret .krdv-attente{opacity:0;pointer-events:none}
  @keyframes krdv-tourne{to{transform:rotate(360deg)}}
  @media (max-width:640px){.krdv-voile{padding:0}.krdv-boite{height:100dvh;border-radius:0}.krdv-tete{padding:12px 12px 12px 16px}}
  @media (prefers-reduced-motion:reduce){.krdv-voile,.krdv-boite{transition:none}}

  /* la carte calendrier : widget Animata « calendar-event », mêmes mesures */
  .krdv-carte{display:flex;flex-direction:column;width:208px;height:208px;padding:16px;border-radius:32px;box-sizing:border-box;cursor:pointer;text-align:left;
    border:0;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;background:rgba(255,255,255,.06);color:#f4f4f6;
    box-shadow:0 0 0 1px rgba(255,255,255,.08),inset 0 1px 0 rgba(255,255,255,.08),0 16px 32px -12px rgba(0,0,0,.6);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
  .krdv-carte:hover{transform:translateY(-2px)}
  .krdv-carte:focus-visible{outline:2px solid ${BLEU};outline-offset:3px}
  html[data-jour] .krdv-carte{background:#fff;color:#0a0a0b;box-shadow:0 0 0 1px rgba(0,0,0,.04),0 1px 1px rgba(0,0,0,.03),0 4px 8px -2px rgba(0,0,0,.05),0 16px 32px -12px rgba(0,0,0,.12)}
  .krdv-carte .kc-date{display:flex;align-items:baseline;gap:6px}
  .krdv-carte .kc-jour{font-size:15px;font-weight:600;line-height:1;color:#f43f5e}
  .krdv-carte .kc-num{font-size:22px;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
  .krdv-carte ul{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:4px}
  .krdv-carte li{display:flex;gap:8px;padding:4px 8px;border-radius:16px;opacity:0;transform:translateY(8px);animation:krdv-entre .5s cubic-bezier(.22,1,.36,1) forwards}
  .krdv-carte li.v{background:rgba(59,130,246,.22)} .krdv-carte li.e{background:rgba(16,185,129,.2)}
  html[data-jour] .krdv-carte li.v{background:rgba(59,130,246,.15)} html[data-jour] .krdv-carte li.e{background:rgba(16,185,129,.15)}
  .krdv-carte li span{width:8px;height:8px;margin-top:6px;flex:none;border-radius:50%}
  .krdv-carte li.v span{background:#2563eb} .krdv-carte li.e span{background:#059669}
  .krdv-carte li p{margin:0;font-size:15px;font-weight:600;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .krdv-carte li small{display:block;font-size:13px;line-height:1.35;opacity:.6;white-space:nowrap}
  .krdv-carte .kc-bas{margin-top:auto;height:32px;display:flex;align-items:center;justify-content:space-between;padding:0 8px;border-radius:16px;background:${BLEU};color:#fff;font-size:13px;font-weight:600}
  @keyframes krdv-entre{to{opacity:1;transform:none}}
  @media (prefers-reduced-motion:reduce){.krdv-carte li{animation:none;opacity:1;transform:none}}
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);

  let voile = null, retourFocus = null;

  const fermer = () => {
    if (!voile) return;
    const v = voile; voile = null;
    v.classList.remove('ouvert');
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', clavier, true);
    setTimeout(() => v.remove(), 260);
    retourFocus?.focus?.();
  };
  const clavier = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); fermer(); }
  };
  const ouvrir = () => {
    if (voile) return;
    retourFocus = document.activeElement;
    voile = document.createElement('div');
    voile.className = 'krdv-voile';
    voile.innerHTML = `<div class="krdv-boite" role="dialog" aria-modal="true" aria-labelledby="krdv-t">
      <div class="krdv-tete">
        <span class="krdv-pastille" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg></span>
        <div class="krdv-titre"><b id="krdv-t">${t().titre}</b><small>${t().sous}</small></div>
        <button class="krdv-fermer" aria-label="${t().fermer}"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      </div>
      <div class="krdv-corps">
        <div class="krdv-attente"><div><i></i>${t().attente}</div></div>
        <iframe title="${t().cadre}" src="${URL_RDV}" allow="clipboard-write"></iframe>
      </div>
    </div>`;
    document.body.append(voile);
    document.documentElement.style.overflow = 'hidden';
    const boite = voile.querySelector('.krdv-boite');
    voile.querySelector('iframe').addEventListener('load', () => boite.classList.add('krdv-pret'), { once: true });
    voile.addEventListener('click', (e) => { if (e.target === voile) fermer(); });
    voile.querySelector('.krdv-fermer').addEventListener('click', fermer);
    document.addEventListener('keydown', clavier, true);
    requestAnimationFrame(() => { voile?.classList.add('ouvert'); voile?.querySelector('.krdv-fermer')?.focus(); });
  };

  // les déclencheurs : un clic sur tout [data-koda-rdv], où qu'il soit
  document.addEventListener('click', (e) => {
    const d = e.target.closest?.('[data-koda-rdv]');
    if (!d) return;
    e.preventDefault();
    ouvrir();
  });

  // la carte calendrier : la date du jour, deux lignes vraies, le bouton
  const carte = (el) => {
    const auj = new Date();
    const jour = auj.toLocaleDateString(t().loc, { weekday: 'short' }).replace('.', '');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'krdv-carte';
    b.setAttribute('data-koda-rdv', '');
    b.setAttribute('aria-label', t().aria);
    b.innerHTML = `<div class="kc-date"><span class="kc-jour">${jour}</span><span class="kc-num">${auj.getDate()}</span></div>
      <ul><li class="v" style="animation-delay:120ms"><span></span><div><p>${t().duree}</p><small>Google Meet</small></div></li>
      <li class="e" style="animation-delay:210ms"><span></span><div><p>${t().jours}</p><small>9:00 – 17:00</small></div></li></ul>
      <div class="kc-bas" style="animation-delay:300ms"><span>${t().reserver}</span><span aria-hidden="true">→</span></div>`;
    el.replaceWith(b);
  };
  const cartes = () => document.querySelectorAll('[data-koda-rdv-carte]').forEach(carte);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cartes); else cartes();

  window.KodaRdv = { ouvrir, fermer, cartes };
})();
