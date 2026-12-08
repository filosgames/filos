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
  fDesc:"Descrizione breve",fLink:"Link (facoltativo)",fLinkPH:"https://…",fImg:"Locandina o foto (facoltativa)",fImgBtn:"Scegli un'immagine",fImgDel:"Togli l'immagine",
  send:"Invia per l'approvazione",publish:"Pubblica subito",sent:"Evento inviato! Lo vedranno tutti appena Filòs lo approva.",published:"Evento pubblicato!",
  eTitle:"Scrivi il titolo",eDate:"Scegli una data di oggi o dei prossimi giorni",ePlace:"Scrivi il luogo",eTown:"Scrivi il comune",eProv:"Scegli la provincia",eLink:"Il link deve iniziare con https://",eImg:"Questa immagine non si può usare: prova con un'altra",
  relogin:"Per continuare entra di nuovo con l'email e la password del locale.",login:"Accedi",back:"Indietro",cancel:"Annulla",busy:"Un momento…",err:"Non è stato possibile salvare: riprova"},
 en:{tag:"Veneto",title:"Events",sub:"What's on around you",screen:"Events in Veneto",all:"All",
  none:"No events coming up here for now. Check back in the next few days!",loading:"Loading events…",offline:"Can't load the events: check your connection.",
  link:"Find out more",today:"Today",tomorrow:"Tomorrow",near:"Near you",
  mgr:"For venues",propose:"Suggest an event",mine:"Your events",pending:"Waiting for approval",approved:"Approved",refused:"Not approved",
  myProv:"Your venue's province",myProvHint:"Used to show your customers the events in your area first.",saved:"Saved",
  toApprove:"To approve",approve:"Approve",refuse:"Reject",remove:"Remove",removeQ:"Remove this event?",refuseQ:"Reject this event?",
  formTitle:"New event",fTitle:"Title",fDate:"Date",fTime:"Time",fPlace:"Place",fPlacePH:"E.g. Piazza dei Signori",fTown:"Town",fProv:"Province",
  fDesc:"Short description",fLink:"Link (optional)",fLinkPH:"https://…",fImg:"Poster or photo (optional)",fImgBtn:"Choose an image",fImgDel:"Remove the image",
  send:"Send for approval",publish:"Publish now",sent:"Event sent! Everyone will see it as soon as Filòs approves it.",published:"Event published!",
  eTitle:"Type the title",eDate:"Choose today or a coming date",ePlace:"Type the place",eTown:"Type the town",eProv:"Choose the province",eLink:"The link must start with https://",eImg:"This image can't be used: try another one",
  relogin:"To continue, sign in again with the venue's email and password.",login:"Sign in",back:"Back",cancel:"Cancel",busy:"Just a moment…",err:"Couldn't save: try again"},
 es:{tag:"Véneto",title:"Eventos",sub:"Qué pasa a tu alrededor",screen:"Eventos en el Véneto",all:"Todas",
  none:"Por ahora no hay eventos previstos aquí. ¡Vuelve a mirar en los próximos días!",loading:"Cargando eventos…",offline:"No puedo cargar los eventos: revisa la conexión.",
  link:"Más información",today:"Hoy",tomorrow:"Mañana",near:"Cerca de ti",
  mgr:"Para los locales",propose:"Proponer un evento",mine:"Tus eventos",pending:"Pendiente de aprobación",approved:"Aprobado",refused:"No aprobado",
  myProv:"Provincia de tu local",myProvHint:"Sirve para mostrar primero a tus clientes los eventos de tu zona.",saved:"Guardado",
  toApprove:"Por aprobar",approve:"Aprobar",refuse:"Rechazar",remove:"Quitar",removeQ:"¿Quitar este evento?",refuseQ:"¿Rechazar este evento?",
  formTitle:"Nuevo evento",fTitle:"Título",fDate:"Fecha",fTime:"Hora",fPlace:"Lugar",fPlacePH:"Ej. Piazza dei Signori",fTown:"Municipio",fProv:"Provincia",
  fDesc:"Descripción breve",fLink:"Enlace (opcional)",fLinkPH:"https://…",fImg:"Cartel o foto (opcional)",fImgBtn:"Elegir una imagen",fImgDel:"Quitar la imagen",
  send:"Enviar para aprobación",publish:"Publicar ya",sent:"¡Evento enviado! Lo verán todos en cuanto Filòs lo apruebe.",published:"¡Evento publicado!",
  eTitle:"Escribe el título",eDate:"Elige hoy o una fecha próxima",ePlace:"Escribe el lugar",eTown:"Escribe el municipio",eProv:"Elige la provincia",eLink:"El enlace debe empezar por https://",eImg:"Esta imagen no se puede usar: prueba con otra",
  relogin:"Para continuar, entra otra vez con el email y la contraseña del local.",login:"Entrar",back:"Atrás",cancel:"Cancelar",busy:"Un momento…",err:"No se ha podido guardar: inténtalo de nuevo"}
};
function evT(k){var L=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";return (EV_TXT[L]&&EV_TXT[L][k])||EV_TXT.it[k]||k;}
function evProvName(c){for(var i=0;i<EV_PROV.length;i++)if(EV_PROV[i][0]===c)return EV_PROV[i][1];return "";}
function evToday(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function evAddDays(iso,n){var p=iso.split("-");var d=new Date(+p[0],+p[1]-1,+p[2]+n);return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function evDateLabel(e){
 var t=evToday();if(e.d===t)return evT("today")+(e.h?" · "+e.h:"");if(e.d===evAddDays(t,1))return evT("tomorrow")+(e.h?" · "+e.h:"");
 var p=e.d.split("-");var loc=LANG==="en"?"en-GB":LANG==="es"?"es-ES":"it-IT";
 var s="";try{s=new Date(+p[0],+p[1]-1,+p[2]).toLocaleDateString(loc,{weekday:"short",day:"numeric",month:"long"});}catch(x){s=p[2]+"/"+p[1];}
 return s.charAt(0).toUpperCase()+s.slice(1)+(e.h?" · "+e.h:"");
}
// Controlli sui dati (anche quelli che arrivano da Firebase)
function evClean(id,e){
 if(!e||typeof e!=="object")return null;
 var o={id:id,t:String(e.t||"").slice(0,80),d:String(e.d||""),h:String(e.h||""),l:String(e.l||"").slice(0,80),c:String(e.c||"").slice(0,60),p:String(e.p||""),
  x:String(e.x||"").slice(0,300),u:String(e.u||""),img:String(e.img||""),by:String(e.by||""),v:String(e.v||"")};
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
function evOpen(){S.evMode="list";S.evFilter=S.evFilter||"";S.screen="eventi";render();window.scrollTo(0,0);}
function renderEventi(){
 if(S.evMode==="form"){evRenderForm();return;}
 if(S.evMode==="approve"){evRenderApprove();return;}
 clr();addBackArrow(goHome);
 var w=div("ev-wrap");document.getElementById("root").appendChild(w);
 w.appendChild(el("h2","ev-title",evT("screen")));
 var vp=evVenueProv();
 // filtro per provincia
 var chips=div("ev-chips");
 [["",evT("all")]].concat(EV_PROV).forEach(function(pv){
  var b=document.createElement("button");b.type="button";b.className="ev-chip"+((S.evFilter||"")===pv[0]?" on":"");
  b.textContent=pv[1]+(vp&&pv[0]===vp?" •":"");b.onclick=function(){S.evFilter=pv[0];renderEventi();};chips.appendChild(b);
 });
 w.appendChild(chips);
 var listBox=div("ev-list");w.appendChild(listBox);
 listBox.appendChild(div("ev-empty",evT("loading")));
 var mgr=div("ev-mgr");w.appendChild(mgr);
 evGetPublic().then(function(obj){
  S.evCache=obj||{};evFillList(listBox);
 },function(){listBox.innerHTML="";listBox.appendChild(div("ev-empty",evT("offline")));});
 evRenderMgr(mgr);
}
function evFillList(listBox){
 listBox.innerHTML="";
 var vp=evVenueProv(),all=evList(S.evCache),f=S.evFilter||"";
 var list=all.filter(function(e){return !f||e.p===f;});
 if(!list.length){listBox.appendChild(div("ev-empty",evT("none")));return;}
 list.forEach(function(e){listBox.appendChild(evCard(e,vp));});
}
function evCard(e,vp,actions){
 var c=div("ev-card");
 if(e.img){var im=document.createElement("img");im.className="ev-img";im.alt="";im.src=e.img;im.loading="lazy";c.appendChild(im);}
 var b=div("ev-body");c.appendChild(b);
 var top=div("ev-when");top.appendChild(el("span","",evDateLabel(e)));
 if(vp&&e.p===vp)top.appendChild(el("span","ev-near",evT("near")));
 b.appendChild(top);
 b.appendChild(div("ev-name",e.t));
 b.appendChild(div("ev-where",(e.l?e.l+" · ":"")+e.c+" ("+e.p+")"));
 if(e.x)b.appendChild(div("ev-desc",e.x));
 if(e.u){var a=document.createElement("a");a.className="ev-link";a.href=e.u;a.target="_blank";a.rel="noopener noreferrer";a.textContent=evT("link");b.appendChild(a);}
 if(S.evSuper&&!actions){var rm=document.createElement("button");rm.type="button";rm.className="ev-small danger";rm.textContent=evT("remove");
  rm.onclick=function(){if(!confirmSafe(evT("removeQ")))return;acctToken().then(function(s){return acctDb("DELETE","filos_ev/"+e.id,s.idToken);}).then(function(){delete S.evCache[e.id];renderEventi();},function(){alert(evT("err"));});};b.appendChild(rm);}
 if(actions)b.appendChild(actions);
 return c;
}
// Parte per i gestori (e per Filòs)
function evRenderMgr(box){
 if(!acctHas())return;
 box.appendChild(div("ev-mgr-t",evT("mgr")));
 var go=document.createElement("button");go.type="button";go.className="ebtn ev-go";go.textContent=evT("propose");
 go.onclick=function(){S.evMode="form";S.evDraft=null;renderEventi();window.scrollTo(0,0);};box.appendChild(go);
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
   ap.onclick=function(){S.evMode="approve";renderEventi();window.scrollTo(0,0);};box.insertBefore(ap,mine);
   if(S.evCache)evFillList(document.querySelector(".ev-list"));
  }
 });
 acctToken().then(function(s){
  return acctDb("GET","filos_evu/"+s.localId,s.idToken).then(function(ids){
   ids=Object.keys(ids||{});if(!ids.length)return;
   mine.appendChild(div("ev-mgr-t",evT("mine")));
   ids.sort().reverse().slice(0,10).forEach(function(id){
    var row=div("ev-mine-row");mine.appendChild(row);
    var pub=S.evCache&&S.evCache[id];
    var p=pub?Promise.resolve(pub):acctDb("GET","filos_evp/"+id,s.idToken).catch(function(){return null;});
    p.then(function(e){
     var st=pub?evT("approved"):(e?evT("pending"):evT("refused"));var src=pub||e;
     row.appendChild(el("span","ev-mine-n",(src&&src.t)||id));row.appendChild(el("span","ev-mine-s"+(pub?" ok":(e?"":" no")),st));
    });
   });
  });
 }).catch(function(){});
}
// Modulo del nuovo evento
function evField(label,input,hint){var f=div("ac-field");f.appendChild(el("label","ac-lbl",label));f.appendChild(input);if(hint)f.appendChild(div("ac-hint",hint));return f;}
function evInput(type,ph,max){var i=document.createElement("input");i.type=type;i.className="ac-in";if(ph)i.placeholder=ph;if(max)i.maxLength=max;return i;}
function evRenderForm(){
 clr();addBackArrow(function(){S.evMode="list";renderEventi();});
 var w=div("ac-wrap ev-form");document.getElementById("root").appendChild(w);
 w.appendChild(div("ac-title",evT("formTitle")));
 if(!acctHas()){w.appendChild(div("ac-sub",evT("relogin")));return;}
 var t=evInput("text","",80),d=evInput("date"),h=evInput("time"),l=evInput("text",evT("fPlacePH"),80),c=evInput("text","",60),
  x=document.createElement("textarea"),u=evInput("url",evT("fLinkPH"),300),p=document.createElement("select");
 x.className="ac-in ev-ta";x.maxLength=300;x.rows=3;d.min=evToday();
 p.className="ac-in";var o0=document.createElement("option");o0.value="";o0.textContent="—";p.appendChild(o0);
 EV_PROV.forEach(function(pv){var o=document.createElement("option");o.value=pv[0];o.textContent=pv[1];p.appendChild(o);});
 var vp=(pubProfileCached(getPubCode())||{}).prov;if(vp)p.value=vp;
 // immagine: si rimpicciolisce sul telefono prima di salvarla
 var img="",imgBox=div("ev-imgbox"),file=document.createElement("input");file.type="file";file.accept="image/*";file.style.display="none";
 var pick=document.createElement("button");pick.type="button";pick.className="ev-small";pick.textContent=evT("fImgBtn");pick.onclick=function(){file.click();};
 var prev=document.createElement("img");prev.className="ev-prev";prev.alt="";prev.style.display="none";
 var del=document.createElement("button");del.type="button";del.className="ev-small danger";del.textContent=evT("fImgDel");del.style.display="none";
 del.onclick=function(){img="";prev.style.display="none";del.style.display="none";};
 imgBox.appendChild(prev);imgBox.appendChild(pick);imgBox.appendChild(del);imgBox.appendChild(file);
 file.onchange=function(){var fl=file.files&&file.files[0];if(!fl)return;evShrink(fl,function(data){if(!data){f.set(evT("eImg"));return;}img=data;prev.src=data;prev.style.display="block";del.style.display="";});file.value="";};
 var card=div("ac-card");
 [evField(evT("fTitle"),t),evField(evT("fDate"),d),evField(evT("fTime"),h),evField(evT("fPlace"),l),evField(evT("fTown"),c),evField(evT("fProv"),p),
  evField(evT("fDesc"),x),evField(evT("fLink"),u),evField(evT("fImg"),imgBox)].forEach(function(fd){card.appendChild(fd);});
 w.appendChild(card);
 var msg=div("ac-msg");msg.setAttribute("role","alert");w.appendChild(msg);
 var f={set:function(s,ok){msg.textContent=s||"";msg.className="ac-msg"+(ok?" ok":"");}};
 var sup=!!S.evSuper;
 var b=document.createElement("button");b.type="button";b.className="ebtn ac-go";b.textContent=sup?evT("publish"):evT("send");w.appendChild(b);
 var busy=false;
 b.onclick=function(){
  if(busy)return;f.set("");
  var e={t:t.value.trim(),d:d.value,h:h.value,l:l.value.trim(),c:c.value.trim(),p:p.value,x:x.value.trim(),u:u.value.trim()};
  if(!e.t){f.set(evT("eTitle"));return;}
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.d)||e.d<evToday()){f.set(evT("eDate"));return;}
  if(!e.l){f.set(evT("ePlace"));return;}
  if(!e.c){f.set(evT("eTown"));return;}
  if(!evProvName(e.p)){f.set(evT("eProv"));return;}
  if(e.u&&!/^https:\/\/[^\s"'<>]+$/.test(e.u)){f.set(evT("eLink"));return;}
  if(!e.h)delete e.h;if(!e.x)delete e.x;if(!e.u)delete e.u;if(img)e.img=img;
  busy=true;b.disabled=true;var old=b.textContent;b.textContent=evT("busy");
  var id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  acctToken().then(function(s){
   e.by=s.localId;e.v=getPubCode()||"";e.at=Date.now();
   if(sup)return acctDb("PUT","filos_ev/"+id,s.idToken,e);
   return acctDb("PUT","filos_evp/"+id,s.idToken,e).then(function(){return acctDb("PUT","filos_evu/"+s.localId+"/"+id,s.idToken,true);});
  }).then(function(){
   f.set(sup?evT("published"):evT("sent"),true);b.textContent=old;
   setTimeout(function(){S.evMode="list";renderEventi();window.scrollTo(0,0);},1600);
  },function(err){
   busy=false;b.disabled=false;b.textContent=old;
   if(err&&err.code==="RELOGIN"){f.set(evT("relogin"));var a=document.createElement("button");a.type="button";a.className="ac-link";a.textContent=evT("login");
    a.onclick=function(){S.acctScreen="login";S.acctEmail=acLS("filos_acct_email");S.screen="analytics";render();};w.appendChild(a);return;}
   f.set(err&&err.code==="NET"?acT("eNet"):evT("err"));
  });
 };
 var cn=document.createElement("button");cn.type="button";cn.className="ac-link";cn.textContent=evT("cancel");cn.onclick=function(){S.evMode="list";renderEventi();};w.appendChild(cn);
}
// Rimpicciolisce l'immagine (lato lungo 900 px, JPEG) per non appesantire l'app
function evShrink(fl,cb){
 if(!/^image\//.test(fl.type||"")){cb(null);return;}
 var rd=new FileReader();rd.onerror=function(){cb(null);};
 rd.onload=function(){var im=new Image();im.onerror=function(){cb(null);};im.onload=function(){
  var m=900,sc=Math.min(1,m/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);
  var cx=cv.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);
  var q=0.78,out=cv.toDataURL("image/jpeg",q);while(out.length>240000&&q>0.4){q-=0.1;out=cv.toDataURL("image/jpeg",q);}
  cb(out.length<=240000?out:null);};im.src=rd.result;};
 rd.readAsDataURL(fl);
}
// Filòs: eventi da approvare
function evRenderApprove(){
 clr();addBackArrow(function(){S.evMode="list";renderEventi();});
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
    act.appendChild(ok);act.appendChild(no);
    var card=evCard(e,"",act);box.appendChild(card);
    ok.onclick=function(){var raw=obj[id];ok.disabled=no.disabled=true;
     acctDb("PUT","filos_ev/"+id,s.idToken,raw).then(function(){return acctDb("DELETE","filos_evp/"+id,s.idToken);}).then(function(){card.remove();},function(){ok.disabled=no.disabled=false;alert(evT("err"));});};
    no.onclick=function(){if(!confirmSafe(evT("refuseQ")))return;ok.disabled=no.disabled=true;
     acctDb("DELETE","filos_evp/"+id,s.idToken).then(function(){card.remove();},function(){ok.disabled=no.disabled=false;alert(evT("err"));});};
   });
   if(!n)box.appendChild(div("ev-empty","—"));
  });
 }).catch(function(){box.innerHTML="";box.appendChild(div("ev-empty",evT("err")));});
}
// Riquadro in home (accanto a «Di stagione»)
function evHomeTile(){
 var b=document.createElement("button");b.type="button";b.className="season-cb ev-cb";b.style.setProperty("--c","#3B82F6");
 var st=div("season-txt");
 st.appendChild(el("span","season-tag",evT("tag")));
 st.appendChild(el("span","season-name",evT("title")));
 st.appendChild(el("span","season-sub",evT("sub")));
 b.appendChild(st);b.appendChild(div("season-go"));
 b.onclick=evOpen;return b;
}
