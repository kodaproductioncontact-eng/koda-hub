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
    fr: { titre: 'Rendez-vous en visio', sous: '30 minutes avec Erwan · Google Meet · le lien arrive par e-mail', fermer: 'Fermer', attente: 'Chargement des créneaux…', cadre: 'Choisir un créneau de rendez-vous en visio', duree: 'Visio · 30 min', jours: 'Lundi au vendredi', reserver: 'Réserver', aria: 'Prendre rendez-vous en visio, 30 minutes', loc: 'fr-FR',
      choisir:'Choisissez une heure',continuer:'Continuer',mois:'Voir le mois',retour:'Retour',jourAvant:'Jour précédent',jourApres:'Jour suivant',moisAvant:'Mois précédent',moisApres:'Mois suivant',qui:'À qui ai-je l’honneur ?',nom:'Votre nom',mail:'Votre e-mail',projet:'Votre projet, en deux mots (facultatif)',lien:'Le lien arrive par e-mail',manqueNom:'Il manque votre nom',manqueMail:'Vérifiez votre e-mail',envoi:'Réservation…',pris:'Ce créneau vient d’être pris',rate:'Pas de confirmation, réessayez' },
    en: { titre: 'Book a video call', sous: '30 minutes with Erwan · Google Meet · the link arrives by email', fermer: 'Close', attente: 'Loading available times…', cadre: 'Choose a time for a video call', duree: 'Video call · 30 min', jours: 'Monday to Friday', reserver: 'Book', aria: 'Book a 30-minute video call', loc: 'en-GB',
      choisir:'Pick a time',continuer:'Continue',mois:'See the month',retour:'Back',jourAvant:'Previous day',jourApres:'Next day',moisAvant:'Previous month',moisApres:'Next month',qui:'Who will I be speaking with?',nom:'Your name',mail:'Your email',projet:'Your project in a few words (optional)',lien:'The link arrives by email',manqueNom:'Please add your name',manqueMail:'Please check your email',envoi:'Booking…',pris:'That time has just been taken',rate:'Not confirmed, please try again' },
    de: { titre: 'Videotermin buchen', sous: '30 Minuten mit Erwan · Google Meet · der Link kommt per E-Mail', fermer: 'Schließen', attente: 'Termine werden geladen…', cadre: 'Einen Videotermin wählen', duree: 'Video · 30 Min.', jours: 'Montag bis Freitag', reserver: 'Buchen', aria: 'Einen 30-minütigen Videotermin buchen', loc: 'de-DE',
      choisir:'Uhrzeit wählen',continuer:'Weiter',mois:'Monat ansehen',retour:'Zurück',jourAvant:'Vorheriger Tag',jourApres:'Nächster Tag',moisAvant:'Vorheriger Monat',moisApres:'Nächster Monat',qui:'Mit wem spreche ich?',nom:'Ihr Name',mail:'Ihre E-Mail',projet:'Ihr Projekt in wenigen Worten (optional)',lien:'Der Link kommt per E-Mail',manqueNom:'Bitte Namen angeben',manqueMail:'Bitte E-Mail prüfen',envoi:'Wird gebucht…',pris:'Dieser Termin ist gerade vergeben',rate:'Nicht bestätigt, bitte erneut' },
    it: { titre: 'Prenota una videochiamata', sous: '30 minuti con Erwan · Google Meet · il link arriva via e-mail', fermer: 'Chiudi', attente: 'Caricamento degli orari…', cadre: 'Scegli un orario per la videochiamata', duree: 'Video · 30 min', jours: 'Dal lunedì al venerdì', reserver: 'Prenota', aria: 'Prenota una videochiamata di 30 minuti', loc: 'it-IT',
      choisir:'Scegli un orario',continuer:'Continua',mois:'Vedi il mese',retour:'Indietro',jourAvant:'Giorno precedente',jourApres:'Giorno successivo',moisAvant:'Mese precedente',moisApres:'Mese successivo',qui:'Con chi parlerò?',nom:'Il tuo nome',mail:'La tua e-mail',projet:'Il tuo progetto in breve (facoltativo)',lien:'Il link arriva via e-mail',manqueNom:'Manca il tuo nome',manqueMail:'Controlla la tua e-mail',envoi:'Prenotazione…',pris:'Orario appena prenotato',rate:'Non confermato, riprova' },
    es: { titre: 'Reservar videollamada', sous: '30 minutos con Erwan · Google Meet · el enlace llega por e-mail', fermer: 'Cerrar', attente: 'Cargando horarios…', cadre: 'Elegir un horario para la videollamada', duree: 'Vídeo · 30 min', jours: 'De lunes a viernes', reserver: 'Reservar', aria: 'Reservar una videollamada de 30 minutos', loc: 'es-ES',
      choisir:'Elige una hora',continuer:'Continuar',mois:'Ver el mes',retour:'Volver',jourAvant:'Día anterior',jourApres:'Día siguiente',moisAvant:'Mes anterior',moisApres:'Mes siguiente',qui:'¿Con quién hablaré?',nom:'Tu nombre',mail:'Tu e-mail',projet:'Tu proyecto en pocas palabras (opcional)',lien:'El enlace llega por e-mail',manqueNom:'Falta tu nombre',manqueMail:'Revisa tu e-mail',envoi:'Reservando…',pris:'Esa hora se acaba de ocupar',rate:'Sin confirmar, inténtalo de nuevo' },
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

  /* l'objet : mêmes matières que la platine (barres #121212 à 80 %, carte zinc-900 rayon 28, bouton blanc rond) */
  .krdv-leger{background:rgba(5,5,8,.45)}
  .ko{width:min(340px,100%);max-height:100%;display:flex;flex-direction:column;gap:8px;color:#fff;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif;
    transform:translateY(20px) scale(.92);transition:transform .45s cubic-bezier(.2,1.2,.3,1)}
  .krdv-voile.ouvert .ko{transform:none}
  .ko *{box-sizing:border-box}
  .ko p{margin:0} .ko button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer} .ko button:disabled{cursor:default}
  .ko button:focus-visible{outline:2px solid ${BLEU};outline-offset:2px}
  .ko svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .ko-barre{flex:none;height:48px;display:flex;align-items:center;padding:0 2px;border-radius:18px;background:rgba(18,18,18,.8);box-shadow:0 0 0 1px rgba(255,255,255,.1);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-size:13px;font-weight:500}
  .ko-barre>span:not(.ko-rond){flex:1} .ko-barre>i{width:8px;height:8px;margin:0 10px 0 14px;border-radius:50%;background:#34d399}
  .ko-bas{justify-content:space-between} .ko-bas p{color:#a1a1aa;font-weight:400}
  .ko-rond{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:50%;transition:background .2s,opacity .2s}
  .ko button.ko-rond:hover:not(:disabled){background:rgba(255,255,255,.1)} .ko .ko-rond:disabled{opacity:.25}
  .ko .ko-lien{height:44px;padding:0 14px;color:#5b8cff;border-radius:22px} .ko .ko-lien:hover{background:rgba(255,255,255,.1)}
  .ko-carte{position:relative;height:440px;min-height:0;padding:22px 20px 20px;display:flex;flex-direction:column;border-radius:28px;overflow:hidden auto;scrollbar-width:none;background:#18181b;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 30px 70px -24px rgba(0,0,0,.8);
    transition:height .5s cubic-bezier(.3,1.25,.4,1),border-radius .5s}
  .ko-date{display:flex;align-items:center;gap:14px}
  .ko-num{font-size:84px;font-weight:600;line-height:.86;letter-spacing:-.07em;font-variant-numeric:tabular-nums;padding-right:.05em}
  .ko-date p{font-size:17px;line-height:1.3} .ko-date b{display:block;font-weight:600;color:#fb4d6a} .ko-date span:not(.ko-num){color:#a1a1aa}
  .ko-heures{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:22px 0 16px}
  .ko .ko-heures button{height:44px;border-radius:14px;background:rgba(255,255,255,.06);font-size:15px;font-weight:500;font-variant-numeric:tabular-nums;transition:background .2s,transform .2s}
  .ko .ko-heures button:hover{background:rgba(255,255,255,.12)} .ko .ko-heures button:active{transform:scale(.96)}
  .ko .ko-heures button[aria-pressed=true]{background:${BLEU}}
  .ko-pied{margin-top:auto;display:flex;align-items:center;gap:12px} .ko-pied p{flex:1;min-width:0}
  .ko-pied b,.ko-ile b{display:block;font-size:15px;font-weight:600} .ko-pied small,.ko-ile small{display:block;margin-top:3px;font-size:13px;color:#a1a1aa}
  .ko-alerte .ko-pied small{color:#fbbf24}
  .ko .ko-lancer{width:52px;height:52px;flex:none;display:grid;place-items:center;border-radius:50%;background:#fff;color:#09090b;transition:transform .25s cubic-bezier(.2,1.4,.4,1),opacity .2s}
  .ko .ko-lancer:hover:not(:disabled){transform:scale(1.06)} .ko .ko-lancer:disabled{opacity:.2}
  .ko .ko-tourne svg{display:none} .ko .ko-tourne::after,.ko-attente i{content:'';width:20px;height:20px;border-radius:50%;border:2.5px solid rgba(128,128,136,.35);border-top-color:currentColor;animation:krdv-tourne .8s linear infinite}
  .ko-attente{margin:auto;display:grid;justify-items:center;gap:14px;font-size:13px;color:#a1a1aa}
  .ko-mois{display:flex;align-items:baseline;gap:8px;font-size:22px;letter-spacing:-.02em} .ko-mois b{font-weight:600;text-transform:capitalize} .ko-mois span{color:#a1a1aa}
  .ko-grille{display:grid;grid-template-columns:repeat(7,1fr);gap:4px 0;margin-top:20px;justify-items:center}
  .ko-grille i{font-style:normal;font-size:12px;color:#8b8b94;padding-bottom:6px}
  .ko .ko-grille button{width:42px;height:44px;border-radius:50%;font-size:15px;font-weight:600;font-variant-numeric:tabular-nums} .ko .ko-grille button:hover:not(:disabled){background:rgba(255,255,255,.12)}
  .ko .ko-grille button:disabled{color:#5c5c66;font-weight:400} .ko .ko-grille button[aria-current]{background:${BLEU}}
  .ko-carte form{flex:1;display:flex;flex-direction:column;gap:8px} .ko .ko-q{margin:2px 0 12px;font-size:22px;font-weight:600;letter-spacing:-.02em}
  .ko input,.ko textarea{width:100%;height:50px;padding:0 16px;border:0;border-radius:14px;background:rgba(255,255,255,.06);color:#fff;font:500 16px/1.4 inherit;font-family:inherit;outline:0}
  .ko textarea{height:96px;padding:14px 16px;resize:none} .ko ::placeholder{color:#8b8b94;font-weight:400;opacity:1}
  .ko input:focus,.ko textarea:focus{box-shadow:inset 0 0 0 2px ${BLEU}} .ko .ko-piege{position:absolute;left:-9999px;width:1px;height:1px}
  .ko-ile .ko-barre{display:none} .ko-ile .ko-carte{height:76px;flex-direction:row;align-items:center;gap:12px;padding:0 12px 0 14px;border-radius:38px;background:#000;overflow:hidden}
  .ko-ile p{flex:1;min-width:0;animation:krdv-entre2 .4s .2s both} .ko-ok{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:50%;background:#34d399;color:#052e1c;animation:ko-pop .5s .12s cubic-bezier(.2,1.6,.4,1) both}
  @keyframes ko-pop{from{transform:scale(0)}} @keyframes krdv-entre2{from{opacity:0;transform:translateY(6px)}}
  @media (max-width:640px){.krdv-voile.krdv-leger{padding:16px}}
  @media (prefers-reduced-motion:reduce){.ko,.ko-carte{transition:none}.ko-ile p,.ko-ok{animation:none}}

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
  const ouvrirGoogle = () => {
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

  /* ── L'OBJET (Erwan, 23-12-2026 : « minimal, dans la DA du vinyle et de
     l'île, qu'on peut réintégrer partout ») ──────────────────────────────
     Le même objet que la platine : la barre, la carte noire, la barre basse.
     Les flèches changent de jour comme on change de morceau ; réservé, il se
     referme en île. Les créneaux viennent du script Google « Rendez-vous
     Koda » (outils/rendez-vous/Code.gs). Sans script, ou s'il ne répond pas :
     la fenêtre Google d'avant, jamais de créneaux inventés. */
  const API = window.KODA_RDV_API || '';
  let garde = null; // { quand, jours }

  const cleJour = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const lire = async (neuf) => {
    if (!neuf && garde && Date.now() - garde.quand < 60000) return garde.jours;
    const stop = new AbortController(), minuteur = setTimeout(() => stop.abort(), 12000);
    try {
      const j = await (await fetch(API, { signal: stop.signal })).json();
      if (!j.ok || !Array.isArray(j.creneaux)) throw new Error('créneaux');
      const parJour = new Map();
      j.creneaux.map((x) => new Date(x)).filter((d) => d > Date.now()).sort((a, b) => a - b).forEach((d) => {
        const c = cleJour(d);   // dans l'heure du visiteur
        if (!parJour.has(c)) parJour.set(c, []);
        parJour.get(c).push(d);
      });
      garde = { quand: Date.now(), jours: [...parJour.values()] };
      return garde.jours;
    } finally { clearTimeout(minuteur); }
  };

  const FLECHE = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const G = FLECHE('m15 18-6-6 6-6'), D = FLECHE('m9 18 6-6-6-6'), CROIX = FLECHE('M18 6 6 18M6 6l12 12'), VA = FLECHE('M5 12h14m-6-6 6 6-6 6'), OUI = FLECHE('m5 12.5 4.5 4.5L19 7.5');
  const dit = (d, o) => d.toLocaleDateString(t().loc, o);
  const heure = (d) => d.toLocaleTimeString(t().loc, { hour: '2-digit', minute: '2-digit' });
  const court = (d) => `${dit(d, { weekday: 'short', day: 'numeric', month: 'short' })} · ${heure(d)}`;
  const sur = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const ouvrir = () => {
    if (voile) return;
    if (!API) { ouvrirGoogle(); return; }
    retourFocus = document.activeElement;
    const v = voile = document.createElement('div');
    v.className = 'krdv-voile krdv-leger';
    v.innerHTML = `<div class="ko" role="dialog" aria-modal="true" aria-label="${t().titre}">
      <div class="ko-barre"><i></i><span>${t().titre}</span><button type="button" class="ko-rond" data-a="fermer" aria-label="${t().fermer}">${CROIX}</button></div>
      <div class="ko-carte" aria-live="polite"></div>
      <div class="ko-barre ko-bas"></div></div>`;
    document.body.append(v);
    document.documentElement.style.overflow = 'hidden';
    const objet = v.querySelector('.ko'), carte = v.querySelector('.ko-carte'), bas = v.querySelector('.ko-bas');
    let jours = [], i = 0, choix = null, vue = 'jour', mois = null, envoi = false, note = '';
    const saisie = { nom: '', email: '', projet: '' };

    const pied = (texte, sous, bouton, actif, type = 'button') => `<div class="ko-pied"><p><b>${texte}</b><small>${sous}</small></p>
      <button type="${type}" class="ko-lancer" data-a="suite" aria-label="${bouton}" ${actif ? '' : 'disabled'}>${vue === 'form' ? OUI : VA}</button></div>`;
    const barreBasse = (g, centre, d, gOk = true, dOk = true) => {
      bas.innerHTML = `<button type="button" class="ko-rond" data-a="avant" aria-label="${g}" ${gOk ? '' : 'disabled'}>${G}</button>${centre}
        <button type="button" class="ko-rond" data-a="apres" aria-label="${d}" ${dOk ? '' : 'disabled'}>${D}</button>`;
    };

    const peindre = (sens = 0) => {
      const T0 = t();
      const jour = jours[i];
      if (vue === 'jour') {
        carte.innerHTML = `<div class="ko-date"><span class="ko-num">${jour[0].getDate()}</span><p><b>${dit(jour[0], { weekday: 'long' })}</b><span>${dit(jour[0], { month: 'long' })}</span></p></div>
          <div class="ko-heures">${jour.map((d, k) => `<button type="button" data-k="${k}" aria-pressed="${choix === d}">${heure(d)}</button>`).join('')}</div>
          ${pied(choix ? court(choix) : T0.choisir, note || `30 min · Google Meet`, T0.continuer, choix)}`;
        barreBasse(T0.jourAvant, `<button type="button" class="ko-lien" data-a="mois">${T0.mois}</button>`, T0.jourApres, i > 0, i < jours.length - 1);
        if (sens && !matchMedia('(prefers-reduced-motion:reduce)').matches)
          carte.querySelectorAll('.ko-date,.ko-heures').forEach((e, n) => e.animate([{ opacity: 0, transform: `translateX(${sens * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, delay: n * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
      } else if (vue === 'mois') {
        const ouverts = new Map(jours.map((j, n) => [cleJour(j[0]), n]));
        const a = mois.getFullYear(), m = mois.getMonth(), vide = (new Date(a, m, 1).getDay() + 6) % 7, nb = new Date(a, m + 1, 0).getDate();
        const sem = [...Array(7)].map((_, n) => dit(new Date(2024, 0, 1 + n), { weekday: 'narrow' }));
        carte.innerHTML = `<div class="ko-mois"><b>${dit(mois, { month: 'long' })}</b><span>${a}</span></div>
          <div class="ko-grille">${sem.map((s) => `<i>${s}</i>`).join('')}${'<span></span>'.repeat(vide)}${[...Array(nb)].map((_, n) => {
            const d = new Date(a, m, n + 1), k = ouverts.get(cleJour(d));
            return `<button type="button" ${k === undefined ? 'disabled' : `data-j="${k}"`} aria-label="${dit(d, { weekday: 'long', day: 'numeric', month: 'long' })}" ${k === i ? 'aria-current="date"' : ''}>${n + 1}</button>`;
          }).join('')}</div>`;
        const p = jours[0][0], f = jours[jours.length - 1][0], rang = a * 12 + m;
        barreBasse(T0.moisAvant, `<button type="button" class="ko-lien" data-a="jour">${T0.retour}</button>`, T0.moisApres, rang > p.getFullYear() * 12 + p.getMonth(), rang < f.getFullYear() * 12 + f.getMonth());
      } else {
        carte.innerHTML = `<form novalidate><p class="ko-q">${T0.qui}</p>
          <input name="nom" autocomplete="name" maxlength="80" placeholder="${T0.nom}" aria-label="${T0.nom}" value="${sur(saisie.nom)}">
          <input name="email" type="email" inputmode="email" autocomplete="email" maxlength="200" placeholder="${T0.mail}" aria-label="${T0.mail}" value="${sur(saisie.email)}">
          <textarea name="projet" maxlength="600" placeholder="${T0.projet}" aria-label="${T0.projet}">${sur(saisie.projet)}</textarea>
          <input class="ko-piege" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">
          ${pied(court(choix), note || '30 min · Google Meet', T0.reserver, true, 'submit')}</form>`;
        bas.innerHTML = `<button type="button" class="ko-rond" data-a="jour" aria-label="${T0.retour}">${G}</button><p>${T0.lien}</p><span class="ko-rond"></span>`;
        if (envoi) carte.querySelector('.ko-lancer').classList.add('ko-tourne');
        carte.querySelector('form').addEventListener('submit', reserver);
        carte.querySelector('form').addEventListener('input', (e) => { if (e.target.name in saisie) saisie[e.target.name] = e.target.value; });
      }
      carte.classList.toggle('ko-alerte', !!note);
    };

    const reserver = async (e) => {
      e.preventDefault();
      if (envoi) return;
      const f = e.target, T0 = t();
      const manque = !saisie.nom.trim() ? 'nom' : !/^[^@\s]+@[^@\s.]+\.[^@\s]{2,}$/.test(saisie.email.trim()) ? 'email' : '';
      if (manque) { note = manque === 'nom' ? T0.manqueNom : T0.manqueMail; peindre(); carte.querySelector(`[name=${manque}]`).focus(); return; }
      const piege = f.site.value;
      envoi = true; note = T0.envoi; peindre(); carte.classList.remove('ko-alerte');
      let r = {};
      try {
        r = await (await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ debut: choix.toISOString(), ...saisie, site: piege }) })).json();
      } catch { /* pas de réponse : dit au client, rien n'est annoncé réservé */ }
      envoi = false;
      if (voile !== v) return;
      if (r.ok) { garde = null; ile(); return; }
      if (r.erreur === 'pris') {
        const c = cleJour(choix); choix = null; note = T0.pris; vue = 'jour';
        try { jours = await lire(true); } catch { fermer(); ouvrirGoogle(); return; }
        if (!jours.length) { fermer(); ouvrirGoogle(); return; }
        i = Math.max(0, jours.findIndex((j) => cleJour(j[0]) >= c)); peindre(); return;
      }
      note = T0.rate; peindre();
    };

    // réservé : l'objet se referme en île
    const ile = () => {
      objet.classList.add('ko-ile');
      carte.innerHTML = `<span class="ko-ok">${OUI}</span><p><b>${court(choix)}</b><small>${t().lien}</small></p><button type="button" class="ko-rond" data-a="fermer" aria-label="${t().fermer}">${CROIX}</button>`;
      carte.querySelector('button').focus();
    };

    v.addEventListener('click', (e) => {
      if (e.target === v) { fermer(); return; }
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const a = b.dataset.a;
      if (a === 'fermer') { fermer(); return; }
      if (envoi || !jours.length) return;
      if (b.dataset.k !== undefined) { choix = jours[i][+b.dataset.k]; note = ''; peindre(); carte.querySelector(`[data-k="${b.dataset.k}"]`).focus(); return; }
      if (b.dataset.j !== undefined) { i = +b.dataset.j; choix = null; vue = 'jour'; peindre(1); return; }
      if (a === 'mois') { vue = 'mois'; note = ''; mois = new Date(jours[i][0].getFullYear(), jours[i][0].getMonth(), 1); peindre(); return; }
      if (a === 'jour') { vue = 'jour'; note = ''; peindre(-1); return; }
      if (a === 'avant' || a === 'apres') {
        const s = a === 'apres' ? 1 : -1;
        if (vue === 'mois') mois = new Date(mois.getFullYear(), mois.getMonth() + s, 1); else { i += s; choix = null; note = ''; }
        peindre(s); bas.querySelector(`[data-a="${a}"]:not(:disabled)`)?.focus(); return;
      }
      if (a === 'suite' && vue === 'jour' && choix) { vue = 'form'; note = ''; peindre(); carte.querySelector('[name=nom]').focus(); }
    });
    document.addEventListener('keydown', clavier, true);
    carte.innerHTML = `<div class="ko-attente"><i></i><span>${t().attente}</span></div>`;
    bas.innerHTML = `<span class="ko-rond"></span><p>&nbsp;</p><span class="ko-rond"></span>`;
    requestAnimationFrame(() => { v.classList.add('ouvert'); v.querySelector('[data-a=fermer]').focus(); });
    lire().then((j) => {
      if (voile !== v) return;
      if (!j.length) throw new Error('aucun créneau');
      jours = j; peindre();
    }).catch(() => { if (voile === v) { fermer(); ouvrirGoogle(); } });
  };

  // les déclencheurs : un clic sur tout [data-koda-rdv], où qu'il soit
  document.addEventListener('click', (e) => {
    const d = e.target.closest?.('[data-koda-rdv]');
    if (!d) return;
    e.preventDefault();
    window.KodaRdv.ouvrir();   // l'île dès qu'elle est chargée, sinon la fenêtre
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
  // l'île (koda-ile.js) prend la main dès que l'agenda répond à notre adresse ; sinon la fenêtre Google, comme avant
  if (API) {
    const s = document.createElement('script');
    s.src = '/rdv/koda-ile.js';
    s.onload = () => { const ile = window.KodaIle({ API, t, google: ouvrirGoogle }); window.KodaRdv = { ouvrir: ile.ouvrir, fermer: () => { ile.fermer(); fermer(); }, cartes }; };
    document.head.append(s);
  }
})();
