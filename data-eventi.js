/*!
 * Filòs — © 2026 i titolari del progetto Filòs. Tutti i diritti riservati.
 * Codice e contenuti sono opere protette dalla legge sul diritto d'autore (L. 633/1941).
 * È vietata qualsiasi copia, riproduzione, modifica o ridistribuzione senza autorizzazione scritta.
 */
// ══════════════════════════════════════════
// EVENTI IN VENETO (dicembre 2026)
// - In home, accanto a «Di stagione»: tutti vedono gli eventi del territorio, non solo del locale.
// - In cima quelli della provincia del locale in cui si gioca; filtro per provincia; i passati spariscono da soli.
// - I gestori con email e password propongono un evento: compare solo dopo che Filòs lo approva.
// - Filòs (account in filos_super) approva, rifiuta, toglie e pubblica direttamente.
// Su Firebase:  filos_ev/{id}        eventi approvati (li legge chiunque)
//               filos_evp/{id}       eventi in attesa (li legge solo Filòs; ognuno vede i suoi)
//               filos_evu/{uid}/{id} elenco degli eventi proposti da quell'account
// ══════════════════════════════════════════
var EV_PROV=[["BL","Belluno"],["PD","Padova"],["RO","Rovigo"],["TV","Treviso"],["VE","Venezia"],["VR","Verona"],["VI","Vicenza"]];
var EV_TXT={
 it:{tag:"Veneto",title:"Eventi",sub:"Cosa succede intorno a te",screen:"Eventi in Veneto",all:"Tutte",
  none:"Per ora non ci sono eventi in programma qui. Torna a dare un'occhiata nei prossimi giorni!",loading:"Carico gli eventi…",offline:"Non riesco a caricare gli eventi: controlla la connessione.",
  link:"Scopri di più",today:"Oggi",tomorrow:"Domani",near:"Vicino a te",
  mgr:"Per i locali",propose:"Proponi un evento",mine:"I tuoi eventi",pending:"In attesa di approvazione",approved:"Approvato",refused:"Non approvato",
  myProv:"Provincia del tuo locale",myProvHint:"Serve a mostrare per primi gli eventi della tua zona ai tuoi clienti.",saved:"Salvato",
  toApprove:"Da approvare",approve:"Approva",refuse:"Rifiuta",remove:"Togli",removeQ:"Togliere questo evento?",refuseQ:"Rifiutare questo evento?",
  formTitle:"Nuovo evento",fTitle:"Titolo",fDate:"Data",fTime:"Ora",fPlace:"Luogo",fPlacePH:"Es. Piazza dei Signori",fTown:"Comune",fProv:"Provincia",
  fDesc:"Descrizione breve",fLink:"Link (facoltativo)",fLinkPH:"https://…",fImg:"Locandina: foto o PDF (facoltativa)",fImgBtn:"Scegli la locandina",fImgDel:"Togli la locandina",
  send:"Invia per l'approvazione",publish:"Pubblica subito",sent:"Evento inviato! Lo vedranno tutti appena Filòs lo approva.",published:"Evento pubblicato!",
  eTitle:"Scrivi il titolo",eDate:"Scegli una data di oggi o dei prossimi giorni",ePlace:"Scrivi il luogo",eTown:"Scrivi il comune",eProv:"Scegli la provincia",eLink:"Il link deve iniziare con https://",eImg:"Questa locandina non si può usare: prova con un'altra immagine o PDF",
 pubList:"Eventi pubblicati",noAcct:"Per proporre eventi il locale deve avere email e password: aggiungile da questa area.",
  formEdit:"Modifica evento",edit:"Modifica",saveEdit:"Salva le modifiche",sendEdit:"Invia la modifica",savedEdit:"Modifiche salvate!",sentEdit:"Modifica inviata! La vedranno tutti appena Filòs la approva.",editPending:"Modifica in attesa",isEdit:"Modifica di un evento già pubblicato",
  cropT:"Sistema la locandina",cropH:"Trascina per spostarla, allarga con due dita (o usa il cursore) per ingrandirla",cropZ:"Ingrandimento",cropOk:"Usa questa",
  provOf:"Provincia di",fKind:"Tipo di evento",eKind:"Scegli il tipo di evento",
  map:"Mappa",list:"Elenco",tap:"Tocca un punto per vedere le locandine",here:"Sei qui",close:"Chiudi",zoom:"Tocca per ingrandire",nPts:"eventi",nPt1:"evento",
  eTownL:"Scegli un comune del Veneto dall'elenco",readPdf:"Preparo la locandina…",fTownPH:"Inizia a scrivere…",
  relogin:"Per continuare entra di nuovo con l'email e la password del locale.",login:"Accedi",back:"Indietro",cancel:"Annulla",busy:"Un momento…",err:"Non è stato possibile salvare: riprova"},
 en:{tag:"Veneto",title:"Events",sub:"What's on around you",screen:"Events in Veneto",all:"All",
  none:"No events coming up here for now. Check back in the next few days!",loading:"Loading events…",offline:"Can't load the events: check your connection.",
  link:"Find out more",today:"Today",tomorrow:"Tomorrow",near:"Near you",
  mgr:"For venues",propose:"Suggest an event",mine:"Your events",pending:"Waiting for approval",approved:"Approved",refused:"Not approved",
  myProv:"Your venue's province",myProvHint:"Used to show your customers the events in your area first.",saved:"Saved",
  toApprove:"To approve",approve:"Approve",refuse:"Reject",remove:"Remove",removeQ:"Remove this event?",refuseQ:"Reject this event?",
  formTitle:"New event",fTitle:"Title",fDate:"Date",fTime:"Time",fPlace:"Place",fPlacePH:"E.g. Piazza dei Signori",fTown:"Town",fProv:"Province",
  fDesc:"Short description",fLink:"Link (optional)",fLinkPH:"https://…",fImg:"Poster: photo or PDF (optional)",fImgBtn:"Choose the poster",fImgDel:"Remove the poster",
  send:"Send for approval",publish:"Publish now",sent:"Event sent! Everyone will see it as soon as Filòs approves it.",published:"Event published!",
  eTitle:"Type the title",eDate:"Choose today or a coming date",ePlace:"Type the place",eTown:"Type the town",eProv:"Choose the province",eLink:"The link must start with https://",eImg:"This poster can't be used: try another image or PDF",
 pubList:"Published events",noAcct:"To suggest events the venue needs an email and password: add them from this area.",
  formEdit:"Edit event",edit:"Edit",saveEdit:"Save changes",sendEdit:"Send the change",savedEdit:"Changes saved!",sentEdit:"Change sent! Everyone will see it as soon as Filòs approves it.",editPending:"Change pending",isEdit:"Change to an event already published",
  cropT:"Adjust the poster",cropH:"Drag to move it, pinch (or use the slider) to zoom",cropZ:"Zoom",cropOk:"Use this",
  provOf:"Province of",fKind:"Type of event",eKind:"Choose the type of event",
  map:"Map",list:"List",tap:"Tap a point to see the posters",here:"You are here",close:"Close",zoom:"Tap to zoom",nPts:"events",nPt1:"event",
  eTownL:"Choose a town in Veneto from the list",readPdf:"Preparing the poster…",fTownPH:"Start typing…",
  relogin:"To continue, sign in again with the venue's email and password.",login:"Sign in",back:"Back",cancel:"Cancel",busy:"Just a moment…",err:"Couldn't save: try again"},
 es:{tag:"Véneto",title:"Eventos",sub:"Qué pasa a tu alrededor",screen:"Eventos en el Véneto",all:"Todas",
  none:"Por ahora no hay eventos previstos aquí. ¡Vuelve a mirar en los próximos días!",loading:"Cargando eventos…",offline:"No puedo cargar los eventos: revisa la conexión.",
  link:"Más información",today:"Hoy",tomorrow:"Mañana",near:"Cerca de ti",
  mgr:"Para los locales",propose:"Proponer un evento",mine:"Tus eventos",pending:"Pendiente de aprobación",approved:"Aprobado",refused:"No aprobado",
  myProv:"Provincia de tu local",myProvHint:"Sirve para mostrar primero a tus clientes los eventos de tu zona.",saved:"Guardado",
  toApprove:"Por aprobar",approve:"Aprobar",refuse:"Rechazar",remove:"Quitar",removeQ:"¿Quitar este evento?",refuseQ:"¿Rechazar este evento?",
  formTitle:"Nuevo evento",fTitle:"Título",fDate:"Fecha",fTime:"Hora",fPlace:"Lugar",fPlacePH:"Ej. Piazza dei Signori",fTown:"Municipio",fProv:"Provincia",
  fDesc:"Descripción breve",fLink:"Enlace (opcional)",fLinkPH:"https://…",fImg:"Cartel: foto o PDF (opcional)",fImgBtn:"Elegir el cartel",fImgDel:"Quitar el cartel",
  send:"Enviar para aprobación",publish:"Publicar ya",sent:"¡Evento enviado! Lo verán todos en cuanto Filòs lo apruebe.",published:"¡Evento publicado!",
  eTitle:"Escribe el título",eDate:"Elige hoy o una fecha próxima",ePlace:"Escribe el lugar",eTown:"Escribe el municipio",eProv:"Elige la provincia",eLink:"El enlace debe empezar por https://",eImg:"Este cartel no se puede usar: prueba con otra imagen o PDF",
 pubList:"Eventos publicados",noAcct:"Para proponer eventos el local necesita email y contraseña: añádelos desde esta área.",
  formEdit:"Editar evento",edit:"Editar",saveEdit:"Guardar cambios",sendEdit:"Enviar el cambio",savedEdit:"¡Cambios guardados!",sentEdit:"¡Cambio enviado! Lo verán todos en cuanto Filòs lo apruebe.",editPending:"Cambio pendiente",isEdit:"Cambio de un evento ya publicado",
  cropT:"Ajusta el cartel",cropH:"Arrastra para moverlo, separa dos dedos (o usa el control) para ampliarlo",cropZ:"Zoom",cropOk:"Usar este",
  provOf:"Provincia de",fKind:"Tipo de evento",eKind:"Elige el tipo de evento",
  map:"Mapa",list:"Lista",tap:"Toca un punto para ver los carteles",here:"Estás aquí",close:"Cerrar",zoom:"Toca para ampliar",nPts:"eventos",nPt1:"evento",
  eTownL:"Elige un municipio del Véneto de la lista",readPdf:"Preparando el cartel…",fTownPH:"Empieza a escribir…",
  relogin:"Para continuar, entra otra vez con el email y la contraseña del local.",login:"Entrar",back:"Atrás",cancel:"Cancelar",busy:"Un momento…",err:"No se ha podido guardar: inténtalo de nuevo"}
};
// Tipi di evento: nome nelle tre lingue e colore fisso (fondo tenue + freccia più accesa)
var EV_KINDS=[["concerto",{it:"Concerto",en:"Concert",es:"Concierto"},"#D2BFF4","#A98BE6"],
 ["sagra",{it:"Sagra",en:"Food festival",es:"Fiesta gastronómica"},"#EDAD92","#DE8261"],
 ["mercatino",{it:"Mercatino",en:"Market",es:"Mercadillo"},"#F7E394","#E9C94A"],
 ["festa",{it:"Festa",en:"Party",es:"Fiesta"},"#F6C3D6","#E991B3"],
 ["mostra",{it:"Mostra",en:"Exhibition",es:"Exposición"},"#C8DBF8","#97B8EE"],
 ["teatro",{it:"Teatro",en:"Theatre",es:"Teatro"},"#BFE7D9","#7FCBB2"],
 ["sport",{it:"Sport",en:"Sport",es:"Deporte"},"#E5EDA6","#C2CF78"],
 ["altro",{it:"Evento",en:"Event",es:"Evento"},"#EBDFC6","#CDB98C"]];
function evKind(k){for(var i=0;i<EV_KINDS.length;i++)if(EV_KINDS[i][0]===k)return EV_KINDS[i];return EV_KINDS[EV_KINDS.length-1];}
function evKindName(k){var L=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";return evKind(k)[1][L];}
function evT(k){var L=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";return (EV_TXT[L]&&EV_TXT[L][k])||EV_TXT.it[k]||k;}
function evProvName(c){for(var i=0;i<EV_PROV.length;i++)if(EV_PROV[i][0]===c)return EV_PROV[i][1];return "";}
function evNorm(t){return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\u2019`´]/g,"'").replace(/\s+/g," ").trim();}
var EV_COM=null;
function evComune(name){
 if(typeof VENETO_MAP==="undefined")return null;
 if(!EV_COM){EV_COM={};VENETO_MAP.com.forEach(function(c){EV_COM[evNorm(c[0])]=c;});}
 return EV_COM[evNorm(name)]||null;
}
function evToday(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function evAddDays(iso,n){var p=iso.split("-");var d=new Date(+p[0],+p[1]-1,+p[2]+n);return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function evDateLabel(e,short){
 var t=evToday();if(e.d===t)return evT("today")+(e.h?" · "+e.h:"");if(e.d===evAddDays(t,1))return evT("tomorrow")+(e.h?" · "+e.h:"");
 var p=e.d.split("-");var loc=LANG==="en"?"en-GB":LANG==="es"?"es-ES":"it-IT";
 var s="";try{s=new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString(loc,{weekday:"short",day:"numeric",month:short?"short":"long"}).replace(/\./g,"");}catch(x){s=p[2]+"/"+p[1];}
 return s.charAt(0).toUpperCase()+s.slice(1)+(e.h?" · "+e.h:"");
}
// Controlli sui dati (anche quelli che arrivano da Firebase)
function evClean(id,e){
 if(!e||typeof e!=="object")return null;
 var o={id:id,t:String(e.t||"").slice(0,80),d:String(e.d||""),h:String(e.h||""),l:String(e.l||"").slice(0,80),c:String(e.c||"").slice(0,60),p:String(e.p||""),
  x:String(e.x||"").slice(0,300),u:String(e.u||""),img:String(e.img||""),by:String(e.by||""),v:String(e.v||""),k:evKind(String(e.k||""))[0]};
 var cm=evComune(o.c);if(cm){o.c=cm[0];o.p=cm[1];o.mx=cm[2];o.my=cm[3];}
 if(!o.t||!/^\d{4}-\d{2}-\d{2}$/.test(o.d)||!evProvName(o.p))return null;
 if(o.h&&!/^\d{2}:\d{2}$/.test(o.h))o.h="";
 if(o.u&&!/^https:\/\/[^\s"'<>]+$/.test(o.u))o.u="";
 if(o.img&&!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(o.img))o.img="";
 return o;
}
// Provincia del locale in cui si gioca (dal profilo del locale)
function evVenueProv(){
 try{var v=filosVenue();if(!v)return "";var p=pubProfileCached(v);return (p&&p.prov&&evProvName(p.prov))?p.prov:"";}catch(e){return "";}
}
function evList(obj){
 var t=evToday(),vp=evVenueProv(),out=[];
 for(var k in (obj||{})){var e=evClean(k,obj[k]);if(e&&e.d>=t)out.push(e);}
 out.sort(function(a,b){var pa=(vp&&a.p===vp)?0:1,pb=(vp&&b.p===vp)?0:1;if(pa!==pb)return pa-pb;return (a.d+(a.h||"99:99")).localeCompare(b.d+(b.h||"99:99"));});
 return out;
}
function evGetPublic(){return acctFetch(ACCT_CFG.db+"/filos_ev.json",{method:"GET"});}
// Filòs: account con il permesso di approvare (si chiede a Firebase una volta per visita)
function evCheckSuper(){
 if(S.evSuper!==undefined)return Promise.resolve(S.evSuper);
 if(!acctHas()||!acLS("filos_acct_rt")){S.evSuper=false;return Promise.resolve(false);}
 return acctToken().then(function(s){return acctDb("GET","filos_super/"+s.localId,s.idToken);}).then(function(v){S.evSuper=v===true;return S.evSuper;},function(){S.evSuper=false;return false;});
}

// ── Schermata degli eventi ──
function evOpen(){S.evMode="list";S.evFilter=S.evFilter||"";S.evPick="";S.screen="eventi";render();window.scrollTo(0,0);}
function renderEventi(){
 if(S.evMode==="form"){evRenderForm();return;}
 if(S.evMode==="approve"){evRenderApprove();return;}
 if(S.evMode==="published"){evRenderPublished();return;}
 clr();addBackArrow(goHome);
 var w=div("ev-wrap");document.getElementById("root").appendChild(w);
 w.appendChild(el("h2","ev-title",evT("screen")));
 var view=S.evView==="list"?"list":"map";
 // Mappa / Elenco
 var seg=div("ev-seg");
 [["map",evT("map")],["list",evT("list")]].forEach(function(o){
  var b=document.createElement("button");b.type="button";b.className="ev-seg-b"+(view===o[0]?" on":"");b.textContent=o[1];
  b.setAttribute("aria-pressed",view===o[0]?"true":"false");
  b.onclick=function(){if(S.evView===o[0])return;S.evView=o[0];renderEventi();};seg.appendChild(b);
 });
 w.appendChild(seg);
 var vp=evVenueProv();
 // filtro per provincia (vale per mappa ed elenco)
 var chips=div("ev-chips");
 // la provincia del locale è la prima dopo «Tutte»
 var _pl=EV_PROV.slice();if(vp)_pl.sort(function(a,b){return (a[0]===vp?0:1)-(b[0]===vp?0:1);});
 [["",evT("all")]].concat(_pl).forEach(function(pv){
  var b=document.createElement("button");b.type="button";b.className="ev-chip"+((S.evFilter||"")===pv[0]?" on":"");
  b.textContent=pv[1];b.onclick=function(){S.evFilter=pv[0];S.evPick="";renderEventi();};chips.appendChild(b);
 });
 w.appendChild(chips);
 var listBox=div(view==="map"?"ev-mapbox":"ev-list");w.appendChild(listBox);
 var fill=function(){if(view==="map")evFillMap(listBox);else evFillList(listBox);};
 // gli eventi si ricaricano al massimo ogni minuto (cambiare filtro o vista non li richiede di nuovo)
 if(S.evCache&&S.evCacheAt&&Date.now()-S.evCacheAt<60000)fill();
 else{
  listBox.appendChild(div("ev-empty",evT("loading")));
  evGetPublic().then(function(obj){S.evCache=obj||{};S.evCacheAt=Date.now();if(listBox.isConnected)fill();},
   function(){listBox.innerHTML="";listBox.appendChild(div("ev-empty",evT("offline")));});
 }
}
function evFiltered(){var f=S.evFilter||"";return evList(S.evCache).filter(function(e){return !f||e.p===f;});}
function evFillList(listBox){
 listBox.innerHTML="";
 var vp=evVenueProv(),list=evFiltered();
 if(!list.length){listBox.appendChild(div("ev-empty",evT("none")));return;}
 var st=div("ev-stack");listBox.appendChild(st);
 list.forEach(function(e,i){st.appendChild(evRow(e,vp,i));});
}
// Scheda colorata dell'elenco: in grande il tipo, sotto paese e data; la freccia apre la scheda completa
function evRow(e,vp,i){
 var kd=evKind(e.k),row=document.createElement("button");row.type="button";row.className="ev-row";
 row.style.setProperty("--kb",kd[2]);row.style.setProperty("--ka",kd[3]);row.style.zIndex=String(i+1);
 var top=div("ev-row-top");top.appendChild(div("ev-row-k",evKindName(e.k)));
 if(vp&&e.p===vp)top.appendChild(el("span","ev-row-near",evT("near")));
 row.appendChild(top);
 var bt=div("ev-row-bt"),pills=div("ev-row-pills");
 pills.appendChild(el("span","ev-pill",e.c));pills.appendChild(el("span","ev-pill",evDateLabel(e,true)));
 bt.appendChild(pills);bt.appendChild(div("ev-row-go"));row.appendChild(bt);
 row.setAttribute("aria-label",evKindName(e.k)+" · "+e.t+" · "+e.c+" · "+evDateLabel(e));
 row.onclick=function(){evDetail(e);};
 return row;
}
// ── Mappa disegnata del Veneto ──
var EV_PCOL={BL:"#CDE3F7",TV:"#FBD9C9",VE:"#C9EDE3",PD:"#FFE9A8",VI:"#E2D6F5",VR:"#F8C7C2",RO:"#D6EFC7"};
function evSvg(tag,attrs){var n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(var k in attrs)n.setAttribute(k,attrs[k]);return n;}
function evBox(pv){
 var M=VENETO_MAP;if(!pv||!M.prov[pv])return [0,0,M.w,M.h];
 var n=M.prov[pv].match(/-?\d+(\.\d+)?/g).map(Number),x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 for(var i=0;i+1<n.length;i+=2){x0=Math.min(x0,n[i]);x1=Math.max(x1,n[i]);y0=Math.min(y0,n[i+1]);y1=Math.max(y1,n[i+1]);}
 var pad=40;x0-=pad;y0-=pad;x1+=pad;y1+=pad;
 // stessa forma della mappa intera, così il riquadro non salta di altezza
 var ar=M.h/M.w,w=x1-x0,h=y1-y0;if(h/w<ar){var nh=w*ar;y0-=(nh-h)/2;h=nh;}else{var nw=h/ar;x0-=(nw-w)/2;w=nw;}
 return [x0,y0,w,h];
}
function evFillMap(box){
 box.innerHTML="";
 if(typeof VENETO_MAP==="undefined"){evFillList(box);return;}
 var M=VENETO_MAP,f=S.evFilter||"",vb=evBox(f),list=evFiltered();
 var wpx=Math.max(240,Math.min(608,(window.innerWidth||390)-32)),u=vb[2]/wpx; // unità della mappa per 1 px sullo schermo
 var svg=evSvg("svg",{viewBox:vb.join(" "),"class":"ev-map",role:"img","aria-label":evT("screen")});
 EV_PROV.forEach(function(pv){
  var on=!f||f===pv[0];
  if(!on)return; // con una provincia scelta si disegna solo quella (niente riquadro grigio intorno)
  var pth=evSvg("path",{d:M.prov[pv[0]],fill:on?EV_PCOL[pv[0]]:"#F1ECE0",stroke:"#172038","stroke-width":(on?2:1.2)*u,"stroke-linejoin":"round","class":"ev-prov-s"});
  pth.addEventListener("click",function(){if(S.evPick){S.evPick="";evFillMap(box);}});
  svg.appendChild(pth);
 });
 EV_PROV.forEach(function(pv){
  if(f)return;var c=M.prov[pv[0]+"_c"]; // con una provincia scelta il nome è già nel filtro
  var t=evSvg("text",{x:c[0],y:c[1]+4*u,"text-anchor":"middle","class":"ev-prov-t","font-size":12*u});
  if(pv[0]==="VE")t.setAttribute("transform","rotate(-25 "+c[0]+" "+c[1]+")");
  t.textContent=pv[1].toUpperCase();svg.appendChild(t); // Venezia è lunga e stretta: il suo nome segue la costa
 });
 // un punto per comune; i comuni troppo vicini a questo ingrandimento diventano un punto solo
 var byC={},cl=[];
 list.forEach(function(e){if(e.mx===undefined)return;(byC[e.c]=byC[e.c]||[]).push(e);});
 Object.keys(byC).sort(function(a,b){return byC[b].length-byC[a].length||a.localeCompare(b);}).forEach(function(cn){
  var e0=byC[cn][0],near=null;
  for(var i=0;i<cl.length;i++){var dx=cl[i].x-e0.mx,dy=cl[i].y-e0.my;if(Math.sqrt(dx*dx+dy*dy)<30*u){near=cl[i];break;}}
  if(near){near.names.push(cn);}else cl.push({key:cn,names:[cn],x:e0.mx,y:e0.my});
 });
 var groups={},order=[];
 cl.forEach(function(c){var set={};c.names.forEach(function(n){set[n]=1;});c.ev=list.filter(function(e){return set[e.c];});groups[c.key]=c;order.push(c.key);});
 cl.sort(function(a,b){return a.y-b.y;});
 cl.forEach(function(c){
  var ev=c.ev,x=c.x,y=c.y,n=ev.length,pick=S.evPick===c.key,cn=c.names.join(", ");
  var r=(9+Math.min(n,6)*1.3)*u;
  var gg=evSvg("g",{"class":"ev-pt"+(pick?" on":""),tabindex:"0",role:"button","aria-label":cn+" · "+n+" "+evT(n===1?"nPt1":"nPts")});
  gg.appendChild(evSvg("circle",{cx:x,cy:y,r:Math.max(r,15*u),fill:"transparent"}));
  // colore del tipo di evento (se nel punto ci sono tipi diversi: blu notte)
  var ks={};ev.forEach(function(e){ks[e.k]=1;});var kl=Object.keys(ks),mono=kl.length===1,pc=mono?evKind(kl[0])[3]:"#172038";
  if(pick)gg.appendChild(evSvg("circle",{cx:x,cy:y,r:r+5*u,fill:"none",stroke:"#172038","stroke-width":2.5*u}));
  gg.appendChild(evSvg("circle",{cx:x,cy:y,r:r,fill:pc,stroke:"#fff","stroke-width":2.5*u,"class":"ev-pt-dot"}));
  if(n>1){var nt=evSvg("text",{x:x,y:y+4*u,"text-anchor":"middle","font-size":11*u,"class":"ev-pt-n"+(mono?" on":"")});nt.textContent=n>9?"9+":String(n);gg.appendChild(nt);}
  var go=function(ev2){if(ev2)ev2.stopPropagation();S.evPick=pick?"":c.key;evFillMap(box);};
  gg.addEventListener("click",go);gg.addEventListener("keydown",function(k){if(k.key==="Enter"||k.key===" "){k.preventDefault();go();}});
  svg.appendChild(gg);
 });
 // locale in cui si gioca (sopra i punti, ma non li copre al tocco)
 try{
  var pp=pubProfileCached(filosVenue()),g=pp&&pp.geo;
  if(g&&M.pj){var hx=(g.lng-M.pj[0])*M.pj[2],hy=(M.pj[1]-g.lat)*M.pj[3];
   if(hx>=vb[0]&&hx<=vb[0]+vb[2]&&hy>=vb[1]&&hy<=vb[1]+vb[3]){
    var hg=evSvg("g",{"class":"ev-here","pointer-events":"none"}),ty=hy-12*u,hit=null;
    // se il locale è sotto un punto, resta solo la scritta sopra il punto (il numero si deve leggere)
    cl.forEach(function(c){var dx=c.x-hx,dy=c.y-hy;if(Math.sqrt(dx*dx+dy*dy)<20*u)hit=c;});
    if(hit){hx=hit.x;ty=hit.y-(9+Math.min(hit.ev.length,6)*1.3)*u-7*u;}
    else hg.appendChild(evSvg("rect",{x:hx-5*u,y:hy-5*u,width:10*u,height:10*u,rx:2*u,fill:"#172038",stroke:"#FFFBF0","stroke-width":2*u,transform:"rotate(45 "+hx+" "+hy+")"}));
    var ht=evSvg("text",{x:hx,y:ty,"text-anchor":"middle","font-size":12*u,"class":"ev-here-t"});ht.textContent=evT("here");hg.appendChild(ht);svg.appendChild(hg);
   }}
 }catch(x){}
 var frame=div("ev-mapframe");frame.appendChild(svg);box.appendChild(frame);
 // sotto la mappa: le locandine del comune scelto
 if(!order.length){box.appendChild(div("ev-empty",evT("none")));return;}
 if(!S.evPick||!groups[S.evPick]){box.appendChild(div("ev-maphint",evT("tap")));return;}
 var ev=groups[S.evPick].ev,nm=groups[S.evPick].names,pan=div("ev-pan");
 var ttl=nm.length===1?nm[0]+" ("+ev[0].p+")":nm.slice(0,3).join(", ")+(nm.length>3?" +"+(nm.length-3):"");
 pan.appendChild(div("ev-pan-t",ttl+" · "+ev.length+" "+evT(ev.length===1?"nPt1":"nPts")));
 var row=div("ev-strip");
 ev.forEach(function(e){
  var b=document.createElement("button");b.type="button";b.className="ev-tile";
  if(e.img){var im=document.createElement("img");im.src=e.img;im.alt="";im.loading="lazy";b.appendChild(im);}
  else{var ph=div("ev-tile-ph",e.t);ph.style.background=evKind(e.k)[2];b.appendChild(ph);}
  b.appendChild(div("ev-tile-d",evDateLabel(e)));b.appendChild(div("ev-tile-n",e.t));
  b.onclick=function(){evDetail(e);};row.appendChild(b);
 });
 pan.appendChild(row);box.appendChild(pan);
 if(pan.scrollIntoView)try{pan.scrollIntoView({block:"nearest",behavior:"smooth"});}catch(x){}
}
// Scheda dell'evento sopra la mappa
function evOverlay(cls){
 var ov=div("ev-ov "+(cls||""));var root=document.getElementById("root");root.appendChild(ov);
 var close=function(){ov.remove();document.removeEventListener("keydown",esc);};
 var esc=function(k){if(k.key==="Escape")close();};document.addEventListener("keydown",esc);
 var x=document.createElement("button");x.type="button";x.className="ev-x";x.setAttribute("aria-label",evT("close"));x.textContent="×";x.onclick=close;
 return {ov:ov,close:close,x:x};
}
function evDetail(e){
 var o=evOverlay(),sh=div("ev-sheet");o.ov.appendChild(sh);sh.appendChild(o.x);
 o.ov.addEventListener("click",function(k){if(k.target===o.ov)o.close();});
 sh.appendChild(evCard(e,evVenueProv()));
}
function evFull(src){
 var o=evOverlay("ev-full");o.ov.appendChild(o.x);
 var im=document.createElement("img");im.src=src;im.alt="";o.ov.appendChild(im);
 im.title=evT("zoom");im.onclick=function(k){k.stopPropagation();o.ov.classList.toggle("zoomed");};
 o.ov.addEventListener("click",function(k){if(k.target===o.ov)o.close();});
}
// Scheda completa dell'evento: locandina senza bande (dietro la stessa immagine sfocata), data e luogo in evidenza, invito chiaro
var EV_ICO={cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>'};
function evInfo(ico,main,sub){var r=div("ev-info"),i=document.createElement("span");i.className="ev-info-i";i.innerHTML=EV_ICO[ico];r.appendChild(i);
 var t=div("ev-info-t");t.appendChild(div("ev-info-m",main));if(sub)t.appendChild(div("ev-info-s",sub));r.appendChild(t);return r;}
function evCard(e,vp,actions){
 var kd=evKind(e.k),c=div("ev-card");c.style.setProperty("--kb",kd[2]);c.style.setProperty("--ka",kd[3]);
 if(e.img){
  var iw=div("ev-imgw");iw.style.backgroundImage="url("+e.img+")";
  var im=document.createElement("img");im.className="ev-img";im.alt="";im.src=e.img;im.loading="lazy";im.title=evT("zoom");im.onclick=function(){evFull(e.img);};
  iw.appendChild(im);c.appendChild(iw);
 } else c.appendChild(div("ev-noimg",evKindName(e.k)));
 var b=div("ev-body");c.appendChild(b);
 var tags=div("ev-tags");if(e.img)tags.appendChild(el("span","ev-kind",evKindName(e.k)));
 if(vp&&e.p===vp)tags.appendChild(el("span","ev-near",evT("near")));
 if(tags.children.length)b.appendChild(tags);
 b.appendChild(div("ev-name",e.t));
 // data in grande: giorno + ora
 var dl=evDateLabel(e),parts=dl.split(" · ");
 b.appendChild(evInfo("cal",parts[0],parts[1]||""));
 b.appendChild(e.l?evInfo("pin",e.l,e.c+" ("+e.p+")"):evInfo("pin",e.c,evT("provOf")+" "+evProvName(e.p)));
 if(e.x)b.appendChild(div("ev-desc",e.x));
 if(e.u){var a=document.createElement("a");a.className="ebtn ev-cta";a.href=e.u;a.target="_blank";a.rel="noopener noreferrer";a.textContent=evT("link");b.appendChild(a);}
 if(actions)b.appendChild(actions);
 return c;
}
// Parte per i gestori (e per Filòs): sta nell'area privata del locale, scheda «Eventi»
function evEdit(id,raw,src){S.evEdit={id:id,e:raw,src:src};evGoMode("form");}
function evBack(){S.evEdit=null;S.evMode="list";S.screen="analytics";S.settingsTab="eventi";render();window.scrollTo(0,0);}
function evGoMode(m){S.evMode=m;S.screen="eventi";render();window.scrollTo(0,0);}
function evRenderMgr(box){
 box.appendChild(div("ev-mgr-t",evT("screen")));
 if(!acctHas()){box.appendChild(div("ev-hint ev-relog",evT("noAcct")));return;}
 // telefoni entrati prima di questo aggiornamento: serve un nuovo accesso con email e password
 if(!acLS("filos_acct_rt")){
  box.appendChild(div("ev-hint ev-relog",evT("relogin")));
  var lg=document.createElement("button");lg.type="button";lg.className="ebtn ev-go";lg.textContent=evT("login");
  lg.onclick=function(){S.acctScreen="login";S.acctEmail=acLS("filos_acct_email");S.evSuper=undefined;S.screen="analytics";render();};
  box.appendChild(lg);return;
 }
 var go=document.createElement("button");go.type="button";go.className="ebtn ev-go";go.textContent=evT("propose");
 go.onclick=function(){S.evDraft=null;S.evEdit=null;evGoMode("form");};box.appendChild(go);
 // provincia del locale (profilo)
 var v=getPubCode();
 if(v){
  var row=div("ev-prov");row.appendChild(el("label","ev-lbl",evT("myProv")));
  var sel=document.createElement("select");sel.className="ev-sel";
  var o0=document.createElement("option");o0.value="";o0.textContent="—";sel.appendChild(o0);
  EV_PROV.forEach(function(p){var o=document.createElement("option");o.value=p[0];o.textContent=p[1];sel.appendChild(o);});
  var cur=(pubProfileCached(v)||{}).prov||"";sel.value=cur;
  var ok=el("span","ev-ok","");
  sel.onchange=function(){var val=sel.value;ok.textContent=evT("busy");pubProfileSave(v,{prov:val},function(res){ok.textContent=res?evT("saved"):evT("err");});};
  row.appendChild(sel);row.appendChild(ok);row.appendChild(div("ev-hint",evT("myProvHint")));box.appendChild(row);
 }
 // i miei eventi e, per Filòs, quelli da approvare
 var mine=div("ev-mine");box.appendChild(mine);
 evCheckSuper().then(function(sup){
  if(sup){
   var ap=document.createElement("button");ap.type="button";ap.className="ebtn out ev-go";ap.textContent=evT("toApprove");
   ap.onclick=function(){evGoMode("approve");};box.insertBefore(ap,mine);
   var pl=document.createElement("button");pl.type="button";pl.className="ebtn out ev-go";pl.textContent=evT("pubList");
   pl.onclick=function(){evGoMode("published");};box.insertBefore(pl,mine);
  }
 });
 acctToken().then(function(s){
  return acctDb("GET","filos_evu/"+s.localId,s.idToken).then(function(ids){
   ids=Object.keys(ids||{});if(!ids.length)return;
   mine.appendChild(div("ev-mgr-t",evT("mine")));
   ids.sort().reverse().slice(0,10).forEach(function(id){
    var row=div("ev-mine-row");mine.appendChild(row);
    var pub=null;
    var p=acctFetch(ACCT_CFG.db+"/filos_ev/"+encodeURIComponent(id)+".json",{method:"GET"}).catch(function(){return null;})
     .then(function(x){pub=x||null;return acctDb("GET","filos_evp/"+id,s.idToken).catch(function(){return null;});});
    p.then(function(e){
     var st=e?(pub?evT("editPending"):evT("pending")):(pub?evT("approved"):evT("refused"));var src=e||pub;
     var tx=div("ev-mine-tx");tx.appendChild(el("span","ev-mine-n",(src&&src.t)||id));tx.appendChild(el("span","ev-mine-s"+(e?"":(pub?" ok":" no")),st));row.appendChild(tx);
     if(src){var mb=document.createElement("button");mb.type="button";mb.className="ev-small";mb.textContent=evT("edit");
      mb.onclick=function(){evEdit(id,src,e?"evp":"ev");};row.appendChild(mb);}
    });
   });
  });
 }).catch(function(){});
}
// Modulo del nuovo evento
function evField(label,input,hint){var f=div("ac-field");f.appendChild(el("label","ac-lbl",label));f.appendChild(input);if(hint)f.appendChild(div("ac-hint",hint));return f;}
function evInput(type,ph,max){var i=document.createElement("input");i.type=type;i.className="ac-in";if(ph)i.placeholder=ph;if(max)i.maxLength=max;return i;}
function evRenderForm(){
 clr();addBackArrow(evBack);
 var w=div("ac-wrap ev-form");document.getElementById("root").appendChild(w);
 var ED=S.evEdit||null;
 w.appendChild(div("ac-title",ED?evT("formEdit"):evT("formTitle")));
 if(!acctHas()){w.appendChild(div("ac-sub",evT("relogin")));return;}
 var kSel=document.createElement("select");kSel.className="ac-in";
 var ko=document.createElement("option");ko.value="";ko.textContent="—";kSel.appendChild(ko);
 EV_KINDS.forEach(function(k){var o=document.createElement("option");o.value=k[0];o.textContent=evKindName(k[0]);kSel.appendChild(o);});
 var t=evInput("text","",80),d=evInput("date"),h=evInput("time"),l=evInput("text",evT("fPlacePH"),80),c=evInput("text",evT("fTownPH"),60),
  x=document.createElement("textarea"),u=evInput("url",evT("fLinkPH"),300);
 x.className="ac-in ev-ta";x.maxLength=300;x.rows=3;d.min=evToday();
 // comune: si sceglie dall'elenco dei comuni del Veneto, la provincia si mette da sola
 c.autocomplete="off";c.setAttribute("list","ev-com-dl");
 var dl=document.createElement("datalist");dl.id="ev-com-dl";
 if(typeof VENETO_MAP!=="undefined")VENETO_MAP.com.forEach(function(cm){var o=document.createElement("option");o.value=cm[0];dl.appendChild(o);});
 var pShow=div("ev-provshow","—");
 c.addEventListener("input",function(){var cm=evComune(c.value);pShow.textContent=cm?evProvName(cm[1]):"—";pShow.className="ev-provshow"+(cm?" on":"");});
 // immagine: si rimpicciolisce sul telefono prima di salvarla
 var img="",imgBox=div("ev-imgbox"),file=document.createElement("input");file.type="file";file.accept="image/*,application/pdf,.pdf";file.style.display="none";
 var pick=document.createElement("button");pick.type="button";pick.className="ev-small";pick.textContent=evT("fImgBtn");pick.onclick=function(){file.click();};
 var prev=document.createElement("img");prev.className="ev-prev";prev.alt="";prev.style.display="none";
 var del=document.createElement("button");del.type="button";del.className="ev-small danger";del.textContent=evT("fImgDel");del.style.display="none";
 del.onclick=function(){img="";prev.style.display="none";del.style.display="none";};
 imgBox.appendChild(prev);imgBox.appendChild(pick);imgBox.appendChild(del);imgBox.appendChild(file);
 file.onchange=function(){var fl=file.files&&file.files[0];if(!fl)return;file.value="";
  f.set(evT("readPdf"),true);pick.disabled=true;
  // si carica la locandina e si ritaglia nel formato fisso 4:5 (si sposta e si ingrandisce col dito)
  evLoadSrc(fl,function(src,sw,sh){pick.disabled=false;if(!src){f.set(evT("eImg"));return;}f.set("");
   evCrop(src,sw,sh,function(data){if(!data)return;img=data;prev.src=data;prev.style.display="block";del.style.display="";});});};
 // in modifica: si parte dai dati dell'evento
 if(ED&&ED.e){var E=ED.e;kSel.value=evKind(E.k||"")[0]===E.k?E.k:"";t.value=E.t||"";d.value=E.d||"";h.value=E.h||"";l.value=E.l||"";c.value=E.c||"";
  x.value=E.x||"";u.value=E.u||"";var cm0=evComune(c.value);if(cm0){pShow.textContent=evProvName(cm0[1]);pShow.className="ev-provshow on";}
  if(E.img&&/^data:image\//.test(E.img)){img=E.img;prev.src=img;prev.style.display="block";del.style.display="";}}
 var card=div("ac-card");
 [evField(evT("fKind"),kSel),evField(evT("fTitle"),t),evField(evT("fDate"),d),evField(evT("fTime"),h),evField(evT("fPlace"),l),evField(evT("fTown"),c),evField(evT("fProv"),pShow),
  evField(evT("fDesc"),x),evField(evT("fLink"),u),evField(evT("fImg"),imgBox)].forEach(function(fd){card.appendChild(fd);});
 w.appendChild(card);w.appendChild(dl);
 var msg=div("ac-msg");msg.setAttribute("role","alert");w.appendChild(msg);
 var f={set:function(s,ok){msg.textContent=s||"";msg.className="ac-msg"+(ok?" ok":"");}};
 var sup=!!S.evSuper;
 var b=document.createElement("button");b.type="button";b.className="ebtn ac-go";b.textContent=ED?(sup?evT("saveEdit"):evT("sendEdit")):(sup?evT("publish"):evT("send"));w.appendChild(b);
 var busy=false;
 b.onclick=function(){
  if(busy)return;f.set("");
  if(!kSel.value){f.set(evT("eKind"));return;}
  var e={k:kSel.value,t:t.value.trim(),d:d.value,h:h.value,l:l.value.trim(),c:c.value.trim(),x:x.value.trim(),u:u.value.trim()};
  if(!e.t){f.set(evT("eTitle"));return;}
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.d)||e.d<evToday()){f.set(evT("eDate"));return;}
  if(!e.l){f.set(evT("ePlace"));return;}
  if(!e.c){f.set(evT("eTown"));return;}
  var cm=evComune(e.c);if(!cm){f.set(evT("eTownL"));return;}e.c=cm[0];e.p=cm[1];
  if(e.u&&!/^https:\/\/[^\s"'<>]+$/.test(e.u)){f.set(evT("eLink"));return;}
  if(!e.h)delete e.h;if(!e.x)delete e.x;if(!e.u)delete e.u;if(img)e.img=img;
  busy=true;b.disabled=true;var old=b.textContent;b.textContent=evT("busy");
  var id=ED?ED.id:Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  acctToken().then(function(s){
   e.at=Date.now();
   if(sup){
    // Filòs: la modifica vale subito; l'evento resta di chi l'ha proposto
    e.by=(ED&&ED.e&&ED.e.by)||s.localId;e.v=(ED&&ED.e&&ED.e.v)||getPubCode()||"";
    if(ED&&ED.src==="evp"){if(ED.e.ed)e.ed=true;return acctDb("PUT","filos_evp/"+id,s.idToken,e);}
    return acctDb("PUT","filos_ev/"+id,s.idToken,e);
   }
   // gestore: la modifica (anche di un evento già pubblicato) passa dall'approvazione
   e.by=s.localId;e.v=getPubCode()||"";if(ED&&(ED.src==="ev"||ED.e.ed))e.ed=true;
   return acctDb("PUT","filos_evp/"+id,s.idToken,e).then(function(){return acctDb("PUT","filos_evu/"+s.localId+"/"+id,s.idToken,true);});
  }).then(function(){
   f.set(ED?(sup?evT("savedEdit"):evT("sentEdit")):(sup?evT("published"):evT("sent")),true);b.textContent=old;
   setTimeout(evBack,1600);
  },function(err){
   busy=false;b.disabled=false;b.textContent=old;
   if(err&&err.code==="RELOGIN"){f.set(evT("relogin"));var a=document.createElement("button");a.type="button";a.className="ac-link";a.textContent=evT("login");
    a.onclick=function(){S.acctScreen="login";S.acctEmail=acLS("filos_acct_email");S.screen="analytics";render();};w.appendChild(a);return;}
   f.set(err&&err.code==="NET"?acT("eNet"):evT("err"));
  });
 };
 var cn=document.createElement("button");cn.type="button";cn.className="ac-link";cn.textContent=evT("cancel");cn.onclick=evBack;w.appendChild(cn);
}
// Rimpicciolisce la locandina (lato lungo 1200 px, JPEG) per non appesantire l'app.
// Se è un PDF, si usa la prima pagina (PDF.js si carica solo in quel momento).
var EV_IMG_MAX=280000;
function evCanvasToJpeg(src,w,h){
 var m=1200,sc=Math.min(1,m/Math.max(w,h)),cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(w*sc));cv.height=Math.max(1,Math.round(h*sc));
 var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(src,0,0,cv.width,cv.height);
 var q=0.8,out=cv.toDataURL("image/jpeg",q);
 while(out.length>EV_IMG_MAX&&q>0.45){q-=0.08;out=cv.toDataURL("image/jpeg",q);}
 if(out.length>EV_IMG_MAX&&sc>0){var c2=document.createElement("canvas");c2.width=Math.round(cv.width*0.7);c2.height=Math.round(cv.height*0.7);
  var x2=c2.getContext("2d");x2.fillStyle="#fff";x2.fillRect(0,0,c2.width,c2.height);x2.drawImage(cv,0,0,c2.width,c2.height);out=c2.toDataURL("image/jpeg",0.7);}
 return out.length<=EV_IMG_MAX&&/^data:image\/jpeg;base64,/.test(out)?out:null;
}
var EV_PDF=null;
function evPdfLib(){
 if(EV_PDF)return EV_PDF;
 EV_PDF=new Promise(function(ok,ko){
  if(window.pdfjsLib){ok(window.pdfjsLib);return;}
  var sc=document.createElement("script");sc.src="lib/pdfjs/pdf.min.js?v=3.11.174";
  sc.onload=function(){var L=window.pdfjsLib;if(!L){ko();return;}L.GlobalWorkerOptions.workerSrc="lib/pdfjs/pdf.worker.min.js?v=3.11.174";ok(L);};
  sc.onerror=function(){EV_PDF=null;ko();};document.head.appendChild(sc);
 });
 return EV_PDF;
}
function evLoadSrc(fl,cb){
 var done=false,end=function(a,w,h){if(done)return;done=true;cb(a,w,h);};
 var isPdf=fl.type==="application/pdf"||/\.pdf$/i.test(fl.name||"");
 if(isPdf){
  if(fl.size>25*1024*1024){end(null);return;}
  var rd0=new FileReader();rd0.onerror=function(){end(null);};
  rd0.onload=function(){
   evPdfLib().then(function(L){return L.getDocument({data:new Uint8Array(rd0.result),isEvalSupported:false}).promise;})
    .then(function(doc){return doc.getPage(1).then(function(pg){
     var v1=pg.getViewport({scale:1}),sc=Math.min(3,1800/Math.max(v1.width,v1.height)),vp=pg.getViewport({scale:sc});
     var cv=document.createElement("canvas");cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);
     var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);
     return pg.render({canvasContext:cx,viewport:vp}).promise.then(function(){try{doc.destroy();}catch(x){}return cv;});
    });})
    .then(function(cv){end(cv,cv.width,cv.height);},function(){end(null);});
  };
  rd0.readAsArrayBuffer(fl);return;
 }
 if(!/^image\//.test(fl.type||"")){end(null);return;}
 var rd=new FileReader();rd.onerror=function(){end(null);};
 rd.onload=function(){var im=new Image();im.onerror=function(){end(null);};im.onload=function(){end(im,im.naturalWidth||im.width,im.naturalHeight||im.height);};im.src=rd.result;};
 rd.readAsDataURL(fl);
}
// Ritaglio guidato nel formato fisso delle locandine (4:5): si trascina e si ingrandisce (due dita o cursore)
var EV_CROP_W=960,EV_CROP_H=1200;
function evCrop(src,sw,sh,cb){
 var ov=div("ev-crop"),root=document.getElementById("root");root.appendChild(ov);
 ov.appendChild(div("ev-crop-t",evT("cropT")));
 var fr=div("ev-crop-fr");ov.appendChild(fr);
 var cv=document.createElement("canvas");cv.className="ev-crop-cv";fr.appendChild(cv);
 ov.appendChild(div("ev-crop-h",evT("cropH")));
 var zm=document.createElement("input");zm.type="range";zm.className="ev-crop-z";zm.min="0";zm.max="100";zm.value="0";zm.setAttribute("aria-label",evT("cropZ"));ov.appendChild(zm);
 var bt=div("ev-crop-b");ov.appendChild(bt);
 var no=document.createElement("button");no.type="button";no.className="ebtn out";no.textContent=evT("cancel");
 var ok=document.createElement("button");ok.type="button";ok.className="ebtn";ok.textContent=evT("cropOk");
 bt.appendChild(no);bt.appendChild(ok);
 var FW=0,FH=0,minS=1,sc=1,ox=0,oy=0,dpr=Math.min(2,window.devicePixelRatio||1);
 function layout(){
  // la cornice deve stare nello schermo insieme a titolo, cursore e pulsanti anche sui telefoni bassi
  FW=Math.max(180,Math.min(fr.parentNode.clientWidth-40,380,Math.floor((window.innerHeight-290)/1.25)));FH=Math.round(FW*1.25);
  fr.style.width=FW+"px";fr.style.height=FH+"px";cv.width=Math.round(FW*dpr);cv.height=Math.round(FH*dpr);cv.style.width=FW+"px";cv.style.height=FH+"px";
  minS=Math.max(FW/sw,FH/sh);if(sc<minS)sc=minS;clamp();draw();
 }
 function clamp(){var w=sw*sc,h=sh*sc;ox=Math.min(0,Math.max(FW-w,ox));oy=Math.min(0,Math.max(FH-h,oy));}
 function draw(){var c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle="#fff";c.fillRect(0,0,FW,FH);c.drawImage(src,ox,oy,sw*sc,sh*sc);}
 function zoomTo(ns,cx,cy){ns=Math.max(minS,Math.min(minS*4,ns));var k=ns/sc;ox=cx-(cx-ox)*k;oy=cy-(cy-oy)*k;sc=ns;clamp();draw();zm.value=String(Math.round((Math.log(sc/minS)/Math.log(4))*100));}
 // posizione iniziale: centrata e a riempire
 sc=0;layout();sc=minS;ox=(FW-sw*sc)/2;oy=(FH-sh*sc)/2;clamp();draw();
 var pts={},lastD=0,lastC=null;
 function cen(){var a=Object.keys(pts).map(function(k){return pts[k];});var x=0,y=0;a.forEach(function(p){x+=p.x;y+=p.y;});return {x:x/a.length,y:y/a.length,n:a.length,a:a};}
 function rel(e){var r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
 cv.addEventListener("pointerdown",function(e){pts[e.pointerId]=rel(e);try{cv.setPointerCapture(e.pointerId);}catch(x){}var c=cen();lastC=c;lastD=c.n>1?Math.hypot(c.a[0].x-c.a[1].x,c.a[0].y-c.a[1].y):0;e.preventDefault();});
 cv.addEventListener("pointermove",function(e){if(!pts[e.pointerId])return;pts[e.pointerId]=rel(e);var c=cen();
  if(lastC&&lastC.n===c.n){ox+=c.x-lastC.x;oy+=c.y-lastC.y;clamp();
   if(c.n>1){var d=Math.hypot(c.a[0].x-c.a[1].x,c.a[0].y-c.a[1].y);if(lastD>0)zoomTo(sc*d/lastD,c.x,c.y);lastD=d;}else draw();}
  lastC=c;});
 function up(e){delete pts[e.pointerId];var c=cen();lastC=c.n?c:null;lastD=c.n>1?Math.hypot(c.a[0].x-c.a[1].x,c.a[0].y-c.a[1].y):0;}
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 cv.addEventListener("wheel",function(e){e.preventDefault();var p=rel(e);zoomTo(sc*(e.deltaY<0?1.08:1/1.08),p.x,p.y);},{passive:false});
 zm.addEventListener("input",function(){zoomTo(minS*Math.pow(4,(+zm.value)/100),FW/2,FH/2);});
 function close(){ov.remove();window.removeEventListener("resize",layout);}
 window.addEventListener("resize",layout);
 no.onclick=function(){close();cb(null);};
 ok.onclick=function(){
  var out=document.createElement("canvas");out.width=EV_CROP_W;out.height=EV_CROP_H;var k=EV_CROP_W/FW,c=out.getContext("2d");
  c.fillStyle="#fff";c.fillRect(0,0,out.width,out.height);c.drawImage(src,ox*k,oy*k,sw*sc*k,sh*sc*k);
  var q=.82,d=out.toDataURL("image/jpeg",q);while(d.length>EV_IMG_MAX&&q>.4){q-=.08;d=out.toDataURL("image/jpeg",q);}
  close();cb(d.length<=EV_IMG_MAX?d:null);
 };
}
// Filòs: eventi pubblicati, con «Togli»
function evRenderPublished(){
 clr();addBackArrow(evBack);
 var w=div("ev-wrap");document.getElementById("root").appendChild(w);
 w.appendChild(el("h2","ev-title",evT("pubList")));
 var box=div("ev-list");w.appendChild(box);box.appendChild(div("ev-empty",evT("loading")));
 evGetPublic().then(function(obj){
  S.evCache=obj||{};S.evCacheAt=Date.now();box.innerHTML="";
  var list=evList(S.evCache);if(!list.length){box.appendChild(div("ev-empty","—"));return;}
  list.forEach(function(e){
   var act=div("ev-act"),rm=document.createElement("button");rm.type="button";rm.className="ev-small danger";rm.textContent=evT("remove");
   var md=document.createElement("button");md.type="button";md.className="ev-small";md.textContent=evT("edit");md.onclick=function(){evEdit(e.id,S.evCache[e.id],"ev");};
   act.appendChild(md);act.appendChild(rm);
   var card=evCard(e,"",act);box.appendChild(card);
   rm.onclick=function(){if(!confirmSafe(evT("removeQ")))return;rm.disabled=true;
    acctToken().then(function(s){return acctDb("DELETE","filos_ev/"+e.id,s.idToken);}).then(function(){delete S.evCache[e.id];card.remove();},function(){rm.disabled=false;alert(evT("err"));});};
  });
 },function(){box.innerHTML="";box.appendChild(div("ev-empty",evT("offline")));});
}
// Filòs: eventi da approvare
function evRenderApprove(){
 clr();addBackArrow(evBack);
 var w=div("ev-wrap");document.getElementById("root").appendChild(w);
 w.appendChild(el("h2","ev-title",evT("toApprove")));
 var box=div("ev-list");w.appendChild(box);box.appendChild(div("ev-empty",evT("loading")));
 acctToken().then(function(s){
  return acctDb("GET","filos_evp",s.idToken).then(function(obj){
   box.innerHTML="";var n=0;
   Object.keys(obj||{}).sort().forEach(function(id){
    var e=evClean(id,obj[id]);if(!e)return;n++;
    var act=div("ev-act");
    var ok=document.createElement("button");ok.type="button";ok.className="ev-small ok";ok.textContent=evT("approve");
    var no=document.createElement("button");no.type="button";no.className="ev-small danger";no.textContent=evT("refuse");
    var md=document.createElement("button");md.type="button";md.className="ev-small";md.textContent=evT("edit");md.onclick=function(){evEdit(id,obj[id],"evp");};
    act.appendChild(ok);act.appendChild(md);act.appendChild(no);
    var card=evCard(e,"",act);box.appendChild(card);
    if(obj[id]&&obj[id].ed){var bd=card.querySelector(".ev-body");if(bd)bd.insertBefore(div("ev-editnote",evT("isEdit")),bd.firstChild);}
    ok.onclick=function(){var raw=JSON.parse(JSON.stringify(obj[id]));delete raw.ed;ok.disabled=no.disabled=true;
     acctDb("PUT","filos_ev/"+id,s.idToken,raw).then(function(){return acctDb("DELETE","filos_evp/"+id,s.idToken);}).then(function(){card.remove();},function(){ok.disabled=no.disabled=false;alert(evT("err"));});};
    no.onclick=function(){if(!confirmSafe(evT("refuseQ")))return;ok.disabled=no.disabled=true;
     acctDb("DELETE","filos_evp/"+id,s.idToken).then(function(){card.remove();},function(){ok.disabled=no.disabled=false;alert(evT("err"));});};
   });
   if(!n)box.appendChild(div("ev-empty","—"));
  });
 }).catch(function(){box.innerHTML="";box.appendChild(div("ev-empty",evT("err")));});
}
// Riquadro in home (accanto a «Di stagione»)
// EVENTI IN PAUSA (decisione dell'utente del 09/12/2026): la sezione è stata sostituita dal Menu in home.
// Tutto il codice resta qui: per riaccenderla basta mettere EVENTI_ON=true.
var EVENTI_ON=false;
function evHomeTile(){
 var b=document.createElement("button");b.type="button";b.className="season-cb ev-cb";b.style.setProperty("--c","#3B82F6");
 var st=div("season-txt");
 st.appendChild(el("span","season-tag",evT("tag")));
 st.appendChild(el("span","season-name",evT("title")));
 st.appendChild(el("span","season-sub",evT("sub")));
 b.appendChild(st);b.appendChild(div("season-go"));if(typeof homeIco==="function")b.appendChild(homeIco("pin"));
 b.onclick=evOpen;return b;
}
