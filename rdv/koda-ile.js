/* L'île de rendez-vous de Koda. FICHIER FABRIQUÉ par outils/rendez-vous/porte-ile.py depuis l'essai validé : ne pas modifier ici.
   Chargé par koda-rdv.js seulement si window.KODA_RDV_API est rempli. */
window.KodaIle=({API,t,google})=>{
const BC=true,MODE='BC';let J=[],rate=false;
const M=()=>({fr:{parle:'On se parle ?',des:'Dès',jour:'Choisissez un jour',ok:'RÉSERVÉ'},en:{parle:'Shall we talk?',des:'From',jour:'Pick a day',ok:'BOOKED'},de:{parle:'Sprechen wir?',des:'Ab',jour:'Tag wählen',ok:'GEBUCHT'},it:{parle:'Ne parliamo?',des:'Da',jour:'Scegli un giorno',ok:'PRENOTATO'},es:{parle:'¿Hablamos?',des:'Desde',jour:'Elige un día',ok:'RESERVADO'}})[t().loc.slice(0,2)];
const R='linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1.004 83.8%,1)',DX='cubic-bezier(.2,.8,.2,1)';
const css=`
.ir{--w:min(340px,calc(100vw - 32px));font-size:16px;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;color:#fff;line-height:1.35;text-align:left;letter-spacing:0}
.ir{will-change:transform}.ir *{box-sizing:border-box}.ir p,.ir h3{margin:0}.ir button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer}.ir button:disabled{cursor:default}.ir button:focus-visible{outline:2px solid #5b8cff;outline-offset:2px}
.ir img{max-width:none;width:auto;image-rendering:pixelated;pointer-events:none;display:block}
.ir svg{width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ir.page{position:relative;width:var(--w);height:68px;z-index:30}
.ir.flot{position:fixed;right:20px;bottom:20px;width:var(--w);height:64px;z-index:9000;pointer-events:none}.ir.flot>*{pointer-events:auto}.ir.flot>.goo,.ir.flot>.perche{pointer-events:none}
.ir.centre{position:fixed;left:calc(50% - var(--w)/2);top:max(150px,calc(50vh - 200px));width:var(--w);height:64px;z-index:9000}
.ir .goo{position:absolute;inset:0}
/* le filtre liquide coûte cher : seulement le temps où la goutte se sépare */
.ir .goo.goutte{filter:url(#ir-goo)}.ir .goo .deux{visibility:hidden}.ir .goo.deuxieme .deux{visibility:visible}
.ir .goo i{box-shadow:0 0 0 1px #ffffff24,0 18px 34px -6px #000a}.ir .goo.goutte i{box-shadow:none}
.ir .goo i{position:absolute;background:#0c0c0f;height:64px;border-radius:32px}
.ir .goo i,.ir .perche,.ir .repos{transition:width .8s ${R},height .8s ${R},border-radius .6s ${DX},left .8s ${R},right .8s ${R},scale .8s ${R}}
.ir .perche{position:absolute;height:64px;pointer-events:none;z-index:3}
/* assis pile sur le bord (87 px = ses hanches dans le dessin), taille d'origine : pixels nets.
   Fermée : aligné sur le début du texte. Ouverte : dans l'axe de la page du calendrier. Rond : centré. */
.ir .perche .k{position:absolute;width:64px;height:110px;top:-87px;left:48px;transform-origin:50% 79%;transition:left .8s ${R};background:url(/rdv/koda-regard.png) -64px -110px/448px 440px;image-rendering:pixelated}.ir.ouverte .perche .k{left:79px}.ir.compact .perche .k{left:-6px}
/* flottante à droite : assis torse vers la gauche, tourné vers la page ; ouverte : au-dessus des heures */
.ir.flot .perche .k{left:auto;right:48px;scale:-1 1;transition:right .8s ${R}}.ir.flot.ouverte .perche .k{left:auto;right:40px}.ir.flot.compact .perche .k{left:auto;right:-6px}
.ir .repos{position:absolute;height:64px;display:flex;align-items:center;overflow:hidden;border-radius:32px;z-index:2;white-space:nowrap}
.ir .repos .tk,.ir .repos .mini{margin:0 12px 0 8px}.ir .repos p{flex:1;min-width:0;text-align:left;transition:opacity .25s}.ir b{font-weight:600}.ir .repos b,.ir .fait b{display:block;font-size:15px}.ir small{display:block;font-size:13px;color:#a1a1aa}
.ir .repos .go{width:44px;height:44px;border-radius:50%;background:#2E6BFF;display:grid;place-items:center;flex:none;margin:0 10px}
.ir .rond48{width:48px}.ir.compact .repos p{opacity:0}
.ir .tk{width:48px;height:48px;border-radius:50%;background:#2E6BFF;overflow:hidden;position:relative;flex:none}.ir .tk img{position:absolute;height:128px;left:50%;top:-13px;translate:-50% 0}
.ir .mini{width:46px;height:46px;border-radius:50%;background:#fff;color:#111;overflow:hidden;flex:none;text-align:center;font-size:21px;font-weight:700;letter-spacing:-.05em;line-height:31px;margin-left:9px!important}.ir .mini::before{content:'';display:block;height:13px;background:#ff3b52}
.ir .pan{outline:0;position:absolute;width:var(--w);height:404px;padding:22px 20px 20px;display:flex;flex-direction:column;visibility:hidden;opacity:0;pointer-events:none;z-index:2}.ir .pan.la{visibility:visible;opacity:1;pointer-events:auto}
/* noms propres à l'île : kodaprod.space a déjà ses .ir-tete et .ir-pied */.ir .ir-tete{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600;height:48px;flex:none}.ir .ir-tete .ti{flex:1}.ir .x{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;margin-right:4px}.ir .x:hover{background:#ffffff1a}
.ir .roues{position:relative;display:grid;grid-template-columns:1.45fr 1fr;height:230px;margin-top:8px}
.ir .roues::before{content:'';position:absolute;left:0;right:0;top:93px;height:44px;border-radius:22px;background:#ffffff17}.ir.BC .roues{grid-template-columns:1fr 92px;gap:14px}.ir.BC .roues::before{left:auto;width:92px}
.ir .roue{height:230px;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;padding:93px 0;position:relative;perspective:500px;overscroll-behavior:contain;-webkit-mask:linear-gradient(#0000,#000 32%,#000 68%,#0000);mask:linear-gradient(#0000,#000 32%,#000 68%,#0000)}.ir .roue::-webkit-scrollbar{display:none}
.ir .roue button{display:block;width:100%;height:44px;scroll-snap-align:center;font-size:20px;font-weight:500;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:center}
.ir .ir-pied{display:flex;align-items:center;gap:12px;margin-top:auto}.ir .ir-pied p{flex:1}.ir .ir-pied b{display:block;font-size:15px}
.ir .ir-pied .lancer{width:52px;height:52px;border-radius:50%;background:#fff;color:#09090b;display:grid;place-items:center;transition:scale .5s ${R}}.ir .lancer:hover{scale:1.08}
.ir form{display:grid;gap:8px;margin-top:14px}.ir h3{font-size:21px;font-weight:600;letter-spacing:-.02em;margin-bottom:8px!important}.ir input{width:100%;height:50px;border:0;border-radius:25px;background:#ffffff14;color:#fff;font:500 16px Inter,sans-serif;padding:0 20px;outline:0}.ir input:focus{box-shadow:inset 0 0 0 2px #3b82f6}
.ir .visio{position:absolute;inset:0;border-radius:44px;overflow:hidden;background:linear-gradient(180deg,#3d6fe8,#16307c);opacity:0;pointer-events:none}.ir .visio img{position:absolute;height:400px;left:50%;bottom:-110px;margin-left:-116px}.ir .visio p{position:absolute;left:0;right:0;top:24px;text-align:center;font-size:15px;font-weight:600}.ir .visio small{font-weight:400;color:#ffffffc4}
.ir .fait{position:absolute;width:var(--w);height:64px;display:flex;align-items:center;opacity:0;pointer-events:none;z-index:2}.ir .fait p{flex:1;margin-left:12px}.ir .fait .tk{margin-left:8px}.ir .fait .c{width:64px;height:64px;display:grid;place-items:center;color:#34d399}.ir .fait .c svg{width:28px;height:28px;stroke-width:2.6;stroke-dasharray:30;stroke-dashoffset:30}
.ir .bloc{position:relative;height:226px;perspective:1000px;touch-action:pan-y}
/* ARRONDIS : intérieur = extérieur - écart. Île ouverte 44, marge 20 : page et billet 24. Île fermée 32, écart 9 : pastille ronde 46. Tout ce qui se touche : rond ou pilule. */
.ir .feuille{position:absolute;inset:0;border-radius:24px;background:linear-gradient(#fff,#f2f1ee);color:#111;overflow:hidden;transform-origin:50% 0;box-shadow:0 14px 24px -16px #000;text-align:center}
.ir .feuille.sous{background:#bdbcb8;transform:translateY(6px) scaleX(.95);box-shadow:none}
.ir .feuille .j{height:44px;background:#ff3b52;color:#fff;font-size:15px;font-weight:600;display:grid;place-items:center;text-transform:capitalize}.ir .feuille .n{font-size:112px;font-weight:700;letter-spacing:-.075em;line-height:1;margin-top:3px;padding-right:.07em;font-variant-numeric:tabular-nums}.ir .feuille .m{font-size:14px;color:#6b6a6e;margin-top:-4px}
.ir .fl{position:absolute;bottom:6px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#111!important;z-index:2}.ir .fl:hover:not(:disabled){background:#0000000f}.ir .fl:disabled{opacity:.2}
.ir .vm{position:absolute;left:48px;right:48px;bottom:6px;height:44px;border-radius:22px;color:#1d5bf0!important;font-size:13px!important;font-weight:600!important;z-index:2;white-space:nowrap}.ir .vm:hover{background:#2e6bff14}
.ir .cal .cm{display:flex;align-items:center;height:44px}.ir .cal .cm b{flex:1;text-align:center;font-size:17px;text-transform:capitalize}.ir .cal .cm button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center}.ir .cal .cm button:hover:not(:disabled){background:#ffffff1a}.ir .cal .cm button:disabled{opacity:.25}
.ir .cal .gr{display:grid;grid-template-columns:repeat(7,1fr);justify-items:center}.ir .cal .gr i{font-style:normal;font-size:12px;color:#8b8b94;height:22px}.ir .cal .gr button{width:40px;height:42px;border-radius:21px;font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}.ir .cal .gr button:disabled{color:#55555e;font-weight:400}.ir .cal .gr button:not(:disabled){background:#ffffff12;width:38px;height:38px;margin:2px 0}.ir .cal .gr button:not(:disabled):hover{background:#ffffff2b}.ir .cal .gr button[aria-current]{background:#ff3b52!important}
.ir .billet{z-index:6;pointer-events:none}.ir .tranche{position:absolute;inset:auto 0 0;height:60px;background:#111;color:#fff;border-top:2px dashed #ffffff59;display:flex;align-items:center;padding-left:16px;font-size:25px;font-weight:700;letter-spacing:-.03em}
.ir .tampon{position:absolute;right:10px;bottom:13px;border:2.5px solid #6d99ff;color:#6d99ff;border-radius:8px;font-size:14px;font-weight:700;padding:3px 7px;opacity:0;rotate:-10deg}
@keyframes ir-t{to{rotate:360deg}}.ir .tourne{width:20px;height:20px;border-radius:50%;border:2.5px solid #0003;border-top-color:#09090b;animation:ir-t .8s linear infinite}
.ir .conf{position:absolute;width:8px;height:8px;left:50%;top:45%;z-index:7;pointer-events:none}
@media(prefers-reduced-motion:reduce){.ir *{transition-duration:.01s!important}}`;
const I=p=>`<svg viewBox="0 0 24 24"><path d="${p}"/></svg>`,G=I('m15 18-6-6 6-6'),D=I('m9 18 6-6-6-6'),X=I('M18 6 6 18M6 6l12 12'),V=I('M5 12h14m-6-6 6 6-6 6'),K=I('m5 12.5 4.5 4.5L19 7.5');
const src=n=>`/assets/iso/habbo/hb_or_${n}.png`,koda=n=>`<img alt="" src="${src(n)}">`,dors=ms=>new Promise(r=>setTimeout(r,ms));
const dit=(d,o)=>d.toLocaleDateString(t().loc,o),court=(j,h)=>dit(j.d,{weekday:'short',day:'numeric',month:'short'})+' · '+h;
let instance=null,instances=[];
/* Koda quitte la pièce, saute sur l'île, puis rentre : un seul Koda à l'écran. */
const piece=sorti=>{const d={sorti};dispatchEvent(new CustomEvent('koda-rdv',{detail:d}));return d.place};
let vol=null;for(const u of [src('marche_2_1'),src('marche_4_1'),'/rdv/koda-regard.png'])new Image().src=u;
const vole=(de,vers,fin)=>{if(vol){const r=vol.getBoundingClientRect();de={x:r.left,y:r.top,h:r.height};vol.remove()}const k=vol=new Image();k.src=src(vers.x>=de.x?'marche_2_1':'marche_4_1');k.className='ir-vol';k.style.cssText='position:fixed;left:0;top:0;width:64px;height:110px;max-width:none;image-rendering:pixelated;pointer-events:none;z-index:9500;transform-origin:0 0';document.body.append(k);
 const N=24,haut=Math.min(de.y,vers.y)-90,f=[];for(let n=0;n<=N;n++){const t=n/N,h=de.h+(vers.h-de.h)*t,x=de.x+(vers.x-de.x)*t,c=2*haut-(de.y+vers.y)/2,y=(1-t)*(1-t)*de.y+2*t*(1-t)*c+t*t*vers.y;f.push({transform:`translate(${x}px,${y}px) scale(${h/110})`})}
 k.animate(f,{duration:matchMedia('(prefers-reduced-motion:reduce)').matches?1:680,easing:'cubic-bezier(.35,.1,.65,.9)',fill:'forwards'}).onfinish=()=>{if(vol!==k)return;vol=null;fin();k.remove()}};
/* Son regard : les yeux partent d'abord, la tête suit cran par cran. Planche koda-regard.png : lignes = têtes (1 profil droit … 4 trois quarts gauche), colonnes = pupilles. */
const regard=(k,vivant,sens)=>{let tete=2,but=2,ox=1,oy=0,cible=null,vu=0,prevu=0,pas=0,ferme=false;
 const peins=()=>{k.style.backgroundPosition=`${-64*(ferme?6:ox+3*oy)}px ${-110*(tete-1)}px`};
 const tourne=()=>{pas=0;if(tete===but)return;tete+=Math.sign(but-tete);peins();if(tete!==but)pas=setTimeout(tourne,75);else vise()};
 const vise=()=>{prevu=0;if(!vivant()){fin();return}if(!cible){but=2;ox=1;oy=0}else{const r=k.getBoundingClientRect(),dx=(cible.x-r.left-32)*sens,dy=cible.y-r.top-42,t=dx/(70+Math.abs(dy)*.55),m=.1;
   // il faut dépasser nettement la limite pour changer de tête : elle ne tremble jamais entre deux
   const lim=[1.55,.4,-.55];but=t>lim[0]+(but===1?-m:m)?1:t>lim[1]+(but<=2?-m:m)?2:t>lim[2]+(but<=3?-m:m)?3:4;
   oy=dy<-24-Math.abs(dx)*.12?1:0;ox=but<tete?2:but>tete?0:tete===2?(t<.75?0:1):tete===3?(t<-.25?0:t>.12?2:1):tete===4?(t>-.85?2:1):1}
  peins();if(but!==tete&&!pas)pas=setTimeout(tourne,90)};
 const bouge=e=>{cible={x:e.clientX,y:e.clientY};vu=performance.now();prevu||=requestAnimationFrame(vise)};
 const vie=setInterval(()=>{if(!vivant()){fin();return}if(document.hidden)return;if(cible&&performance.now()-vu>4500){cible=null;vise()}if(Math.random()<.4){ferme=true;peins();setTimeout(()=>{ferme=false;peins()},130)}},1400);
 const fin=()=>{clearInterval(vie);removeEventListener('pointermove',bouge);removeEventListener('pointerdown',bouge)};
 addEventListener('pointermove',bouge,{passive:true});addEventListener('pointerdown',bouge,{passive:true})};
function ile(hote,pose){
 const droite=pose==='flot',cote=droite?'right':'left',vert=droite?'bottom':'top';
 let i=0,h=J[0]?.h[0],etat='repos',veut=false,compact=false;
 const icone=()=>BC?`<span class="mini">${(J[i]?.d??new Date()).getDate()}</span>`:`<span class="tk">${koda('debout_3_0')}</span>`;
 hote.className=`ir ${pose} ${MODE}`;
 hote.innerHTML=`<div class="goo"><i class="un"></i><i class="deux"></i></div>${BC?`<div class="perche"><div class="k"></div></div>`:''}
  <button type="button" class="repos" data-a="ouvre" aria-label="${t().aria}">${icone()}<p><b>${M().parle}</b><small>${J[0]?M().des+' '+court(J[0],h):t().attente}</small></p><span class="go">${D}</span></button>
  <div class="pan" tabindex="-1" role="dialog" aria-label="${t().titre}"><div class="ir-tete">${BC?'':`<span class="tk">${koda('debout_3_0')}</span>`}<span class="ti">${t().titre}</span><button type="button" class="x" data-a="ferme" aria-label="${t().fermer}">${X}</button></div><div class="corps"></div><div class="ir-pied"></div>${BC?'':`<div class="visio">${koda('debout_3_0')}<p>Koda<small>Visio dans un instant</small></p></div>`}</div>
  <div class="fait"></div>`;
 const q=c=>hote.querySelector(c),un=q('.un'),deux=q('.deux'),pan=q('.pan'),rep=q('.repos'),per=q('.perche'),kp=per?.firstElementChild;
 for(const e of [un,deux,pan,rep,per,q('.fait')])if(e){e.style[cote]=0;e.style[vert]=0}
 const W=()=>hote.offsetWidth;
 const pousse=H=>{if(hote.offsetHeight===H)return;const v=[];for(let e=hote;e&&e!==document.body;e=e.parentElement)for(let n=e.nextElementSibling;n;n=n.nextElementSibling)v.push([n,n.getBoundingClientRect().top]);
  for(const [n] of v){n._ir?.cancel();n._ir=null}hote.style.height=H+'px';const t=v.map(([n])=>n.getBoundingClientRect().top);
  v.forEach(([n,a],o)=>{const d=a-t[o];if(Math.abs(d)>1&&Math.min(a,t[o])<innerHeight+100)n._ir=n.animate([{translate:`0 ${d}px`},{translate:'0 0'}],{duration:620,easing:DX})})};
 const forme=(w,H,r,off=0)=>{for(const e of [un,per])if(e){e.style.width=w+'px';e.style.height=H+'px';e.style[cote]=off+'px'}un.style.borderRadius=r+'px';if(pose==='page')pousse(H<100?68:H)};
 const pilule=()=>{hote.classList.remove('ouverte');const w=compact?64:Math.min(300,W());forme(w,64,32);rep.style.width=w+'px';hote.classList.toggle('compact',compact);deux.style.width='64px';deux.style.scale='.5';deux.style[cote]=(w-64)/2+'px'};
 const saute=()=>kp?.animate([{transform:'none'},{transform:'scale(1.12,.86)',offset:.2},{transform:'translateY(-18px) scale(.94,1.08)',offset:.5},{transform:'scale(1.1,.9)',offset:.82},{transform:'none'}],{duration:520});
 const pied=()=>{const deja=q('.ir-pied b');if(deja&&q('.ir-pied').dataset.e===etat){deja.textContent=court(J[i],h);return}q('.ir-pied').dataset.e=etat;q('.ir-pied').innerHTML=`<p><b>${court(J[i],h)}</b><small>30 min · Google Meet</small></p><button type="button" class="lancer" data-a="suite" aria-label="${etat==='form'?t().reserver:t().continuer}">${etat==='form'?K:V}</button>`};
 const courbe=r=>{const m=r.scrollTop/44;[...r.children].forEach((b,n)=>{const d=n-m,a=Math.min(1,Math.abs(d)/3);b.style.transform=`rotateX(${-d*21}deg) scale(${1-a*.12})`;b.style.opacity=1-a*.78})};
 const mil=r=>Math.max(0,Math.min(r.children.length-1,Math.round(r.scrollTop/44)));
 const rHeures=()=>{const r=q('.rh');r.innerHTML=J[i].h.map(x=>`<button type="button">${x}</button>`).join('');const n=Math.max(0,J[i].h.indexOf(h));h=J[i].h[n];r.scrollTop=n*44;courbe(r)};
 const feuille=()=>`<div class="j">${dit(J[i].d,{weekday:'long'})}</div><div class="n">${J[i].d.getDate()}</div><div class="m">${dit(J[i].d,{month:'long'})}</div>`;
 const fleches=()=>{q('.fl.g').disabled=!i;q('.fl.d').disabled=i===J.length-1};
 const va=n=>{if(n<0||n>=J.length||n===i)return;const av=n>i,u=q('.feuille.une'),v=u.cloneNode(true),s=i%2?1:-1;v.classList.remove('une');v.style.zIndex=5;v.style.pointerEvents='none';i=n;
  if(av){u.innerHTML=feuille();u.after(v);v.animate([{transform:'none'},{transform:'rotateX(38deg) translateY(-4px)',offset:.26,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:`translate3d(${s*50}px,130px,150px) rotateZ(${s*15}deg)`,offset:.6,opacity:1},{transform:`translate3d(${s*120}px,560px,200px) rotateZ(${s*50}deg)`,opacity:0}],{duration:900}).onfinish=()=>v.remove()}
  else{v.innerHTML=feuille();u.after(v);v.animate([{transform:`translate3d(${-s*110}px,460px,200px) rotateZ(${-s*48}deg)`,opacity:0},{transform:'rotateX(28deg) translateY(-6px)',offset:.72,opacity:1},{transform:'none'}],{duration:680,easing:DX}).onfinish=()=>{const x=q('.feuille.une');if(x)x.innerHTML=feuille();v.remove()}}
  saute();rHeures();pied();fleches()};
 /* le mois : on touche un jour, les pages s'arrachent en rafale jusqu'à lui */
 let mo=null;const cle=d=>d.getFullYear()*12+d.getMonth();
 const mois=(sens=0)=>{etat='mois';q('.ir-tete .ti').textContent=M().jour;q('.ir-pied').style.display='none';const a=mo.getFullYear(),m=mo.getMonth(),vide=(new Date(a,m,1).getDay()+6)%7,nb=new Date(a,m+1,0).getDate(),ou=new Map(J.map((j,n)=>[j.d.toDateString(),n]));
  q('.corps').innerHTML=`<div class="cal"><div class="cm"><button type="button" data-a="mg" aria-label="${t().moisAvant}" ${cle(mo)<=cle(J[0].d)?'disabled':''}>${G}</button><b>${dit(mo,{month:'long',year:'numeric'})}</b><button type="button" data-a="md" aria-label="${t().moisApres}" ${cle(mo)>=cle(J.at(-1).d)?'disabled':''}>${D}</button></div><div class="gr">${[...Array(7)].map((_,n)=>dit(new Date(2027,0,4+n),{weekday:'narrow'})).map(x=>`<i>${x}</i>`).join('')}${'<span></span>'.repeat(vide)}${Array.from({length:nb},(_,n)=>{const d=new Date(a,m,n+1),k=ou.get(d.toDateString());return `<button type="button" ${k===undefined?'disabled':`data-j="${k}"`} ${k===i?'aria-current="date"':''} aria-label="${dit(d,{weekday:'long',day:'numeric',month:'long'})}">${n+1}</button>`}).join('')}</div></div>`;
  if(sens)q('.gr').animate([{opacity:0,transform:`translateX(${sens*40}px)`},{opacity:1,transform:'none'}],{duration:320,easing:DX});
  else q('.gr').querySelectorAll('button').forEach((b,n)=>b.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'none'}],{duration:380,delay:n*9,easing:R,fill:'backwards'}))};
 const retour=()=>{etat='choix';q('.ir-tete .ti').textContent=t().titre;q('.ir-pied').style.display='';choix()};
 const file=n=>{const de=i,sens=n>de?1:-1;if(n===de){retour();return}
  // au plus 7 pages : les jours intermédiaires, puis le bon
  const pas=Math.max(1,Math.ceil(Math.abs(n-de)/7)),suite=[];for(let k=de;sens>0?k<n:k>n;k+=sens*pas)suite.push(k);i=n;retour();const u=q('.feuille.une'),bloc=q('.bloc');
  suite.forEach((k,o)=>{const v=u.cloneNode(true),s=o%2?1:-1;v.classList.remove('une');i=k;v.innerHTML=feuille();v.style.zIndex=20-o;v.style.pointerEvents='none';bloc.append(v);
   v.animate([{transform:'none'},{transform:'rotateX(38deg) translateY(-4px)',offset:.24,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:`translate3d(${s*(40+o*9)}px,${sens*130}px,150px) rotateZ(${s*15}deg)`,offset:.58,opacity:1},{transform:`translate3d(${s*(110+o*14)}px,${sens>0?540:-420}px,200px) rotateZ(${s*(45+o*8)}deg)`,opacity:0}],{duration:820,delay:180+o*105,fill:'backwards'}).onfinish=()=>v.remove()});i=n;
  if(kp){for(let k=0;k<Math.min(3,suite.length);k++)setTimeout(saute,250+k*330)}};
 let parti=false;const perchoir=()=>{const b=hote.getBoundingClientRect();return{x:b.left+79,y:b.top-87,h:110}};
 const arrive=()=>{if(!kp||pose!=='centre')return;kp.style.visibility='hidden';const de=piece(true);if(!de){kp.style.visibility='';return}parti=true;
  vole(de,perchoir(),()=>{if(!hote.isConnected)return;kp.style.visibility='';kp.animate([{transform:'scale(1.25,.7)'},{transform:'scale(.94,1.1)',offset:.45},{transform:'none'}],{duration:380,easing:'ease-out'});hote.animate([{translate:'0 0'},{translate:'0 9px'},{translate:'0 -3px'},{translate:'0 0'}],{duration:420,easing:'ease-out'})})};
 const rentre=()=>{if(!parti)return;parti=false;const v=piece(undefined);kp.style.visibility='hidden';if(!v){piece(false);return}vole(perchoir(),v,()=>piece(false))};
 let tr;const regarde=()=>{const k=q('.ir-tete img');if(!k)return;k.src=src('debout_4_0');clearTimeout(tr);tr=setTimeout(()=>k.src=src('debout_3_0'),500)};
 const choix=()=>{q('.corps').innerHTML=`<div class="roues">${BC?`<div class="bloc"><div class="feuille sous"></div><div class="feuille une">${feuille()}</div><button type="button" class="fl g" style="left:4px" data-a="g" aria-label="${t().jourAvant}">${G}</button><button type="button" class="fl d" style="right:4px" data-a="d" aria-label="${t().jourApres}">${D}</button><button type="button" class="vm" data-a="mois">${t().mois}</button></div>`:`<div class="roue rj" aria-label="Jour">${J.map(j=>`<button type="button">${dit(j.d,{weekday:'short',day:'numeric',month:'short'})}</button>`).join('')}</div>`}<div class="roue rh" aria-label="Heure"></div></div>`;
  rHeures();const rh=q('.rh'),rj=q('.rj');rh.onscroll=()=>{courbe(rh);const x=J[i].h[mil(rh)];if(x!==h){h=x;pied()}};
  if(rj){rj.scrollTop=i*44;courbe(rj);rj.onscroll=()=>{courbe(rj);const n=mil(rj);if(n!==i){i=n;rHeures();pied();regarde()}}}else{fleches();let gx=null;const b=q('.bloc');b.onpointerdown=e=>gx=e.clientX;b.onpointerup=e=>{if(gx!==null&&Math.abs(e.clientX-gx)>35)va(i+(e.clientX<gx?1:-1));gx=null}}
  [rj,rh].forEach(r=>r&&(r.onclick=e=>{const b=e.target.closest('button');if(b)r.scrollTo({top:[...r.children].indexOf(b)*44,behavior:'smooth'})}));pied()};
 const ouvre=()=>{if(etat!=='repos')return;if(!J.length){if(rate)google();else veut=true;return}etat='choix';hote.style.visibility='';rep.style.visibility='hidden';forme(W(),404,44);deux.style.scale='.3';pan.classList.add('la');choix();if(kp){hote.classList.remove('compact');hote.classList.add('ouverte');if(pose==='centre')arrive();else saute()}
  pan.animate([{opacity:0,transform:`scale(.86) translateY(${droite?20:-20}px)`},{opacity:1,transform:'none'}],{duration:520,delay:110,easing:DX,fill:'backwards'});
  q('.rj')?.animate([{translate:'0 130px'},{translate:'0 0'}],{duration:900,delay:120,easing:DX,fill:'backwards'});q('.rh').animate([{translate:'0 -130px'},{translate:'0 0'}],{duration:900,delay:120,easing:DX,fill:'backwards'});
  q('.feuille.une')?.animate([{transform:'rotateX(-80deg)'},{transform:'none'}],{duration:900,delay:200,easing:R,fill:'backwards'});pan.focus({preventScroll:true});if(pose==='page')setTimeout(()=>{const y=hote.getBoundingClientRect().top+404+24-innerHeight;if(y>0)scrollBy({top:y,behavior:'smooth'})},60)};
 const ferme=()=>{veut=false;if(etat==='repos'||etat==='fin'||etat==='envoi')return;if(etat==='mois'){q('.ir-tete .ti').textContent=t().titre;q('.ir-pied').style.display=''}etat='repos';pan.classList.remove('la');if(pose!=='centre'){const x=W()-(compact?64:Math.min(300,W())),c=droite?`340px 0 0 ${x}px`:`0 ${x}px 340px 0`;pan.animate([{visibility:'visible',opacity:1},{visibility:'visible',opacity:0}],{duration:110});pan.animate([{clipPath:'inset(0 0 0 0 round 44px)'},{clipPath:`inset(${c} round 32px)`}],{duration:800,easing:R})}if(pose==='centre'){rentre();hote.animate([{opacity:1},{opacity:0,transform:'scale(.9)'}],{duration:220}).onfinish=()=>{hote.remove();if(instance===moi)instance=null};return}rep.style.visibility='';pilule();rep.animate([{opacity:0},{opacity:1}],{duration:350,delay:150,fill:'backwards'})};
 const dis=m=>{const e=q('.ir-pied small');if(e){e.textContent=m;e.style.color='#fbbf24'}};
 /* la réservation part pour de vrai : rien n'est fêté avant le oui de l'agenda */
 const envoie=async f=>{etat='envoi';const b=q('.lancer'),v=Object.fromEntries(new FormData(f)),n=J[i].h.indexOf(h);b.innerHTML='<i class="tourne"></i>';dis(t().envoi);q('.ir-pied small').style.color='';let x;
  try{const stop=new AbortController();setTimeout(()=>stop.abort(),25000);x=await(await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({debut:J[i].iso[n],...v}),signal:stop.signal})).json()}catch{x={}}
  if(!hote.isConnected)return;etat='form';
  if(x.ok){await reserve();return}
  b.innerHTML=K;if(x.erreur!=='pris'){dis(t().rate);return}
  const j=J[i];j.h.splice(n,1);j.iso.splice(n,1);if(!j.h.length)J.splice(i,1);if(!J.length){google();return}i=Math.min(i,J.length-1);if(!J[i].h.includes(h))h=J[i].h[0];etat='choix';choix();dis(t().pris)};
 const maj=()=>{if(etat!=='repos')return;h=J[0]?.h[0];q('.repos .mini').textContent=(J[0]?.d??new Date()).getDate();q('.repos small').textContent=J[0]?M().des+' '+court(J[0],h):t().duree;if(veut){veut=false;if(J.length)ouvre();else{google();if(pose==='centre'){hote.remove();instance=null}}}};
 const reserve=async()=>{etat='fin';
  if(BC){choix();const u=q('.feuille.une'),b=u.cloneNode(true),bl=q('.bloc');b.classList.remove('une');b.classList.add('billet');b.insertAdjacentHTML('beforeend',`<div class="tranche">${h}</div><div class="tampon">${M().ok}</div>`);const br=bl.getBoundingClientRect(),hr=hote.getBoundingClientRect();b.style.cssText=`inset:auto;left:${br.left-hr.left}px;top:${br.top-hr.top}px;width:${br.width}px;height:276px`;hote.append(b);bl.style.visibility='hidden';
   const cx=(hr.width-br.width)/2-(br.left-hr.left);
   b.animate([{transform:'none',clipPath:'inset(0 0 50px 0 round 24px)'},{transform:`translate(${cx}px,6px) scale(1.12) rotate(-3deg)`,clipPath:'inset(0 0 0 0 round 24px)'}],{duration:800,easing:R,fill:'forwards'});q('.rh').animate([{},{opacity:0}],{duration:250,fill:'forwards'});q('.ir-pied').style.visibility='hidden';
   await dors(850);await b.querySelector('.tampon').animate([{opacity:0,transform:'scale(3.6)'},{opacity:1,transform:'scale(.9)',offset:.8},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.7,0,1,.6)',fill:'forwards'}).finished;saute();
   for(let n=0;n<24;n++){const c=document.createElement('i');c.className='conf';c.style.background=['#ff3b52','#2E6BFF','#fff','#fbbf24','#34d399'][n%5];const o=b.offsetTop+140;c.style.top=o+'px';hote.append(c);const a=Math.random()*6.28,f=80+Math.random()*120;c.animate([{transform:'none'},{transform:`translate(${Math.cos(a)*f}px,${Math.sin(a)*f-80}px) rotate(300deg)`,offset:.35,easing:'cubic-bezier(.4,0,1,.7)'},{transform:`translate(${Math.cos(a)*f*1.4}px,360px) rotate(900deg)`,opacity:0}],{duration:1300+Math.random()*500,easing:'cubic-bezier(.1,.8,.4,1)',fill:'forwards'}).onfinish=()=>c.remove()}
   await dors(1150);const f=b.getBoundingClientRect(),but=droite?hr.bottom-32:hr.top+32;b.animate([{transform:`translate(${cx}px,6px) scale(1.12) rotate(-3deg)`,opacity:1},{transform:`translate(${hr.left+34-(br.left+br.width/2)}px,${but-br.top-23}px) scale(.17)`,opacity:1,offset:.9},{transform:`translate(${hr.left+34-(br.left+br.width/2)}px,${but-br.top-23}px) scale(.17)`,opacity:0}],{duration:620,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'}).onfinish=()=>b.remove()}
  else{const v=q('.visio'),k=v.querySelector('img');v.style.opacity=1;v.animate([{clipPath:'circle(0 at 44px 40px)'},{clipPath:'circle(150% at 44px 40px)'}],{duration:750,easing:DX});k.animate([{transform:'translateY(330px)'},{transform:'none'}],{duration:900,delay:150,easing:R,fill:'backwards'});
   for(let n=0;n<8;n++){await dors(230);k.src=src(['debout_2_0','debout_3_0','debout_4_0','debout_3_0'][n%4]);k.style.translate=`0 ${n%2?-10:0}px`}v.style.opacity=0}
  pan.classList.remove('la');hote.classList.remove('ouverte');const w=W();forme(w,64,32);await dors(380);q('.goo').classList.add('goutte','deuxieme');
  un.style.width=w-78+'px';un.style[cote]=(droite?78:0)+'px';if(per){per.style.width=w-78+'px';per.style[cote]=(droite?78:0)+'px'}deux.style[cote]=(droite?0:w-64)+'px';deux.style.scale='1';setTimeout(()=>q('.goo').classList.remove('goutte'),820);
  const n=Math.ceil((J[i].d-Date.now())/864e5),F=q('.fait');F.innerHTML=`${icone()}<p><b>${court(J[i],h)}</b><small>${new Intl.RelativeTimeFormat(t().loc,{numeric:'auto'}).format(n,'day').replace(/^./,c=>c.toUpperCase())}</small></p><span class="c">${K}</span>`;F.animate([{opacity:0},{opacity:1}],{duration:350,delay:200,fill:'forwards'});F.querySelector('.c path').animate([{strokeDashoffset:30},{strokeDashoffset:0}],{duration:450,delay:600,easing:DX,fill:'forwards'});if(BC)setTimeout(saute,500);await dors(1100);hote.dataset.fin=1;
  if(pose==='centre')setTimeout(()=>{if(hote.isConnected&&etat==='fin'){rentre();hote.animate([{opacity:1},{opacity:0,transform:'translateY(-16px)'}],{duration:300}).onfinish=()=>{hote.remove();if(instance===moi)instance=null}}},4500)};
 hote.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||etat==='fin'||etat==='envoi')return;const a=b.dataset.a;if(a==='ouvre')ouvre();if(a==='g')va(i-1);if(a==='d')va(i+1);
  if(a==='mois'){mo=new Date(J[i].d.getFullYear(),J[i].d.getMonth(),1);mois()}if(a==='mg'||a==='md'){const s=a==='md'?1:-1;mo=new Date(mo.getFullYear(),mo.getMonth()+s,1);mois(s)}if(b.dataset.j!==undefined)file(+b.dataset.j);
  if(a==='ferme'){if(etat==='mois')retour();else if(etat==='form'){etat='choix';choix()}else ferme()}
  if(a==='suite'){if(etat==='choix'){etat='form';q('.corps').innerHTML=`<form novalidate><h3>${t().qui}</h3><input name="nom" autocomplete="name" maxlength="80" aria-label="${t().nom}" placeholder="${t().nom}"><input name="email" type="email" autocomplete="email" maxlength="200" aria-label="${t().mail}" placeholder="${t().mail}"><input name="projet" maxlength="600" aria-label="${t().projet}" placeholder="${t().projet.replace(/,[^(]*/," ")}"><input name="site" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px"></form>`;q('.corps').animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:420,easing:DX});pied();if(kp)saute()}
   else{const f=q('form'),m=!f.nom.value.trim()?f.nom:!/^\S+@\S+\.\S{2,}$/.test(f.email.value)?f.email:null;if(m){dis(m===f.nom?t().manqueNom:t().manqueMail);m.focus();m.animate([{translate:'-6px'},{translate:'6px'},{translate:'0'}],{duration:240})}else envoie(f)}}});
 hote.addEventListener('submit',e=>{e.preventDefault();q('.lancer').click()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hote.isConnected)ferme()});document.addEventListener('pointerdown',e=>{if(hote.isConnected&&!hote.contains(e.target))ferme()});
 if(droite){const tel=innerWidth<640,cache=()=>{hote.style.visibility=tel&&etat==='repos'&&scrollY<innerHeight*.55?'hidden':''};if(tel)compact=true;cache();addEventListener('scroll',cache,{passive:true});let y=scrollY;addEventListener('scroll',()=>{if(etat!=='repos')return;const c=scrollY>y&&scrollY>60;if(Math.abs(scrollY-y)>6){if(c!==compact){compact=c;pilule()}y=scrollY}},{passive:true});rep.addEventListener('pointerenter',e=>{if(compact&&e.pointerType==='mouse'&&etat==='repos'){compact=false;pilule()}})}
 const moi={ouvre,ferme,hote,q,pose,maj};instances.push(moi);/* au centre, il arrive en sautant : jamais assis avant l'atterrissage */if(kp&&pose==='centre')kp.style.visibility='hidden';if(kp)regard(kp,()=>hote.isConnected,droite?-1:1);pilule();hote.animate([{opacity:0,transform:`translateY(${droite?40:14}px) scale(.8)`},{opacity:1,transform:'none'}],{duration:800,easing:R});return moi}
const centre=()=>{const d=document.createElement('div');document.body.append(d);return ile(d,'centre')};
const st=document.createElement('style');st.textContent=css;document.head.append(st);
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ir-goo"><feGaussianBlur in="SourceGraphic" stdDeviation="8"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -10"/></filter></svg>');
const vifs=()=>instances=instances.filter(x=>x.hote.isConnected);
const charge=async()=>{try{const stop=new AbortController();setTimeout(()=>stop.abort(),12000);const r=await(await fetch(API,{signal:stop.signal})).json();if(!r.ok)throw 0;const m=new Map();
  for(const iso of r.creneaux){const d=new Date(iso),c=d.toDateString();if(!m.has(c))m.set(c,{d:new Date(d.getFullYear(),d.getMonth(),d.getDate(),12),h:[],iso:[]});const j=m.get(c);j.h.push(d.toLocaleTimeString(t().loc,{hour:'2-digit',minute:'2-digit'}));j.iso.push(iso)}J=[...m.values()];rate=!J.length}catch{rate=true}
 vifs().forEach(x=>x.maj())};
const pose=()=>document.querySelectorAll('[data-koda-ile]:not([data-pret])').forEach(d=>{d.dataset.pret=1;ile(d,d.dataset.kodaIle)});
addEventListener('koda-ile',pose);pose();charge();
return{ouvrir(){vifs();if(instance&&!instance.hote.isConnected)instance=null;const la=instances.find(x=>x.pose!=='centre');if(la){la.hote.scrollIntoView({block:'nearest'});la.ouvre();return}
  if(instance?.hote.dataset.fin){instance.hote.remove();instance=null}instance??=centre();const x=instance;setTimeout(()=>x.hote.isConnected&&x.ouvre(),260)},fermer(){vifs().forEach(x=>x.ferme())}}};
