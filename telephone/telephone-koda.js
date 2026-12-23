/*
 * <telephone-koda> · le téléphone de Koda (Erwan, 22-12-2026)
 *
 * Un seul fichier, sans dépendance, pour deux sites :
 *  · kodaprod.space/video/ (et kodaprod.com/video/ qui y renvoie) ;
 *  · kodaprod.com, à la place du téléphone posé sur la table de l'appartement.
 * SOURCE : ~/DEV/koda-hub/telephone/telephone-koda.js ; copie à l'identique
 * dans ~/DEV/koda-appartement/public/telephone/telephone-koda.js.
 *
 * « Il faut que ce soit fidèle et réaliste, un vrai iPhone » (Erwan) :
 *  · un iPhone 15 Pro à l'échelle (393 × 852 points → écran 300 × 650),
 *    bord titane, boutons sur les côtés ;
 *  · iOS : barre d'état, widgets Calendrier et Photos, « Rechercher »,
 *    points de page, dock ; Reels d'Instagram ; Safari ; fiche contact et
 *    écran d'appel ; fenêtre Nouveau message ;
 *  · en haut, l'île dynamique refaite sur les mesures de la piste Skiper 2
 *    (repos 100 × 28, sonnerie 128 × 28, appel 220 × 28, notification
 *    285 × 64, arrondi 32 px).
 * Les actions sont VRAIES : Instagram montre les vidéos de Koda (et le lien
 * du profil), Safari ouvre kodaprod.com dans le téléphone (mise en abyme),
 * l'appel compose le numéro, le mail ouvre la messagerie.
 * Une invitation : l'île annonce les vidéos, « Touchez Instagram » s'affiche ;
 * dans Instagram, le flux défile une fois tout seul pour montrer le geste.
 *
 * Attributs : site, site-local (utilisé sur localhost), instagram, numero,
 * mail, fond (fond d'écran), avatar (logo), videos (JSON : titre, src m3u8,
 * poster, meta), indice (présent = l'invitation joue).
 */
(function () {
  if (customElements.get('telephone-koda')) return;

  // icônes en pixel art, dans l'univers Habbo du site (Erwan, 22-12-2026) ;
  // générées par telephone/outils/icones-pixel.py
  const ICONES = {
    instagram: `<svg viewBox="0 0 20 20" shape-rendering="crispEdges"><rect x="3" y="0" width="2" height="1" fill="#d62976"/><rect x="5" y="0" width="8" height="1" fill="#962fbf"/><rect x="13" y="0" width="4" height="1" fill="#4f5bd5"/><rect x="1" y="1" width="5" height="1" fill="#d62976"/><rect x="6" y="1" width="8" height="1" fill="#962fbf"/><rect x="14" y="1" width="5" height="1" fill="#4f5bd5"/><rect x="1" y="2" width="6" height="1" fill="#d62976"/><rect x="7" y="2" width="8" height="1" fill="#962fbf"/><rect x="15" y="2" width="4" height="1" fill="#4f5bd5"/><rect x="0" y="3" width="8" height="1" fill="#d62976"/><rect x="8" y="3" width="8" height="1" fill="#962fbf"/><rect x="16" y="3" width="4" height="1" fill="#4f5bd5"/><rect x="0" y="4" width="1" height="1" fill="#fa7e1e"/><rect x="1" y="4" width="5" height="1" fill="#d62976"/><rect x="6" y="4" width="8" height="1" fill="#fff"/><rect x="14" y="4" width="3" height="1" fill="#962fbf"/><rect x="17" y="4" width="3" height="1" fill="#4f5bd5"/><rect x="0" y="5" width="2" height="1" fill="#fa7e1e"/><rect x="2" y="5" width="3" height="1" fill="#d62976"/><rect x="5" y="5" width="1" height="1" fill="#fff"/><rect x="6" y="5" width="4" height="1" fill="#d62976"/><rect x="10" y="5" width="4" height="1" fill="#962fbf"/><rect x="14" y="5" width="1" height="1" fill="#fff"/><rect x="15" y="5" width="3" height="1" fill="#962fbf"/><rect x="18" y="5" width="2" height="1" fill="#4f5bd5"/><rect x="0" y="6" width="3" height="1" fill="#fa7e1e"/><rect x="3" y="6" width="1" height="1" fill="#d62976"/><rect x="4" y="6" width="1" height="1" fill="#fff"/><rect x="5" y="6" width="6" height="1" fill="#d62976"/><rect x="11" y="6" width="2" height="1" fill="#962fbf"/><rect x="13" y="6" width="1" height="1" fill="#fff"/><rect x="14" y="6" width="1" height="1" fill="#962fbf"/><rect x="15" y="6" width="1" height="1" fill="#fff"/><rect x="16" y="6" width="3" height="1" fill="#962fbf"/><rect x="19" y="6" width="1" height="1" fill="#4f5bd5"/><rect x="0" y="7" width="4" height="1" fill="#fa7e1e"/><rect x="4" y="7" width="1" height="1" fill="#fff"/><rect x="5" y="7" width="3" height="1" fill="#d62976"/><rect x="8" y="7" width="4" height="1" fill="#fff"/><rect x="12" y="7" width="3" height="1" fill="#962fbf"/><rect x="15" y="7" width="1" height="1" fill="#fff"/><rect x="16" y="7" width="4" height="1" fill="#962fbf"/><rect x="0" y="8" width="4" height="1" fill="#fa7e1e"/><rect x="4" y="8" width="1" height="1" fill="#fff"/><rect x="5" y="8" width="2" height="1" fill="#d62976"/><rect x="7" y="8" width="1" height="1" fill="#fff"/><rect x="8" y="8" width="4" height="1" fill="#d62976"/><rect x="12" y="8" width="1" height="1" fill="#fff"/><rect x="13" y="8" width="2" height="1" fill="#962fbf"/><rect x="15" y="8" width="1" height="1" fill="#fff"/><rect x="16" y="8" width="4" height="1" fill="#962fbf"/><rect x="0" y="9" width="4" height="1" fill="#fa7e1e"/><rect x="4" y="9" width="1" height="1" fill="#fff"/><rect x="5" y="9" width="1" height="1" fill="#fa7e1e"/><rect x="6" y="9" width="1" height="1" fill="#d62976"/><rect x="7" y="9" width="1" height="1" fill="#fff"/><rect x="8" y="9" width="4" height="1" fill="#d62976"/><rect x="12" y="9" width="1" height="1" fill="#fff"/><rect x="13" y="9" width="1" height="1" fill="#d62976"/><rect x="14" y="9" width="1" height="1" fill="#962fbf"/><rect x="15" y="9" width="1" height="1" fill="#fff"/><rect x="16" y="9" width="4" height="1" fill="#962fbf"/><rect x="0" y="10" width="4" height="1" fill="#fa7e1e"/><rect x="4" y="10" width="1" height="1" fill="#fff"/><rect x="5" y="10" width="2" height="1" fill="#fa7e1e"/><rect x="7" y="10" width="1" height="1" fill="#fff"/><rect x="8" y="10" width="4" height="1" fill="#d62976"/><rect x="12" y="10" width="1" height="1" fill="#fff"/><rect x="13" y="10" width="2" height="1" fill="#d62976"/><rect x="15" y="10" width="1" height="1" fill="#fff"/><rect x="16" y="10" width="4" height="1" fill="#962fbf"/><rect x="0" y="11" width="4" height="1" fill="#fa7e1e"/><rect x="4" y="11" width="1" height="1" fill="#fff"/><rect x="5" y="11" width="2" height="1" fill="#fa7e1e"/><rect x="7" y="11" width="1" height="1" fill="#fff"/><rect x="8" y="11" width="4" height="1" fill="#d62976"/><rect x="12" y="11" width="1" height="1" fill="#fff"/><rect x="13" y="11" width="2" height="1" fill="#d62976"/><rect x="15" y="11" width="1" height="1" fill="#fff"/><rect x="16" y="11" width="4" height="1" fill="#962fbf"/><rect x="0" y="12" width="1" height="1" fill="#feda75"/><rect x="1" y="12" width="3" height="1" fill="#fa7e1e"/><rect x="4" y="12" width="1" height="1" fill="#fff"/><rect x="5" y="12" width="3" height="1" fill="#fa7e1e"/><rect x="8" y="12" width="4" height="1" fill="#fff"/><rect x="12" y="12" width="3" height="1" fill="#d62976"/><rect x="15" y="12" width="1" height="1" fill="#fff"/><rect x="16" y="12" width="1" height="1" fill="#d62976"/><rect x="17" y="12" width="3" height="1" fill="#962fbf"/><rect x="0" y="13" width="2" height="1" fill="#feda75"/><rect x="2" y="13" width="2" height="1" fill="#fa7e1e"/><rect x="4" y="13" width="1" height="1" fill="#fff"/><rect x="5" y="13" width="5" height="1" fill="#fa7e1e"/><rect x="10" y="13" width="5" height="1" fill="#d62976"/><rect x="15" y="13" width="1" height="1" fill="#fff"/><rect x="16" y="13" width="2" height="1" fill="#d62976"/><rect x="18" y="13" width="2" height="1" fill="#962fbf"/><rect x="0" y="14" width="3" height="1" fill="#feda75"/><rect x="3" y="14" width="2" height="1" fill="#fa7e1e"/><rect x="5" y="14" width="1" height="1" fill="#fff"/><rect x="6" y="14" width="5" height="1" fill="#fa7e1e"/><rect x="11" y="14" width="3" height="1" fill="#d62976"/><rect x="14" y="14" width="1" height="1" fill="#fff"/><rect x="15" y="14" width="4" height="1" fill="#d62976"/><rect x="19" y="14" width="1" height="1" fill="#962fbf"/><rect x="0" y="15" width="4" height="1" fill="#feda75"/><rect x="4" y="15" width="2" height="1" fill="#fa7e1e"/><rect x="6" y="15" width="8" height="1" fill="#fff"/><rect x="14" y="15" width="6" height="1" fill="#d62976"/><rect x="0" y="16" width="5" height="1" fill="#feda75"/><rect x="5" y="16" width="8" height="1" fill="#fa7e1e"/><rect x="13" y="16" width="7" height="1" fill="#d62976"/><rect x="1" y="17" width="5" height="1" fill="#feda75"/><rect x="6" y="17" width="8" height="1" fill="#fa7e1e"/><rect x="14" y="17" width="5" height="1" fill="#d62976"/><rect x="1" y="18" width="6" height="1" fill="#feda75"/><rect x="7" y="18" width="8" height="1" fill="#fa7e1e"/><rect x="15" y="18" width="4" height="1" fill="#d62976"/><rect x="3" y="19" width="5" height="1" fill="#feda75"/><rect x="8" y="19" width="8" height="1" fill="#fa7e1e"/><rect x="16" y="19" width="1" height="1" fill="#d62976"/></svg>`,
    safari: `<svg viewBox="0 0 20 20" shape-rendering="crispEdges"><rect x="3" y="0" width="14" height="1" fill="#ffffff"/><rect x="1" y="1" width="18" height="1" fill="#ffffff"/><rect x="1" y="2" width="8" height="1" fill="#ffffff"/><rect x="9" y="2" width="2" height="1" fill="#5ac8fa"/><rect x="11" y="2" width="8" height="1" fill="#ffffff"/><rect x="0" y="3" width="6" height="1" fill="#ffffff"/><rect x="6" y="3" width="3" height="1" fill="#5ac8fa"/><rect x="9" y="3" width="2" height="1" fill="#ffffff"/><rect x="11" y="3" width="3" height="1" fill="#5ac8fa"/><rect x="14" y="3" width="6" height="1" fill="#ffffff"/><rect x="0" y="4" width="5" height="1" fill="#ffffff"/><rect x="5" y="4" width="10" height="1" fill="#5ac8fa"/><rect x="15" y="4" width="5" height="1" fill="#ffffff"/><rect x="0" y="5" width="4" height="1" fill="#ffffff"/><rect x="4" y="5" width="12" height="1" fill="#5ac8fa"/><rect x="16" y="5" width="4" height="1" fill="#ffffff"/><rect x="0" y="6" width="3" height="1" fill="#ffffff"/><rect x="3" y="6" width="10" height="1" fill="#5ac8fa"/><rect x="13" y="6" width="1" height="1" fill="#ff3b30"/><rect x="14" y="6" width="3" height="1" fill="#5ac8fa"/><rect x="17" y="6" width="3" height="1" fill="#ffffff"/><rect x="0" y="7" width="3" height="1" fill="#ffffff"/><rect x="3" y="7" width="1" height="1" fill="#5ac8fa"/><rect x="4" y="7" width="1" height="1" fill="#2a9df4"/><rect x="5" y="7" width="1" height="1" fill="#5ac8fa"/><rect x="6" y="7" width="1" height="1" fill="#2a9df4"/><rect x="7" y="7" width="1" height="1" fill="#5ac8fa"/><rect x="8" y="7" width="1" height="1" fill="#2a9df4"/><rect x="9" y="7" width="1" height="1" fill="#5ac8fa"/><rect x="10" y="7" width="1" height="1" fill="#2a9df4"/><rect x="11" y="7" width="2" height="1" fill="#ff3b30"/><rect x="13" y="7" width="1" height="1" fill="#5ac8fa"/><rect x="14" y="7" width="1" height="1" fill="#2a9df4"/><rect x="15" y="7" width="1" height="1" fill="#5ac8fa"/><rect x="16" y="7" width="1" height="1" fill="#2a9df4"/><rect x="17" y="7" width="3" height="1" fill="#ffffff"/><rect x="0" y="8" width="3" height="1" fill="#ffffff"/><rect x="3" y="8" width="7" height="1" fill="#2a9df4"/><rect x="10" y="8" width="3" height="1" fill="#ff3b30"/><rect x="13" y="8" width="4" height="1" fill="#2a9df4"/><rect x="17" y="8" width="3" height="1" fill="#ffffff"/><rect x="0" y="9" width="2" height="1" fill="#ffffff"/><rect x="2" y="9" width="1" height="1" fill="#2a9df4"/><rect x="3" y="9" width="1" height="1" fill="#ffffff"/><rect x="4" y="9" width="5" height="1" fill="#2a9df4"/><rect x="9" y="9" width="1" height="1" fill="#ffffff"/><rect x="10" y="9" width="2" height="1" fill="#ff3b30"/><rect x="12" y="9" width="4" height="1" fill="#2a9df4"/><rect x="16" y="9" width="1" height="1" fill="#ffffff"/><rect x="17" y="9" width="1" height="1" fill="#2a9df4"/><rect x="18" y="9" width="2" height="1" fill="#ffffff"/><rect x="0" y="10" width="2" height="1" fill="#ffffff"/><rect x="2" y="10" width="1" height="1" fill="#2a9df4"/><rect x="3" y="10" width="1" height="1" fill="#ffffff"/><rect x="4" y="10" width="4" height="1" fill="#2a9df4"/><rect x="8" y="10" width="3" height="1" fill="#ffffff"/><rect x="11" y="10" width="5" height="1" fill="#2a9df4"/><rect x="16" y="10" width="1" height="1" fill="#ffffff"/><rect x="17" y="10" width="1" height="1" fill="#2a9df4"/><rect x="18" y="10" width="2" height="1" fill="#ffffff"/><rect x="0" y="11" width="3" height="1" fill="#ffffff"/><rect x="3" y="11" width="4" height="1" fill="#2a9df4"/><rect x="7" y="11" width="3" height="1" fill="#ffffff"/><rect x="10" y="11" width="7" height="1" fill="#2a9df4"/><rect x="17" y="11" width="3" height="1" fill="#ffffff"/><rect x="0" y="12" width="3" height="1" fill="#ffffff"/><rect x="3" y="12" width="4" height="1" fill="#2a9df4"/><rect x="7" y="12" width="2" height="1" fill="#ffffff"/><rect x="9" y="12" width="8" height="1" fill="#2a9df4"/><rect x="17" y="12" width="3" height="1" fill="#ffffff"/><rect x="0" y="13" width="3" height="1" fill="#ffffff"/><rect x="3" y="13" width="3" height="1" fill="#1a6fe0"/><rect x="6" y="13" width="1" height="1" fill="#ffffff"/><rect x="7" y="13" width="10" height="1" fill="#1a6fe0"/><rect x="17" y="13" width="3" height="1" fill="#ffffff"/><rect x="0" y="14" width="4" height="1" fill="#ffffff"/><rect x="4" y="14" width="12" height="1" fill="#1a6fe0"/><rect x="16" y="14" width="4" height="1" fill="#ffffff"/><rect x="0" y="15" width="5" height="1" fill="#ffffff"/><rect x="5" y="15" width="10" height="1" fill="#1a6fe0"/><rect x="15" y="15" width="5" height="1" fill="#ffffff"/><rect x="0" y="16" width="6" height="1" fill="#ffffff"/><rect x="6" y="16" width="3" height="1" fill="#1a6fe0"/><rect x="9" y="16" width="2" height="1" fill="#ffffff"/><rect x="11" y="16" width="3" height="1" fill="#1a6fe0"/><rect x="14" y="16" width="6" height="1" fill="#ffffff"/><rect x="1" y="17" width="8" height="1" fill="#f4f4f6"/><rect x="9" y="17" width="2" height="1" fill="#1a6fe0"/><rect x="11" y="17" width="8" height="1" fill="#f4f4f6"/><rect x="1" y="18" width="18" height="1" fill="#f4f4f6"/><rect x="3" y="19" width="14" height="1" fill="#f4f4f6"/></svg>`,
    telephone: `<svg viewBox="0 0 20 20" shape-rendering="crispEdges"><rect x="3" y="0" width="14" height="1" fill="#6ef07a"/><rect x="1" y="1" width="18" height="1" fill="#6ef07a"/><rect x="1" y="2" width="18" height="1" fill="#6ef07a"/><rect x="0" y="3" width="20" height="1" fill="#6ef07a"/><rect x="0" y="4" width="5" height="1" fill="#6ef07a"/><rect x="5" y="4" width="2" height="1" fill="#fff"/><rect x="7" y="4" width="13" height="1" fill="#6ef07a"/><rect x="0" y="5" width="4" height="1" fill="#6ef07a"/><rect x="4" y="5" width="4" height="1" fill="#fff"/><rect x="8" y="5" width="12" height="1" fill="#6ef07a"/><rect x="0" y="6" width="4" height="1" fill="#6ef07a"/><rect x="4" y="6" width="4" height="1" fill="#fff"/><rect x="8" y="6" width="12" height="1" fill="#6ef07a"/><rect x="0" y="7" width="4" height="1" fill="#3fdc58"/><rect x="4" y="7" width="4" height="1" fill="#fff"/><rect x="8" y="7" width="12" height="1" fill="#3fdc58"/><rect x="0" y="8" width="5" height="1" fill="#3fdc58"/><rect x="5" y="8" width="3" height="1" fill="#fff"/><rect x="8" y="8" width="12" height="1" fill="#3fdc58"/><rect x="0" y="9" width="5" height="1" fill="#3fdc58"/><rect x="5" y="9" width="4" height="1" fill="#fff"/><rect x="9" y="9" width="11" height="1" fill="#3fdc58"/><rect x="0" y="10" width="6" height="1" fill="#3fdc58"/><rect x="6" y="10" width="4" height="1" fill="#fff"/><rect x="10" y="10" width="10" height="1" fill="#3fdc58"/><rect x="0" y="11" width="7" height="1" fill="#3fdc58"/><rect x="7" y="11" width="5" height="1" fill="#fff"/><rect x="12" y="11" width="1" height="1" fill="#3fdc58"/><rect x="13" y="11" width="1" height="1" fill="#fff"/><rect x="14" y="11" width="6" height="1" fill="#3fdc58"/><rect x="0" y="12" width="8" height="1" fill="#3fdc58"/><rect x="8" y="12" width="7" height="1" fill="#fff"/><rect x="15" y="12" width="5" height="1" fill="#3fdc58"/><rect x="0" y="13" width="1" height="1" fill="#22c33f"/><rect x="1" y="13" width="1" height="1" fill="#3fdc58"/><rect x="2" y="13" width="1" height="1" fill="#22c33f"/><rect x="3" y="13" width="1" height="1" fill="#3fdc58"/><rect x="4" y="13" width="1" height="1" fill="#22c33f"/><rect x="5" y="13" width="1" height="1" fill="#3fdc58"/><rect x="6" y="13" width="1" height="1" fill="#22c33f"/><rect x="7" y="13" width="1" height="1" fill="#3fdc58"/><rect x="8" y="13" width="1" height="1" fill="#22c33f"/><rect x="9" y="13" width="1" height="1" fill="#3fdc58"/><rect x="10" y="13" width="6" height="1" fill="#fff"/><rect x="16" y="13" width="1" height="1" fill="#22c33f"/><rect x="17" y="13" width="1" height="1" fill="#3fdc58"/><rect x="18" y="13" width="1" height="1" fill="#22c33f"/><rect x="19" y="13" width="1" height="1" fill="#3fdc58"/><rect x="0" y="14" width="12" height="1" fill="#22c33f"/><rect x="12" y="14" width="4" height="1" fill="#fff"/><rect x="16" y="14" width="4" height="1" fill="#22c33f"/><rect x="0" y="15" width="13" height="1" fill="#22c33f"/><rect x="13" y="15" width="2" height="1" fill="#fff"/><rect x="15" y="15" width="5" height="1" fill="#22c33f"/><rect x="0" y="16" width="20" height="1" fill="#22c33f"/><rect x="1" y="17" width="18" height="1" fill="#22c33f"/><rect x="1" y="18" width="18" height="1" fill="#22c33f"/><rect x="3" y="19" width="14" height="1" fill="#22c33f"/></svg>`,
    mail: `<svg viewBox="0 0 20 20" shape-rendering="crispEdges"><rect x="3" y="0" width="14" height="1" fill="#5ac8fa"/><rect x="1" y="1" width="18" height="1" fill="#5ac8fa"/><rect x="1" y="2" width="18" height="1" fill="#5ac8fa"/><rect x="0" y="3" width="20" height="1" fill="#5ac8fa"/><rect x="0" y="4" width="20" height="1" fill="#5ac8fa"/><rect x="0" y="5" width="20" height="1" fill="#5ac8fa"/><rect x="0" y="6" width="3" height="1" fill="#5ac8fa"/><rect x="3" y="6" width="2" height="1" fill="#3b8df0"/><rect x="5" y="6" width="10" height="1" fill="#fff"/><rect x="15" y="6" width="2" height="1" fill="#3b8df0"/><rect x="17" y="6" width="3" height="1" fill="#5ac8fa"/><rect x="0" y="7" width="3" height="1" fill="#2a9df4"/><rect x="3" y="7" width="2" height="1" fill="#fff"/><rect x="5" y="7" width="2" height="1" fill="#3b8df0"/><rect x="7" y="7" width="6" height="1" fill="#fff"/><rect x="13" y="7" width="2" height="1" fill="#3b8df0"/><rect x="15" y="7" width="2" height="1" fill="#fff"/><rect x="17" y="7" width="3" height="1" fill="#2a9df4"/><rect x="0" y="8" width="3" height="1" fill="#2a9df4"/><rect x="3" y="8" width="4" height="1" fill="#fff"/><rect x="7" y="8" width="1" height="1" fill="#3b8df0"/><rect x="8" y="8" width="4" height="1" fill="#fff"/><rect x="12" y="8" width="1" height="1" fill="#3b8df0"/><rect x="13" y="8" width="4" height="1" fill="#fff"/><rect x="17" y="8" width="3" height="1" fill="#2a9df4"/><rect x="0" y="9" width="3" height="1" fill="#2a9df4"/><rect x="3" y="9" width="5" height="1" fill="#fff"/><rect x="8" y="9" width="4" height="1" fill="#3b8df0"/><rect x="12" y="9" width="5" height="1" fill="#fff"/><rect x="17" y="9" width="3" height="1" fill="#2a9df4"/><rect x="0" y="10" width="3" height="1" fill="#2a9df4"/><rect x="3" y="10" width="14" height="1" fill="#fff"/><rect x="17" y="10" width="3" height="1" fill="#2a9df4"/><rect x="0" y="11" width="3" height="1" fill="#2a9df4"/><rect x="3" y="11" width="14" height="1" fill="#fff"/><rect x="17" y="11" width="3" height="1" fill="#2a9df4"/><rect x="0" y="12" width="3" height="1" fill="#2a9df4"/><rect x="3" y="12" width="14" height="1" fill="#fff"/><rect x="17" y="12" width="3" height="1" fill="#2a9df4"/><rect x="0" y="13" width="1" height="1" fill="#1d7cf2"/><rect x="1" y="13" width="1" height="1" fill="#2a9df4"/><rect x="2" y="13" width="1" height="1" fill="#1d7cf2"/><rect x="3" y="13" width="14" height="1" fill="#fff"/><rect x="17" y="13" width="1" height="1" fill="#2a9df4"/><rect x="18" y="13" width="1" height="1" fill="#1d7cf2"/><rect x="19" y="13" width="1" height="1" fill="#2a9df4"/><rect x="0" y="14" width="20" height="1" fill="#1d7cf2"/><rect x="0" y="15" width="20" height="1" fill="#1d7cf2"/><rect x="0" y="16" width="20" height="1" fill="#1d7cf2"/><rect x="1" y="17" width="18" height="1" fill="#1d7cf2"/><rect x="1" y="18" width="18" height="1" fill="#1d7cf2"/><rect x="3" y="19" width="14" height="1" fill="#1d7cf2"/></svg>`,
    musique: `<svg viewBox="0 0 20 20" shape-rendering="crispEdges"><rect x="3" y="0" width="14" height="1" fill="#fc5c7d"/><rect x="1" y="1" width="18" height="1" fill="#fc5c7d"/><rect x="1" y="2" width="18" height="1" fill="#fc5c7d"/><rect x="0" y="3" width="20" height="1" fill="#fc5c7d"/><rect x="0" y="4" width="11" height="1" fill="#fc5c7d"/><rect x="11" y="4" width="4" height="1" fill="#fff"/><rect x="15" y="4" width="5" height="1" fill="#fc5c7d"/><rect x="0" y="5" width="8" height="1" fill="#fc5c7d"/><rect x="8" y="5" width="7" height="1" fill="#fff"/><rect x="15" y="5" width="5" height="1" fill="#fc5c7d"/><rect x="0" y="6" width="8" height="1" fill="#fc5c7d"/><rect x="8" y="6" width="4" height="1" fill="#fff"/><rect x="12" y="6" width="2" height="1" fill="#fc5c7d"/><rect x="14" y="6" width="1" height="1" fill="#fff"/><rect x="15" y="6" width="5" height="1" fill="#fc5c7d"/><rect x="0" y="7" width="8" height="1" fill="#fb3f5c"/><rect x="8" y="7" width="1" height="1" fill="#fff"/><rect x="9" y="7" width="5" height="1" fill="#fb3f5c"/><rect x="14" y="7" width="1" height="1" fill="#fff"/><rect x="15" y="7" width="5" height="1" fill="#fb3f5c"/><rect x="0" y="8" width="8" height="1" fill="#fb3f5c"/><rect x="8" y="8" width="1" height="1" fill="#fff"/><rect x="9" y="8" width="5" height="1" fill="#fb3f5c"/><rect x="14" y="8" width="1" height="1" fill="#fff"/><rect x="15" y="8" width="5" height="1" fill="#fb3f5c"/><rect x="0" y="9" width="8" height="1" fill="#fb3f5c"/><rect x="8" y="9" width="1" height="1" fill="#fff"/><rect x="9" y="9" width="5" height="1" fill="#fb3f5c"/><rect x="14" y="9" width="1" height="1" fill="#fff"/><rect x="15" y="9" width="5" height="1" fill="#fb3f5c"/><rect x="0" y="10" width="8" height="1" fill="#fb3f5c"/><rect x="8" y="10" width="1" height="1" fill="#fff"/><rect x="9" y="10" width="5" height="1" fill="#fb3f5c"/><rect x="14" y="10" width="1" height="1" fill="#fff"/><rect x="15" y="10" width="5" height="1" fill="#fb3f5c"/><rect x="0" y="11" width="8" height="1" fill="#fb3f5c"/><rect x="8" y="11" width="1" height="1" fill="#fff"/><rect x="9" y="11" width="3" height="1" fill="#fb3f5c"/><rect x="12" y="11" width="3" height="1" fill="#fff"/><rect x="15" y="11" width="5" height="1" fill="#fb3f5c"/><rect x="0" y="12" width="6" height="1" fill="#fb3f5c"/><rect x="6" y="12" width="3" height="1" fill="#fff"/><rect x="9" y="12" width="2" height="1" fill="#fb3f5c"/><rect x="11" y="12" width="4" height="1" fill="#fff"/><rect x="15" y="12" width="5" height="1" fill="#fb3f5c"/><rect x="0" y="13" width="1" height="1" fill="#fa233b"/><rect x="1" y="13" width="1" height="1" fill="#fb3f5c"/><rect x="2" y="13" width="1" height="1" fill="#fa233b"/><rect x="3" y="13" width="1" height="1" fill="#fb3f5c"/><rect x="4" y="13" width="1" height="1" fill="#fa233b"/><rect x="5" y="13" width="4" height="1" fill="#fff"/><rect x="9" y="13" width="1" height="1" fill="#fb3f5c"/><rect x="10" y="13" width="1" height="1" fill="#fa233b"/><rect x="11" y="13" width="3" height="1" fill="#fff"/><rect x="14" y="13" width="1" height="1" fill="#fa233b"/><rect x="15" y="13" width="1" height="1" fill="#fb3f5c"/><rect x="16" y="13" width="1" height="1" fill="#fa233b"/><rect x="17" y="13" width="1" height="1" fill="#fb3f5c"/><rect x="18" y="13" width="1" height="1" fill="#fa233b"/><rect x="19" y="13" width="1" height="1" fill="#fb3f5c"/><rect x="0" y="14" width="5" height="1" fill="#fa233b"/><rect x="5" y="14" width="3" height="1" fill="#fff"/><rect x="8" y="14" width="12" height="1" fill="#fa233b"/><rect x="0" y="15" width="20" height="1" fill="#fa233b"/><rect x="0" y="16" width="20" height="1" fill="#fa233b"/><rect x="1" y="17" width="18" height="1" fill="#fa233b"/><rect x="1" y="18" width="18" height="1" fill="#fa233b"/><rect x="3" y="19" width="14" height="1" fill="#fa233b"/></svg>`,
  };
  const APPS = [['instagram', 'Instagram'], ['safari', 'Safari'], ['telephone', 'Téléphone'], ['mail', 'Mail']];

  // les glyphes d'iOS, tracés ici
  const G = {
    combine: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
    signal: '<svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7.5" width="3" height="3.5" rx=".8"/><rect x="4.6" y="5.3" width="3" height="5.7" rx=".8"/><rect x="9.2" y="2.8" width="3" height="8.2" rx=".8"/><rect x="13.8" y="0" width="3" height="11" rx=".8"/></svg>',
    wifi: '<svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 2.2c2.2 0 4.2.8 5.7 2.2l1.1-1.1A9.6 9.6 0 0 0 7.5.6 9.6 9.6 0 0 0 .7 3.3l1.1 1.1a8.1 8.1 0 0 1 5.7-2.2zm0 3.1c1.4 0 2.6.5 3.6 1.3l1.1-1.1A6.7 6.7 0 0 0 7.5 3.7c-1.8 0-3.4.7-4.7 1.8l1.1 1.1c1-.8 2.2-1.3 3.6-1.3zm0 3.1c.6 0 1.1.2 1.5.5L7.5 10.4 6 8.9c.4-.3.9-.5 1.5-.5z"/></svg>',
    batterie: '<svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".38"/><rect x="2" y="2" width="15" height="8" rx="1.8" fill="currentColor"/><path d="M23 4v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="currentColor" opacity=".4"/></svg>',
    coeur: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8 2.9c0 6.1-8 11-8 11z"/></svg>',
    bulle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.7 16.2A9 9 0 1 0 17 19.9L21 21z"/></svg>',
    avion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M22 3 9.2 10.1M22 3l-7 18-3.8-8.9L2 8.6z"/></svg>',
    plus3: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    maison: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/></svg>',
    loupe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>',
    ajout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/></svg>',
    reels: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8h18M8.5 3l3 5M14 3l3 5"/><path d="m10 11.5 5 3-5 3z" fill="currentColor"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.7l1.5-2h6.6l1.5 2h1.7A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.6"/></svg>',
    chevronG: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
    chevronD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>',
    partage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M7 11H5.5v10h13V11H17"/></svg>',
    livre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 6.5C10 5 7 4.5 3 5v13.5c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5V20"/></svg>',
    onglets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h10.5A2.5 2.5 0 0 1 21 6.5V17"/></svg>',
    recharger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4v4.5H15"/></svg>',
    cadenas: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7.5a5 5 0 0 1 10 0V10h.5c1 0 1.5.6 1.5 1.5v8c0 1-.5 1.5-1.5 1.5h-11C5.5 21 5 20.5 5 19.5v-8c0-.9.5-1.5 1.5-1.5zm2 0h6V7.5a3 3 0 0 0-6 0z"/></svg>',
    hp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h3.5L12 5v14l-4.5-4H4z"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M17 10.5 21.5 7.5v9L17 13.5z"/></svg>',
    micro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M4 3l16 18"/></svg>',
    ajoutP: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="10" cy="8" r="4"/><path d="M2.5 20c.6-4 3.6-6.5 7.5-6.5s6.9 2.5 7.5 6.5z"/><path d="M19 7v6M16 10h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    clavier: '<svg viewBox="0 0 24 24" fill="currentColor">' + [5, 12, 19].flatMap((y) => [5, 12, 19].map((x) => `<circle cx="${x}" cy="${y - 1.5}" r="2"/>`)).join('') + '<circle cx="12" cy="23" r="0"/></svg>',
    message: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5c5 0 9 3.4 9 7.7S17 19 12 19c-.9 0-1.7-.1-2.5-.3L5 21l1-3.6c-1.9-1.4-3-3.6-3-6.2 0-4.3 4-7.7 9-7.7z"/></svg>',
    fleche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>',
    plusFin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v16M4 12h16"/></svg>',
    republier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2.5 20.5 6 17 9.5"/><path d="M4 11.5V10a4 4 0 0 1 4-4h12.5M7 21.5 3.5 18 7 14.5"/><path d="M20 12.5V14a4 4 0 0 1-4 4H3.5"/></svg>',
    signet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3.5h12v17l-6-5-6 5z"/></svg>',
    deuxTraits: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 9h14M8 15h11"/></svg>',
    lecture: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="5.5"/><path d="M10 8.3v7.4a.6.6 0 0 0 .9.5l6-3.7a.6.6 0 0 0 0-1l-6-3.7a.6.6 0 0 0-.9.5z" fill="#000"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>',
    muet: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M4 9h3.5L12 5v14l-4.5-4H4z"/><path d="m15.5 9.5 5 5m0-5-5 5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
    sonOn: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M4 9h3.5L12 5v14l-4.5-4H4z"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
    precedent: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.5 6.2v11.6a.7.7 0 0 1-1.1.6L2.6 12.6a.7.7 0 0 1 0-1.2l7.8-5.8a.7.7 0 0 1 1.1.6zm10 0v11.6a.7.7 0 0 1-1.1.6l-7.8-5.8a.7.7 0 0 1 0-1.2l7.8-5.8a.7.7 0 0 1 1.1.6z"/></svg>',
    suivant: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.5 6.2v11.6a.7.7 0 0 0 1.1.6l7.8-5.8a.7.7 0 0 0 0-1.2l-7.8-5.8a.7.7 0 0 0-1.1.6zm-10 0v11.6a.7.7 0 0 0 1.1.6l7.8-5.8a.7.7 0 0 0 0-1.2L3.6 5.6a.7.7 0 0 0-1.1.6z"/></svg>',
    lire: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 4.6v14.8a1 1 0 0 0 1.5.9l12.3-7.4a1 1 0 0 0 0-1.8L8 3.7a1 1 0 0 0-1.5.9z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5.5" y="4" width="4.6" height="16" rx="1.3"/><rect x="13.9" y="4" width="4.6" height="16" rx="1.3"/></svg>',
    liste: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".8" fill="currentColor"/><circle cx="4.5" cy="12" r=".8" fill="currentColor"/><circle cx="4.5" cy="18" r=".8" fill="currentColor"/></svg>',
    moins: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 12h12"/></svg>',
    poignee: '<svg viewBox="0 0 24 24" fill="currentColor">' + [8, 16].flatMap((x) => [6, 12, 18].map((y) => `<circle cx="${x}" cy="${y}" r="1.7"/>`)).join('') + '</svg>',
    recentrer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><circle cx="12" cy="12" r="2.2"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5a2.5 2.5 0 1 1-2.5-2.5c.5 0 1 .1 1.5.4V5l11-2v12.5a2.5 2.5 0 1 1-2.5-2.5c.5 0 1 .1 1.5.4V6.3l-9 1.6z"/></svg>',
  };

  const CSS = `
  :host{display:inline-block;--ile:cubic-bezier(.34,1.32,.64,1);--sf:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display",Inter,"Helvetica Neue",system-ui,sans-serif;font-family:var(--sf);-webkit-font-smoothing:antialiased;letter-spacing:-.01em}
  *{box-sizing:border-box;margin:0}
  button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;letter-spacing:inherit}
  a{color:inherit;text-decoration:none}
  svg{display:block}
  /* l'appareil : iPhone 15 Pro, titane naturel */
  /* 22-12-2026 (Erwan : « réaliste avec la DA du site, pas trop réel, qui s'intègre
     à l'univers ») : proportions d'un vrai iPhone (bordure fine, île, boutons), mais
     matière simple : graphite mat uni, un seul reflet, ombre douce des cartes du site.
     Plus d'inclinaison 3D, plus de titane brossé. */
  .appareil{position:relative;padding:4px;border-radius:53px;background:#232326;
    box-shadow:inset 0 0 0 1px rgba(255,255,255,.10),inset 0 1px 0 rgba(255,255,255,.16),
      0 0 0 .5px rgba(10,10,11,.5),0 2px 4px rgba(10,10,11,.12),0 30px 60px -22px rgba(10,10,11,.42)}
  .bord{border-radius:49px;padding:7px;background:#000}
  .cote{position:absolute;width:3px;background:#2c2c30;box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
  .cote.g{left:-2px;border-radius:2px 0 0 2px}.cote.d{right:-2px;border-radius:0 2px 2px 0}
  .fond-ios{position:absolute;inset:-10%;z-index:-1;background:
    radial-gradient(60% 45% at 18% 22%,rgba(120,190,255,.95),transparent 70%),
    radial-gradient(55% 40% at 88% 30%,rgba(150,110,255,.85),transparent 70%),
    radial-gradient(70% 45% at 30% 78%,rgba(40,90,255,.9),transparent 70%),
    radial-gradient(60% 40% at 85% 92%,rgba(255,120,170,.75),transparent 70%),
    linear-gradient(170deg,#0b2a7a 0%,#1b1f6b 45%,#2a1658 75%,#3a1240 100%);
    filter:saturate(1.15);animation:respire 18s ease-in-out infinite alternate}
  /* « liquid glass » sur un fond photo (Erwan, 22-12-2026) : un reflet doux en haut,
     un éclat très léger en diagonale, un liseré de lumière au bord du verre */
  .verre{position:absolute;inset:0;z-index:-1;pointer-events:none;
    background:radial-gradient(120% 55% at 20% 0%,rgba(255,255,255,.16),transparent 60%),
      linear-gradient(128deg,transparent 38%,rgba(255,255,255,.07) 46%,rgba(255,255,255,.02) 52%,transparent 60%),
      linear-gradient(180deg,rgba(0,0,0,0) 70%,rgba(0,0,0,.18));
    box-shadow:inset 0 0 0 1px rgba(255,255,255,.06),inset 0 1px 0 rgba(255,255,255,.10)}
  @keyframes respire{from{transform:scale(1) rotate(0)}to{transform:scale(1.06) rotate(-2deg)}}
  .ecran{position:relative;width:300px;height:650px;border-radius:42px;overflow:hidden;clip-path:inset(0 round 42px);-webkit-mask-image:-webkit-radial-gradient(white,black);transform:translateZ(0);background:#000 center/cover no-repeat;isolation:isolate;color:#fff}
  /* barre d'état */
  .barre{position:absolute;inset:0 0 auto;height:47px;display:flex;align-items:center;justify-content:space-between;padding:4px 20px 0 31px;font-size:14px;font-weight:600;z-index:30;pointer-events:none;transition:color .3s;letter-spacing:-.02em}
  .clair .barre{color:#000}
  .icones-etat{display:flex;gap:5px;align-items:center}
  .reseau{font-size:13.5px;font-weight:600;letter-spacing:-.01em}
  .pile{position:relative;width:27px;height:13px;border-radius:4.3px;background:currentColor;display:grid;place-items:center}
  .pile::after{content:"";position:absolute;right:-3px;top:4px;width:1.6px;height:5px;border-radius:0 1px 1px 0;background:currentColor;opacity:.45}
  .pile .pct{font-size:10.5px;font-weight:700;color:#000;letter-spacing:-.02em;mix-blend-mode:normal}
  .clair .pile .pct{color:#fff}
  /* l'île, mesures Skiper 2 */
  .ile{position:absolute;left:50%;top:11px;transform:translateX(-50%);width:100px;height:28px;border-radius:32px;background:#000;z-index:40;overflow:hidden;color:#fff;transition:width .55s var(--ile),height .55s var(--ile)}
  .ile>div{position:absolute;inset:0;display:flex;align-items:center;opacity:0;transition:opacity .2s;white-space:nowrap}
  .ile>div.on{opacity:1;transition:opacity .3s .2s}
  .ile .sonne{justify-content:space-between;padding:0 14px 0 13px;font-size:14px;font-weight:500}
  .ile .sonne svg{width:15px;height:15px;color:#ff9f0a}
  .ile .appel{justify-content:space-between;padding:0 14px 0 13px;color:#34c759;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}
  .ile .appel svg{width:15px;height:15px}
  .onde{display:flex;gap:2px;align-items:center;height:14px}.onde i{width:2px;background:#34c759;border-radius:1px;animation:onde 1s ease-in-out infinite}
  .onde i:nth-child(2n){animation-delay:-.3s}.onde i:nth-child(3n){animation-delay:-.6s}
  @keyframes onde{0%,100%{height:4px}50%{height:13px}}
  .ile .notif{gap:11px;padding:0 14px 0 12px}
  .ile .notif .ic{width:40px;height:40px;flex:none}.ile .notif .ic svg{width:100%;height:100%}
  .ile .notif b{display:block;font-size:14px;font-weight:600}.ile .notif small{display:block;font-size:12.5px;color:rgba(235,235,245,.6);margin-top:1px}
  .ile .notif .voir{margin-left:auto;background:#0a84ff;border-radius:999px;padding:6px 13px;font-size:13px;font-weight:600;cursor:pointer}
  .vue{position:absolute;inset:0;transition:transform .45s cubic-bezier(.2,.9,.22,1),opacity .3s;will-change:transform}
  .vue[hidden]{display:block;opacity:0;transform:scale(.2);pointer-events:none}
  .mail-fond[hidden]{transform:none}
  .mail-fond[hidden] .feuille{transform:translateY(105%)}
  /* accueil */
  .accueil{display:flex;flex-direction:column;padding:64px 20px 12px}
  .widgets{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:22px}
  .widget{aspect-ratio:1;border-radius:20px;overflow:hidden;position:relative;box-shadow:0 2px 10px rgba(0,0,0,.18)}
  .w-lbl{display:block;text-align:center;font-size:11px;margin-top:5px;text-shadow:0 0 1px rgba(0,0,0,.35),0 1px 3px rgba(0,0,0,.55)}
  .cal{background:#fff;color:#000;padding:13px 14px;display:block;width:100%;border:0;text-align:left;font:inherit;cursor:pointer}
  .cal .evt b{color:#007aff;font-weight:600}
  .cal .jour{font-size:11px;font-weight:600;color:#ff3b30;text-transform:uppercase;letter-spacing:.01em}
  .cal .num{font-size:40px;font-weight:300;line-height:1;margin-top:1px;letter-spacing:-.03em}
  .cal .evt{margin-top:7px;font-size:10.5px;color:#8e8e93;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.02em}
  .photos{background:#333 center/cover}
  .photos::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 55%,rgba(0,0,0,.45))}
  .photos span{position:absolute;left:12px;bottom:10px;z-index:1;font-size:12px;font-weight:600}
  .grille{display:grid;grid-template-columns:repeat(4,1fr);gap:18px 0}
  .app{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;color:#fff;text-shadow:0 0 1px rgba(0,0,0,.35),0 1px 3px rgba(0,0,0,.55);position:relative}
  .app .ic,.dock .ic{display:block;width:50px;height:50px;transition:transform .2s,filter .2s;filter:drop-shadow(0 1px 2px rgba(0,0,0,.28))}
  .app:active .ic,.dock button:active .ic{transform:scale(.9);filter:brightness(.8) drop-shadow(0 1px 2px rgba(0,0,0,.28))}
  .app svg,.dock svg{width:100%;height:100%}
  .bas{margin-top:auto}
  .recherche{margin:0 auto 12px;display:flex;align-items:center;gap:5px;width:max-content;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.22);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);font-size:12px;font-weight:500}
  .recherche svg{width:11px;height:11px}
  .dock{display:flex;justify-content:space-around;border-radius:32px;padding:13px 8px;background:rgba(255,255,255,.24);backdrop-filter:blur(24px) saturate(1.6);-webkit-backdrop-filter:blur(24px) saturate(1.6)}
  .maison{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:120px;height:5px;border-radius:9px;background:#fff;z-index:35;cursor:pointer;transition:background .3s}
  .clair .maison{background:#000}
  .maison::before{content:"";position:absolute;inset:-14px -24px}
  /* invitation */
  .astuce{position:absolute;left:50%;transform:translateX(-50%);background:rgba(30,30,32,.82);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#fff;font-size:12.5px;font-weight:500;padding:7px 13px;border-radius:999px;white-space:nowrap;opacity:0;transition:opacity .4s;pointer-events:none;z-index:36}
  .astuce.on{opacity:1}
  /* instagram, Reels */
  .insta{background:#000}
  .insta .tete{position:absolute;inset:0 0 auto;z-index:5;display:flex;align-items:center;gap:22px;padding:58px 14px 8px;pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,.3)}
  .insta .tete .plus svg{width:22px;height:22px}
  .insta .tete .amis{font-size:20px;font-weight:700;color:rgba(255,255,255,.55);letter-spacing:-.02em}
  .insta .tete>*{pointer-events:auto}
  .insta .tete b{font-size:20px;font-weight:700;letter-spacing:-.02em;display:flex;align-items:center;gap:4px}
  .insta .tete b svg{width:16px;height:16px}
  .insta .tete .cam{width:25px;height:25px}
  /* Plein écran, comme Instagram (Erwan, 23-12-2026 : « ça doit dépasser en
     bas du dock et au niveau de la batterie, Dynamic Island ; pas de bord
     noir nord et sud ») : la vidéo passe sous la barre d'état et sous les
     onglets flottants, recadrée (cover) au lieu d'être bordée de noir. */
  .flux{position:absolute;inset:0;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;overscroll-behavior:contain}
  .flux::-webkit-scrollbar{display:none}
  .reel{position:relative;height:100%;scroll-snap-align:start;scroll-snap-stop:always;background:#111;overflow:hidden}
  .reel video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}
  .reel::before{content:"";position:absolute;inset:0 0 auto;height:120px;background:linear-gradient(rgba(0,0,0,.38),transparent);pointer-events:none;z-index:1}
  .reel::after{content:"";position:absolute;inset:auto 0 0;height:45%;background:linear-gradient(transparent,rgba(0,0,0,.55));pointer-events:none}
  .reel .info{position:absolute;left:12px;right:62px;bottom:14px;z-index:2;font-size:13px}
  .reel .qui{display:flex;align-items:center;gap:8px;font-weight:600;font-size:13.5px}
  .reel .anneau{width:34px;height:34px;border-radius:50%;padding:2px;background:conic-gradient(from 200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75);flex:none}
  .reel .av{display:block;width:100%;height:100%;border-radius:50%;background:#fff center/70% no-repeat;border:2px solid #000}
  .reel .suivre{border:1px solid rgba(255,255,255,.55);border-radius:9px;padding:4px 11px;font-size:13px;font-weight:600;margin-left:4px}
  .reel .info{bottom:84px}
  .reel h3{font-size:13.5px;font-weight:400;margin-top:9px;line-height:1.3}
  .reel .audio{display:flex;align-items:center;gap:5px;margin-top:8px;font-size:12px;opacity:.95}
  .reel .audio svg{width:11px;height:11px}
  .reel .col{position:absolute;right:8px;bottom:14px;z-index:2;display:flex;flex-direction:column;gap:17px;align-items:center;font-size:12px;font-weight:500}
  .reel .col a,.reel .col span{display:flex;flex-direction:column;align-items:center;gap:4px}
  .reel .col{gap:20px;bottom:84px}
  .reel .col svg{width:26px;height:26px}
  .reel .col .aime.on svg{fill:#ff3040;stroke:#ff3040}
  .reel .col .garde.on svg{fill:#fff}
  .reel .etat-lecture{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(0,0,0,.45);display:grid;place-items:center;z-index:3;opacity:0;transform:scale(.8);transition:opacity .2s,transform .2s;pointer-events:none}
  .reel .etat-lecture svg{width:28px;height:28px}
  .reel .etat-lecture.on{opacity:1;transform:scale(1)}
  .reel.pause .etat-lecture{opacity:1;transform:scale(1)}
  .reel .muet{position:absolute;right:12px;top:100px;z-index:4;width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,.45);display:grid;place-items:center}
  .reel .muet svg{width:16px;height:16px}
  .reel .glisseur{position:absolute;left:12px;right:12px;bottom:0;height:18px;z-index:4;display:flex;align-items:flex-end;cursor:pointer;touch-action:none}
  .reel .glisseur .piste{position:relative;width:100%;height:2px;margin-bottom:6px;border-radius:2px;background:rgba(255,255,255,.35);transition:height .15s}
  .reel .glisseur .piste i{position:absolute;inset:0 auto 0 0;width:0;background:#fff}
  .reel .glisseur .piste b{position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#fff;opacity:0;transition:opacity .15s}
  .reel .glisseur:hover .piste,.reel.glisse .glisseur .piste{height:5px}
  .reel .glisseur:hover .piste b,.reel.glisse .glisseur .piste b{opacity:1}
  .reel .temps{position:absolute;left:50%;bottom:30px;transform:translateX(-50%);z-index:4;font-size:20px;font-weight:600;font-variant-numeric:tabular-nums;text-shadow:0 1px 6px rgba(0,0,0,.6);opacity:0;transition:opacity .15s;pointer-events:none}
  .reel.glisse .temps{opacity:1}
  .reel.glisse .info,.reel.glisse .col{opacity:0}
  .reel .info,.reel .col{transition:opacity .2s}
  .onglets-ig{position:absolute;left:12px;right:12px;bottom:16px;height:50px;border-radius:999px;background:rgba(40,40,42,.72);backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.12);display:flex;justify-content:space-around;align-items:center;padding:0 6px;z-index:6}
  .onglets-ig>*{position:relative;display:grid;place-items:center;height:40px;min-width:40px}
  .onglets-ig .actif{min-width:66px;border-radius:999px;background:rgba(255,255,255,.14)}
  .onglets-ig svg{width:23px;height:23px}
  .onglets-ig .point::after{content:"";position:absolute;right:6px;bottom:7px;width:6px;height:6px;border-radius:50%;background:#ff3040}
  .onglets-ig .moi{width:25px;height:25px;border-radius:50%;background:#fff center/72% no-repeat}
  .fin{display:grid;place-items:center;text-align:center;padding:30px;background:#000}
  .fin b{font-size:16px}.fin p{font-size:13px;color:#a8a8a8;margin-top:6px}
  .fin a{display:inline-block;margin-top:16px;background:#0095f6;border-radius:9px;padding:9px 18px;font-size:14px;font-weight:600}
  /* safari */
  .safari{background:#f2f2f7;color:#000}
  .safari iframe{position:absolute;left:0;top:47px;width:100%;height:calc(100% - 47px - 112px);border:0;background:#fff}
  .safari .charge{position:absolute;left:0;top:47px;height:2.5px;width:0;background:#007aff;z-index:4;transition:width 2.5s cubic-bezier(.1,.7,.3,1),opacity .4s}
  .safari .chrome{position:absolute;inset:auto 0 0;height:112px;background:rgba(249,249,249,.94);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-top:.5px solid rgba(0,0,0,.15);padding:9px 12px 0}
  .safari .url{height:40px;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1);display:flex;align-items:center;padding:0 11px;gap:6px;font-size:15px}
  .safari .url .aa{font-size:13px;font-weight:600}
  .safari .url .adr{flex:1;display:flex;align-items:center;justify-content:center;gap:4px;letter-spacing:-.02em}
  .safari .url .adr svg{width:11px;height:11px;color:#3c3c43;opacity:.6}
  .safari .url button svg{width:17px;height:17px;color:#000}
  .safari .outils{display:flex;justify-content:space-between;padding:11px 8px 0;color:#007aff}
  .safari .outils svg{width:23px;height:23px}
  .safari .outils .eteint{color:#c7c7cc}
  /* contact et appel */
  .contact{background:#f2f2f7;color:#000;padding-top:47px}
  .contact .nav{display:flex;justify-content:space-between;padding:6px 14px;color:#007aff;font-size:16px}
  .contact .nav button{display:flex;align-items:center;gap:1px}.contact .nav svg{width:20px;height:20px}
  .contact .fiche{text-align:center;padding:10px 16px 0}
  .contact .rond{width:92px;height:92px;margin:0 auto;border-radius:50%;background:#fff center/70% no-repeat;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.1)}
  .contact h2{font-size:26px;font-weight:600;margin-top:10px;letter-spacing:-.02em}
  .contact .metier{font-size:14px;color:#8e8e93;margin-top:2px}
  .contact .actions{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:18px 0 0}
  .contact .actions a,.contact .actions button{background:#fff;border-radius:11px;padding:9px 0 7px;display:flex;flex-direction:column;align-items:center;gap:4px;color:#007aff;font-size:11px}
  .contact .actions svg{width:22px;height:22px}
  .contact .ligne{background:#fff;border-radius:11px;margin:14px 0 0;padding:10px 14px;text-align:left}
  .contact .ligne small{display:block;font-size:13px;color:#000}.contact .ligne span{display:block;font-size:16px;color:#007aff;margin-top:2px}
  .appel-vue{background:linear-gradient(180deg,#5b6170 0%,#2c2f37 50%,#1a1b20 100%);display:flex;flex-direction:column;align-items:center;padding:78px 26px 54px;text-align:center}
  .appel-vue .etat{font-size:15px;color:rgba(235,235,245,.7)}
  .appel-vue h2{font-size:31px;font-weight:400;margin-top:4px;letter-spacing:-.02em}
  .appel-vue .grille-appel{margin-top:auto;display:grid;grid-template-columns:repeat(3,72px);gap:22px 26px;justify-content:center}
  .appel-vue .rb{display:flex;flex-direction:column;align-items:center;gap:7px;font-size:12.5px}
  .appel-vue .rb span{width:72px;height:72px;border-radius:50%;background:rgba(255,255,255,.2);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);display:grid;place-items:center}
  .appel-vue .rb svg{width:30px;height:30px}
  .appel-vue .rb.actif span{background:#fff;color:#1c1c1e}
  .appel-vue .raccrocher{margin-top:28px;width:72px;height:72px;border-radius:50%;background:#ff3b30;display:grid;place-items:center}
  .appel-vue .raccrocher svg{width:32px;height:32px;transform:rotate(135deg)}
  /* mail, feuille */
  .mail-fond{background:rgba(0,0,0,.35)}
  .feuille{position:absolute;inset:54px 0 0;border-radius:12px 12px 0 0;background:#fff;color:#000;transition:transform .45s cubic-bezier(.2,.9,.22,1)}
  .feuille header{display:flex;justify-content:space-between;align-items:center;padding:16px 16px 12px}
  .feuille header button{color:#007aff;font-size:16px}
  .feuille header b{font-size:17px;font-weight:600}
  .feuille .envoyer{width:31px;height:31px;border-radius:50%;background:#007aff;color:#fff;display:grid;place-items:center}
  .feuille .envoyer svg{width:16px;height:16px}
  .feuille h1{font-size:28px;font-weight:700;padding:0 16px 8px;letter-spacing:-.02em}
  .feuille label{display:flex;gap:6px;align-items:center;border-bottom:.5px solid #c6c6c8;margin-left:16px;padding:11px 16px 11px 0;font-size:15.5px;color:#8e8e93}
  .feuille input{flex:1;border:0;outline:0;font:inherit;color:#000;background:none;min-width:0}
  .feuille .dest{color:#007aff}
  .feuille textarea{display:block;width:100%;height:240px;border:0;outline:0;resize:none;padding:14px 16px;font:inherit;font-size:15.5px}

  /* 3D : la scène, le porteur (déplacer, agrandir), l'appareil (incliné) */
  .scene{display:flex;justify-content:center}
  .porteur{position:relative;display:flex;flex-direction:column;align-items:center;transform:translate(var(--x,0px),var(--y,0px)) scale(var(--s,1));transform-origin:50% 45%;transition:transform .3s cubic-bezier(.2,.9,.22,1)}
  .porteur.glisse,.porteur.ressort{transition:none}
  /* Instagram au centre (Erwan, 23-12-2026) : un léger bokeh plein écran derrière
     le téléphone ; les clics le traversent (un clic à côté repose toujours le téléphone) */
  .voile{position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity .7s cubic-bezier(.22,.8,.3,1);background:radial-gradient(ellipse 70% 80% at 50% 50%,rgba(0,0,0,.06),rgba(0,0,0,.26));backdrop-filter:blur(5px) saturate(1.08);-webkit-backdrop-filter:blur(5px) saturate(1.08)}
  .voile.on{opacity:1}
  .scene{position:relative;z-index:1}
  :host([libre]) .appareil{cursor:grab}
  :host([libre]) .ecran{cursor:auto}
  /* la barre de réglages prend sa place sous l'appareil : l'écran se raccourcit d'autant */
  .reglages{display:flex;align-items:center;gap:2px;margin-top:16px;padding:4px;border-radius:14px;background:rgba(28,28,30,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.14);color:#fff;opacity:0;transition:opacity .25s}
  .zone-reglages{display:flex;justify-content:center;padding-top:16px}
  .reglages{margin-top:0}
  .zone-reglages:hover .reglages,.reglages:focus-within,.porteur.glisse .reglages{opacity:1}
  .fermer{position:absolute;top:-6px;right:-46px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:rgba(28,28,30,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.14);color:#fff;transition:background .15s,transform .15s}
  .fermer:hover{background:rgba(60,60,64,.85);transform:scale(1.06)}
  .fermer svg{width:16px;height:16px}
  @media (hover:none){.reglages{opacity:.9}.fermer{right:6px;top:-44px}}
  .reglages button{width:34px;height:30px;border-radius:10px;display:grid;place-items:center;transition:background .15s}
  .reglages button:hover{background:rgba(255,255,255,.14)}
  .reglages svg{width:17px;height:17px}
  .reglages .poignee{cursor:grab;touch-action:none}.porteur.glisse .poignee{cursor:grabbing}
  .reglages .taille{min-width:40px;text-align:center;font-size:11.5px;font-weight:600;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.7)}
  /* île : la musique en cours */
  .ile .musique{justify-content:space-between;padding:0 10px 0 5px;cursor:pointer}
  .ile .musique img{width:19px;height:19px;border-radius:5px;object-fit:cover;background:#333}
  .barres{display:flex;gap:2px;align-items:center;height:14px}.barres i{width:2.5px;border-radius:2px;background:oklch(.707 .165 254.624);height:4px}
  .joue .barres i{animation:onde 1s ease-in-out infinite}.joue .barres i:nth-child(2n){animation-delay:-.35s}.joue .barres i:nth-child(3n){animation-delay:-.7s}
  /* Musique : le lecteur plein écran */
  .musique-vue{display:flex;flex-direction:column;padding:50px 26px 34px;overflow:hidden;background:#2a2a2e}
  .m-fond{position:absolute;inset:-25%;z-index:-1;background:#333 center/cover;filter:blur(46px) saturate(1.5) brightness(.62);transform:scale(1.1)}
  .m-poignee{display:block;width:36px;height:5px;border-radius:9px;background:rgba(255,255,255,.35);margin:2px auto 0;flex:none}
  /* retour bien visible dans le lecteur (Erwan, 22-12-2026 : « plus facilement que le seul bouton ovale ») ;
     on peut aussi glisser le lecteur vers le bas */
  .m-retour{position:absolute;left:14px;top:44px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;z-index:5;
    background:rgba(255,255,255,.16);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.22);color:#fff;transition:background .15s,transform .15s}
  .m-retour:hover{background:rgba(255,255,255,.26)}.m-retour:active{transform:scale(.92)}
  .m-retour svg{width:18px;height:18px}
  .musique-vue{transition:transform .25s cubic-bezier(.2,.9,.22,1)}.musique-vue.tire{transition:none}
  .m-centre{flex:1;min-height:0;container-type:size;display:grid;place-items:center;margin:14px 0 18px;position:relative}
  .m-pochette{width:min(100cqw,100cqh);aspect-ratio:1;border-radius:10px;overflow:hidden;background:rgba(255,255,255,.08);box-shadow:0 18px 44px rgba(0,0,0,.45);transition:transform .45s cubic-bezier(.3,1.3,.5,1);transform:scale(.8)}
  .m-pochette img{display:block;width:100%;height:100%;object-fit:cover}
  .joue .m-pochette{transform:scale(1)}
  .m-liste{position:absolute;inset:0;overflow-y:auto;list-style:none;padding:0;scrollbar-width:none}
  .m-liste::-webkit-scrollbar{display:none}
  .m-liste li{display:flex;align-items:center;gap:11px;padding:7px 4px;border-radius:8px;cursor:pointer}
  .m-liste li:hover{background:rgba(255,255,255,.08)}
  .m-liste img{width:40px;height:40px;border-radius:5px;object-fit:cover;flex:none;background:#333}
  .m-liste b{display:block;font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .m-liste small{display:block;font-size:12.5px;color:rgba(255,255,255,.55)}
  .m-liste span{min-width:0;flex:1}
  .m-liste .barres{opacity:0}.m-liste li.on .barres{opacity:1}
  .m-infos{display:flex;align-items:center;gap:10px}
  .m-infos div{flex:1;min-width:0}
  .m-titre{display:block;font-size:19px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.02em}
  .m-artiste{display:block;font-size:17px;color:rgba(255,255,255,.6);margin-top:1px}
  .m-infos button{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.14);display:grid;place-items:center}
  .m-infos button svg{width:16px;height:16px}
  .m-temps{margin-top:18px;touch-action:none;cursor:pointer;padding:6px 0}
  .m-piste{position:relative;display:block;height:7px;border-radius:9px;background:rgba(255,255,255,.22);overflow:hidden;transition:height .15s}
  .m-temps:hover .m-piste,.m-temps.glisse .m-piste{height:11px}
  .m-piste i{position:absolute;inset:0 auto 0 0;width:0;background:rgba(255,255,255,.78)}
  .m-chiffres{display:flex;justify-content:space-between;margin-top:6px;font-size:11px;font-weight:600;color:rgba(255,255,255,.5);font-variant-numeric:tabular-nums}
  .m-cmd{display:flex;justify-content:center;align-items:center;gap:44px;margin-top:14px}
  .m-cmd button svg{width:36px;height:36px}
  .m-cmd .m-lire svg{width:46px;height:46px}
  .m-cmd button:active{transform:scale(.88)}
  .m-bas{display:flex;justify-content:space-between;align-items:center;margin-top:22px;font-size:12px;color:rgba(255,255,255,.6)}
  .m-bas button svg{width:22px;height:22px}
  .m-bas .m-fichier.on{color:#fff}
  .m-bas a{display:flex;align-items:center;gap:5px}
  .m-bas a svg{width:13px;height:13px}
  `;

  const heure = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const echappe = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let hlsPromesse = null;
  const chargerHls = () => hlsPromesse ??= new Promise((ok) => {
    if (window.Hls) return ok(window.Hls);
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.13/hls.min.js';
    s.onload = () => ok(window.Hls); s.onerror = () => ok(null);
    document.head.appendChild(s);
  });

  class TelephoneKoda extends HTMLElement {
    connectedCallback() {
      if (this._pret) return;
      this._pret = true;
      const a = (n, d) => this.getAttribute(n) || d;
      const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
      this.site = (local && this.getAttribute('site-local')) || a('site', 'https://kodaprod.com/');
      this.insta = a('instagram', 'koda.production');
      this.numero = a('numero', '06 25 88 90 88');
      this.mail = a('mail', 'kodaproduction.contact@gmail.com');
      try { this.videos = JSON.parse(a('videos', '[]')); } catch { this.videos = []; }
      try { this.morceaux = JSON.parse(a('musique', '[]')); } catch { this.morceaux = []; }
      const apps = this.morceaux.length ? [...APPS, ['musique', 'Musique']] : APPS;
      const libre = this.hasAttribute('libre');
      const fond = a('fond', '');
      const avatar = a('avatar', '');
      const av = avatar ? `background-image:url('${echappe(avatar)}')` : '';
      const profil = `https://instagram.com/${encodeURIComponent(this.insta)}`;
      const maintenant = new Date();
      const jour = maintenant.toLocaleDateString('fr-FR', { weekday: 'long' });
      const nb = this.videos.length;
      const hote = (() => { try { return new URL(this.site, location.href).host.replace(/^www\./, ''); } catch { return 'kodaprod.com'; } })();
      const r = this.attachShadow({ mode: 'open' });
      r.innerHTML = `<style>${CSS}</style>
      ${this.hasAttribute('centre-insta') ? '<div class="voile"></div>' : ''}
      <div class="scene"><div class="porteur">
      <div class="appareil">
        <span class="cote g" style="top:116px;height:30px"></span>
        <span class="cote g" style="top:168px;height:56px"></span>
        <span class="cote g" style="top:236px;height:56px"></span>
        <span class="cote d" style="top:196px;height:90px"></span>
        <div class="bord"><div class="ecran" style="${fond ? `background-image:url('${echappe(fond)}')` : ''}">${fond ? '<span class="verre"></span>' : '<span class="fond-ios"></span>'}
          <div class="barre"><span class="h">${heure()}</span><span class="icones-etat">${G.signal}<span class="reseau">5G</span><span class="pile"><b class="pct">100</b></span></span></div>
          <div class="ile" aria-live="polite">
            <div class="sonne">${'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.8V3.5a1.5 1.5 0 0 0-3 0v.7A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/></svg>'}<span>Koda</span></div>
            <div class="appel">${G.combine}<span class="chrono">00:00</span><span class="onde">${'<i></i>'.repeat(9)}</span></div>
            <div class="musique"><img alt=""><span class="barres">${'<i></i>'.repeat(5)}</span></div>
            <div class="notif"><span class="ic">${ICONES.instagram}</span><span><b>${echappe(this.insta)}</b><small>${nb} nouvelle${nb > 1 ? 's' : ''} vidéo${nb > 1 ? 's' : ''}</small></span><span class="voir" data-ouvre="instagram">Voir</span></div>
          </div>

          <section class="vue accueil" data-vue="accueil">
            <div class="widgets">
              <div><button class="widget cal" data-ouvre="rdv" aria-label="Prendre rendez-vous en visio avec Koda"><div class="jour">${echappe(jour)}</div><div class="num">${maintenant.getDate()}</div><div class="evt"><b>Visio · 30 min</b><br>Réserver un créneau</div></button><span class="w-lbl">Calendrier</span></div>
              <div><div class="widget photos" style="${this.videos[0]?.poster ? `background-image:url('${echappe(this.videos[0].poster)}')` : ''}"><span>Souvenirs</span></div><span class="w-lbl">Photos</span></div>
            </div>
            <div class="grille">${apps.map(([k, n]) => `<button class="app" data-ouvre="${k}" aria-label="${n}"><span class="ic">${ICONES[k]}</span>${n}</button>`).join('')}</div>
            <div class="bas">
              <div class="recherche">${G.loupe}Rechercher</div>
              <div class="dock">${APPS.map(([k, n]) => `<button data-ouvre="${k}" aria-label="${n}"><span class="ic">${ICONES[k]}</span></button>`).join('')}</div>
            </div>
            <span class="astuce" style="bottom:148px">Touchez Instagram</span>
          </section>

          <section class="vue insta" data-vue="instagram" hidden>
            <div class="tete"><span class="plus">${G.plusFin}</span><b>Reels ${G.chevronD.replace('stroke-width="2.4"', 'stroke-width="2.6" style="transform:rotate(90deg)"')}</b><span class="amis">Ami(e)s</span></div>
            <div class="flux">
              ${this.videos.map((v, i) => `<article class="reel">
                <video muted loop playsinline preload="none" poster="${echappe(v.poster)}" data-i="${i}"></video>
                <span class="etat-lecture">${G.play}</span>
                <button class="muet" aria-label="Activer le son">${G.muet}</button>
                <span class="temps">0:00 / 0:00</span>
                <div class="col">
                  <button class="aime" aria-label="J'aime">${G.coeur}</button>
                  <span>${G.bulle}</span>
                  <span>${G.republier}</span>
                  <a href="${profil}" target="_blank" rel="noopener" aria-label="Partager">${G.avion}</a>
                  <button class="garde" aria-label="Enregistrer">${G.signet}</button>
                  <span>${G.deuxTraits}</span>
                </div>
                <div class="info">
                  <span class="qui"><span class="anneau"><span class="av" style="${av}"></span></span>${echappe(this.insta)}<a class="suivre" href="${profil}" target="_blank" rel="noopener">Suivre</a></span>
                  <h3>${echappe(v.titre)}${v.meta ? ` · ${echappe(v.meta)}` : ''}</h3>
                </div>
                <span class="glisseur" aria-label="Avancer ou reculer dans la vidéo"><span class="piste"><i></i><b></b></span></span>
              </article>`).join('')}
              <article class="reel fin"><div><b>Vous avez tout vu</b><p>Toutes les vidéos de Koda sont sur Instagram.</p><a href="${profil}" target="_blank" rel="noopener">Voir le profil</a></div></article>
            </div>
            <nav class="onglets-ig"><button data-ouvre="accueil" aria-label="Accueil">${G.maison}</button><span class="actif">${G.lecture}</span><span class="point">${G.avion}</span><span>${G.loupe}</span><a class="point" href="${profil}" target="_blank" rel="noopener" aria-label="Profil"><span class="moi" style="${av};display:block"></span></a></nav>
            <span class="astuce" style="bottom:150px">Faites défiler ↑</span>
          </section>

          <section class="vue safari" data-vue="safari" hidden>
            <span class="charge"></span>
            <iframe title="${echappe(hote)}" loading="lazy"></iframe>
            <div class="chrome">
              <div class="url"><span class="aa">AA</span><span class="adr">${G.cadenas}${echappe(hote)}</span><button class="recharge" aria-label="Recharger">${G.recharger}</button></div>
              <div class="outils"><button data-ouvre="accueil" aria-label="Retour">${G.chevronG}</button><span class="eteint">${G.chevronD}</span><a href="${echappe(this.site)}" target="_blank" rel="noopener" aria-label="Ouvrir le site">${G.partage}</a><span>${G.livre}</span><span>${G.onglets}</span></div>
            </div>
          </section>

          <section class="vue contact" data-vue="telephone" hidden>
            <div class="nav"><button data-ouvre="accueil">${G.chevronG}Contacts</button><span>Modifier</span></div>
            <div class="fiche">
              <div class="rond" style="${av}"></div>
              <h2>Koda Production</h2><p class="metier">Erwan Chapuis · photographe et vidéaste</p>
              <div class="actions">
                <a href="sms:${this.numero.replace(/\s/g, '')}">${G.message}message</a>
                <button class="lancer">${G.combine}appeler</button>
                <a href="facetime:${this.numero.replace(/\s/g, '')}">${G.video}FaceTime</a>
                <button data-ouvre="mail">${'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v.3l-9 5.6-9-5.6zM3 9.2V17.5A1.5 1.5 0 0 0 4.5 19h15a1.5 1.5 0 0 0 1.5-1.5V9.2l-9 5.6z"/></svg>'}e-mail</button>
              </div>
              <div class="ligne"><small>mobile</small><span>${echappe(this.numero)}</span></div>
              <div class="ligne"><small>e-mail</small><span>${echappe(this.mail)}</span></div>
            </div>
          </section>

          <section class="vue appel-vue" data-vue="appel" hidden>
            <span class="etat">appel…</span><h2>Koda Production</h2>
            <div class="grille-appel">
              <button class="rb"><span>${G.hp}</span>haut-parleur</button>
              <button class="rb"><span>${G.video}</span>FaceTime</button>
              <button class="rb"><span>${G.micro}</span>silence</button>
              <button class="rb"><span>${G.ajoutP}</span>ajouter</button>
              <button class="rb"><span>${G.clavier}</span>clavier</button>
              <button class="rb"><span>${G.message}</span>message</button>
            </div>
            <button class="raccrocher" data-raccroche aria-label="Raccrocher">${G.combine}</button>
          </section>

          <section class="vue mail-fond" data-vue="mail" hidden>
            <div class="feuille">
              <header><button data-ouvre="accueil">Annuler</button><span></span><button class="envoyer" aria-label="Envoyer">${G.fleche}</button></header>
              <h1>Nouveau message</h1>
              <label>À : <span class="dest">${echappe(this.mail)}</span></label>
              <label>Cc/Cci, De :</label>
              <label>Objet : <input class="objet" value="Un projet photo ou vidéo"></label>
              <textarea placeholder="Bonjour Erwan,"></textarea>
            </div>
          </section>

          <section class="vue musique-vue" data-vue="musique" hidden>
            <span class="m-fond"></span>
            <button class="m-poignee" data-ouvre="accueil" aria-label="Réduire le lecteur"></button>
            <button class="m-retour" data-ouvre="accueil" aria-label="Retour à l'accueil">${G.chevronD.replace('stroke-width="2.4"', 'stroke-width="2.6" style="transform:rotate(90deg)"')}</button>
            <div class="m-centre">
              <div class="m-pochette"><img alt=""></div>
              <ol class="m-liste" hidden>${this.morceaux.map((m, i) => `<li data-i="${i}"><img alt=""><span><b>${echappe(m.titre)}</b><small>${echappe(m.artiste)}</small></span><span class="barres" style="flex:none">${'<i></i>'.repeat(4)}</span></li>`).join('')}</ol>
            </div>
            <div class="m-infos"><div><b class="m-titre"></b><span class="m-artiste"></span></div><button class="m-liste-b" aria-label="À suivre">${G.plus3}</button></div>
            <div class="m-temps" aria-label="Avancer ou reculer dans le morceau"><span class="m-piste"><i></i></span><div class="m-chiffres"><span class="m-t0">0:00</span><span class="m-t1">-0:30</span></div></div>
            <div class="m-cmd"><button class="m-prec" aria-label="Morceau précédent">${G.precedent}</button><button class="m-lire" aria-label="Lecture">${G.lire}</button><button class="m-suiv" aria-label="Morceau suivant">${G.suivant}</button></div>
            <div class="m-bas"><a class="m-apple" target="_blank" rel="noopener">${G.note}Extrait · Apple Music</a><button class="m-fichier" aria-label="À suivre">${G.liste}</button></div>
          </section>

          <span class="maison" data-ouvre="accueil" aria-label="Accueil"></span>
        </div></div>
      </div>
      ${this.hasAttribute('fermable') ? `<button class="fermer" aria-label="Fermer le téléphone"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>` : ''}
      ${libre ? `<div class="zone-reglages"><div class="reglages" role="toolbar" aria-label="Le téléphone">
        <button class="r-moins" aria-label="Réduire">${G.moins}</button>
        <span class="taille">100 %</span>
        <button class="r-plus" aria-label="Agrandir">${G.plusFin}</button>
        <button class="poignee" aria-label="Déplacer le téléphone (double-clic : recentrer)">${G.poignee}</button>
        <button class="r-centre" aria-label="Remettre au centre">${G.recentrer}</button>
      </div></div>` : ''}
      </div></div>`;

      this.r = r;
      this.ecran = r.querySelector('.ecran');
      this.ile = r.querySelector('.ile');
      this.vues = Object.fromEntries([...r.querySelectorAll('.vue')].map((v) => [v.dataset.vue, v]));
      this.vue = 'accueil';
      r.addEventListener('click', (e) => {
        if (e.target.closest('[data-raccroche]')) { e.preventDefault(); this.raccrocher(); return; }
        const cible = e.target.closest('[data-ouvre]');
        if (!cible) return;
        e.preventDefault();
        // le widget Calendrier : la réservation en visio, par-dessus la page (koda-rdv.js, 23-12)
        if (cible.dataset.ouvre === 'rdv') { window.KodaRdv?.ouvrir(); return; }
        this.ouvrir(cible.dataset.ouvre, cible);
      });
      // appeler : l'écran d'appel, l'île en appel, et le vrai numéro composé
      r.querySelector('.lancer').addEventListener('click', () => {
        this._appelEnCours = true;
        this.ouvrir('appel');
        r.querySelector('.appel-vue .etat').textContent = 'appel…';
        setTimeout(() => { if (this._appelEnCours) r.querySelector('.appel-vue .etat').textContent = 'appel en cours'; }, 2200);
        location.href = `tel:${this.numero.replace(/\s/g, '')}`;
      });
      r.querySelectorAll('.rb, .aime, .garde').forEach((b) => b.addEventListener('click', () => b.classList.toggle(b.classList.contains('rb') ? 'actif' : 'on')));
      navigator.getBattery?.().then((bat) => {
        const maj = () => { r.querySelector('.pct').textContent = Math.round(bat.level * 100); };
        maj(); bat.addEventListener('levelchange', maj);
      }).catch(() => {});
      r.querySelector('.recharge').addEventListener('click', () => this.chargerSite(r.querySelector('iframe')));
      // balayer la barre du bas vers le haut : retour à l'accueil, comme iOS
      const barre = r.querySelector('.maison');
      let y0 = null;
      barre.addEventListener('pointerdown', (e) => { y0 = e.clientY; barre.setPointerCapture(e.pointerId); });
      barre.addEventListener('pointerup', (e) => { if (y0 !== null && y0 - e.clientY > 24) this.ouvrir('accueil'); y0 = null; });
      r.querySelector('.envoyer').addEventListener('click', () => {
        const objet = r.querySelector('.objet').value;
        const corps = r.querySelector('textarea').value;
        location.href = `mailto:${this.mail}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`;
      });
      this.horloge = setInterval(() => { r.querySelector('.h').textContent = heure(); }, 15000);
      this.preparerFlux();
      if (this.hasAttribute('indice')) this.preparerIndice();
      this.appareil = r.querySelector('.appareil');
      this.porteur = r.querySelector('.porteur');
      // plus de 3D (Erwan, 22-12-2026) : l'appareil reste à plat, comme posé
      if (libre) this.preparerLibre();
      r.querySelector('.fermer')?.addEventListener('click', (e) => { e.stopPropagation(); this.dispatchEvent(new CustomEvent('fermer', { bubbles: true, composed: true })); });
      if (this.morceaux.length) this.preparerMusique();
      // l'île en musique : la toucher rouvre le lecteur
      this.ile.addEventListener('click', () => { if (this._etatIle === 'musique') this.ouvrir('musique'); });
      // le lecteur se ferme aussi en le glissant vers le bas (Erwan, 22-12-2026)
      const lecteur = this.r.querySelector('.musique-vue');
      let tY0 = null, tDy = 0;
      lecteur.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button,a,input,.m-temps,.m-liste')) return;
        tY0 = e.clientY; tDy = 0; lecteur.classList.add('tire'); lecteur.setPointerCapture?.(e.pointerId);
      });
      lecteur.addEventListener('pointermove', (e) => {
        if (tY0 == null) return;
        tDy = Math.max(0, e.clientY - tY0); lecteur.style.transform = tDy ? `translateY(${tDy}px)` : '';
      });
      const lacher = () => {
        if (tY0 == null) return;
        tY0 = null; lecteur.classList.remove('tire'); lecteur.style.transform = '';
        if (tDy > 90) this.ouvrir('accueil');
      };
      lecteur.addEventListener('pointerup', lacher); lecteur.addEventListener('pointercancel', lacher);
    }

    /* ── La 3D : l'appareil suit la souris, ou le gyroscope du téléphone ── */
    preparer3d() {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this._cible = { rx: 0, ry: 0 }; this._cur = { rx: 0, ry: 0 };
      const borne = (v) => Math.max(-1, Math.min(1, v));
      this._suivre = (e) => {
        if (this._appui || e.pointerType === 'touch') return;
        const b = this.appareil.getBoundingClientRect();
        if (!b.width) return;
        const dx = borne((e.clientX - (b.left + b.width / 2)) / (innerWidth / 2));
        const dy = borne((e.clientY - (b.top + b.height / 2)) / (innerHeight / 2));
        this._cible.ry = dx * 16; this._cible.rx = -dy * 11;
        this.animer3d();
      };
      this._sortir = () => { this._cible.rx = 0; this._cible.ry = 0; this.animer3d(); };
      this._gyro = (e) => {
        if (e.gamma == null || this._appui) return;
        this._cible.ry = borne(e.gamma / 30) * 14;
        this._cible.rx = borne((e.beta - 45) / 30) * -10;
        this.animer3d();
      };
      this._lacher = () => { this._appui = false; };
      addEventListener('pointermove', this._suivre, { passive: true });
      document.documentElement.addEventListener('pointerleave', this._sortir);
      addEventListener('deviceorientation', this._gyro);
      addEventListener('pointerup', this._lacher); addEventListener('pointercancel', this._lacher);
      // pendant qu'on touche l'écran (défiler, glisser), l'appareil ne bouge plus
      this.ecran.addEventListener('pointerdown', () => {
        this._appui = true;
        // iPhone : le gyroscope demande la permission, au premier geste
        const D = window.DeviceOrientationEvent;
        if (D && typeof D.requestPermission === 'function' && !this._gyroDemande) {
          this._gyroDemande = true; D.requestPermission().catch(() => {});
        }
      });
    }

    animer3d() {
      if (this._raf) return;
      const pas = () => {
        const c = this._cur, t = this._cible;
        c.rx += (t.rx - c.rx) * 0.1; c.ry += (t.ry - c.ry) * 0.1;
        const s = this.appareil.style;
        s.setProperty('--rx', c.rx.toFixed(2) + 'deg'); s.setProperty('--ry', c.ry.toFixed(2) + 'deg');
        s.setProperty('--ox', (-c.ry * 1.6).toFixed(1) + 'px'); s.setProperty('--oy', (c.rx * 1.6).toFixed(1) + 'px');
        this.ecran.style.setProperty('--gx', (50 - c.ry * 3.2 + c.rx * 1.2).toFixed(1) + '%');
        if (Math.abs(t.rx - c.rx) + Math.abs(t.ry - c.ry) > 0.02) this._raf = requestAnimationFrame(pas);
        else this._raf = 0;
      };
      this._raf = requestAnimationFrame(pas);
    }

    /* ── Déplacer, agrandir, réduire (attribut libre), comme le juke-box ── */
    preparerLibre() {
      // la taille de départ (attribut echelle), compacte et agréable ; c'est
      // aussi celle que « remettre au centre » retrouve
      const voulu = Math.max(0.6, Math.min(1.7, parseFloat(this.getAttribute('echelle')) || 1));
      // l'appareil fait 674 px de haut : à l'ouverture il prend 62 % de la hauteur
      // de la fenêtre, pas toute la fenêtre (Erwan, 22-12 : « trop gros à l'ouverture »)
      const tient = () => Math.max(0.6, Math.min(voulu, window.innerHeight * 0.62 / 674));
      let depart = tient();
      const pos = this._pos = { x: 0, y: 0, s: depart };
      const p = this.porteur, taille = this.r.querySelector('.taille');
      const appliquer = () => {
        p.style.setProperty('--x', pos.x + 'px'); p.style.setProperty('--y', pos.y + 'px'); p.style.setProperty('--s', pos.s);
        taille.textContent = Math.round(pos.s * 100) + ' %';
      };
      // jamais plus petit que 60 % : en dessous, l'écran ne se lit plus
      this._appliquer = appliquer;
      const echelle = (s) => { pos.s = Math.max(0.6, Math.min(1.7, Math.round(s * 100) / 100)); appliquer(); };
      this.centrer = () => { pos.x = 0; pos.y = 0; pos.s = depart; appliquer(); };
      appliquer();
      window.addEventListener('resize', () => {
        const d = tient(); if (pos.s === depart && pos.x === 0 && pos.y === 0) { depart = d; pos.s = d; appliquer(); } else depart = d;
        // Instagram au centre : il reste au centre si la fenêtre change, tant qu'on ne l'a pas déplacé
        if (this._avantInsta && !this._deplaceInsta) requestAnimationFrame(() => this.centreInsta(true));
      });
      const glisser = (e) => {
        e.preventDefault();
        // la main reprend le téléphone : le ressort s'arrête là où il est
        cancelAnimationFrame(this._rafR); p.classList.remove('ressort'); this._vR = null;
        if (this._avantInsta) this._deplaceInsta = true;
        const x0 = e.clientX - pos.x, y0 = e.clientY - pos.y;
        const cible = e.currentTarget; cible.setPointerCapture(e.pointerId);
        p.classList.add('glisse');
        const bouge = (ev) => { pos.x = ev.clientX - x0; pos.y = ev.clientY - y0; appliquer(); };
        const fin = () => { p.classList.remove('glisse'); cible.removeEventListener('pointermove', bouge); cible.removeEventListener('pointerup', fin); cible.removeEventListener('pointercancel', fin); };
        cible.addEventListener('pointermove', bouge); cible.addEventListener('pointerup', fin); cible.addEventListener('pointercancel', fin);
      };
      const poignee = this.r.querySelector('.poignee');
      poignee.addEventListener('pointerdown', glisser);
      poignee.addEventListener('dblclick', this.centrer);
      // le bord titane aussi se prend à la main
      this.appareil.addEventListener('pointerdown', (e) => { if (!e.target.closest('.ecran')) glisser(e); });
      this.r.querySelector('.r-plus').addEventListener('click', () => echelle(pos.s + 0.1));
      this.r.querySelector('.r-moins').addEventListener('click', () => echelle(pos.s - 0.1));
      this.r.querySelector('.r-centre').addEventListener('click', this.centrer);
      // pincer le pavé tactile (ctrl + molette) ou l'écran à deux doigts
      this.appareil.addEventListener('wheel', (e) => { if (!e.ctrlKey) return; e.preventDefault(); echelle(pos.s * (1 - e.deltaY * 0.01)); }, { passive: false });
      let pince = null;
      const ecart = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
      this.appareil.addEventListener('touchstart', (e) => { if (e.touches.length === 2) pince = { d: ecart(e.touches), s: pos.s }; }, { passive: true });
      this.appareil.addEventListener('touchmove', (e) => { if (pince && e.touches.length === 2) { e.preventDefault(); echelle(pince.s * ecart(e.touches) / pince.d); } }, { passive: false });
      this.appareil.addEventListener('touchend', (e) => { if (e.touches.length < 2) pince = null; });
    }

    /* ── Musique : les extraits du juke-box, dans le téléphone ─────────── */
    preparerMusique() {
      const r = this.r, v = this.vues.musique;
      this.audio = new Audio(); this.audio.preload = 'none';
      this.mi = 0;
      const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
      const plein = v.querySelector('.m-piste i'), t0 = v.querySelector('.m-t0'), t1 = v.querySelector('.m-t1');
      const majTemps = () => {
        const d = this.audio.duration || 30, t = this.audio.currentTime || 0;
        plein.style.width = Math.min(100, t / d * 100) + '%'; t0.textContent = mmss(t); t1.textContent = '-' + mmss(Math.max(0, d - t));
      };
      this.audio.addEventListener('timeupdate', majTemps);
      this.audio.addEventListener('loadedmetadata', majTemps);
      this.audio.addEventListener('ended', () => this.musiqueJouer(this.mi + 1));
      const etat = () => {
        const joue = !this.audio.paused;
        v.classList.toggle('joue', joue); this.ile.classList.toggle('joue', joue);
        const b = v.querySelector('.m-lire'); b.innerHTML = joue ? G.pause : G.lire; b.setAttribute('aria-label', joue ? 'Pause' : 'Lecture');
        // la musique joue : les Reels se taisent, comme sur un vrai iPhone
        if (joue) r.querySelectorAll('.flux video').forEach((x) => { if (!x.muted) { x.muted = true; const m = x.closest('.reel').querySelector('.muet'); m.innerHTML = G.muet; } });
        this.etatIle(this._appelEnCours ? 'appel' : 'auto');
        const m = this.morceaux[this.mi] || {};
        this.dispatchEvent(new CustomEvent('musique', { bubbles: true, composed: true, detail: { joue, titre: m.titre, artiste: m.artiste, pochette: m.pochette } }));
      };
      this.audio.addEventListener('play', etat); this.audio.addEventListener('pause', etat);
      v.querySelector('.m-lire').addEventListener('click', () => this.musiqueBasculer());
      v.querySelector('.m-prec').addEventListener('click', () => { if (this.audio.currentTime > 3) this.audio.currentTime = 0; else this.musiqueJouer(this.mi - 1); });
      v.querySelector('.m-suiv').addEventListener('click', () => this.musiqueJouer(this.mi + 1));
      const liste = v.querySelector('.m-liste'), pochette = v.querySelector('.m-pochette');
      const basculerListe = () => {
        const ouvrir = liste.hidden; liste.hidden = !ouvrir; pochette.style.visibility = ouvrir ? 'hidden' : '';
        v.querySelector('.m-fichier').classList.toggle('on', ouvrir);
      };
      v.querySelector('.m-fichier').addEventListener('click', basculerListe);
      v.querySelector('.m-liste-b').addEventListener('click', basculerListe);
      liste.addEventListener('click', (e) => { const li = e.target.closest('li'); if (li) this.musiqueJouer(+li.dataset.i); });
      // la barre de temps se glisse
      const barre = v.querySelector('.m-temps');
      const viser = (e) => { const b = barre.getBoundingClientRect(); const f = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)); if (this.audio.duration) { this.audio.currentTime = f * this.audio.duration; majTemps(); } };
      barre.addEventListener('pointerdown', (e) => { barre.setPointerCapture(e.pointerId); barre.classList.add('glisse'); viser(e); });
      barre.addEventListener('pointermove', (e) => { if (barre.classList.contains('glisse')) viser(e); });
      barre.addEventListener('pointerup', () => barre.classList.remove('glisse'));
      // les extraits officiels d'Apple : relevés dans le fichier du juke-box
      const src = this.getAttribute('musique-src');
      const pret = src ? fetch(src).then((x) => x.json()).catch(() => ({})) : Promise.resolve({});
      this._musiquePrete = pret.then((ex) => {
        this.morceaux = this.morceaux.map((m) => ({ ...ex[String(m.piste)], ...m })).map((m) => ({ ...m, ...(ex[String(m.piste)] || {}), titre: m.titre, artiste: m.artiste }));
        liste.querySelectorAll('li').forEach((li, i) => { li.querySelector('img').src = this.morceaux[i]?.pochette || ''; });
        this.afficherMorceau();
      });
    }

    afficherMorceau() {
      const v = this.vues.musique, m = this.morceaux[this.mi] || {};
      v.querySelector('.m-pochette img').src = m.pochette || '';
      v.querySelector('.m-fond').style.backgroundImage = m.pochette ? `url('${m.pochette}')` : '';
      v.querySelector('.m-titre').textContent = m.titre || '';
      v.querySelector('.m-artiste').textContent = m.artiste || '';
      const lien = v.querySelector('.m-apple'); if (m.lien) lien.href = m.lien;
      this.ile.querySelector('.musique img').src = m.pochette || '';
      v.querySelectorAll('.m-liste li').forEach((li, i) => li.classList.toggle('on', i === this.mi));
    }

    async musiqueJouer(i) {
      await this._musiquePrete;
      const n = this.morceaux.length; if (!n) return;
      this.mi = ((i % n) + n) % n;
      const m = this.morceaux[this.mi];
      this.afficherMorceau();
      if (!m.preview) return;
      this.audio.src = m.preview;
      this.audio.play().catch(() => {});
    }

    musiqueBasculer() {
      if (!this.audio) return;
      if (!this.audio.src) return this.musiqueJouer(this.mi);
      if (this.audio.paused) this.audio.play().catch(() => {}); else this.audio.pause();
    }

    /** Le juke-box de la pièce : le lecteur s'ouvre et la musique part. */
    musiqueLancer() {
      if (!this.audio) return;
      this.ouvrir('musique');
      if (!this.audio.src) this.musiqueJouer(this.mi);
      else if (this.audio.paused) this.audio.play().catch(() => {});
    }
    musiquePause() { this.audio?.pause(); }

    disconnectedCallback() {
      clearInterval(this.horloge); clearInterval(this.chronoId); clearTimeout(this.indiceId);
      this.obs?.disconnect(); this.vuObs?.disconnect();
      removeEventListener('pointermove', this._suivre); removeEventListener('deviceorientation', this._gyro);
      removeEventListener('pointerup', this._lacher); removeEventListener('pointercancel', this._lacher);
      document.documentElement.removeEventListener('pointerleave', this._sortir);
      this.audio?.pause();
    }

    etatIle(etat) {
      if (etat === 'auto' || etat === 'repos') etat = this.audio && !this.audio.paused && this.vue !== 'musique' ? 'musique' : 'repos';
      this._etatIle = etat;
      const tailles = { repos: [100, 28], sonne: [128, 28], appel: [220, 28], notif: [285, 64], musique: [120, 28] };
      const [l, h] = tailles[etat] || tailles.repos;
      this.ile.style.width = l + 'px'; this.ile.style.height = h + 'px';
      for (const d of this.ile.children) d.classList.toggle('on', d.className.split(' ')[0] === etat);
      if (etat !== 'appel') clearInterval(this.chronoId);
      if (etat === 'appel' && !this._chronoT0) {
        this._chronoT0 = Date.now();
        const c = this.ile.querySelector('.chrono');
        const maj = () => { const s = Math.floor((Date.now() - this._chronoT0) / 1000); c.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
        maj(); this.chronoId = setInterval(maj, 1000);
      }
    }

    chargerSite(f) {
      const c = this.r.querySelector('.safari .charge');
      c.style.transition = 'none'; c.style.width = '0'; c.style.opacity = '1';
      requestAnimationFrame(() => { c.style.transition = ''; c.style.width = '80%'; });
      f.onload = () => { c.style.width = '100%'; setTimeout(() => { c.style.opacity = '0'; }, 350); };
      f.src = this.site;
    }

    raccrocher() {
      this._appelEnCours = false; this._chronoT0 = 0;
      clearInterval(this.chronoId);
      this.ouvrir('telephone');
    }

    ouvrir(nom, depuis) {
      if (!this.vues[nom]) return;
      this.arreterIndice();
      const ancienne = this.vues[this.vue];
      const nouvelle = this.vues[nom];
      if (depuis && depuis.closest('.accueil')) {
        const e = this.ecran.getBoundingClientRect(), b = depuis.getBoundingClientRect();
        nouvelle.style.transformOrigin = `${b.left + b.width / 2 - e.left}px ${b.top + b.height / 2 - e.top}px`;
      } else nouvelle.style.transformOrigin = '50% 50%';
      if (ancienne !== nouvelle) {
        if (nom === 'accueil') ancienne.hidden = true;
        else {
          this.vues.accueil.hidden = false;
          if (ancienne !== this.vues.accueil) ancienne.hidden = true;
        }
      }
      nouvelle.hidden = false;
      this.vue = nom;
      this.ecran.classList.toggle('clair', ['safari', 'mail', 'telephone'].includes(nom));
      this.dispatchEvent(new CustomEvent('vue', { bubbles: true, composed: true, detail: { vue: nom } }));
      if (nom === 'safari') {
        const f = nouvelle.querySelector('iframe');
        if (!f.getAttribute('src')) this.chargerSite(f);
      }
      this.etatIle(this._appelEnCours ? 'appel' : 'repos');
      if (nom === 'instagram') this.entrerInsta();
      else this.videosPause();
      this.centreInsta(nom === 'instagram');
    }

    /* ── Instagram au centre (attribut centre-insta, Erwan 23-12-2026) ──
       « quand le client clique sur Instagram, le téléphone se déplace vers
       l'extrême centre de l'écran, un léger bokeh derrière qui prend tout
       l'écran, et on peut toujours le bouger ». En quittant Instagram, il
       retourne où il était, sauf si le visiteur l'a déplacé entre-temps. */
    centreInsta(on) {
      if (!this.hasAttribute('centre-insta') || !this._pos) return;
      const voile = this.r.querySelector('.voile');
      if (!on) {
        voile.classList.remove('on');
        if (this._avantInsta && !this._deplaceInsta) this.ressortVers(this._avantInsta.x, this._avantInsta.y);
        this._avantInsta = null; this._deplaceInsta = false;
        return;
      }
      voile.classList.add('on');
      const viser = (essai) => {
        const b = this.appareil.getBoundingClientRect();
        // caché (téléphone posé) : on vise dès qu'il est à l'écran
        if (!b.width) { if (essai < 60) requestAnimationFrame(() => viser(essai + 1)); return; }
        if (!this._avantInsta) { this._avantInsta = { x: this._pos.x, y: this._pos.y }; this._deplaceInsta = false; }
        if (this._deplaceInsta) return;
        // le ressort en cours compte : on vise depuis la position affichée
        const dx = innerWidth / 2 - (b.left + b.width / 2), dy = innerHeight / 2 - (b.top + b.height / 2);
        this.ressortVers(this._pos.x + dx, this._pos.y + dy);
      };
      viser(0);
    }

    /* Un ressort doux (1,5 Hz, amorti 0,86 : à peine un rebond), pas une courbe CSS. */
    ressortVers(x, y) {
      const pos = this._pos, p = this.porteur;
      cancelAnimationFrame(this._rafR);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { pos.x = x; pos.y = y; this._appliquer(); return; }
      const w = 2 * Math.PI * 1.5, z = 0.86;
      let vx = this._vR?.x || 0, vy = this._vR?.y || 0, t0 = performance.now();
      p.classList.add('ressort');
      const pas = (t) => {
        const dt = Math.min(0.034, (t - t0) / 1000); t0 = t;
        for (let i = 0; i < 4; i++) {
          const h = dt / 4;
          vx += (-w * w * (pos.x - x) - 2 * z * w * vx) * h; pos.x += vx * h;
          vy += (-w * w * (pos.y - y) - 2 * z * w * vy) * h; pos.y += vy * h;
        }
        this._vR = { x: vx, y: vy };
        if (Math.hypot(pos.x - x, pos.y - y) < 0.25 && Math.hypot(vx, vy) < 4) {
          pos.x = x; pos.y = y; this._vR = null; this._appliquer(); p.classList.remove('ressort'); return;
        }
        this._appliquer();
        this._rafR = requestAnimationFrame(pas);
      };
      this._rafR = requestAnimationFrame(pas);
    }

    /* ── Instagram ─────────────────────────────────────────────────── */
    preparerFlux() {
      const flux = this.r.querySelector('.flux');
      this.obs = new IntersectionObserver((entrees) => {
        for (const en of entrees) {
          const v = en.target;
          if (en.isIntersecting && en.intersectionRatio > 0.6 && this.vue === 'instagram') {
            if (!v.closest('.reel').classList.contains('pause')) this.jouer(v);
          }
          else v.pause();
        }
      }, { root: flux, threshold: [0, 0.6, 1] });
      flux.querySelectorAll('video').forEach((v) => {
        this.obs.observe(v);
        const reel = v.closest('.reel');
        const plein = reel.querySelector('.piste i'), pastille = reel.querySelector('.piste b');
        const temps = reel.querySelector('.temps');
        const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
        const maj = () => {
          if (!v.duration) return;
          const p = v.currentTime / v.duration * 100;
          plein.style.width = p + '%'; pastille.style.left = p + '%';
          temps.textContent = `${mmss(v.currentTime)} / ${mmss(v.duration)}`;
        };
        v.addEventListener('timeupdate', maj);
        // toucher la vidéo : pause / lecture, comme Instagram
        const etat = reel.querySelector('.etat-lecture');
        reel.addEventListener('click', (e) => {
          // le chemin du clic, relevé à l'envoi : le bouton son change son dessin pendant
          // le clic, son icône n'est plus dans la page quand le clic arrive ici, et
          // e.target.closest ne le retrouvait plus → la vidéo se mettait en pause
          // (Erwan, 23-12-2026 : « activer le son ne doit pas mettre pause »)
          if (e.composedPath().some((n) => n === reel ? false : n.matches?.('a,button,.glisseur'))) return;
          if (v.paused) { this.jouer(v); reel.classList.remove('pause'); etat.innerHTML = G.play; }
          else { v.pause(); this._pauseVolontaire = v; reel.classList.add('pause'); etat.innerHTML = G.play; }
        });
        // le son, à part
        const muet = reel.querySelector('.muet');
        muet.addEventListener('click', () => {
          v.muted = !v.muted;
          if (!v.muted) this.audio?.pause();
          // le son d'Instagram s'allume : la page autour coupe sa musique (Erwan, 23-12 : « le juke-box doit s'éteindre »)
          if (!v.muted) this.dispatchEvent(new CustomEvent('son-insta', { bubbles: true, composed: true }));
          muet.innerHTML = v.muted ? G.muet : G.sonOn;
          muet.setAttribute('aria-label', v.muted ? 'Activer le son' : 'Couper le son');
          if (v.paused) { this.jouer(v); reel.classList.remove('pause'); }
        });
        // glisser sur la barre : avancer, reculer
        const glisseur = reel.querySelector('.glisseur');
        const viser = (e) => {
          const b = glisseur.getBoundingClientRect();
          const f = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width));
          if (v.duration) { v.currentTime = f * v.duration; maj(); }
        };
        glisseur.addEventListener('pointerdown', (e) => {
          e.stopPropagation(); glisseur.setPointerCapture(e.pointerId);
          reel.classList.add('glisse'); this._repriseApres = !v.paused; v.pause(); viser(e);
        });
        glisseur.addEventListener('pointermove', (e) => { if (reel.classList.contains('glisse')) viser(e); });
        const fin = () => {
          if (!reel.classList.contains('glisse')) return;
          reel.classList.remove('glisse');
          if (this._repriseApres) this.jouer(v);
        };
        glisseur.addEventListener('pointerup', fin); glisseur.addEventListener('pointercancel', fin);
      });
    }

    async jouer(v) {
      const src = this.videos[+v.dataset.i]?.src;
      if (!src) return;
      if (!v.dataset.charge) {
        v.dataset.charge = '1';
        if (v.canPlayType('application/vnd.apple.mpegurl')) v.src = src;
        else {
          const Hls = await chargerHls();
          if (Hls && Hls.isSupported()) {
            const h = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 12 });
            h.loadSource(src); h.attachMedia(v);
          } else v.src = src;
        }
      }
      v.play().catch(() => {});
    }

    videosPause() { this.r.querySelectorAll('.flux video').forEach((v) => v.pause()); }

    entrerInsta() {
      const flux = this.r.querySelector('.flux');
      const i = Math.round(flux.scrollTop / Math.max(1, flux.clientHeight));
      const v = flux.querySelectorAll('video')[i];
      if (v) this.jouer(v);
      if (this._fluxMontre) return;
      this._fluxMontre = true;
      const astuce = this.vues.instagram.querySelector('.astuce');
      setTimeout(() => {
        if (this.vue !== 'instagram' || flux.scrollTop > 4) return;
        astuce.classList.add('on');
        flux.style.scrollSnapType = 'none';
        flux.scrollTo({ top: flux.clientHeight * 0.42, behavior: 'smooth' });
        setTimeout(() => {
          flux.scrollTo({ top: 0, behavior: 'smooth' });
          setTimeout(() => { flux.style.scrollSnapType = ''; astuce.classList.remove('on'); }, 900);
        }, 850);
      }, 1400);
    }

    /* ── L'invitation ──────────────────────────────────────────────── */
    preparerIndice() {
      this.vuObs = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !this._indiceFait) { this._indiceFait = true; this.indiceId = setTimeout(() => this.lancerIndice(), 900); }
      }, { threshold: 0.5 });
      this.vuObs.observe(this);
    }

    lancerIndice() {
      if (this.vue !== 'accueil' || this._touche) return;
      this.etatIle('sonne');
      setTimeout(() => { if (this.vue === 'accueil' && !this._touche) this.etatIle('notif'); }, 900);
      // plus de doigt qui touche Instagram (Erwan, 22-12-2026)
      this.r.querySelector('.accueil .astuce').classList.add('on');
    }

    arreterIndice() {
      if (this._touche) return;
      this._touche = true;
      clearTimeout(this.indiceId);
      this.r.querySelector('.accueil .astuce')?.classList.remove('on');
      if (!this._appelEnCours) this.etatIle('repos');
    }
  }

  customElements.define('telephone-koda', TelephoneKoda);
})();
