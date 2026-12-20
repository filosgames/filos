/*!
 * Filòs — © 2026 i titolari del progetto Filòs. Tutti i diritti riservati.
 * Codice e contenuti (giochi, regole, domande, testi, traduzioni) sono opere protette
 * dalla legge sul diritto d'autore (L. 633/1941). È vietata qualsiasi copia, riproduzione,
 * modifica, ridistribuzione o estrazione automatica, anche parziale, e l'uso per addestrare
 * sistemi di intelligenza artificiale, senza autorizzazione scritta dei titolari.
 * Contenuti marcati con filigrana digitale per l'identificazione di copie non autorizzate.
 */
try{console.log("%cFilòs — © 2026 Tutti i diritti riservati.%c\nCodice e contenuti protetti dal diritto d'autore. Copia e riuso vietati senza autorizzazione scritta. Contenuti protetti da filigrana digitale.","font-weight:700;font-size:14px","font-size:12px");}catch(e){}
// ── Domande sempre nuove ──
// Ogni gioco si ricorda (su questo telefono) le domande già uscite e pesca prima quelle mai viste:
// solo quando sono finite tutte si ricomincia il giro.
// "Ada ha vinto!" / "Ada wins!" / "¡Ada ha ganado!"
function winTxt(n){var t=String(T("qvWon")).trim();if(typeof LANG!=="undefined"&&LANG==="es")return "¡"+n+" "+t.replace(/^¡/,"");return n+" "+t;}
function fShuffle(a){for(var j=a.length-1;j>0;j--){var k=Math.floor(Math.random()*(j+1));var t=a[j];a[j]=a[k];a[k]=t;}return a;}
function freshPick(key,pool,n,avoid){
 var sk="filos_seen_"+key,seen=[];
 try{seen=JSON.parse(localStorage.getItem(sk)||"[]");if(!Array.isArray(seen))seen=[];}catch(e){seen=[];}
 avoid=avoid||[];
 var ok=pool.filter(function(x){return avoid.indexOf(x)<0;});
 var fresh=fShuffle(ok.filter(function(x){return seen.indexOf(x)<0;}));
 var pick;
 if(fresh.length>=n){pick=fresh.slice(0,n);seen=seen.concat(pick);}
 else{
  // giro finito: prima le ultime mai viste, poi le altre (non quelle appena giocate)
  var rest=fShuffle(ok.filter(function(x){return fresh.indexOf(x)<0;}));
  var recent=seen.slice(-n);rest.sort(function(a,b){return (recent.indexOf(a)>=0?1:0)-(recent.indexOf(b)>=0?1:0);});
  pick=fresh.concat(rest).slice(0,n);seen=pick.slice(fresh.length);
 }
 try{localStorage.setItem(sk,JSON.stringify(seen.slice(-400)));}catch(e){}
 return pick;
}
// Mazzi (frasi, parole, domande): prima le carte mai uscite, poi quelle viste da più tempo
function freshSeen(key){try{var a=JSON.parse(localStorage.getItem("filos_seen_"+key)||"[]");return Array.isArray(a)?a:[];}catch(e){return [];}}
function freshOrder(key,n){
 var seen=freshSeen(key);var fresh=[],old=[];
 for(var i=0;i<n;i++){if(seen.indexOf(i)<0)fresh.push(i);else old.push(i);}
 fShuffle(fresh);old.sort(function(a,b){return seen.indexOf(a)-seen.indexOf(b);});
 return fresh.concat(old);
}
function freshMark(key,items){
 if(!Array.isArray(items))items=[items];
 var seen=freshSeen(key).filter(function(x){return items.indexOf(x)<0;}).concat(items);
 try{localStorage.setItem("filos_seen_"+key,JSON.stringify(seen.slice(-600)));}catch(e){}
}
// Bandiere: le risposte sbagliate sono bandiere che si somigliano (colori e disegno), facili da confondere
function flagOpts(qi,n){
 n=n||4;
 var sim=(typeof FLAG_SIM!=="undefined"&&FLAG_SIM[qi])?FLAG_SIM[qi].slice():[];
 var tier=(typeof FLAG_TIER!=="undefined")?FLAG_TIER:null;
 var cand=tier?sim.filter(function(j){return tier[j]<=tier[qi]+1;}):sim;
 if(cand.length<n-1)cand=sim;
 var others=fShuffle(cand.slice(0,Math.max(n-1,5))).slice(0,n-1);
 if(others.length<n-1){var tot=(typeof FLAG_TIER!=="undefined")?FLAG_TIER.length:0;for(var k=0;k<tot&&others.length<n-1;k++)if(k!==qi&&others.indexOf(k)<0)others.push(k);}
 return fShuffle([qi].concat(others));
}
var ANALYTICS={plays:[],ratings:{},menuClicks:{}};
try{var _d=localStorage.getItem("filos13");if(_d){var _p=JSON.parse(_d);ANALYTICS.plays=_p.plays||[];ANALYTICS.ratings=_p.ratings||{};ANALYTICS.menuClicks=_p.menuClicks||{};}}catch(e){}
function getPubCode(){try{return localStorage.getItem("filos_pub_code")||"";}catch(e){return "";}}
// Locale in cui si gioca: sul telefono del gestore il suo codice; sul telefono di un cliente
// il locale del tag NFC toccato (vale finché è valido l'accesso del tag, 2 ore)
function filosVenue(){
 var own=nfcCleanVenue(getPubCode());if(own)return own;
 try{if(isNfcValid())return nfcCleanVenue(localStorage.getItem("filos_nfc_venue")||"");}catch(e){}
 return "";
}
function fbUniqueKey(){return Date.now()+"_"+Math.random().toString(36).slice(2,7);}
// Statistiche del locale su Firebase: filos_stats/{locale}/{plays|ratings|menu|links}/{id}
// (senza nomi dei giocatori: servono solo i numeri)
function fbStat(kind,data,id){
 var v=filosVenue();if(!v||!window.fbDB||!window.fbSet||!window.fbRef)return null;
 id=id||fbUniqueKey();
 try{window.fbSet(window.fbRef(window.fbDB,"filos_stats/"+v+"/"+kind+"/"+id),data).catch(function(){});}catch(e){}
 return id;
}
function fbLogPlay(cat,game){S._playKey=fbStat("plays",{cat:String(cat||""),game:String(game||""),ts:Date.now()});S._playVenue=filosVenue();}
function fbLogRating(game,stars){fbStat("ratings",{game:String(game||""),stars:stars,ts:Date.now()});}
function saveA(){try{localStorage.setItem("filos13",JSON.stringify(ANALYTICS));}catch(e){}}
function logPlay(cat,game){S._playStart=Date.now();ANALYTICS.plays.push({cat:cat,game:game,ts:Date.now(),dur:0});saveA();fbLogPlay(cat,game);if(typeof pfAddPlay==="function")pfAddPlay(cat,game);}
function logPlayEnd(){
 if(!S._playStart)return;
 var dur=Math.round((Date.now()-S._playStart)/1000);
 var key=S._playKey,ven=S._playVenue;S._playKey=null;
 if(dur<2||dur>7200){S._playStart=null;return;} // ignora <2s o >2h (outlier)
 if(typeof pfEndPlay==="function")pfEndPlay(dur);
 if(ANALYTICS.plays.length){
 var last=ANALYTICS.plays[ANALYTICS.plays.length-1];
 if(!last.dur||last.dur===0)last.dur=dur;
 }
 // Durata anche nella partita salvata per il locale
 if(key&&ven&&ven===filosVenue()&&window.fbDB&&window.fbSet&&window.fbRef){try{window.fbSet(window.fbRef(window.fbDB,"filos_stats/"+ven+"/plays/"+key+"/dur"),dur).catch(function(){});}catch(e){}}
 S._playStart=null;
 saveA();
}
function logRating(game,stars){if(!ANALYTICS.ratings[game])ANALYTICS.ratings[game]={t:0,c:0};ANALYTICS.ratings[game].t+=stars;ANALYTICS.ratings[game].c++;saveA();fbLogRating(game,stars);}
function logMenuClick(tab,itemName){
 var key=tab+":"+itemName;
 ANALYTICS.menuClicks[key]=(ANALYTICS.menuClicks[key]||0)+1;
 saveA();
 fbStat("menu",{tab:String(tab||""),item:String(itemName||""),ts:Date.now()});
}

var PIN="1234";
/* PIN personale del gestore: si salva solo l'impronta, mai il PIN in chiaro. Finché non viene scelto vale 1234. */
function pinHash(p){var h1=0x811c9dc5,h2=0x01000193,s="filos-pin|"+String(p);for(var r=0;r<500;r++){for(var i=0;i<s.length;i++){h1^=s.charCodeAt(i);h1=Math.imul(h1,16777619)>>>0;h2=Math.imul(h2^s.charCodeAt(i),2654435761)>>>0;}s=h1.toString(16)+h2.toString(16)+String(p);}return h1.toString(16)+"-"+h2.toString(16);}
function pinCustom(){try{return !!localStorage.getItem("filos_pin_h");}catch(e){return false;}}
function pinOk(p){p=String(p||"");var h="";try{h=localStorage.getItem("filos_pin_h")||"";}catch(e){}return h?pinHash(p)===h:p===PIN;}
function pinSet(p){try{localStorage.setItem("filos_pin_h",pinHash(String(p)));return true;}catch(e){return false;}}
function pinValidNew(a,b){if(!/^[0-9]{4}$/.test(a||""))return "pinErrFormat";if(a===PIN)return "pinErrDefault";if(a!==b)return "pinErrMatch";return "";}
/* Dopo 5 PIN sbagliati si aspetta 30 secondi (poi 60, 120…) */
function pinLockLeft(){var u=0;try{u=+localStorage.getItem("filos_pin_until")||0;}catch(e){}return Math.max(0,Math.ceil((u-Date.now())/1000));}
function pinAttempt(p){
 if(pinLockLeft()>0)return false;
 if(pinOk(p)){try{localStorage.removeItem("filos_pin_fail");localStorage.removeItem("filos_pin_lv");}catch(e){}return true;}
 var f=0,lv=0;try{f=(+localStorage.getItem("filos_pin_fail")||0)+1;lv=+localStorage.getItem("filos_pin_lv")||0;}catch(e){}
 if(f>=5){f=0;lv++;try{localStorage.setItem("filos_pin_until",String(Date.now()+30000*Math.pow(2,Math.min(lv-1,5))));localStorage.setItem("filos_pin_lv",String(lv));}catch(e){}}
 try{localStorage.setItem("filos_pin_fail",String(f));}catch(e){}
 return false;
}
var logoTaps=0,logoTimer=null,idleTimer=null,IDLE_MS=5*60*1000;

// Join existing room


// Listen to room changes











// ── NOME GIOCATORE ──────────────────────────────
var FILOS_NAME = "";
var _savedName = "";
// Il nome non resta più sul telefono per sempre: vale solo per la serata (vedi data-profilo.js)
try { localStorage.removeItem("filos_player_name"); } catch(e){}
try { var _ses=JSON.parse(sessionStorage.getItem("filos_sera")||"null"); _savedName=(_ses&&typeof _ses.n==="string")?_ses.n:""; } catch(e){}
var FILOS_PUB_CODE = "";
try { FILOS_PUB_CODE = localStorage.getItem("filos_pub_code") || ""; } catch(e){}
var FILOS_PUB_NAME = "";
try { FILOS_PUB_NAME = localStorage.getItem("filos_pub_name") || ""; } catch(e){}

// ── TOKEN NFC ────────────────────────────────────
var NFC_TOKEN_DURATION = 2 * 60 * 60 * 1000; // 2 ore in ms
function getNfcToken(){try{return localStorage.getItem("filos_nfc_token")||"";}catch(e){return "";}}
function getNfcExpiry(){try{return parseInt(localStorage.getItem("filos_nfc_expiry")||"0",10);}catch(e){return 0;}}
function isNfcValid(){var t=getNfcToken();if(!t)return false;return Date.now()<getNfcExpiry();}
function setNfcToken(token){try{localStorage.setItem("filos_nfc_token",token);localStorage.setItem("filos_nfc_expiry",String(Date.now()+NFC_TOKEN_DURATION));}catch(e){}}
// ── SBLOCCO CON TAG NFC (verifica online) ─────────
// Il tag contiene un link ...?p=CODICE_LOCALE&t=CODICE_TAG.
// Su Firebase si salva solo l'impronta SHA-256 del codice tag (nfc_h/<locale>/h):
// leggerla non permette di sbloccare l'app.
var NFC_STATE={status:"idle",venue:"",tok:""}; // idle | checking | invalid | offline
function nfcRandom(n){var a="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789",out="";try{var b=new Uint8Array(n);crypto.getRandomValues(b);for(var i=0;i<n;i++)out+=a[b[i]%a.length];}catch(e){for(var j=0;j<n;j++)out+=a[Math.floor(Math.random()*a.length)];}return out;}
function nfcHash(venue,tok){
 var data=new TextEncoder().encode("filos:"+venue+":"+tok);
 return crypto.subtle.digest("SHA-256",data).then(function(buf){return Array.prototype.map.call(new Uint8Array(buf),function(x){return("0"+x.toString(16)).slice(-2);}).join("");});
}
function nfcCleanVenue(v){return String(v||"").toLowerCase().replace(/[^a-z0-9_]/g,"").slice(0,40);}
// Telefono del gestore (locale configurato dal pannello protetto da PIN): mai bloccato
function nfcIsOwnerDevice(){try{return !!localStorage.getItem("filos_pub_code");}catch(e){return false;}}
// INTERRUTTORE: metti true per riattivare il blocco con tag NFC
var CHEV='\u203a';
var STAR_SVG='<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';
var NFC_LOCK_ENABLED=false;
function nfcGateNeeded(){
 if(!NFC_LOCK_ENABLED)return false;
 if(NFC_STATE.status==="checking")return true;
 if(nfcIsOwnerDevice())return false;
 return !isNfcValid();
}
function nfcVerify(){
 var v=NFC_STATE.venue,t=NFC_STATE.tok;
 if(!v||!t){NFC_STATE.status="invalid";return;}
 NFC_STATE.status="checking";
 if(!fbDB||!fbGet||!fbRef||!window.crypto||!crypto.subtle){NFC_STATE.status="offline";if(typeof render==="function")render();return;}
 var done=false;
 var timer=setTimeout(function(){if(done)return;done=true;NFC_STATE.status="offline";if(typeof render==="function")render();},12000);
 Promise.all([nfcHash(v,t),fbGet(fbRef(fbDB,"nfc_h/"+v+"/h"))]).then(function(r){
  if(done)return;done=true;clearTimeout(timer);
  var saved=r[1]&&r[1].val?r[1].val():null;
  if(saved&&saved===r[0]){
   setNfcToken(t);try{localStorage.setItem("filos_nfc_venue",v);}catch(e){}
   NFC_STATE.status="idle";NFC_STATE.tok="";
  } else {NFC_STATE.status="invalid";}
  if(typeof render==="function")render();
 }).catch(function(){
  if(done)return;done=true;clearTimeout(timer);
  NFC_STATE.status="offline";if(typeof render==="function")render();
 });
}
// Legge il link del tag al caricamento e lo toglie dalla barra degli indirizzi
(function(){
 try{
  var params=new URLSearchParams(window.location.search);
  var t=params.get("t"),p=nfcCleanVenue(params.get("p"));
  if(t&&p&&/^[A-Za-z0-9]{8,64}$/.test(t)){
   NFC_STATE.venue=p;NFC_STATE.tok=t;
   params.delete("t");params.delete("p");
   var q=params.toString();
   try{history.replaceState(null,"",window.location.pathname+(q?"?"+q:"")+window.location.hash);}catch(e){}
   nfcVerify();
  }
 }catch(e){}
})();
// Pannello gestore: registra il locale e pubblica l'impronta del codice tag
function nfcOwnerKey(){try{return localStorage.getItem("filos_nfc_owner_key")||"";}catch(e){return "";}}
// Chiave del gestore registrata per il locale (la prima volta la registra; poi vale solo quella)
function nfcEnsureOwner(venue){
 var key=nfcOwnerKey();
 if(!key){key=nfcRandom(24);try{localStorage.setItem("filos_nfc_owner_key",key);}catch(e){}}
 return fbSet(fbRef(fbDB,"nfc_owner/"+venue+"/"+key),true).catch(function(){/* già registrato: va bene se la chiave è giusta */}).then(function(){return key;});
}
function nfcPublish(venue,cb){
 venue=nfcCleanVenue(venue);
 if(!venue){cb(false,"nopub");return;}
 if(!fbDB||!fbSet||!fbRef){cb(false,"offline");return;}
 var tok=nfcRandom(24);
 nfcEnsureOwner(venue).then(function(key){
  return nfcHash(venue,tok).then(function(h){return fbSet(fbRef(fbDB,"nfc_h/"+venue),{h:h,k:key,at:Date.now()});});
 }).then(function(){
  try{localStorage.setItem("filos_nfc_master_token",tok);localStorage.setItem("filos_nfc_master_venue",venue);}catch(e){}
  cb(true);
 }).catch(function(){cb(false,"denied");});
}
// ── PROFILO DEL LOCALE (logo tondo, link, menu e proposta del momento) ──
// Su Firebase: filos_pub/{locale}/p = {name, logo, url, txt, resetAt, at, menu, offer}  (leggibile da tutti)
//              filos_pub/{locale}/k = chiave del gestore (non leggibile: serve alle regole per permettere la scrittura)
// Sul telefono si tengono in memoria solo i campi piccoli (il menu con le foto si carica a fine partita).
var PUB_SMALL=["name","logo","url","txt","rv","resetAt","at","geo","prov"];
function pubSmall(p){if(!p||typeof p!=="object")return null;var o={};PUB_SMALL.forEach(function(k){if(p[k]!==undefined&&p[k]!==null)o[k]=p[k];});return o;}
function pubProfileCached(v){if(!v)return null;try{var x=JSON.parse(localStorage.getItem("filos_pubp_"+v)||"null");return x&&typeof x==="object"?x:null;}catch(e){return null;}}
function pubProfileCache(v,p){try{p=pubSmall(p);if(p)localStorage.setItem("filos_pubp_"+v,JSON.stringify(p));else localStorage.removeItem("filos_pubp_"+v);}catch(e){}}
var PUB_FETCHED={};
// Solo i campi piccoli (nome, logo, link): si leggono uno per uno, così non si scarica il menu con le foto
function pubProfileFetch(v,cb){
 if(!v||!fbDB||!fbGet||!fbRef){if(cb)cb(pubProfileCached(v));return;}
 Promise.all(PUB_SMALL.map(function(k){return fbGet(fbRef(fbDB,"filos_pub/"+v+"/p/"+k));})).then(function(r){
  var p={},any=false;PUB_SMALL.forEach(function(k,i){var x=r[i]&&r[i].val?r[i].val():null;if(x!==null&&x!==undefined){p[k]=x;any=true;}});
  if(!any)p=null;PUB_FETCHED[v]=Date.now();pubProfileCache(v,p);if(cb)cb(pubProfileCached(v));
 }).catch(function(){if(cb)cb(pubProfileCached(v));});
}
// Proposta del momento scelta dal gestore (sul suo telefono): {on, tab, name, note}
function offerLocal(){try{var o=JSON.parse(localStorage.getItem("filos_offer")||"null");return o&&typeof o==="object"?o:null;}catch(e){return null;}}
function offerSaveLocal(o){try{localStorage.setItem("filos_offer",JSON.stringify(o||null));}catch(e){}}
// Tipi dei prodotti (facoltativi) dentro Drink e Cibo
// Con i tipi (cocktail, birre, dolci…) servono più prodotti per categoria
var MENU_MAX=50;
var MENU_SUBS={
 drink:[["cocktail",{it:"Cocktail",en:"Cocktails",es:"Cócteles"}],["birre",{it:"Birre",en:"Beers",es:"Cervezas"}],["vini",{it:"Vini",en:"Wines",es:"Vinos"}],["super",{it:"Superalcolici",en:"Spirits",es:"Licores"}],["analc",{it:"Analcolici",en:"Soft drinks",es:"Sin alcohol"}]],
 food:[["antipasti",{it:"Antipasti",en:"Starters",es:"Entrantes"}],["primi",{it:"Primi",en:"First courses",es:"Primeros"}],["secondi",{it:"Secondi",en:"Main courses",es:"Segundos"}],["dolci",{it:"Dolci",en:"Desserts",es:"Postres"}]]
};
// Tipi vecchi non più mostrati (i prodotti che li avevano restano visibili in «Tutti»)
var MENU_SUBS_OLD={food:[["piatti",{it:"Da mangiare",en:"Food",es:"Para comer"}]]};
function menuSubName(tab,id){var f=(MENU_SUBS[tab]||[]).concat(MENU_SUBS_OLD[tab]||[]).filter(function(x){return x[0]===id;})[0];return f?(f[1][LANG]||f[1].it):"";}
// Menu pulito da pubblicare (solo i campi che servono ai clienti)
function pubMenuClean(m){
 var out={drink:[],food:[]};
 function arr(x){if(Array.isArray(x))return x;if(x&&typeof x==="object")return Object.keys(x).sort(function(a,b){return (+a)-(+b);}).map(function(k){return x[k];});return [];}
 ["drink","food"].forEach(function(t){arr(m&&m[t]).forEach(function(it){
  if(!it||!String(it.name||"").trim())return;
  var o={name:String(it.name).slice(0,60),desc:String(it.desc||"").slice(0,160),price:String(it.price||"").slice(0,12)};
  if(typeof it.photo==="string"&&/^data:image\//.test(it.photo)&&it.photo.length<400000)o.photo=it.photo;
  var al=arr(it.allergeni);if(al.length)o.allergeni=al.slice(0,14).map(String);
  if(it.sub&&menuSubName(t,it.sub))o.sub=it.sub;
  if(typeof it.ph==="string"&&/^[a-z0-9]{6,24}$/.test(it.ph))o.ph=it.ph;
  if(it.phe)o.phe=1;
  if(typeof mvParse==="function"&&mvParse(it.vid))o.vid=String(it.vid).trim().slice(0,300);
  if(typeof mvFileOk==="function"&&mvFileOk(it.vfile))o.vfile=it.vfile;
  if(typeof mvStClean==="function"&&Array.isArray(it.st)){var _sc=mvStClean(it);if(_sc)o.st=_sc;}
  out[t].push(o);
 });});
 return out;
}
function pubProfileSave(v,p,cb){
 v=nfcCleanVenue(v);
 if(!v){cb(false,"nopub");return;}
 if(!fbDB||!fbSet||!fbRef){cb(false,"offline");return;}
 // Prima si legge la versione sul server, così i campi non cambiati (es. il logo) non si perdono
 if(!PUB_FETCHED[v]||PUB_FETCHED[v]===1){pubProfileFetch(v,function(){PUB_FETCHED[v]=PUB_FETCHED[v]||Date.now();pubProfileSave2(v,p,cb);});return;}
 pubProfileSave2(v,p,cb);
}
function pubProfileSave2(v,p,cb){
 var base=pubProfileCached(v)||{};p=p||{};
 function pick(k){return p[k]!==undefined?p[k]:base[k];}
 var clean={name:String(pick("name")||"").slice(0,60),logo:String(pick("logo")||""),url:String(pick("url")||"").slice(0,300),txt:String(pick("txt")||"").slice(0,60),resetAt:+pick("resetAt")||0,at:Date.now()};
 var _rv=rvHref(pick("rv"));if(_rv)clean.rv=_rv.slice(0,300);
 // Centro del locale per giocare solo lì (null = controllo tolto)
 var _pv=String(pick("prov")||"");if(/^(BL|PD|RO|TV|VE|VR|VI)$/.test(_pv))clean.prov=_pv;
 var _g=pick("geo");if(_g&&typeof _g==="object"&&isFinite(+_g.lat)&&isFinite(+_g.lng)&&Math.abs(+_g.lat)<=90&&Math.abs(+_g.lng)<=180)clean.geo={lat:+_g.lat,lng:+_g.lng,r:Math.min(1000,Math.max(30,+_g.r||100))};
 // Sul telefono del gestore si pubblicano insieme anche menu e proposta del momento
 if(v===nfcCleanVenue(getPubCode())){
  clean.menu=pubMenuClean(typeof MENU!=="undefined"?MENU:null);
  var of=offerLocal();if(of&&of.on&&of.name){clean.offer={on:true,tab:of.tab==="food"?"food":"drink",name:String(of.name).slice(0,60),note:String(of.note||"").slice(0,80)};
   // giorni e orari (facoltativi)
   if(of.h&&/^[1-7]{1,7}$/.test(of.d||"")&&/^\d\d:\d\d$/.test(of.f||"")&&/^\d\d:\d\d$/.test(of.t||"")){clean.offer.h=1;clean.offer.d=of.d;clean.offer.f=of.f;clean.offer.t=of.t;}}
 }
 nfcEnsureOwner(v).then(function(key){return fbSet(fbRef(fbDB,"filos_pub/"+v),{p:clean,k:key});})
 .then(function(){pubProfileCache(v,clean);cb(true);}).catch(function(){cb(false,"denied");});
}
// Il gestore cambia il menu o la proposta: si pubblica poco dopo l'ultima modifica
var PUB_SYNC_T=null;
function pubMenuChanged(){
 var v=nfcCleanVenue(getPubCode());if(!v||!fbDB)return;
 clearTimeout(PUB_SYNC_T);
 PUB_SYNC_T=setTimeout(function(){pubProfileSave(v,{},function(ok){PUB_SYNC_STATE=ok?"ok":"err";var e=document.getElementById("menu-sync");if(e){e.textContent=T(ok?"menuSyncOk":"menuSyncErr");e.style.color=ok?"#34c759":"#ff3b30";}});},1500);
}
var PUB_SYNC_STATE="";
// Menu e proposta per la fine partita: sul telefono del gestore quelli suoi, sui clienti quelli del locale
var PUB_MENU={v:"",at:0,menu:null,offer:null,loading:false};
function pubMenuFor(v,cb){
 if(v&&v===nfcCleanVenue(getPubCode())){var of=offerLocal();cb({menu:typeof MENU!=="undefined"?MENU:{drink:[],food:[]},offer:(of&&of.on&&of.name)?of:null});return;}
 if(!v||!fbDB||!fbGet||!fbRef){cb(null);return;}
 if(PUB_MENU.v===v&&PUB_MENU.menu&&Date.now()-PUB_MENU.at<300000){cb({menu:PUB_MENU.menu,offer:PUB_MENU.offer});return;}
 Promise.all([fbGet(fbRef(fbDB,"filos_pub/"+v+"/p/menu")),fbGet(fbRef(fbDB,"filos_pub/"+v+"/p/offer"))]).then(function(r){
  var m=r[0]&&r[0].val?r[0].val():null,o=r[1]&&r[1].val?r[1].val():null;
  m=pubMenuClean(m);
  PUB_MENU={v:v,at:Date.now(),menu:m,offer:(o&&o.on&&o.name)?o:null};
  cb({menu:PUB_MENU.menu,offer:PUB_MENU.offer});
 }).catch(function(){cb(null);});
}
// Link scritto dal gestore: si aggiunge https:// se manca; solo link web
function pubHref(u){u=String(u||"").trim();if(!u)return "";if(!/^https?:\/\//i.test(u))u="https://"+u.replace(/^\/+/,"");return /^https?:\/\/[^\s\/]+\.[^\s]+/i.test(u)?u:"";}
// ── Recensioni Google del locale (17/12/2026) ──
// Il gestore incolla il link per le recensioni del suo profilo Google; a fine partita compare a TUTTI i clienti
// «Lascia una recensione su Google» (mai solo a chi dà un voto alto, mai in cambio di premi: lo vietano le regole di Google).
var RV_TX={it:{label:"Link per le recensioni Google",ph:"g.page/r/… oppure search.google.com/local/writereview…",hint:"Su Google apri il profilo del tuo locale → Leggi le recensioni → Ricevi altre recensioni → copia il link e incollalo qui. A fine partita tutti i clienti vedranno «Lascia una recensione su Google».",bad:"Questo non sembra un link di Google per le recensioni.",btn:"Lascia una recensione su Google",stat:"Recensioni Google aperte"},
 en:{label:"Google reviews link",ph:"g.page/r/… or search.google.com/local/writereview…",hint:"On Google open your venue's profile → Read reviews → Get more reviews → copy the link and paste it here. At the end of the game every customer will see “Leave a Google review”.",bad:"This doesn't look like a Google reviews link.",btn:"Leave a Google review",stat:"Google reviews opened"},
 es:{label:"Enlace para las reseñas de Google",ph:"g.page/r/… o search.google.com/local/writereview…",hint:"En Google abre el perfil de tu local → Leer reseñas → Conseguir más reseñas → copia el enlace y pégalo aquí. Al final de la partida todos los clientes verán «Deja una reseña en Google».",bad:"Esto no parece un enlace de Google para reseñas.",btn:"Deja una reseña en Google",stat:"Reseñas de Google abiertas"}};
function rvT(k){return (RV_TX[LANG]||RV_TX.it)[k]||RV_TX.it[k];}
// Accetta solo indirizzi di Google (link breve g.page, modulo recensioni, Maps)
function rvHref(u){
 u=String(u||"").trim();if(!u)return "";if(!/^https?:\/\//i.test(u))u="https://"+u.replace(/^\/+/,"");
 var a;try{a=new URL(u);}catch(e){return "";}
 if(a.protocol!=="https:"&&a.protocol!=="http:")return "";
 var h=a.hostname.toLowerCase().replace(/^www\./,""),p=a.pathname;
 var ok=h==="g.page"||h==="maps.app.goo.gl"||h==="goo.gl"&&/^\/maps/.test(p)||h==="g.co"||h==="maps.google.com"||h==="maps.google.it"||
  ((h==="google.com"||h==="google.it")&&(/^\/maps/.test(p)||/^\/search/.test(p)))||(h==="search.google.com"&&/^\/local\//.test(p));
 return ok?"https://"+a.host+a.pathname+a.search+a.hash:"";
}
// Logo: si adatta da solo al cerchio.
// Se l'immagine ha uno sfondo uniforme (bianco, trasparente o colorato) si trova il disegno, si toglie lo sfondo
// in più e lo si rimpicciolisce quanto basta perché entri tutto nel cerchio, con lo sfondo del logo intorno.
// Se è una foto o un logo che riempie tutta l'immagine, la si ritaglia al centro (come su Instagram).
function pubLogoFit(img){
 var W=img.naturalWidth||img.width,H=img.naturalHeight||img.height;if(!W||!H)return null;
 var k=Math.min(1,512/Math.max(W,H)),w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k));
 var a=document.createElement("canvas");a.width=w;a.height=h;var ax=a.getContext("2d");ax.drawImage(img,0,0,w,h);
 var d=ax.getImageData(0,0,w,h).data;
 function px(x,y){var i=(y*w+x)*4;return [d[i],d[i+1],d[i+2],d[i+3]];}
 // Colore dello sfondo: i pixel del bordo
 var edge=[];for(var x=0;x<w;x++){edge.push(px(x,0));edge.push(px(x,h-1));}for(var y=0;y<h;y++){edge.push(px(0,y));edge.push(px(w-1,y));}
 var transp=edge.filter(function(p){return p[3]<24;}).length;
 var bg=null,TOL=34;
 if(transp>=edge.length*0.85)bg=[255,255,255,0];
 else{
  var op=edge.filter(function(p){return p[3]>=24;});
  function med(i){var v=op.map(function(p){return p[i];}).sort(function(a,b){return a-b;});return v[v.length>>1];}
  var c=[med(0),med(1),med(2),255];
  var near=edge.filter(function(p){return p[3]<24||(Math.abs(p[0]-c[0])+Math.abs(p[1]-c[1])+Math.abs(p[2]-c[2]))<=TOL*1.5;}).length;
  if(near>=edge.length*0.85)bg=c;
 }
 var O=320,out=document.createElement("canvas");out.width=O;out.height=O;var ox=out.getContext("2d");
 ox.imageSmoothingQuality="high";
 if(!bg){
  // Riempie il cerchio: ritaglio quadrato al centro
  ox.fillStyle="#fff";ox.fillRect(0,0,O,O);
  var m=Math.min(W,H);ox.drawImage(img,(W-m)/2,(H-m)/2,m,m,0,0,O,O);
  return out;
 }
 // Riquadro del disegno (tutto ciò che non è sfondo)
 var minX=w,minY=h,maxX=-1,maxY=-1;
 for(var yy=0;yy<h;yy++)for(var xx=0;xx<w;xx++){
  var p=px(xx,yy);var isBg=bg[3]===0?p[3]<24:(p[3]<24||(Math.abs(p[0]-bg[0])+Math.abs(p[1]-bg[1])+Math.abs(p[2]-bg[2]))<=TOL);
  if(!isBg){if(xx<minX)minX=xx;if(xx>maxX)maxX=xx;if(yy<minY)minY=yy;if(yy>maxY)maxY=yy;}
 }
 ox.fillStyle=bg[3]===0?"#fff":"rgb("+bg[0]+","+bg[1]+","+bg[2]+")";ox.fillRect(0,0,O,O);
 if(maxX<0){return out;}
 var sx=minX/k,sy=minY/k,sw=(maxX-minX+1)/k,sh=(maxY-minY+1)/k;
 // Tutto il disegno dentro il cerchio: la sua diagonale resta dentro il diametro
 var sc=Math.min(O*0.96/Math.sqrt(sw*sw+sh*sh),O*0.88/Math.max(sw,sh));
 var dw=sw*sc,dh=sh*sc;
 ox.drawImage(img,sx,sy,sw,sh,(O-dw)/2,(O-dh)/2,dw,dh);
 return out;
}
function pubLogoFromFile(file,cb){
 if(!file||!/^image\//.test(file.type||"")){cb(null);return;}
 var rd=new FileReader();
 rd.onload=function(){
  var img=new Image();
  img.onload=function(){try{var c=pubLogoFit(img);cb(c?c.toDataURL("image/jpeg",0.88):null);}catch(e){cb(null);}};
  img.onerror=function(){cb(null);};
  img.src=rd.result;
 };
 rd.onerror=function(){cb(null);};
 rd.readAsDataURL(file);
}
function nfcTagUrl(){
 var tok="",venue="";try{tok=localStorage.getItem("filos_nfc_master_token")||"";venue=localStorage.getItem("filos_nfc_master_venue")||"";}catch(e){}
 if(!tok||!venue)return "";
 return window.location.origin+window.location.pathname+"?p="+encodeURIComponent(venue)+"&t="+tok;
}

var S={screen: "onboarding",players:0,cat:null,game:null,stars:0,prevScreen:"home",rFilter:"facile",revealed:{},pinOK:false,pinInput:"",pinErr:false,lastGame:"",menuTab:"drink",menuEdTab:"drink",quizGame:null,quizIdx:0,quizRevealed:false,quizScore:0,quizQuestions:[],quizLevel:null,starterGame:null,starterIdx:0,fromStarter:false,bFilter:"gruppo",mwWord:"",mwSimilar:"",mwWhiteIdx:-1,mwSeen:[],mwRevealing:-1,mwNumPlayers:0,intesaLevel:"facile",intesaWords:[],intesaIdx:0,intesaScore:0,intesaTimer:0,intesaRunning:false,intesaRound:1,intesaTeamScores:[],alfaLetter:"",alfaTimer:0,alfaRunning:false,alfaScores:{},alfaNumPlayers:0,alfaTarget:5,ncLetterN:"",ncLetterC:"",ncScores:{},ncNumPlayers:0,ncTarget:5,dadoValue:0,dadoPlayers:[],dadoScores:{},dadoCurrentIdx:0,dadoTarget:15,dadoRolled:false,dadoNumPlayers:0,dadoPlayerNames:[],codicePlayers:[],codiceCodes:{},codiceFound:{},codiceAsked:{},codiceCurrentIdx:0,codiceQuestion:null,codiceWaiting:false};

function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function div(cls,txt){return el("div",cls,txt);}
function btn(cls,txt,fn){var b=el("button",cls,txt);b.onclick=fn;return b;}
function clr(){document.getElementById("root").innerHTML="";var _sh=document.getElementById("end2-sheet");if(_sh)_sh.remove();var _l=document.getElementById("hdrLeft");if(_l)_l.innerHTML="";document.body.style.overflow='';document.body.style.userSelect='';document.body.style.webkitUserSelect='';}
function getCatById(id){for(var i=0;i<CATS.length;i++){if(CATS[i].id===id)return CATS[i];}return null;}
// Lista giochi della lingua attiva (ricade sull'italiano se manca la traduzione della categoria)
function gameTable(){var t=(LANG==="en"&&typeof GAMES_EN!=="undefined")?GAMES_EN:(LANG==="es"&&typeof GAMES_ES!=="undefined")?GAMES_ES:null;return (t&&S.cat&&t[S.cat])?t:GAMES;}
// Gioco selezionato: S.game è la posizione nella lista completa della lingua attiva
// Domande di ANNO GIUSTO nella lingua attiva
function agData(){if(S.agDeck==="natale"&&typeof agNataleData==="function")return agNataleData();return (LANG==="en"&&typeof ANNO_GIUSTO_DATA_EN!=="undefined")?ANNO_GIUSTO_DATA_EN:(LANG==="es"&&typeof ANNO_GIUSTO_DATA_ES!=="undefined")?ANNO_GIUSTO_DATA_ES:ANNO_GIUSTO_DATA;}
function curGame(){if(S.game===null||S.game===undefined||!S.cat)return null;var l=gameTable()[S.cat]||[];return l[S.game]||null;}
function resetIdle(){clearTimeout(idleTimer);if(S.screen==="home"||S.screen==="onboarding")return;idleTimer=setTimeout(function(){S.screen="home";S.cat=null;S.game=null;render();},IDLE_MS);}
document.addEventListener("touchstart",resetIdle);
document.addEventListener("click",resetIdle);
function isAvail(c){if(S.players===0)return true;var p=S.players===7?6:S.players;if(c.min&&p<c.min)return false;if(c.max&&p>c.max)return false;return true;}
function setCatBg(){
 if(S.cat&&CAT_PASTEL&&CAT_PASTEL[S.cat]){
 document.body.style.background=CAT_PASTEL[S.cat];
 document.body.style.transition="background 0.3s ease";
 }
}
function stopAllTimers(){["_appelloTimer","_cicTimer","_csdTimer","_lexTimer","_mimoTimer","_pubTimer","_robotTimer","_sculTimer","_sinonTimer","_sopTimer","_specTimer","_superTimer","alfaInterval"].forEach(function(n){try{if(window[n]){clearInterval(window[n]);window[n]=null;}}catch(e){}});if(typeof QZ!=="undefined"&&QZ&&QZ.timer){clearInterval(QZ.timer);QZ.timer=null;}["pubRunning","lexRunning","mimoRunning","robotRunning","sculRunning","sinonRunning","sopRunning","specRunning","superRunning","appelloRunning","cicRunning","csdRunning","alfaRunning","intesaRunning"].forEach(function(k){if(S[k])S[k]=false;});if(typeof intesaInterval!=='undefined'&&intesaInterval){clearInterval(intesaInterval);intesaInterval=null;}if(window._qvAutoTimer){clearTimeout(window._qvAutoTimer);window._qvAutoTimer=null;}if(window._qvCountdownInterval){clearInterval(window._qvCountdownInterval);window._qvCountdownInterval=null;}if(window._qvRevealTimer){clearTimeout(window._qvRevealTimer);window._qvRevealTimer=null;}if(window._qvRevealInterval){clearInterval(window._qvRevealInterval);window._qvRevealInterval=null;}if(window._qvNextTimer){clearTimeout(window._qvNextTimer);window._qvNextTimer=null;}if(window._qvNextInterval){clearInterval(window._qvNextInterval);window._qvNextInterval=null;}}
function goHome(){if(typeof tpLeave==="function"&&typeof TP!=="undefined"&&TP.code)tpLeave();if(typeof ocrLeave==="function"&&typeof OCR!=="undefined"&&OCR.code)ocrLeave();if(typeof qxrLeave==="function"&&typeof QXR!=="undefined"&&QXR.code)qxrLeave();if(typeof fgrLeave==="function"&&typeof FGR!=="undefined"&&FGR.code)fgrLeave();if(typeof lgrLeave==="function"&&typeof LGR!=="undefined"&&LGR.code)lgrLeave();if(typeof pdrLeave==="function"&&typeof PDR!=="undefined"&&PDR.code)pdrLeave();if(typeof agrLeave==="function"&&typeof AGR!=="undefined"&&AGR.code)agrLeave();if(typeof qvrInLobby==="function"&&qvrInLobby())qvrLeave();if(typeof cdrLeave==="function"&&typeof CDR!=="undefined"&&CDR.code)cdrLeave();stopAllTimers();S.screen="home";S.cat=null;S.game=null;render();fbSync();}
function addBackArrow(action){
 var left=document.getElementById("hdrLeft");
 if(!left) return;
 left.innerHTML="";
 var b=document.createElement("button");
 b.className="back-arrow";
 b.textContent=T("back");
 b.onclick=action;
 left.appendChild(b);
}
function goBackToGames(){if(typeof tpLeave==="function"&&typeof TP!=="undefined"&&TP.code)tpLeave();if(typeof ocrLeave==="function"&&typeof OCR!=="undefined"&&OCR.code)ocrLeave();if(typeof qxrLeave==="function"&&typeof QXR!=="undefined"&&QXR.code)qxrLeave();if(typeof fgrLeave==="function"&&typeof FGR!=="undefined"&&FGR.code)fgrLeave();if(typeof lgrLeave==="function"&&typeof LGR!=="undefined"&&LGR.code)lgrLeave();if(typeof pdrLeave==="function"&&typeof PDR!=="undefined"&&PDR.code)pdrLeave();if(typeof agrLeave==="function"&&typeof AGR!=="undefined"&&AGR.code)agrLeave();if(typeof qvrInLobby==="function"&&qvrInLobby())qvrLeave();if(typeof cdrLeave==="function"&&typeof CDR!=="undefined"&&CDR.code)cdrLeave();stopAllTimers();logPlayEnd();S.screen="games";S.game=null;render();}
function endGame(name){stopAllTimers();logPlayEnd();S.lastGame=name;S.screen="end";S.stars=0;S.menuTab="drink";render();}
function getMsg(n){return n>=4?T("endMsg4"):n===3?T("endMsg3"):T("endMsgElse");}

function updateHdr(){
 var right=document.getElementById("hdrRight");
 if(!right)return;
 right.innerHTML="";
 
 // Header right
 {
 if(S.screen==="connect"){
 right.innerHTML="";
 var left=document.getElementById("hdrLeft");
 if(left){
 left.innerHTML="";
 var bb=document.createElement("button");
 bb.style.cssText="background:none;border:none;cursor:pointer;color:#aaa;font-family:inherit;font-size:13px;font-weight:600;padding:4px 8px;display:flex;align-items:center;gap:4px;";
 bb.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg> '+T('backBtn');
 bb.onclick=function(){fbLeaveRoom();S.screen=S.prevScreen||"home";render();};
 left.appendChild(bb);
 }
 } else if(S.screen==="quizzone_lobby"||S.screen==="quizzone_game"||S.screen==="quizzone_leaderboard"||S.screen==="quizzone_end"){
 // Header dark per quizzone
 var hdrEl=document.querySelector('.hdr');
 if(hdrEl) hdrEl.style.background='#1a1a2e';
 right.innerHTML="";
 var left2=document.getElementById("hdrLeft");
 if(left2){
 left2.innerHTML="";
 var bb2=document.createElement("button");
 bb2.style.cssText="background:none;border:none;cursor:pointer;color:#888;font-family:inherit;font-size:13px;font-weight:600;padding:4px 8px;display:flex;align-items:center;gap:4px;";
 bb2.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg> '+T('exitBtn');
 bb2.onclick=function(){
 clearInterval(QZ.timer); qzFbUnlisten();
 var hdrEl2=document.querySelector('.hdr');
 if(hdrEl2) hdrEl2.style.background='';
 S.screen=S.prevScreen||"games"; render();
 };
 left2.appendChild(bb2);
 }
 } else {
 // Ripristina colore header
 var hdrEl3=document.querySelector('.hdr');
 if(hdrEl3) hdrEl3.style.background='';
 right.innerHTML="";
 }
 }
}


function renderLangPill(){
 var slot=document.getElementById('hdrLang');
 if(!slot)return;
 slot.innerHTML='';
 var pill=document.createElement('div');
 pill.className='lang-pill';
 [['it','ITA'],['en','ENG'],['es','ESP']].forEach(function(p){
 var b=document.createElement('button');
 b.textContent=p[1];
 if(LANG===p[0])b.className='active';
 b.onclick=(function(l){return function(){setLang(l);};})(p[0]);
 pill.appendChild(b);
 });
 slot.appendChild(pill);
}
// ── SCHERMATA ONBOARDING (nome giocatore) ────────
function renderNfcGate(){
 clr();
 var root=document.getElementById("root");
 var wrap=div("");
 wrap.style.cssText="min-height:calc(100vh - 68px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 32px;gap:24px;text-align:center;";
 var icon=div("");icon.style.cssText="width:80px;height:80px;border-radius:24px;background:#1c1c1e;display:flex;align-items:center;justify-content:center;margin:0 auto;";
 icon.innerHTML='<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><circle cx="12" cy="12" r="1" fill="#fff" stroke="none"/></svg>';
 wrap.appendChild(icon);
 var title=div("");title.style.cssText="font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:800;color:#111;letter-spacing:-0.5px;";title.textContent=T("nfcGateTitle");
 wrap.appendChild(title);
 var sub=div("");sub.style.cssText="font-size:15px;color:#636366;line-height:1.6;max-width:280px;";sub.textContent=T("nfcGateSub");
 wrap.appendChild(sub);
 // Animazione onda NFC
 var nfcAnim=div("");nfcAnim.style.cssText="position:relative;width:80px;height:80px;margin:8px auto;";
 nfcAnim.innerHTML='<style>@keyframes nfc-ring{0%{transform:scale(0.4);opacity:0.8}100%{transform:scale(1.6);opacity:0}}.nfc-ring{position:absolute;inset:0;border-radius:50%;border:2px solid #1A1D21;animation:nfc-ring 1.6s ease-out infinite;}.nfc-ring:nth-child(2){animation-delay:0.5s}.nfc-ring:nth-child(3){animation-delay:1s}</style><div class="nfc-ring"></div><div class="nfc-ring"></div><div class="nfc-ring"></div>';
 wrap.appendChild(nfcAnim);
 if(NFC_STATE.status==="checking"){wrap.appendChild(div("",T("nfcChecking")));}
 else if(NFC_STATE.status==="invalid"){var m=div("",T("nfcInvalid"));m.style.cssText="color:#ff3b30;font-weight:600;max-width:300px;";wrap.appendChild(m);}
 else if(NFC_STATE.status==="offline"){var m2=div("",T("nfcOffline"));m2.style.cssText="color:#ff9f0a;font-weight:600;max-width:300px;";wrap.appendChild(m2);
  var rb=document.createElement("button");rb.className="ebtn";rb.textContent=T("nfcRetry");rb.onclick=function(){nfcVerify();render();};wrap.appendChild(rb);}
 root.appendChild(wrap);
}

function renderOnboarding(){
 clr();
 var root=document.getElementById("root");
 var wrap=div("splash");
 wrap.style.cssText="min-height:calc(100vh - 68px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 32px;background:#fff;gap:0;";

 // Logo: quello del locale (tondo) se si è entrati dal tag del locale, altrimenti la scritta Filòs
 var _ven=filosVenue();var _prof=pubProfileCached(_ven);
 if(_ven&&!PUB_FETCHED[_ven]){PUB_FETCHED[_ven]=1;pubProfileFetch(_ven,function(np){if(S.screen==="onboarding"&&JSON.stringify(np||null)!==JSON.stringify(_prof||null))renderOnboarding();});}
 if(_prof&&_prof.logo&&/^data:image\//.test(_prof.logo)){
  var plogo=document.createElement("img");plogo.className="pub-logo";plogo.src=_prof.logo;plogo.alt=_prof.name||"";
  wrap.appendChild(plogo);
 } else {
 var logo=document.createElement("img");logo.className="ob-logo";logo.src="logo-filos.png?v=1";logo.alt="Filòs";logo.setAttribute("draggable","false");
 wrap.appendChild(logo);
 }

 // Titolo
 var hd=div("");
 hd.style.cssText="text-align:center;margin-bottom:36px;";
 var h1=el("h1","",T("ui_come_ti_fai_chiamare"));
 h1.style.cssText="font-family:'Space Grotesk',sans-serif;font-size:26px;font-weight:700;letter-spacing:-0.6px;line-height:1.2;margin-bottom:10px;color:#111;";
 var sub=div("",T("ui_gli_altri_tavoli_ti_vedranno"));
 sub.style.cssText="font-size:15px;color:#8E8E93;line-height:1.55;";
 hd.appendChild(h1);hd.appendChild(sub);
 wrap.appendChild(hd);
 // Foto facoltativa (resta solo su questo telefono)
 if(typeof pfObPhoto==="function")wrap.appendChild(pfObPhoto());

 // Input
 var inputWrap=div("");
 inputWrap.style.cssText="width:100%;max-width:390px;background:#fff;border-radius:12px;overflow:hidden;margin-bottom:28px;box-shadow:0 1px 3px rgba(0,0,0,0.1),0 0 0 1px rgba(0,0,0,0.06);";
 var inputRow=div("");
 inputRow.style.cssText="display:flex;align-items:center;padding:0 16px;min-height:52px;gap:12px;";
 var icon=div("");
 icon.style.cssText="flex-shrink:0;color:#1A1D21;display:flex;align-items:center;";
 icon.innerHTML='<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="9" cy="8" r="4.5" stroke="currentColor" stroke-width="1.8"/><circle cx="15" cy="8" r="3.5" stroke="currentColor" stroke-width="1.8" opacity="0.5"/><path d="M1 17c0-3 3.5-5 8-5s8 2 8 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" opacity="0.5"/><path d="M13.5 12.5c2 .3 4 1.5 4 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
 var inp=el("input","");
 inp.type="text";inp.placeholder=T("ui_il_tuo_nome_o_soprannome");inp.maxLength=24;
 inp.autocomplete="off";inp.autocorrect="off";inp.spellcheck=false;
 if(_savedName){inp.value=_savedName;}
 // Se la schermata si ridisegna (arriva il logo del locale) quello che si stava scrivendo resta
 if(typeof window._obTyped==="string")inp.value=window._obTyped;
 inp.addEventListener("input",function(){window._obTyped=inp.value;});
 inp.style.cssText="flex:1;border:none;outline:none;background:transparent;font-size:17px;font-family:'DM Sans',sans-serif;color:#111;padding:14px 0;-webkit-appearance:none;";
 inputRow.appendChild(icon);inputRow.appendChild(inp);
 inputWrap.appendChild(inputRow);
 wrap.appendChild(inputWrap);

 // Bottone
 var startBtn=btn("splash-btn",T("ui_inizia_a_giocare"),function(){
  var name=inp.value.trim();
  if(name.length<2)return;
  if(typeof pfSetName==="function")pfSetName(name);
  FILOS_NAME=name;
  S.screen="home";render();
  startInviteListener();
 });
 startBtn.style.cssText="background:#FFBE00;border:none;border-radius:14px;color:#2F2B0E;font-weight:600;font-size:17px;cursor:pointer;padding:15px 0;width:100%;max-width:390px;letter-spacing:-0.2px;opacity:0.45;pointer-events:none;transition:opacity 0.1s,background 0.1s;font-family:'Space Grotesk',sans-serif;";

 var _updateBtn=function(){
  var ok=inp.value.trim().length>=2;
  startBtn.style.opacity=ok?"1":"0.45";
  startBtn.style.pointerEvents=ok?"all":"none";
 };
 inp.addEventListener("input",_updateBtn);
 _updateBtn();
 inp.addEventListener("keydown",function(e){if(e.key==="Enter")startBtn.click();});

 wrap.appendChild(startBtn);
 var note=div("",typeof pfT==="function"?pfT("obNote"):T("ui_il_nome_verra_chiesto_ogni"));
 note.style.cssText="margin-top:18px;font-size:13px;color:#8E8E93;line-height:1.5;text-align:center;max-width:310px;";
 wrap.appendChild(note);
 // Link del locale (sito o Instagram), con il testo scelto dal gestore: ogni clic si conta nel report
 var _href=_prof?pubHref(_prof.url):"";
 if(_href){
  var pl=document.createElement("a");pl.className="pub-link";pl.href=_href;pl.target="_blank";pl.rel="noopener noreferrer";
  pl.textContent=String(_prof.txt||"").trim()||_href.replace(/^https?:\/\/(www\.)?/i,"").replace(/\/$/,"");
  pl.addEventListener("click",function(){fbStat("links",{ts:Date.now()});});
  wrap.appendChild(pl);
 }
 root.appendChild(wrap);
 setTimeout(function(){inp.focus();},200);
}

function renderSplash(){
 clr();
 var wrap=div("splash");
 (function(){var sl=div("splash-logo");sl.setAttribute("translate","no");sl.innerHTML='<img class="splash-logo-img" src="logo-filos.png?v=1" alt="Filòs" draggable="false">';wrap.appendChild(sl);})();
 wrap.appendChild(div("splash-tagline",T("tagline")));
 
 wrap.appendChild(div("splash-divider"));
 wrap.appendChild(div("splash-desc",T("splashDesc")));
 wrap.appendChild(btn("splash-btn",T("splashBtn"),function(){S.screen="home";render();}));
 wrap.appendChild(div("splash-foot",T("splashFoot")));
 document.getElementById("root").appendChild(wrap);
}

// Il maialino cade fino in fondo allo schermo, poi si apre "Chi paga?"
var _pigBusy=false;
var PIG_BROKEN="maialino-rotto.png?v=1";var _pigBrokenImg=null;
function pigPreload(){if(!_pigBrokenImg){_pigBrokenImg=new Image();_pigBrokenImg.src=PIG_BROKEN;}}
// Muove un elemento con un'animazione fluida: usa le animazioni del browser se ci sono,
// altrimenti le transizioni CSS (iPhone più vecchi). Funziona anche con "Riduci movimento".
function pigMove(el,from,to,dur,ease,cb){
 if(el.animate){var an=el.animate([{transform:from},{transform:to}],{duration:dur,easing:ease,fill:"forwards"});if(cb)an.onfinish=cb;return;}
 el.style.setProperty("-webkit-transition","none","important");el.style.setProperty("transition","none","important");
 el.style.setProperty("-webkit-transform",from,"important");el.style.setProperty("transform",from,"important");
 void el.offsetWidth;
 var tr="transform "+dur+"ms "+ease;
 el.style.setProperty("-webkit-transition","-webkit-"+tr,"important");el.style.setProperty("transition",tr,"important");
 el.style.setProperty("-webkit-transform",to,"important");el.style.setProperty("transform",to,"important");
 if(cb)setTimeout(cb,dur+20);
}
function pigDrop(pig){
 if(_pigBusy)return;_pigBusy=true;pigPreload();
 var img=pig.querySelector("img");var r=img.getBoundingClientRect();
 var landAt=null,parts=[];
 function open(){if(typeof openChiPaga==="function")openChiPaga(landAt);}
 var fly=document.createElement("img");fly.src=img.currentSrc||img.src;fly.alt="";
 fly.style.cssText="position:fixed;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px;z-index:9998;pointer-events:none;margin:0;will-change:transform;transform-origin:50% 60%;-webkit-transform-origin:50% 60%;";
 document.body.appendChild(fly);img.style.visibility="hidden";
 var vh=window.innerHeight||document.documentElement.clientHeight;
 var vw=window.innerWidth||document.documentElement.clientWidth;
 // cadendo diventa più grande, così si vede bene quando si rompe
 var PIG_GROW=Math.min(2,Math.max(1.4,150/r.width));
 var BW=r.width*1.35*PIG_GROW,BH=BW*((_pigBrokenImg&&_pigBrokenImg.naturalWidth)?_pigBrokenImg.naturalHeight/_pigBrokenImg.naturalWidth:0.47);
 var BL=Math.max(14,Math.min(vw-BW-14,r.left+r.width/2-BW/2));
 var tx=Math.round(BL+BW/2-(r.left+r.width/2));
 var ty=Math.round(vh-14-r.top-r.height*0.6-r.height*0.4*PIG_GROW);
 var calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 function done(){try{fly.parentNode.removeChild(fly);}catch(e){}parts.forEach(function(p){try{p.parentNode.removeChild(p);}catch(e){}});img.style.visibility="";_pigBusy=false;}
 // Il maialino rotto, diviso in tre pezzi lungo le crepe, che si allontanano un po' quando tocca terra
 function smash(){
  var w=BW,h=BH,lx=BL,top=vh-14-h,cx=BL+BW/2;
  landAt={x:cx,y:vh-14-h*0.4};
  var cuts=[[0,30,-1],[30,63,0],[63,100,1]];
  cuts.forEach(function(c){
   var p=document.createElement("img");p.src=PIG_BROKEN;p.alt="";p.className="pig-broken";
   var clip="inset(0 "+(100-c[1])+"% 0 "+c[0]+"%)",org=((c[0]+c[1])/2)+"% 100%";
   p.style.cssText="position:fixed;left:"+lx+"px;top:"+top+"px;width:"+w+"px;height:"+h+"px;z-index:9998;pointer-events:none;margin:0;will-change:transform;transform-origin:"+org+";-webkit-transform-origin:"+org+";clip-path:"+clip+";-webkit-clip-path:"+clip+";";
   p._dir=c[2];document.body.appendChild(p);parts.push(p);
  });
  fly.style.visibility="hidden";
  parts.forEach(function(p){
   var d=p._dir,mid=d===0;
   pigMove(p,"translate(0,0) scale(1.08,.86)","translate(0,"+(mid?-10:-4)+"px) scale(1,1) rotate("+(d*4)+"deg)",150,"ease-out",function(){
    pigMove(p,"translate(0,"+(mid?-10:-4)+"px) scale(1,1) rotate("+(d*4)+"deg)","translate("+(d*13)+"px,0) scale(1,1) rotate("+(d*8)+"deg)",320,"cubic-bezier(.2,.8,.3,1)");
   });
  });
  // piccolo colpo dello schermo per sentire l'urto (non con "Riduci movimento")
  var root=document.getElementById("root");
  if(!calm&&root&&root.animate)root.animate([{transform:"translateY(0)"},{transform:"translateY(5px)"},{transform:"translateY(-2px)"},{transform:"translateY(0)"}],{duration:260,easing:"ease-out"});
  if(!calm&&navigator.vibrate){try{navigator.vibrate(30);}catch(e){}}
  // si lascia vedere il maialino rotto, poi si apre la schermata rosa
  setTimeout(function(){open();setTimeout(done,400);},750);
 }
 // 1) piccolo salto prima di cadere  2) caduta con la gravità, crescendo e ruotando un po'
 var dy=Math.max(0,vh-r.bottom-14);
 var fall=Math.round(Math.min(900,Math.max(560,Math.sqrt(dy)*30)));
 var up="translate(0,-20px) rotate(-8deg) scale(1)";
 pigMove(fly,"translate(0,0) rotate(0deg) scale(1)",up,220,"cubic-bezier(.2,.7,.4,1)",function(){
  pigMove(fly,up,"translate("+tx+"px,"+ty+"px) rotate(10deg) scale("+PIG_GROW+")",fall,"cubic-bezier(.5,0,.9,.55)",smash);
 });
}
// Riquadri «Di stagione» ed «Eventi»: zona a parte rispetto alle categorie dei giochi
var HOME_DUO_STYLE="b";
function homeIco(k){
 var d=k==="pin"?'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'
  :k==="menu"?'<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/>'
  :'<path d="M12 3l2.2 5.6L20 9.3l-4.5 3.8 1.5 5.9L12 15.8 7 19l1.5-5.9L4 9.3l5.8-.7z"/>';
 var x=document.createElement("span");x.className="home-ico";x.setAttribute("aria-hidden","true");
 x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#172038" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+d+'</svg>';return x;
}
// ══ Menu del locale in home ══ (al posto di Eventi, in pausa)
// Il riquadro compare solo se il locale ha almeno un drink o un piatto. Dentro: elenco completo, drink e poi cibo.
var MENU_HOME={v:null,menu:null,asked:false,at:0};
function menuHomeData(){
 var v=filosVenue();
 if(MENU_HOME.v!==v){MENU_HOME={v:v,menu:null,asked:false,at:0};}
 // si richiede al massimo ogni 5 minuti (il gestore può cambiare il menu)
 if(!MENU_HOME.asked||Date.now()-MENU_HOME.at>300000){MENU_HOME.asked=true;MENU_HOME.at=Date.now();
  pubMenuFor(v,function(d){
   var m=d&&d.menu?d.menu:(typeof MENU!=="undefined"?MENU:null);
   var had=menuCount(MENU_HOME.menu);MENU_HOME.menu=m;
   // arrivato il menu: si ridisegna la home solo se il riquadro deve comparire o cambiare
   // (dopo: la risposta può arrivare subito, mentre la home si sta ancora disegnando)
   if(menuCount(m)!==had)setTimeout(function(){if(S.screen==="home")render();},0);
  });
 }
 return MENU_HOME.menu;
}
function menuCount(m){if(!m)return 0;return ["drink","food"].reduce(function(a,t){return a+(m[t]||[]).filter(function(it){return it&&it.name;}).length;},0);}
function menuHomeTile(){
 var m=menuHomeData();var n=menuCount(m);if(!n)return null;
 var L=({it:["Dal locale","Menu",n===1?"1 proposta":n+" proposte tra drink e food"],en:["From the venue","Menu",n===1?"1 item":n+" drinks & food"],es:["Del local","Menú",n===1?"1 propuesta":n+" propuestas entre bebida y comida"]})[LANG]||["Dal locale","Menu",n+" proposte"];
 // dal 17/12/2026 il riquadro è l'illustrazione «MENU» (mani con drink e cibo, verde e giallo) sul suo verde, intera e centrata;
 // le scritte restano per i lettori di schermo ma non si vedono
 var b=document.createElement("button");b.type="button";b.className="season-cb ev-cb menu-cb art";
 b.setAttribute("aria-label",L[1]+", "+L[2]);
 var im=document.createElement("img");im.className="menu-art";im.src="menu-tile.webp?v=2";im.alt="";im.setAttribute("aria-hidden","true");im.decoding="async";
 b.appendChild(im);
 var st=div("season-txt sr-only");
 st.appendChild(el("span","season-tag",L[0]));
 st.appendChild(el("span","season-name",L[1]));
 st.appendChild(el("span","season-sub",L[2]));
 b.appendChild(st);b.appendChild(div("season-go"));
 b.onclick=function(){S.screen="menuv";render();window.scrollTo(0,0);};
 return b;
}
// Menu a tutto schermo come il video di riferimento: schede grandi colorate che si scorrono,
// quella al centro dritta, le vicine inclinate ai lati; contatore in alto a destra; Drink / Cibo.
// ══ Menu dalla home (nuovo stile del 15/12/2026, approvato con la prova «Prova Menu con storie») ══
// Si apre a tutto schermo con le storie dei prodotti di punta; il pulsante «Vedi il menu» (o lo scorrimento) porta ai prodotti,
// uno per schermata. In alto una barra fissa con DRINK / FOOD e i tipi segue lo scorrimento; toccando un tipo si salta lì.
// Senza storie si apre direttamente sui prodotti. Il vecchio carosello a schede resta per la fine del gioco (mfBuild).
var MZ_TX={it:{st:"Guarda la storia",see:"Vedi il menu",up:"Torna alle storie",close:"Chiudi il menu",other:"Altro",alg:"Allergeni"},
 en:{st:"Watch the story",see:"See the menu",up:"Back to the stories",close:"Close the menu",other:"Other",alg:"Allergens"},
 es:{st:"Ver la historia",see:"Ver la carta",up:"Volver a las historias",close:"Cerrar la carta",other:"Otros",alg:"Alérgenos"}};
function mzT(k){return (MZ_TX[LANG]||MZ_TX.it)[k]||MZ_TX.it[k];}
function renderMenuView(){
 clr();
 var root=document.getElementById("root");
 var m=MENU_HOME.menu||{drink:[],food:[]},venue=MENU_HOME.v||filosVenue();
 // prodotti in fila: drink per tipo, poi food per tipo; quelli senza tipo in fondo al loro gruppo
 var ALL=[];
 ["drink","food"].forEach(function(t){
  var its=(m[t]||[]).map(function(it,i){return {it:it,i:i};}).filter(function(x){return x.it&&x.it.name;});
  var subs=(MENU_SUBS[t]||[]).map(function(sx){return sx[0];});
  subs.forEach(function(sid){its.forEach(function(x){if(x.it.sub===sid)ALL.push({t:t,sub:sid,it:x.it,col:MC_COL[x.i%MC_COL.length]});});});
  its.forEach(function(x){if(subs.indexOf(x.it.sub)<0)ALL.push({t:t,sub:"",it:x.it,col:MC_COL[x.i%MC_COL.length]});});
 });
 if(!ALL.length){goHome();return;}
 var mz=div("mz");root.appendChild(mz);
 var feed=div("mz-feed");mz.appendChild(feed);
 var stList=(typeof mvList==="function")?mvList(m):[],ctl=null,stSec=null;
 function close(){if(ctl)ctl.stop();goHome();}
 function toProducts(){var f=feed.querySelector(".mz-p");if(f)feed.scrollTo({top:f.offsetTop,behavior:"smooth"});}
 if(stList.length){
  stSec=div("mz-scr mz-st");feed.appendChild(stSec);
  ctl=mvOpen(stList,0,venue,{host:stSec,onEnd:toProducts,onClose:close});
  var cta=document.createElement("button");cta.type="button";cta.className="mz-cta";
  cta.appendChild(document.createTextNode(mzT("see")));
  cta.insertAdjacentHTML("beforeend",'<svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l8 8 8-8"/></svg>');
  cta.onclick=toProducts;stSec.appendChild(cta);
 }
 // una schermata per prodotto
 var seen={};
 ALL.forEach(function(x,i){
  var it=x.it,sc=div("mz-scr mz-p");sc.dataset.i=i;sc.style.setProperty("--ma",x.col[1]);sc.style.setProperty("--mb",x.col[0]);
  // foto: se è senza sfondo (PNG/WebP con trasparenza) il prodotto sta direttamente sul colore, grande e senza riquadro;
  // le foto normali restano in un riquadro arrotondato
  var pw=div("mz-pw");sc.appendChild(pw);
  var pic=endPic(it,x.t,"mz-pic");
  var cut=typeof it.photo==="string"&&/^data:image\/(png|webp)/.test(it.photo)&&!it.phe;
  if(cut)pic.classList.add("cut");if(it.phe)pic.classList.add("edge");pw.appendChild(pic);
  // testo impaginato al centro: tipo, nome, ingredienti o descrizione, prezzo
  var tx=div("mz-tx");sc.appendChild(tx);
  var subN=(x.sub&&typeof menuSubName==="function")?menuSubName(x.t,x.sub):"";
  tx.appendChild(div("mz-sub",subN||(x.t==="food"?T("menuFood"):T("menuDrink"))));
  tx.appendChild(div("mz-nm",it.name));
  if(it.desc)tx.appendChild(div("mz-ds",it.desc));
  if(it.price)tx.appendChild(div("mz-pr","€ "+it.price));
  if(it.allergeni&&it.allergeni.length)tx.appendChild(div("mz-al",mzT("alg")+": "+it.allergeni.map(function(a){return typeof medAlgName==="function"?medAlgName(a):a;}).join(", ")));
  // se ha storie: «Guarda la storia» apre solo le sue
  var mine=stList.filter(function(e){return e.it===it;});
  if(mine.length){var sb=btn("mz-stb","▶ "+mzT("st"),function(){mvOpen(mine,0,venue);});tx.appendChild(sb);}
  sc.appendChild(div("mz-pos",(i+1)+" / "+ALL.length));
  feed.appendChild(sc);
 });
 // barra fissa in alto (compare fuori dalle storie)
 var bar=div("mz-bar"+(stList.length?"":" vis"));mz.appendChild(bar);
 if(stList.length){var up=btn("mz-ic mz-up","",function(){feed.scrollTo({top:0,behavior:"smooth"});});up.setAttribute("aria-label",mzT("up"));
  up.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 10l5-5 5 5"/></svg>';bar.appendChild(up);}
 var x=btn("mz-ic mz-x","",close);x.setAttribute("aria-label",mzT("close"));
 x.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>';bar.appendChild(x);
 var seg=div("mz-seg"),chips=div("mz-subs");bar.appendChild(seg);bar.appendChild(chips);
 var prods=[].slice.call(feed.querySelectorAll(".mz-p")),curT="",curS=null;
 function jump(i){var el=prods[i];if(el)feed.scrollTo({top:el.offsetTop,behavior:"smooth"});}
 function paint(){
  seg.innerHTML="";["drink","food"].forEach(function(t){var f=-1;ALL.some(function(a,j){if(a.t===t){f=j;return true;}return false;});if(f<0)return;
   var b=btn("mz-seg-b"+(t===curT?" on":""),t==="food"?T("menuFood"):T("menuDrink"),function(){jump(f);});b.setAttribute("aria-pressed",t===curT?"true":"false");seg.appendChild(b);});
  chips.innerHTML="";var done={};
  ALL.forEach(function(a,j){if(a.t!==curT||done[a.sub])return;done[a.sub]=1;
   var lb=a.sub?menuSubName(a.t,a.sub):mzT("other");
   var b=btn("mz-sub-b"+(a.sub===curS?" on":""),lb,function(){jump(j);});b.setAttribute("aria-pressed",a.sub===curS?"true":"false");chips.appendChild(b);});
  if(chips.children.length<2)chips.style.display="none";else chips.style.display="";
  var on=chips.querySelector(".on");if(on){var l=on.offsetLeft-chips.clientWidth/2+on.offsetWidth/2;chips.scrollTo({left:Math.max(0,l),behavior:"smooth"});}
 }
 function setCur(i){var a=ALL[i];if(!a)return;if(a.t!==curT||a.sub!==curS){curT=a.t;curS=a.sub;paint();}
  // conta come «visto» dopo un attimo sulla schermata (report del locale)
  if(!seen[i]){var me=i;setTimeout(function(){if(cur===me&&!seen[me]&&mz.isConnected){seen[me]=1;logMenuClick(a.t,a.it.name);}},1200);}
  cur=i;
  // foto grande solo per la schermata visibile e la seguente
  [i,i+1].forEach(function(j){var b=ALL[j],el=prods[j];if(!b||!el||el._big||!b.it.ph||typeof menuPhotoBig!=="function")return;el._big=1;
   menuPhotoBig(venue,b.it.ph).then(function(d){var im=d&&el.querySelector(".mz-pic img");if(im)im.src=d;});});
 }
 var cur=-1;
 try{
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   if(e.target===stSec){if(e.intersectionRatio>.6){bar.classList.remove("vis");if(ctl)ctl.resume();}else if(e.intersectionRatio<.4){bar.classList.add("vis");if(ctl)ctl.pause();}return;}
   if(e.isIntersecting&&e.intersectionRatio>.55)setCur(+e.target.dataset.i);});},{root:feed,threshold:[0,.4,.55,.6,1]});
  prods.forEach(function(el){io.observe(el);});if(stSec)io.observe(stSec);
 }catch(e){bar.classList.add("vis");}
 setCur(0);
}
// Carosello a schede inclinate: usato dal Menu a tutto schermo (k «mf») e dalla fine del gioco (k «mfe», senza titolo e senza storie).
// Ritorna false se non ci sono prodotti.
function mfBuild(w,m,o){
 var K=o.k,redo=o.redo;
 var tabs=["drink","food"].filter(function(t){return (m[t]||[]).some(function(it){return it&&it.name;});});
 if(!tabs.length)return false;
 if(tabs.indexOf(S[K+"Tab"])<0)S[K+"Tab"]=tabs[0];
 var top=div("mf-top");w.appendChild(top);
 var cnt=div("mf-count");top.appendChild(cnt);
 if(o.title)top.appendChild(el("h2","mf-title",({it:"Menu",en:"Menu",es:"Menú"})[LANG]||"Menu"));
 // Storie dei prodotti di punta con video (drink e food insieme)
 if(o.stories&&typeof mvStories==="function"){var _st=mvStories(m,o.venue);if(_st){top.appendChild(_st);w.classList.add("has-st");}}
 if(tabs.length>1){
  var seg=div("mf-seg");top.appendChild(seg);
  tabs.forEach(function(t){var b=btn("mf-seg-b"+(t===S[K+"Tab"]?" on":""),t==="food"?T("menuFood"):T("menuDrink"),function(){if(S[K+"Tab"]===t)return;S[K+"Tab"]=t;redo();});b.setAttribute("aria-pressed",t===S[K+"Tab"]?"true":"false");seg.appendChild(b);});
 } else top.appendChild(div("mf-sub",tabs[0]==="food"?T("menuFood"):T("menuDrink")));
 var tab=S[K+"Tab"];var all=(m[tab]||[]).filter(function(it){return it&&it.name;});
 // Tipi: sempre tutti (decisione dell'utente); «Tutti» mostra anche i prodotti senza tipo
 var subs=(MENU_SUBS[tab]||[]).slice();
 if(S[K+"SubTab"]!==tab){S[K+"SubTab"]=tab;S[K+"Sub"]="";}
 if(S[K+"Sub"]&&!subs.some(function(sx){return sx[0]===S[K+"Sub"];}))S[K+"Sub"]="";
 if(subs.length){
  var chips=div("mf-subs");top.appendChild(chips);
  [["",{it:"Tutti",en:"All",es:"Todos"}]].concat(subs).forEach(function(sx){
   var b=btn("mf-sub-b"+(S[K+"Sub"]===sx[0]?" on":""),sx[1][LANG]||sx[1].it,function(){if(S[K+"Sub"]===sx[0])return;S[K+"Sub"]=sx[0];redo();});
   b.setAttribute("aria-pressed",S[K+"Sub"]===sx[0]?"true":"false");chips.appendChild(b);
  });
 }
 var its=S[K+"Sub"]?all.filter(function(it){return it.sub===S[K+"Sub"];}):all;
 if(!its.length){
  var em=div("mf-empty",({it:"Nessun prodotto in questa categoria",en:"No items in this category",es:"No hay productos en esta categoría"})[LANG]||"");
  w.appendChild(em);cnt.textContent="0/0";return true;
 }
 var trk=div("mf-track");w.appendChild(trk);trk.setAttribute("role","list");
 var cards=[];
 its.forEach(function(it,i){
  var col=MC_COL[i%MC_COL.length];
  var c=document.createElement("button");c.type="button";c.className="mf-card";c.style.setProperty("--ma",col[1]);c.style.setProperty("--mb",col[0]);c.setAttribute("role","listitem");
  var body=div("mf-body");c.appendChild(body);
  var _sl=(MENU_SUBS[tab]||[]).filter(function(x){return x[0]===it.sub;})[0];
  body.appendChild(div("mf-lbl",_sl?(_sl[1][LANG]||_sl[1].it):(tab==="food"?T("menuFood"):T("menuDrink"))));
  body.appendChild(div("mf-name",it.name));
  var ph=endPic(it,tab,"mf-pic");if(it.phe)ph.classList.add("edge");body.appendChild(ph);
  var ft=div("mf-ft");ft.appendChild(div("mf-price",it.price?"€ "+it.price:""));
  if(it.allergeni&&it.allergeni.length)ft.appendChild(div("mf-al",it.allergeni.length+" "+(({it:"allergeni",en:"allergens",es:"alérgenos"})[LANG]||"allergeni")));
  ft.appendChild(el("span","mf-go",""));body.appendChild(ft);
  c.setAttribute("aria-label",it.name+(it.price?" · € "+it.price:""));
  c.onclick=function(){logMenuClick(tab,it.name);endSheet(it,tab,"",false);};
  trk.appendChild(c);cards.push(c);
 });
 // Scorrimento guidato dal dito (niente scroll del browser): una scheda per gesto,
 // si ferma sempre al centro con una molla morbida che parte dalla velocità del dito.
 var n=cards.length,p=0,pv=0,target=null,raf=0,lastT=0,drag=null,geo=null,cur=-1,moved=false;
 // Foto grande (nitida) scaricata solo per la scheda al centro e le due vicine
 function mfBig(i){var it=its[i],c=cards[i];if(!it||!c||!it.ph||c._big||typeof menuPhotoBig!=="function")return;c._big=1;
  menuPhotoBig(o.venue,it.ph).then(function(d){var im=d&&c.querySelector(".mf-pic img");if(im)im.src=d;});}
 function measure(){
  // foto quadrata intera: la larghezza della scheda si adatta all'altezza disponibile
  var TW=trk.clientWidth,TH=trk.clientHeight,base=Math.min(window.innerWidth*.78,420);
  cards.forEach(function(c){c.style.width=base+"px";});
  var extra=0;cards.forEach(function(c){var pic=c.querySelector(".mf-pic");if(pic)extra=Math.max(extra,c.offsetHeight-pic.offsetHeight);});
  var w=Math.max(180,Math.min(base,TH-34-extra+32));
  cards.forEach(function(c){c.style.width=w+"px";});
  var hmax=0;cards.forEach(function(c){hmax=Math.max(hmax,c.offsetHeight);});
  geo={W:TW,H:TH,w:w,h:hmax};geo.step=geo.w+14;
 }
 function layout(){
  if(!geo||!geo.w)measure();
  for(var i=0;i<n;i++){var c=cards[i],a=i-p;
   if(Math.abs(a)>2.6){if(c._vis!==false){c.style.visibility="hidden";c._vis=false;}continue;}
   if(c._vis!==true){c.style.visibility="";c._vis=true;}
   var ac=Math.max(-1.6,Math.min(1.6,a));
   var x=geo.W/2-geo.w/2+a*geo.step,y=geo.H/2-geo.h/2+ac*ac*34;
   c.style.transform="translate3d("+x.toFixed(2)+"px,"+y.toFixed(2)+"px,0) rotate("+(ac*11).toFixed(2)+"deg) scale("+(1-Math.min(1,Math.abs(ac))*.05).toFixed(3)+")";
  }
  var best=Math.max(0,Math.min(n-1,Math.round(p)));
  if(best!==cur){cur=best;mfBig(best);mfBig(best+1);mfBig(best-1);cnt.innerHTML="";cnt.appendChild(document.createTextNode((best+1)+"/"+n));cnt.appendChild(endPic({},tab,"mf-count-ic"));
   cards.forEach(function(c,i){c.setAttribute("aria-current",i===best?"true":"false");c.tabIndex=i===best?0:-1;});}
 }
 function kick(){if(!raf){lastT=0;raf=requestAnimationFrame(tick);}}
 function tick(now){
  raf=0;if(drag){layout();return;}
  if(target===null)return;
  var dt=lastT?Math.min(.034,(now-lastT)/1000):.016;lastT=now;
  var K=180,C=2*Math.sqrt(K); // smorzamento critico: arriva al centro senza rimbalzi
  var acc=-K*(p-target)-C*pv;pv+=acc*dt;p+=pv*dt;
  if(Math.abs(p-target)<.0008&&Math.abs(pv)<.01){p=target;pv=0;target=null;}
  layout();if(target!==null)raf=requestAnimationFrame(tick);
 }
 function go(i){target=Math.max(0,Math.min(n-1,i));kick();}
 trk.addEventListener("pointerdown",function(e){if(e.button>0)return;drag={x:e.clientX,y:e.clientY,p:p,lx:e.clientX,lt:performance.now(),axis:null};pv=0;target=null;moved=false;});
 trk.addEventListener("pointermove",function(e){
  if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.axis){if(Math.abs(dx)<6&&Math.abs(dy)<6)return;drag.axis=Math.abs(dx)>Math.abs(dy)?"x":"y";if(drag.axis==="x"){moved=true;try{trk.setPointerCapture(e.pointerId);}catch(x){}}}
  if(drag.axis!=="x")return;
  if(!geo||!geo.w)measure();
  var t=performance.now(),dtm=Math.max(4,t-drag.lt);drag.v=(drag.v||0)*.6+(-(e.clientX-drag.lx)/geo.step/dtm)*.4;drag.lx=e.clientX;drag.lt=t;
  var raw=drag.p-dx/geo.step;
  // ai bordi si va oltre solo un poco
  p=raw<0?raw*.3:raw>n-1?(n-1)+(raw-(n-1))*.3:raw;
  kick();e.preventDefault();
 });
 function end(){
  if(!drag)return;var d=drag;drag=null;
  if(d.axis==="x"){var v=(performance.now()-d.lt>80)?0:(d.v||0)*1000; // posizioni al secondo
   pv=Math.max(-12,Math.min(12,v));
   var base=Math.round(d.p),k=Math.round(p+pv*.08);
   // al massimo una scheda per gesto
   // basta un piccolo spostamento per passare alla scheda accanto
   if(k===base&&Math.abs(p-base)>.12)k=base+(p>base?1:-1);
   k=Math.max(base-1,Math.min(base+1,k));go(k);}
  setTimeout(function(){moved=false;},0);
 }
 trk.addEventListener("pointerup",end);trk.addEventListener("pointercancel",end);
 trk.addEventListener("click",function(e){if(moved){e.stopPropagation();e.preventDefault();}},true);
 trk.tabIndex=0;trk.setAttribute("aria-label",(tab==="food"?T("menuFood"):T("menuDrink")));
 trk.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){go(Math.round(p)+1);e.preventDefault();}else if(e.key==="ArrowLeft"){go(Math.round(p)-1);e.preventDefault();}});
 cards.forEach(function(c,i){c.addEventListener("click",function(e){if(i!==Math.round(p)){e.stopImmediatePropagation();e.preventDefault();go(i);}},true);});
 function onRs(){if(!trk.isConnected){window.removeEventListener("resize",onRs);return;}geo=null;layout();}
 window.addEventListener("resize",onRs,{passive:true});
 try{new ResizeObserver(function(){geo=null;layout();}).observe(trk);}catch(e){}
 layout();setTimeout(function(){geo=null;layout();},0);
 return true;
}
function homeDuoMount(wrap,duo){
 var v=window.FL_HOMEV||HOME_DUO_STYLE;if(v)wrap.classList.add("hv-"+v);
 var L=LANG==="en"?["Don't miss","Games"]:LANG==="es"?["No te lo pierdas","Juegos"]:["Da non perdere","Giochi"];
 var sec=div("home-sec");sec.appendChild(div("home-sec-t",L[0]));sec.appendChild(duo);wrap.appendChild(sec);
 wrap.appendChild(div("home-sec-t home-games-t",L[1]));
}
function renderHome(){
 clr();
 var wrap=div("home");
 var htop=div("home-top");htop.appendChild(div("home-title",T("homeTitle")));
 var pig=document.createElement("button");pig.type="button";pig.className="home-pig";pig.setAttribute("aria-label",T("ui_chi_paga_il_conto"));
 pig.innerHTML='<img src="maialino.png?v=1" alt="" draggable="false"><span class="home-pig-cap"></span>';
 pig.querySelector(".home-pig-cap").textContent=T("pigCap");
 pig.onclick=function(){pigDrop(pig);};
 setTimeout(pigPreload,800);
 htop.appendChild(pig);wrap.appendChild(htop);
 // challenge rimosso

 var grid1=div("cgrid"),grid2=div("cgrid"),gridM=div("cgrid-mobile");
 // Di stagione (Natale, poi le altre feste): riquadro largo sopra le categorie
 if(typeof SEASON!=="undefined"&&getCatById("stagione")){
  var sb=document.createElement("button");sb.type="button";sb.className="season-cb";sb.style.setProperty("--c",SEASON.color);
  var st=div("season-txt");
  st.appendChild(el("span","season-tag",seasonL(SEASON.label)));
  st.appendChild(el("span","season-name",seasonL(SEASON.name)));
  var _sT=(LANG==="en"&&typeof GAMES_EN!=="undefined"&&GAMES_EN.stagione)?GAMES_EN:(LANG==="es"&&typeof GAMES_ES!=="undefined"&&GAMES_ES.stagione)?GAMES_ES:GAMES;
  var _sn=(_sT.stagione||[]).filter(function(g){return !g.hidden;}).length;
  st.appendChild(el("span","season-sub",_sn?_sn+" "+seasonL({it:"giochi a tema",en:"themed games",es:"juegos temáticos"}):seasonL(SEASON.sub)));
  sb.appendChild(st);
  if(SEASON.img){var si=document.createElement("img");si.src=SEASON.img;si.alt="";si.draggable=false;si.className="season-img";sb.appendChild(si);}
  sb.appendChild(div("season-go"));sb.appendChild(homeIco("star"));
  sb.onclick=function(){S.cat="stagione";S.screen="games";render();};
  // Di stagione e Menu del locale affiancati, metà e metà (Eventi in pausa: vedi EVENTI_ON)
  var duo=div("home-duo");duo.appendChild(sb);
  var _mt=menuHomeTile();if(_mt)duo.appendChild(_mt);
  if(typeof evHomeTile==="function"&&typeof EVENTI_ON!=="undefined"&&EVENTI_ON)duo.appendChild(evHomeTile());
  homeDuoMount(wrap,duo);
 } else {var duo2=div("home-duo");var _mt2=menuHomeTile();if(_mt2)duo2.appendChild(_mt2);
  if(typeof evHomeTile==="function"&&typeof EVENTI_ON!=="undefined"&&EVENTI_ON)duo2.appendChild(evHomeTile());
  if(duo2.children.length)homeDuoMount(wrap,duo2);}
 for(var i=0;i<CATS.length;i++){
 if(CATS[i].season)continue;
 (function(cat,idx){
 var avail=isAvail(cat);
 function makeCb(){
 var cb=div("cb "+cat.cls+((!avail&&S.players)?" locked":""));
 if(CAT_ICONS&&CAT_ICONS[cat.id]){
 var ciWrap=div("ci");
 var ciImg=document.createElement("img");
 ciImg.src=CAT_ICONS[cat.id];
 ciImg.alt=getCatName(cat.id);
 ciImg.draggable=false;ciImg.setAttribute("draggable","false"); // tenendo premuto non si apre l'immagine in grande
 ciImg.style.cssText="width:120px;height:120px;object-fit:contain;display:block;margin-top:16px;";
 ciWrap.appendChild(ciImg);
 cb.appendChild(ciWrap);
 }else if(CAT_SVGS&&CAT_SVGS[cat.id]){
 var ciSvg=div("ci");ciSvg.innerHTML=CAT_SVGS[cat.id];cb.appendChild(ciSvg);
 }
 cb.appendChild(el("span","cn",getCatName(cat.id)));
 if(avail||!S.players){cb.onclick=function(){S.cat=cat.id;if(cat.id==="indovinelli")S.rFilter="facile";S.screen="games";render();};}
 return cb;
 }
 if(idx<5)grid1.appendChild(makeCb());else grid2.appendChild(makeCb());
 gridM.appendChild(makeCb());
 })(CATS[i],i);
 }
 wrap.appendChild(grid1);wrap.appendChild(grid2);wrap.appendChild(gridM);
 // Chi paga il conto? — scheda in home (non copre più i giochi)
 var pay=null;if(false){pay=document.createElement("button");pay.className="home-pay";pay.type="button";
 pay.innerHTML='<span class="home-pay-ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg></span><span class="home-pay-tx"><span class="home-pay-t"></span><span class="home-pay-s"></span></span><span class="home-pay-chev"></span>';
 pay.querySelector(".home-pay-t").textContent=T("ui_chi_paga_il_conto");
 pay.querySelector(".home-pay-s").textContent=T("ui_chi_paga_sub");
 pay.onclick=function(){if(typeof openChiPaga==="function")openChiPaga();};
 wrap.appendChild(pay);}
 var lf=div("legal-foot");lf.appendChild(div("",T("legalFooter")));
 lf.appendChild(btn("",T("legalLink"),function(){S.prevScreen="home";S.screen="terms";render();window.scrollTo(0,0);}));
 wrap.appendChild(lf);

 document.getElementById("root").appendChild(wrap);
}
function renderTerms(){
 clr();
 addBackArrow(goHome);
 var w=div("terms-wrap");
 w.appendChild(el("h1","",T("legalTitle")));
 var secs=(typeof LEGAL_TERMS!=="undefined"&&(LEGAL_TERMS[LANG]||LEGAL_TERMS.it))||[];
 secs.forEach(function(x){var c=div("terms-sec");c.appendChild(el("h2","",x[0]));c.appendChild(el("p","",x[1]));w.appendChild(c);});
 w.appendChild(div("legal-foot",T("legalFooter")));
 var b=btn("codice-cta",T("legalBack"),goHome);b.style.marginTop="18px";w.appendChild(b);
 document.getElementById("root").appendChild(w);
}

function adultOk(){if(S.adult18)return true;try{return sessionStorage.getItem("filos_18")==="1";}catch(e){return false;}}
// «Scegli un gioco per me»: pesca a caso uno dei giochi della lista (non lo stesso di prima),
// lo evidenzia un attimo e lo apre come se lo si fosse toccato
var PICK_LAST={};
function pickPill(panel,list,label){
 var rows=[].slice.call(list.querySelectorAll(".grow"));
 if(rows.length<2)return;
 var b=document.createElement("button");b.type="button";b.className="pick-pill";
 b.innerHTML='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="1.5" y="1.5" width="15" height="15" rx="4" stroke="currentColor" stroke-width="1.6"/><circle cx="6" cy="6" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/></svg>';
 b.appendChild(document.createTextNode(label));
 b.onclick=function(){
  if(b._busy)return;
  var key=S.cat+"|"+(S.rFilter||"")+"|"+(S.bFilter||"");
  var pool=rows.filter(function(r){return r._pickId!==PICK_LAST[key];});
  var r=pool[Math.floor(Math.random()*pool.length)];
  PICK_LAST[key]=r._pickId;b._busy=true;
  rows.forEach(function(x){x.classList.remove("picked");});
  r.classList.add("picked");
  try{r.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){}
  setTimeout(function(){b._busy=false;if(r.isConnected){r.click();try{window.scrollTo(0,0);}catch(e){}}},750);
 };
 panel.appendChild(b);
}
function renderGames(){
 clr();
 addBackArrow(goHome);
 var cat=getCatById(S.cat);
 // Sezione 18+: prima si conferma di essere maggiorenni (una volta per visita)
 if(S.cat==="adulti"&&!adultOk()){
  var ap=div("panel");var ac=div("dcard");ap.appendChild(ac);
  var ah=div("dhdr");ah.style.background=(typeof CAT_PASTEL!=="undefined"&&CAT_PASTEL.adulti)?CAT_PASTEL.adulti:(cat&&cat.bg)||"#F2F4F7";ac.appendChild(ah);
  ah.appendChild(div("dtitle",T("ageTitle")));
  var ab=div("dbody age-gate");ac.appendChild(ab);
  ab.appendChild(div("rtext",T("ageText")));
  ab.appendChild(btn("ebtn",T("ageYes"),function(){try{sessionStorage.setItem("filos_18","1");}catch(e){}S.adult18=true;renderGames();}));
  ab.appendChild(btn("ebtn out",T("ageNo"),goHome));
  document.getElementById("root").appendChild(ap);return;
 }
 var panel=div("panel");
 panel.appendChild(el("h2","sec-title",getCatName(cat.id)));
 
 if(S.cat==="indovinelli"){
 // Solo Facile, Medio e Difficile (su una riga); si apre su Facile
 if(["facile","media","difficile"].indexOf(S.rFilter)<0)S.rFilter="facile";
 var frow=div("filter-row");
 ["facile","media","difficile"].forEach(function(f){
 var lbl=f==="facile"?T("filterEasy"):f==="media"?T("filterMed"):f==="difficile"?T("filterHard"):T("filterAll");
 var t=div("ftag "+(S.rFilter===f?"on":""));t.textContent=lbl;t.onclick=function(){S.rFilter=f;render();};frow.appendChild(t);
 });
 panel.appendChild(frow);
 var arr=S.rFilter==="tutti"?RIDDLES.facile.concat(RIDDLES.media).concat(RIDDLES.difficile):RIDDLES[S.rFilter]||[];
 var list=div("glist");
 for(var i=0;i<arr.length;i++){(function(r){
 var diff=RIDDLES.facile.indexOf(r)>=0?"facile":RIDDLES.media.indexOf(r)>=0?"media":"difficile";
 var ri=(RIDDLES[diff]||[]).indexOf(r);
 var stars=diff==="facile"?T("filterEasy"):diff==="media"?T("filterMed"):T("filterHard");stars=" \u00b7 "+stars.charAt(0)+stars.slice(1).toLowerCase();
 var row=div("grow");var info=div("");
 var rqq=rq(r).q;var q=rqq.length>70?rqq.substring(0,70)+"...":rqq;
 info.appendChild(div("gn",q));info.appendChild(div("gm",T("ui_indovinello")+stars));
 row.appendChild(info);row.appendChild(div("garr",CHEV));
 row.onclick=(function(d,ri2){return function(){S.rDiff=d;S.rIdx=ri2;S.curRiddle=RIDDLES[d][ri2];logPlay("indovinelli",q.substring(0,30));S.screen="riddle";render();};})(diff,ri);
 row._pickId=diff+"_"+ri;
 list.appendChild(row);
 })(arr[i]);}
 pickPill(panel,list,T("pickRiddle"));
 panel.appendChild(list);
 } else {
 var _gtable=gameTable();var _allGames=_gtable[S.cat]||[];var games=_allGames;
 if(S.cat==="bambini"){
 // DOMANDE: tre giochi, sempre in quest'ordine
 var ORD=["PRIMO APPUNTAMENTO","ROMPIGHIACCIO","CONOSCIAMOCI"];
 games=games.filter(function(g){return ORD.indexOf(g._it||g.name)>=0;}).sort(function(a,b){return ORD.indexOf(a._it||a.name)-ORD.indexOf(b._it||b.name);});
 }
 var _qzOn=false;try{_qzOn=localStorage.getItem("filos_quizzone")==="1";}catch(e){}
 games=games.filter(function(g){return !g.quizzone||_qzOn;});
 games=games.filter(function(g){return !g.hidden;});
 games=games.filter(function(g){var p=GIOCHI_IN_PAUSA[S.cat];return !(p&&p.indexOf(g._it||g.name)>=0);});
 var list=div("glist");
 var lastSection="";
 for(var i=0;i<games.length;i++){(function(g,idx){
 if(g.section&&g.section!==lastSection){
 lastSection=g.section;
 var sec=div("gsection");sec.textContent=g.section;list.appendChild(sec);
 }
 var row=div("grow");var info=div("");
 var nameWrap=div("gn");nameWrap.textContent=g.name;
  if(g.isnew)nameWrap.appendChild(el("span","gbadge new",T("ui_nuovo")));
 info.appendChild(nameWrap);info.appendChild(div("gm",playersTxt(g.players)+" \u00b7 "+g.time));
 row.appendChild(info);row.appendChild(div("garr",CHEV));
 row.onclick=(function(i2){return function(){
 S.game=i2;logPlay(S.cat,g._it||g.name);
 // Prima le regole del gioco, poi «Inizia» porta al gioco
 if(g.quizzone){gameLaunch(g);return;}
 S.screen="game";render();
 };})(idx);
 row._pickId=g._it||g.name;
 list.appendChild(row);
 })(games[i],_allGames.indexOf(games[i]));}
 pickPill(panel,list,T("pickGame"));
 panel.appendChild(list);
 }
 document.getElementById("root").appendChild(panel);
}


// Avvia il gioco vero e proprio (dopo la schermata delle regole)
// Giochi tolti dalla lista ma tenuti nel codice, per poterli rimettere in futuro:
// basta togliere il nome da qui. (Novembre 2026: richiesta di togliere questi giochi da Azione.)
var GIOCHI_IN_PAUSA={
 // «Che lingua è?» resta solo in Cultura (e nella versione a più telefoni di «Sfida un altro tavolo»)
 amici:["CHE LINGUA È?","IL COMPLIMENTO CHE NON HO ANCORA FATTO"],
 coppia:["LA VERSIONE DI TE"],
 azione:["CONTARE FINO A 21","IL MIMO","SCULTURA UMANA","IL NODO UMANO","IL DOPPIATORE","CACCIA ALL'OGGETTO"],
 // DOMANDE (ex Rompighiaccio): restano solo Primo appuntamento, Rompighiaccio e Conosciamoci
 bambini:["APPELLO","MI CHIAMO E MI PIACE...","IL SUPERPOTERE","DUE VERITÀ E UNA BUGIA","IL SOPRANNOME","IL VIAGGIO DEI SOGNI","LA PRIMA VOLTA CHE...","SE FOSSI...","IL GIOCO DELLE DOMANDE","L'ANNO PERFETTO","CONFESSIONI LEGGERE","IL FILM DELLA TUA VITA","LISTE VELOCI","IL MUSEO DELLA TUA VITA","QUESTO O QUELLO — VERSIONE SERIA","LE DOMANDE CHE CONTANO"]
};
var GAME_LAUNCH_FLAGS=["bugia","sincronia","top10","alfabeto", "annogiusto", "annoremote", "appello", "bandieraremote", "chipaga", "chiseidavvero", "codice", "codiceremote", "confessionianonime", "cosaincomune", "cosanonsa", "intesa", "lex", "linguaremote", "mimo", "mrwhite", "nomecognome", "occhio", "occhioremote", "primadoporemote", "pub", "quantovale", "quindici", "quizzone", "robot", "scultura", "sinon", "soprannome", "specchio", "superpotere", "temporemote", "traditore", "viaggiosogni"];
function gameHasLaunch(g){
 if(!g)return false;
 if(g.bugia||g.sincronia)return false; // solo regole
 if(g.questions&&g.questions.length)return true; // regole → «Inizia» → domande
 for(var i=0;i<GAME_LAUNCH_FLAGS.length;i++)if(g[GAME_LAUNCH_FLAGS[i]])return true;
 var gname=g._it||g.name;
 if((S.cat==="cultura"||S.cat==="stagione"||g.lingua)&&QUIZ_DATA[gname])return true;
 return !!spDeck(g.name,g._it);
}
function gameLaunch(g){
 var gname=g._it||g.name; // nome italiano: chiave di QUIZ_DATA
 // Versioni «di stagione»: domande della festa (es. Natale) al posto di quelle normali
 S.agDeck=(g.annogiusto&&g.deck)||null;
 // Tra amici e Cultura: si sceglie se giocare con un telefono solo o ognuno col suo
 if(!S._tableLocal&&typeof rlTableKind==="function"&&rlTableKind(g)){S.tableGame=g;S.screen="table_choice";render();return;}
 if(g.quizzone){
 // Quizzone richiede una stanza Firebase — vai alla connect screen dedicata o avvia direttamente
 S.prevScreen='games';
 if(fbIsHost && fbRoomCode){
 qzStart();
 } else if(!fbRoomCode){
 // Non connesso: vai alla connect screen
 S.screen='connect'; render();
 } else {
 // Client connesso: vai in lobby quizzone
 QZ.questions=[]; QZ.qIdx=0; QZ.answered=false; QZ.myAnswer=null; QZ.showAnswer=false; QZ.myNickname='';
 S.screen='quizzone_lobby'; render();
 }
 return;
 }
 if(g.mrwhite){
 S.mwStep=1;S.screen="mrwhite_setup";render();return;
 }
 if(g.top10){if(!T10)T10={names:[]};T10.deck=g.deck||null;t10Start();return;}
 if(g.bugia||g.sincronia)return; // solo regole: si gioca a voce
 if(g.questions&&g.questions.length){S.qCardKey=(g._it||g.name);S.qCardIdx=0;S.qOrder=null;S.screen="qplay";render();return;}
 if(g.intesa){
 S.intesaStep=1;S.screen="intesa_setup";render();return;
 }
 if(g.alfabeto){
 S.screen="alfabeto_setup";render();return;
 }
 if(g.nomecognome){
 S.ncLetterN=getRandomLetter("");S.ncLetterC=getRandomLetter(S.ncLetterN);S.screen="nomecognome";render();return;
 }
 if(g.quindici){
 S.screen="dado_setup";render();return;
 }
 if(g.codice){
 S.screen="codice_setup";render();return;
 }
 if(g.chipaga){
 S.screen="chipaga";render();return;
 }
 if(g.quantovale&&S.cat==="relax"){
 S.screen="qxr";render();return;
 }
 if(g.quantovale){
 S.screen="qv_setup";render();return;
 }
 if(g.annogiusto){
 S.screen="ag_setup";render();return;
 }
 if(g.confessionianonime){
 S.screen="ca_setup";render();return;
 }
 if(g.lex){
 S.screen="lex";S.lexQ=null;S.lexTime=120;S.lexRunning=false;render();return;
 }
 if(g.pub){ S.screen="pub";S.pubTime=120;S.pubRunning=false;S.pubIdeaPick=null;render();return; }
 if(g.robot){ S.screen="robot";S.robotTime=120;S.robotRunning=false;render();return; }
 if(g.specchio){
 S.screen="specchio";S.specTime=120;S.specRunning=false;render();return;
 }
 if(g.scultura){
 S.screen="scultura";S.sculTime=60;S.sculRunning=false;S.sculIdeaPick=null;S.sculIdeaShow=false;render();return;
 }
 if(g.mimo){
 S.screen="mimo";S.mimoTime=180;S.mimoRunning=false;S.mimoGuessed=null;S.mimoPick=null;render();return;
 }
 if(g.soprannome){
 S.screen="soprannome";S.sopTime=300;S.sopRunning=false;render();return;
 }
 if(g.cosaincomune){
 S.screen="cosaincomune";S.cicTime=CIC_SECS;S.cicRunning=false;render();return;
 }
 if(g.chiseidavvero){
 S.screen="chiseidavvero";S.csdQ=null;S.csdTime=20;S.csdRunning=false;render();return;
 }
 if(g.superpotere){
 S.screen="superpotere";S.superTime=30;S.superRunning=false;render();return;
 }
 if(g.appello){
 S.screen="appello";S.appelloTime=60;S.appelloRunning=false;render();return;
 }
 if(g.sinon){
 S.screen="sinon";S.sinonTime=180;S.sinonLost=null;S.sinonRunning=false;render();return;
 }
 if(g.cosanonsa){
 S.screen="cns_write";S.cnsPlayer=1;S.cnsItems=[["","","","",""],["","","","",""]];S.cnsIdx=0;S.cnsGuess=null;S.cnsReveal=false;render();return;
 }
 if(g.viaggiosogni){
 S.screen="viaggio_plan";S.viaggioData={dest:"",quando:"",durata:"",alloggio:"",attivita:"",cibo:"",momento:"",budget:""};render();return;
 }
 if(g.codiceremote){
 S.screen="cdr";render();return;
 }
 if(g.occhioremote){
 S.screen="ocr";render();return;
 }
 if(g.temporemote){
 S.screen="tpr";render();return;
 }
 if(g.occhio){
 OCL=null;S.ocStep=1;S.screen="occhio_setup";render();return;
 }
 if(g.annoremote){
 S.screen="agr";render();return;
 }
 if(g.primadoporemote){
 S.screen="pdr";render();return;
 }
 if(g.bandieraremote){
 S.screen="fgr";render();return;
 }
 if(g.linguaremote){
 S.screen="lgr";render();return;
 }
 if(g.traditore){
 S.screen="traditore_setup";render();return;
 }
 if((S.cat==="cultura"||S.cat==="stagione"||g.lingua)&&QUIZ_DATA[gname]){
 S.quizGame=gname;S.quizLevel=null;S.quizStep=1;S.screen="quizlevel";render();
 } else if(spDeck(g.name,g._it)){
 S.starterGame=g.name;S.starterGameIt=g._it;S.starterIdx=0;S.screen="starter";render();
 } else {S.screen="game";render();}
}

function renderRiddle(){
 clr();
 var cat=getCatById("indovinelli");var r=S.curRiddle;var diff=S.rDiff;
 var stars=diff==="facile"?T("filterEasy"):diff==="media"?T("filterMed"):T("filterHard");
 var key=diff+"_"+S.rIdx;
 var panel=div("panel");var card=div("dcard");panel.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;card.appendChild(hdr);
 var dhdrTop2=div("dhdr-top");hdr.appendChild(dhdrTop2);
 dhdrTop2.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 // In alto solo la pillola del livello; l'indovinello sta nella parte bianca, centrato
 var bd=div("dbadges");bd.appendChild(el("span","dbadge",stars));hdr.appendChild(bd);
 var body=div("dbody riddle-body");card.appendChild(body);
 body.appendChild(div("riddle-q",rq(r).q));
 var revBtn=btn("reveal-btn",S.revealed[key]?T("ui_nascondi"):T("revealAnswer"),function(){S.revealed[key]=!S.revealed[key];renderRiddle();});
 body.appendChild(revBtn);
 if(S.revealed[key]){
  body.appendChild(div("riddle-ans",rq(r).a));
  var ew=div("");ew.style.cssText="text-align:center;margin-top:24px;";
  ew.appendChild(btn("ebtn",T("endBtn"),function(){endGame(T("riddleLabel"));}));
  body.appendChild(ew);
 }
 document.getElementById("root").appendChild(panel);
}


// ── HELPER: tastierino numerico riutilizzabile ──
// onConfirm(n) chiamato quando si preme o si clicca Conferma
// minVal / maxVal per validazione (maxVal=0 = nessun limite)
// ══════════════════════════════════════════
// NOMI DEI GIOCATORI (o delle squadre) — uguale in tutti i giochi
// - si parte con il numero minimo di campi del gioco;
// - il primo campo ha già il nome di chi si è registrato (solo per i giocatori, non per le squadre);
// - «+» aggiunge un campo; se cancelli un nome e lasci il campo, il campo sparisce (mai sotto il minimo);
// - i campi vuoti rimasti, all'inizio della partita, prendono «Giocatore N» / «Squadra N».
// o = {min, max, get():array, set(array), teams:bool}
// ══════════════════════════════════════════
function namesEditor(o){
 var min=Math.max(1,o.min||1),max=Math.max(min,o.max||20);
 var me=(typeof FILOS_NAME!=="undefined"&&FILOS_NAME)?String(FILOS_NAME).trim():"";
 var vals=(o.get()||[]).map(function(v){return String(v==null?"":v);}).filter(function(v){return v.trim();}).slice(0,max);
 if(!vals.length&&me&&!o.teams)vals=[me];
 while(vals.length<min)vals.push("");
 function save(){o.set(vals.slice());}
 save();
 function ph(i){return o.teams?(T("intesaTeam")||"Squadra {n}").replace("{n}",i+1):(T("playerNamePH")+(i+1));}
 function dflt(i){return o.teams?(T("intesaTeam")||"Squadra {n}").replace("{n}",i+1):(T("qvPlayer")+(i+1));}
 var wrap=div("nm-wrap");var list=div("nm-list");wrap.appendChild(list);
 var add=document.createElement("button");add.type="button";add.className="nm-add";add.textContent="+";
 add.setAttribute("aria-label",o.teams?T("nmAddTeam"):T("nmAdd"));add.title=add.getAttribute("aria-label");
 wrap.appendChild(add);
 var gone=false;
 function build(focusIdx){
  list.innerHTML="";
  vals.forEach(function(v,i){
   var inp=document.createElement("input");inp.type="text";inp.className="nm-in";inp.maxLength=16;
   inp.placeholder=ph(i);inp.value=v;inp.setAttribute("aria-label",ph(i));
   inp.autocomplete="off";inp.setAttribute("autocapitalize","words");inp.spellcheck=false;
   inp.addEventListener("input",function(){vals[i]=inp.value;save();});
   inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();var nx=list.children[i+1];if(nx)nx.focus();else inp.blur();}});
   inp.addEventListener("blur",function(){
    if(inp.value.trim()||vals.length<=min)return;
    // Si toglie un attimo dopo, così un tocco su «Inizia» o su «+» non viene perso mentre la lista si accorcia
    setTimeout(function(){
     if(gone||!wrap.isConnected)return;
     var k=[].indexOf.call(list.children,inp);if(k<0||vals.length<=min||String(vals[k]||"").trim())return;
     if(document.activeElement===inp)return;
     vals.splice(k,1);save();build(-1);
    },350);
   });
   list.appendChild(inp);
   if(i===focusIdx){try{inp.focus();}catch(e){}} // subito, dentro il tocco: così sul telefono si apre la tastiera
  });
  add.hidden=vals.length>=max;
 }
 add.onclick=function(){if(vals.length>=max)return;vals.push("");save();build(vals.length-1);};
 build(-1);
 return {el:wrap,
  // Nomi per la partita: vuoti → «Giocatore N»; doppioni → «Nome 2»
  names:function(){
   gone=true;
   var seen={},out=[];
   var filled=vals.map(function(v){return String(v||"").trim();}).filter(Boolean);
   var n=Math.max(min,filled.length);
   for(var i=0;i<n;i++){var v=filled[i]||dflt(i);var b=v,c=2;while(seen[v.toLowerCase()]){v=b+" "+c;c++;}seen[v.toLowerCase()]=1;out.push(v);}
   vals=out.slice();save();
   return out;
  }};
}
// «1 giocatore» al singolare, «2-20 giocatori» al plurale
function playersTxt(p){p=String(p==null?"":p).trim();return p==="1"?("1 "+T("player1")):(p+" "+T("players"));}
// Pulsante «Inizia» in fondo alla scheda (sotto i nomi)
function nmStart(label,fn){var w=div("nm-start");w.appendChild(btn("ebtn",label,fn));return w;}
function makeStepperWidget(initVal, minVal, maxVal, onConfirm){
 var current = initVal||minVal||2;
 var wrap = document.createElement('div');
 wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:16px;';

 var row = document.createElement('div');
 row.style.cssText = 'display:flex;align-items:center;gap:20px;';

 var btnMinus = document.createElement('button');
 btnMinus.textContent = '−';
 btnMinus.className = 'trad-num-btn minus';
 btnMinus.style.fontSize = '32px';

 var display = document.createElement('div');
 display.className = 'trad-num-disp';
 display.textContent = current;

 var btnPlus = document.createElement('button');
 btnPlus.textContent = '+';
 btnPlus.className = 'trad-num-btn plus';
 btnPlus.style.fontSize = '32px';

 function refresh(){
  display.textContent = current;
  btnMinus.disabled = current <= minVal;
  btnMinus.style.opacity = current <= minVal ? '0.3' : '1';
  btnPlus.disabled = maxVal > 0 && current >= maxVal;
  btnPlus.style.opacity = (maxVal > 0 && current >= maxVal) ? '0.3' : '1';
  onConfirm(current);
 }

 btnMinus.onclick = function(){ if(current > minVal){ current--; refresh(); } };
 btnPlus.onclick  = function(){ if(maxVal===0||current < maxVal){ current++; refresh(); } };

 row.appendChild(btnMinus);
 row.appendChild(display);
 row.appendChild(btnPlus);
 wrap.appendChild(row);

 var hint = document.createElement('div');
 hint.style.cssText = 'font-size:12px;color:var(--muted);';
 hint.textContent = minVal ? T("ui_minimo")+minVal+(maxVal?T("ui_massimo")+maxVal:'') : '';
 if(hint.textContent) wrap.appendChild(hint);

 refresh();
 return wrap;
}

function startMrWhite(numPlayers){
 var g=curGame()||{};
 var _itMw=(GAMES[S.cat]||[]).filter(function(x){return x.mrwhite;})[0]||{};
 var words=(g.words||_itMw.words||[]).filter(function(w){return w&&w.secret;});
 if(!words.length)words=(_itMw.words||[]).filter(function(w){return w&&w.secret;});
 if(!words.length)words=[{secret:"Spiaggia",similar:"Piscina"}];
 var _mk="mw_"+S.cat;var _wi=freshOrder(_mk,words.length)[0]||0;freshMark(_mk,_wi);
 var pair=words[_wi];
 S.mwWord=pair.secret;
 S.mwSimilar=pair.similar;
 S.mwWhiteIdx=Math.floor(Math.random()*numPlayers);
 S.mwStarter=-1;
 S.mwSeen=[];
 S.mwNumPlayers=numPlayers;
 S.mwRevealing=-1;
 S.mwShowWhite=false;
 render();
}
// Fine partita di Mr. White: si scopre chi era e qual era la parola
function mwRevealStrings(){if(STRINGS.it.mwRevealBtn)return;
Object.assign(STRINGS.it,{mwRevealBtn:"Scopri chi è Mr. White",mwWasWhite:"Mr. White era",mwTheWord:"La parola segreta era",mwHisWord:"Mr. White vedeva",mwNoWord:"nessuna parola",mwAgain:"Nuova parola"});
Object.assign(STRINGS.en,{mwRevealBtn:"Reveal Mr. White",mwWasWhite:"Mr. White was",mwTheWord:"The secret word was",mwHisWord:"Mr. White saw",mwNoWord:"no word",mwAgain:"New word"});
Object.assign(STRINGS.es,{mwRevealBtn:"Descubre quién es Mr. White",mwWasWhite:"Mr. White era",mwTheWord:"La palabra secreta era",mwHisWord:"Mr. White veía",mwNoWord:"ninguna palabra",mwAgain:"Nueva palabra"});
}


var MW_MIN=3,MW_MAX=20;
function mwName(i){var n=S.mwPlayerNames&&S.mwPlayerNames[i];return n||(T("mrWhitePlayer")+(i+1));}
function renderMrWhiteSetup(){
 clr();
 var wrap=div("mw-wrap");
 if(!S.mwNames)S.mwNames=[];
 // Prima i nomi (da 3 a 20), poi «Inizia» e la scelta dell'indizio
 if(S.mwStep!==2){
  addBackArrow(goBackToGames);
  var ed=namesEditor({min:MW_MIN,max:MW_MAX,get:function(){return S.mwNames;},set:function(v){S.mwNames=v;S.mwNumPlayers=v.length;}});
  wrap.appendChild(ed.el);
  wrap.appendChild(nmStart(T("ui_inizia"),function(){S.mwPlayerNames=ed.names();S.mwNumPlayers=S.mwPlayerNames.length;S.mwStep=2;renderMrWhiteSetup();window.scrollTo(0,0);}));
  document.getElementById("root").appendChild(wrap);
  return;
 }
 addBackArrow(function(){S.mwStep=1;renderMrWhiteSetup();});
 if(!S.mwPlayerNames||S.mwPlayerNames.length<MW_MIN){S.mwStep=1;renderMrWhiteSetup();return;}
 // Indizio per Mr. White: sì (vede una parola simile) oppure no (non vede nessuna parola)
 if(S.mwHint===undefined)S.mwHint=true;
 var step=div("nm-step");wrap.appendChild(step);
 var hb=div("mw-hint-box");
 hb.appendChild(div("mw-hint-title",T("mwHintLabel")));
 var seg=div("mw-hint-seg");
 [[true,T("mwHintYes")],[false,T("mwHintNo")]].forEach(function(o){
  var b=document.createElement("button");b.type="button";b.className="mw-hint-opt"+(S.mwHint===o[0]?" on":"");b.textContent=o[1];
  b.onclick=function(){S.mwHint=o[0];renderMrWhiteSetup();};seg.appendChild(b);
 });
 hb.appendChild(seg);
 hb.appendChild(div("mw-hint-sub",S.mwHint?T("mwHintYesSub"):T("mwHintNoSub")));
 step.appendChild(hb);
 wrap.appendChild(nmStart(T("ui_inizia"),function(){S.mwNumPlayers=S.mwPlayerNames.length;S.screen="mrwhite";startMrWhite(S.mwNumPlayers);}));
 document.getElementById("root").appendChild(wrap);
}

function renderMrWhite(){
 mwRevealStrings();
 clr();
 // Indietro: torna a modificare i partecipanti (la parola si estrae di nuovo)
 addBackArrow(function(){S.mwStep=1;S.screen="mrwhite_setup";render();});
 var g=curGame()||{};
 var wrap=div("mw-wrap");

 // Tutti hanno visto la parola: l'app sceglie chi inizia
 if(S.mwSeen.length===S.mwNumPlayers&&S.mwRevealing<0){
  if(!(S.mwStarter>=0&&S.mwStarter<S.mwNumPlayers))S.mwStarter=Math.floor(Math.random()*S.mwNumPlayers);
  var go=div("mw-go");
  go.appendChild(div("mw-go-name",mwName(S.mwStarter)));
  go.appendChild(div("mw-go-title",T("mwStartsGame")));
  if(!S.mwShowWhite){
   go.appendChild(div("mw-go-sub",T("mwStartsSub")));
   go.appendChild(btn("ebtn",T("mwRevealBtn"),function(){S.mwShowWhite=true;render();}));
  } else {
   go.innerHTML="";
   go.appendChild(div("mw-go-title",T("mwWasWhite")));
   go.appendChild(div("mw-go-name",mwName(S.mwWhiteIdx)));
   go.appendChild(div("mw-go-title",T("mwTheWord")));
   go.appendChild(div("mw-go-name",S.mwWord));
   go.appendChild(div("mw-go-sub",T("mwHisWord")+": "+(S.mwHint!==false?S.mwSimilar:T("mwNoWord"))));
   var mb=div("endbtns");mb.style.marginTop="18px";
   mb.appendChild(btn("ebtn",T("mwAgain"),function(){startMrWhite(S.mwNumPlayers);}));
   mb.appendChild(btn("ebtn out",T("endGame"),function(){endGame(g.name||"MR. WHITE");}));
   go.appendChild(mb);
  }
  wrap.appendChild(go);
  document.getElementById("root").appendChild(wrap);
  return;
 }

 // Reveal overlay
 if(S.mwRevealing>=0){
 var overlay=div("mw-reveal-screen");
 var isWhite=(S.mwRevealing===S.mwWhiteIdx);
 overlay.appendChild(div("mw-reveal-name",mwName(S.mwRevealing)));
 if(isWhite){
 // Schermata di Mr. White: «Maria sei» + fascia gialla in diagonale + indizio (se c'è)
 overlay.className="mw-reveal-screen mw-white";
 overlay.innerHTML="";
 overlay.appendChild(div("mw-white-who",T("mwYouAre").replace("{n}",mwName(S.mwRevealing))));
 var band=div("mw-white-band");band.appendChild(div("mw-white-band-txt","Mr. White"));overlay.appendChild(band);
 if(S.mwHint!==false){overlay.appendChild(div("mw-white-word",S.mwSimilar));overlay.appendChild(div("mw-white-sub",T("mwWhiteHintSub")));}
 else overlay.appendChild(div("mw-white-sub",T("mwWhiteNoHintSub")));
 } else {
 overlay.appendChild(div("mw-reveal-msg",T("mrWhiteYourWord")));
 overlay.appendChild(div("mw-reveal-word",S.mwWord));
 overlay.appendChild(div("mw-reveal-sub",T("ui_ricordatela_non_mostrarla_agli_altri")));
 }
 var closeBtn=btn("mw-reveal-btn",T("ui_ho_visto"),function(){
 S.mwSeen.push(S.mwRevealing);
 S.mwRevealing=-1;
 render();
 });
 overlay.appendChild(closeBtn);
 document.getElementById("root").appendChild(overlay);
 return;
 }

 // Header
 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:getCatById(S.cat).bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backBtn"),function(){S.mwStep=1;S.screen="mrwhite_setup";render();}));
 hdr.appendChild(div("dtitle","MR. WHITE"));

 var card=div("dcard");card.appendChild(hdr);
 wrap.appendChild(card);

 // Players section
 var body=div("dbody");card.appendChild(body);
 body.appendChild(div("mw-sub",T("mrWhitePass")));

 var playerList=div("mw-players");
 for(var i=0;i<S.mwNumPlayers;i++){
 (function(idx){
 var seen=S.mwSeen.indexOf(idx)>=0;
 var pb=div("mw-player-btn"+(seen?" seen":""));
 var pn=mwName(idx);
 var s1=document.createElement("span");s1.textContent=pn;pb.appendChild(s1);
 var s2=document.createElement("span");s2.textContent=seen?T("mwSeenTag"):T("mrWhiteLookWord");pb.appendChild(s2);
 if(!seen){pb.onclick=function(){S.mwRevealing=idx;render();};}
 playerList.appendChild(pb);
 })(i);
 }
 body.appendChild(playerList);

 document.getElementById("root").appendChild(wrap);
}


function intesaShuffle(level){
 // Prima le parole mai uscite su questo telefono (ogni parola mostrata viene ricordata).
 // Si salvano le posizioni, così la parola si mostra nella lingua scelta.
 return freshOrder("in_"+level,(PAROLA_DATA[level]||[]).length);
}
function intesaMarkWord(){var k=S.intesaWords&&S.intesaWords[S.intesaIdx];if(typeof k==="number")freshMark("in_"+S.intesaLevel,k);}
function intesaCur(){return parolaEntry(S.intesaLevel,S.intesaWords&&S.intesaWords[S.intesaIdx]);}
function intesaNoBox(){
 var box=div("intesa-no");box.id="intesaNo";
 var e=intesaCur();if(!e)return box;
 var l=div("intesa-no-lbl");l.textContent=T("intesaNoLbl");box.appendChild(l);
 var lst=div("intesa-no-list");
 e.no.forEach(function(x){var s=document.createElement("span");s.className="intesa-no-w";s.textContent=x;lst.appendChild(s);});
 box.appendChild(lst);return box;
}
function intesaShowWord(){
 var ww=document.getElementById("intesaWord"),nb=document.getElementById("intesaNo");
 if(!ww||!nb){render();return;}
 var e=intesaCur();ww.textContent=e?e.w:"—";nb.parentNode.replaceChild(intesaNoBox(),nb);
}
function intesaLevelName(){return T("ui_"+(S.intesaLevel||"facile")).toUpperCase();}
function intesaTeamName(i){var n=S.intesaTeamNames&&S.intesaTeamNames[i];return n?String(n):T("intesaTeam").replace("{n}",i+1);}
function startIntesa(level){
 S.intesaLevel=level;
 S.intesaWords=intesaShuffle(level);
 S.intesaIdx=0;
 S.intesaScore=0;
 S.intesaTeamsN=S.intesaTeamsN||1;
 S.intesaTeamScores=[];for(var k=0;k<S.intesaTeamsN;k++)S.intesaTeamScores.push(0);
 S.intesaTeam=0;S.intesaTurns=0;
 S.intesaTimer=60;
 S.intesaRunning=false;
 S.screen="intesa";
 render();
}

var intesaInterval=null;
function intesaEndTurn(){
 if(intesaInterval)clearInterval(intesaInterval);
 S.intesaRunning=false;
 if(S.intesaTeamScores&&S.intesaTeamScores.length){S.intesaTeamScores[S.intesaTeam]=(S.intesaTeamScores[S.intesaTeam]||0)+S.intesaScore;S.intesaTurns=(S.intesaTurns||0)+1;}
 S.screen="intesa_end";
 render();
}
function intesaNextTeam(){
 S.intesaTeam=(S.intesaTeam+1)%S.intesaTeamScores.length;
 S.intesaScore=0;S.intesaTimer=60;S.intesaRunning=false;
 if(S.intesaIdx>=S.intesaWords.length-5){S.intesaWords=intesaShuffle(S.intesaLevel);S.intesaIdx=0;}
 S.screen="intesa";render();
}
function startIntesaTimer(){
 S.intesaRunning=true;
 intesaInterval=setInterval(function(){
 S.intesaTimer--;
 if(S.intesaTimer<=0){
 intesaEndTurn();
 return;
 }
 // Update timer display without full re-render
 var tf=document.getElementById("intesaTimerFill");
 var tn=document.getElementById("intesaTimerNum");
 if(tf){tf.style.width=(S.intesaTimer/60*100)+"%"; if(S.intesaTimer<=10)tf.classList.add("danger"); else tf.classList.remove("danger");}
 if(tn){tn.textContent=S.intesaTimer; if(S.intesaTimer<=10)tn.classList.add("danger"); else tn.classList.remove("danger");}
 },1000);
}

function renderIntesaSetup(){
 clr();
 if(intesaInterval){clearInterval(intesaInterval);}
 var cat=getCatById(S.cat);
 var wrap=div("intesa-wrap intesa-setup");

 // Header card
 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 var step2=S.intesaStep===2;
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),step2?function(){S.intesaStep=1;renderIntesaSetup();}:goBackToGames));
 hdr.appendChild(div("dtitle",(curGame()||{}).name||T("intesaTitle")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 // Prima i nomi delle squadre, poi «Inizia» e la difficoltà
 if(!step2){
  var ed=namesEditor({min:1,max:6,teams:true,get:function(){return S.intesaTeamNames;},set:function(v){S.intesaTeamNames=v;S.intesaTeamsN=v.length;}});
  body.appendChild(ed.el);
  body.appendChild(nmStart(T("ui_inizia"),function(){S.intesaTeamNames=ed.names();S.intesaTeamsN=S.intesaTeamNames.length;S.intesaStep=2;renderIntesaSetup();window.scrollTo(0,0);}));
  wrap.appendChild(card);
  document.getElementById("root").appendChild(wrap);
  return;
 }
 var stepBox=div("nm-step");body.appendChild(stepBox);
 var dl=div("rlabel nm-step-l",T("intesaDifficulty"));stepBox.appendChild(dl);

 var grid=div("intesa-level-grid");
 var levels=[
 {id:"facile",name:T("ui_facile"),desc:T("ui_parole_di_tutti_i_giorni"),stars:"",cls:"il-facile"},
 {id:"media",name:T("ui_media"),desc:T("intesaHard"),stars:"",cls:"il-media"},
 {id:"difficile",name:T("ui_difficile"),desc:T("ui_solo_per_coraggiosi"),stars:"",cls:"il-difficile"}
 ];
 for(var i=0;i<levels.length;i++){
 (function(lv){
 var lcard=div("intesa-level-card "+lv.cls);
 lcard.appendChild(el("span","",lv.stars));
 lcard.appendChild(el("span","il-name",lv.name));
 lcard.appendChild(el("span","il-desc",lv.desc));
 lcard.onclick=function(){startIntesa(lv.id);};
 grid.appendChild(lcard);
 })(levels[i]);
 }
 stepBox.appendChild(grid);
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

function renderIntesa(){
 clr();
 addBackArrow(goBackToGames);
 if(intesaInterval){clearInterval(intesaInterval);}
 var cat=getCatById(S.cat);
 var wrap=div("intesa-wrap");

 // Score + timer header
 var scoreboard=div("intesa-score-board");
 var rb=div("intesa-round-badge");rb.textContent=((S.intesaTeamScores&&S.intesaTeamScores.length>1)?intesaTeamName(S.intesaTeam).toUpperCase()+" · ":"")+T("intesaLevel")+intesaLevelName();scoreboard.appendChild(rb);
 var sn=div("intesa-score-num");sn.textContent=S.intesaScore;scoreboard.appendChild(sn);
 var sl=div("intesa-score-label");sl.textContent=T("intesaResult");scoreboard.appendChild(sl);
 wrap.appendChild(scoreboard);

 // Word card
 var wcard=div("intesa-game-card");

 // Timer bar
 var tbar=div("intesa-timer-bar");
 var tfill=div("intesa-timer-fill"+(S.intesaTimer<=10?" danger":""));
 tfill.id="intesaTimerFill";
 tfill.style.width=(S.intesaTimer/60*100)+"%";
 tbar.appendChild(tfill);
 wcard.appendChild(tbar);

 // Word area
 var warea=div("intesa-word-area");
 var timerNum=div("intesa-timer-num"+(S.intesaTimer<=10?" danger":""));
 timerNum.id="intesaTimerNum";
 timerNum.textContent=S.intesaTimer;
 warea.appendChild(timerNum);

 var curE=intesaCur();
 intesaMarkWord();
 var wword=div("intesa-word");wword.textContent=curE?curE.w:"—";warea.appendChild(wword);
 warea.appendChild(intesaNoBox());
 var wnum=div("intesa-word-num");wnum.textContent=T("intesaWord")+(S.intesaIdx+1)+T("ui_di")+S.intesaWords.length;warea.appendChild(wnum);
 wcard.appendChild(warea);

 // Controls
 var ctrl=div("intesa-controls");
 if(!S.intesaRunning){
 var startBtn=btn("ebtn",T("intesaStart"),function(){startIntesaTimer();render();});
 ctrl.appendChild(startBtn);
 } else {
 var okBtn=btn("ebtn",T("intesaGuessed"),function(){
 S.intesaScore++;
 S.intesaIdx++;
 if(S.intesaIdx>=S.intesaWords.length){
 intesaEndTurn();
 return;
 }
 intesaMarkWord();intesaShowWord();
 var wn=document.getElementById("intesaWordNum");
 if(wn)wn.textContent=T("intesaWord")+(S.intesaIdx+1)+T("ui_di")+S.intesaWords.length;
 var snn=document.getElementById("intesaScoreNum");
 if(snn)snn.textContent=S.intesaScore;
 });
 var skipBtn=btn("ebtn out",T("ui_passa"),function(){
 S.intesaIdx++;
 if(S.intesaIdx>=S.intesaWords.length){
 intesaEndTurn();
 return;
 }
 intesaMarkWord();intesaShowWord();
 });
 ctrl.appendChild(okBtn);
 ctrl.appendChild(skipBtn);
 }
 wcard.appendChild(ctrl);
 wrap.appendChild(wcard);

 // Give IDs for live update
 wword.id="intesaWord";
 wnum.id="intesaWordNum";
 sn.id="intesaScoreNum";

 // Start timer immediately if already running
 if(S.intesaRunning){startIntesaTimer();}

 document.getElementById("root").appendChild(wrap);
}

function renderIntesaEnd(){
 clr();
 addBackArrow(goBackToGames);
 if(intesaInterval){clearInterval(intesaInterval);}
 var wrap=div("intesa-wrap");wrap.style.textAlign="center";
  var title=div("end-title",T("ui_tempo"));wrap.appendChild(title);
 var multi=S.intesaTeamScores&&S.intesaTeamScores.length>1;
 if(multi){
  wrap.appendChild(div("end-sub",T("intesaTurnScore").replace("{n}",intesaTeamName(S.intesaTeam)).replace("{p}",S.intesaScore)));
  var tb=div("intesa-standings");tb.style.cssText="max-width:400px;margin:20px auto 0;display:flex;flex-direction:column;gap:8px;";
  var best=Math.max.apply(null,S.intesaTeamScores);
  var played=Math.floor(S.intesaTurns/S.intesaTeamScores.length);var even=S.intesaTurns%S.intesaTeamScores.length===0;
  S.intesaTeamScores.forEach(function(sc,i){
   var r=div("dado-player"+(even&&sc===best&&best>0?" active":""));r.style.cssText="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;border-radius:14px;background:"+(even&&sc===best&&best>0?"var(--f-sand-soft)":"var(--f-fill)")+";";
   r.appendChild(div("dado-player-name",intesaTeamName(i)));
   var v=div("");v.style.cssText="font-size:22px;font-weight:700;font-variant-numeric:tabular-nums;";v.textContent=sc;r.appendChild(v);
   tb.appendChild(r);
  });
  wrap.appendChild(tb);
  if(even){var leaders=[];S.intesaTeamScores.forEach(function(sc,i){if(sc===best)leaders.push(intesaTeamName(i));});
   var ln=div("end-sub");ln.style.marginTop="14px";ln.textContent=leaders.length>1?T("intesaTie").replace("{n}",leaders.slice(0,-1).join(", ")+" "+T("intesaAnd")+" "+leaders[leaders.length-1]):T("intesaLeads").replace("{n}",leaders[0]);wrap.appendChild(ln);}
  var btnsM=div("endbtns");btnsM.style.marginTop="24px";
  var nt=(S.intesaTeam+1)%S.intesaTeamScores.length;
  btnsM.appendChild(btn("ebtn",T("intesaNextTeam").replace("{n}",intesaTeamName(nt)),intesaNextTeam));
  btnsM.appendChild(btn("ebtn out",T("intesaNewGame"),function(){startIntesa(S.intesaLevel);}));
  btnsM.appendChild(btn("ebtn out",T("pcEnd"),endNow()));
  wrap.appendChild(btnsM);
  document.getElementById("root").appendChild(wrap);
  return;
 }
 var sub=div("end-sub",T("intesaGuessedN")+S.intesaScore+T("ui_parole_su")+S.intesaIdx+T("intesaLevelOf")+intesaLevelName());wrap.appendChild(sub);

 // Score
 var sb=div("intesa-score-board");sb.style.maxWidth="400px";sb.style.margin="24px auto";
 var sn=div("intesa-score-num");sn.textContent=S.intesaScore;sb.appendChild(sn);
 var sl=div("intesa-score-label");sl.textContent=T("intesaResult");sb.appendChild(sl);
 wrap.appendChild(sb);

 var btns=div("endbtns");
 btns.appendChild(btn("ebtn",T("qvPlayAgain"),function(){startIntesa(S.intesaLevel);}));
 btns.appendChild(btn("ebtn out",T("changeLevel"),function(){S.screen="intesa_setup";render();}));
 btns.appendChild(btn("ebtn out",T("pcEnd"),endNow()));
 wrap.appendChild(btns);
 document.getElementById("root").appendChild(wrap);
}


var alfaInterval=null;
var LETTERE="ABCDEFGHILMNOPRSTV".split("");

function getRandomLetter(exclude){
 var pool=LETTERE.filter(function(l){return l!==exclude;});
 return pool[Math.floor(Math.random()*pool.length)];
}

function startAlfa(numPlayers,names){
 S.alfaNumPlayers=numPlayers;
 S.alfaScores={};
 var playerNames=names||S.alfaPlayerNames;
 if(playerNames&&playerNames.length){
 playerNames.forEach(function(n){S.alfaScores[n]=0;});
 } else {
 for(var i=1;i<=numPlayers;i++) S.alfaScores["G"+i]=0;
 }
 S.alfaLetter=getRandomLetter("");
 S.alfaTimer=30;
 S.alfaRunning=false;
 S.screen="alfabeto";
 render();
}

function newAlfaRound(){
 S.alfaLetter=getRandomLetter(S.alfaLetter);
 S.alfaTimer=30;
 S.alfaRunning=false;
 if(alfaInterval){clearInterval(alfaInterval);}
 render();
}

function startAlfaTimer(){
 S.alfaRunning=true;
 alfaInterval=setInterval(function(){
 S.alfaTimer--;
 var tf=document.getElementById("alfaTimerFill");
 var tn=document.getElementById("alfaTimerNum");
 if(tf){tf.style.width=(S.alfaTimer/30*100)+"%";if(S.alfaTimer<=10)tf.classList.add("danger");else tf.classList.remove("danger");}
 if(tn){tn.textContent=S.alfaTimer;if(S.alfaTimer<=10)tn.classList.add("danger");else tn.classList.remove("danger");}
 if(S.alfaTimer<=0){
 clearInterval(alfaInterval);
 S.alfaRunning=false;
 // Tempo scaduto e nessuno ha trovato: nuova lettera
 newAlfaRound();
 }
 },1000);
}

function renderAlfaSetup(){
 clr();
 if(alfaInterval){clearInterval(alfaInterval);}
 var cat=getCatById(S.cat);
 var wrap=div("intesa-wrap intesa-setup");

 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 hdr.appendChild(div("dtitle",T("ui_caccia_all_oggetto")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 var ed=namesEditor({min:1,max:20,get:function(){return S.alfaPlayerNames;},set:function(v){S.alfaPlayerNames=v;S.alfaNumPlayers=v.length;}});
 body.appendChild(ed.el);
 body.appendChild(nmStart(T("qvStart"),function(){var names=ed.names();S.alfaNumPlayers=names.length;S.alfaPlayerNames=names;startAlfa(S.alfaNumPlayers,names);}));
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

function renderAlfabeto(){
 clr();
 addBackArrow(goBackToGames);
 if(alfaInterval){clearInterval(alfaInterval);}
 var wrap=div("alfa-wrap");

 // Check if someone won
 var winner=null;
 var scores=S.alfaScores;
 for(var p in scores){
 if(scores[p]>=S.alfaTarget){winner=p;break;}
 }

 if(winner){
 // Win screen
  var wt=div("end-title");wt.textContent=winTxt(winner);wrap.appendChild(wt);
 wrap.appendChild(div("end-sub",T("firstTo")+S.alfaTarget+T("pointsHunter")));
 var btns=div("endbtns");
 btns.appendChild(btn("ebtn",T("qvPlayAgain"),function(){startAlfa(S.alfaNumPlayers);}));
 btns.appendChild(btn("ebtn out",T("pcEnd"),endNow()));
 wrap.appendChild(btns);
 document.getElementById("root").appendChild(wrap);
 return;
 }

 // Scores
 var scoresDiv=div("alfa-scores");
 // Giocatori nell'ordine in cui sono stati inseriti
 var players=Object.keys(scores);
 var maxScore=Math.max.apply(null,players.map(function(p){return scores[p];}));
 players.forEach(function(p){
 var chip=div("alfa-score-chip"+(scores[p]===maxScore&&maxScore>0?" leader":""));
 chip.textContent=p+": "+scores[p];
 scoresDiv.appendChild(chip);
 });
 wrap.appendChild(scoresDiv);

 // Big letter
 var letterDiv=div("alfa-letter");letterDiv.textContent=S.alfaLetter;wrap.appendChild(letterDiv);
 wrap.appendChild(div("alfa-hint",T("alfabetoHint")));

 // Timer
 var timerNum=div("alfa-timer"+(S.alfaTimer<=10?" danger":""));
 timerNum.id="alfaTimerNum";timerNum.textContent=S.alfaTimer;wrap.appendChild(timerNum);
 var tbar=div("alfa-timer-bar");
 var tfill=div("alfa-timer-fill"+(S.alfaTimer<=10?" danger":""));
 tfill.id="alfaTimerFill";tfill.style.width=(S.alfaTimer/30*100)+"%";
 tbar.appendChild(tfill);wrap.appendChild(tbar);

 // Buttons
 var btns=div("endbtns");
 if(!S.alfaRunning){
 btns.appendChild(btn("ebtn",T("ui_via"),function(){S.alfaRunning=true;render();}));
 } else {
 // Point buttons for each player
 var aw=div("rlabel",T("alfaWho"));aw.style.cssText="text-align:center;width:100%;margin-top:8px;";btns.appendChild(aw);
 btns.style.flexWrap="wrap";
 players.forEach(function(p){
 (function(player){
 var pb=btn("ebtn",player,function(){
 if(alfaInterval){clearInterval(alfaInterval);}
 S.alfaRunning=false;
 S.alfaScores[player]++;
 newAlfaRound();
 });
 btns.appendChild(pb);
 })(p);
 });
 btns.appendChild(btn("ebtn out",T("alfaNobody"),function(){
 if(alfaInterval){clearInterval(alfaInterval);}
 S.alfaRunning=false;
 newAlfaRound();
 }));
 }
 wrap.appendChild(btns);

 if(S.alfaRunning){startAlfaTimer();}
 document.getElementById("root").appendChild(wrap);
}


function startNomeCognome(numPlayers,names){
 S.ncNumPlayers=numPlayers;
 S.ncScores={};
 var playerNames=names||S.ncPlayerNames;
 if(playerNames&&playerNames.length){
 playerNames.forEach(function(n){S.ncScores[n]=0;});
 } else {
 for(var i=1;i<=numPlayers;i++) S.ncScores["G"+i]=0;
 }
 S.ncLetterN=getRandomLetter("");
 S.ncLetterC=getRandomLetter(S.ncLetterN);
 S.screen="nomecognome";
 render();
}

function newNcRound(){
 var oldN=S.ncLetterN;
 S.ncLetterN=getRandomLetter(S.ncLetterC);
 S.ncLetterC=getRandomLetter(S.ncLetterN);
 render();
}

function renderNcSetup(){
 clr();
 var cat=getCatById(S.cat);
 var wrap=div("intesa-wrap intesa-setup");
 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 var gObjNcCur=curGame()||{};hdr.appendChild(div("dtitle",gObjNcCur.name||T("ncTitle")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 var ed=namesEditor({min:1,max:20,get:function(){return S.ncPlayerNames;},set:function(v){S.ncPlayerNames=v;S.ncNumPlayers=v.length;}});
 body.appendChild(ed.el);
 body.appendChild(nmStart(T("qvStart"),function(){
  var names=ed.names();
  S.ncPlayerNames=names;S.ncNumPlayers=names.length;
  S.ncScores={};
  names.forEach(function(n){S.ncScores[n]=0;});
  S.ncLetterN=getRandomLetter("");
  S.ncLetterC=getRandomLetter(S.ncLetterN);
  S.screen="nomecognome";
  render();
 }));
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

function renderNomeCognome(){
 // Solo le due lettere e «Prossima»: chi dice per primo nome e cognome prende il punto, a voce
 clr();
 addBackArrow(goBackToGames);
 var wrap=div("nc-wrap");
 if(!S.ncLetterN){S.ncLetterN=getRandomLetter("");S.ncLetterC=getRandomLetter(S.ncLetterN);}
 var lettersDiv=div("nc-letters");
 var boxN=div("nc-letter-box");
 var labelN=div("ncl-label");labelN.textContent=T("ncLabelName");boxN.appendChild(labelN);
 var charN=div("ncl-char");charN.textContent=S.ncLetterN;boxN.appendChild(charN);
 lettersDiv.appendChild(boxN);
 var boxC=div("nc-letter-box");
 var labelC=div("ncl-label");labelC.textContent=T("ncLabelSurname");boxC.appendChild(labelC);
 var charC=div("ncl-char");charC.textContent=S.ncLetterC;boxC.appendChild(charC);
 lettersDiv.appendChild(boxC);
 wrap.appendChild(lettersDiv);
 wrap.appendChild(div("nc-hint",T("nomeCognomeDesc")));
 var btns=div("endbtns");btns.style.marginTop="18px";
 btns.appendChild(btn("ebtn",T("ncNext"),function(){newNcRound();}));
 btns.appendChild(btn("ebtn out",T("endGame"),function(){var g=curGame();endGame((g&&g.name)||"NOME E COGNOME");}));
 wrap.appendChild(btns);
 document.getElementById("root").appendChild(wrap);
}


var DADO_PIPS={1:[4],2:[2,6],3:[2,4,6],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function dadoFill(face,n){face.innerHTML="";var on=DADO_PIPS[n]||[];for(var k=0;k<9;k++){var c=document.createElement("span");if(on.indexOf(k)>=0)c.className="dado-pip";face.appendChild(c);}face.setAttribute("aria-label",String(n));}

function startDado(names){
 S.dadoPlayerNames=names;
 S.dadoScores={};
 names.forEach(function(n){S.dadoScores[n]=0;});
 S.dadoCurrentIdx=0;
 S.dadoValue=0;
 S.dadoRolled=false;
 S.screen="dado";
 render();
}

function rollDado(){
 S.dadoValue=Math.floor(Math.random()*6)+1;
 S.dadoRolled=true;
 render();
}

function dadoAction(action,targetName){
 // Will sync after render
 var currentName=S.dadoPlayerNames[S.dadoCurrentIdx];
 if(action==="add"){
 var newScore=S.dadoScores[currentName]+S.dadoValue;
 if(newScore===S.dadoTarget){
 // Exact 15 — win!
 S.dadoScores[currentName]=newScore;
 S.screen="dado_win";render();return;
 } else if(newScore>S.dadoTarget){
 // Bust — go back to 0
 S.dadoScores[currentName]=0;
 S.dadoBust=currentName;
 } else {
 S.dadoScores[currentName]=newScore;
 S.dadoBust=null;
 }
 } else if(action==="sub"){
 S.dadoScores[targetName]=Math.max(0,S.dadoScores[targetName]-S.dadoValue);
 S.dadoBust=null;
 }
 // Next player
 S.dadoCurrentIdx=(S.dadoCurrentIdx+1)%S.dadoPlayerNames.length;
 S.dadoValue=0;
 S.dadoRolled=false;
 render();
}

function renderDadoSetup(){
 clr();
 var cat=getCatById(S.cat);
 var wrap=div("intesa-wrap intesa-setup");
 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 var gObjCur=curGame()||{};hdr.appendChild(div("dtitle",gObjCur.name||T("ui_fifteen")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 var ed=namesEditor({min:1,max:20,get:function(){return S.dadoPlayerNames;},set:function(v){S.dadoPlayerNames=v;S.dadoNumPlayers=v.length;}});
 body.appendChild(ed.el);
 body.appendChild(nmStart(T("qvStart"),function(){var names=ed.names();S.dadoNumPlayers=names.length;startDado(names);}));
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

function renderDado(){
 clr();
 addBackArrow(goBackToGames);
 var wrap=div("dado-wrap");
 var currentName=S.dadoPlayerNames[S.dadoCurrentIdx];

 // Turn indicator
 var turnDiv=div("dado-turn");turnDiv.textContent=T("codiceTurn")+currentName;wrap.appendChild(turnDiv);

 // Dice
 var dadoBox=div("dado-box"+(S.dadoRolled?" rolled":""));
 var face=div("dado-face"+(S.dadoValue>0?"":" idle"));
 dadoFill(face,S.dadoValue>0?S.dadoValue:5);
 dadoBox.appendChild(face);
 if(!S.dadoRolled){
 var _rolling=false;
 dadoBox.onclick=function(){
 if(_rolling)return;_rolling=true;
 face.classList.remove("idle");dadoBox.classList.add("rolling");
 var n=0,last=0;
 var spin=setInterval(function(){var v;do{v=Math.floor(Math.random()*6)+1;}while(v===last);last=v;dadoFill(face,v);if(++n>=7){clearInterval(spin);if(S.screen==="dado")rollDado();}},85);
 };
 }
 wrap.appendChild(dadoBox);

 if(!S.dadoRolled){
 wrap.appendChild(div("dado-hint",T("dadoRoll")));
 } else {
 var hintEl=div("dado-value");hintEl.textContent=T("dadoGot")+S.dadoValue;wrap.appendChild(hintEl);
 wrap.appendChild(div("dado-hint",T("dadoWhat")));
 }

 // Players scores
 var playersDiv=div("dado-players");
 S.dadoPlayerNames.forEach(function(name,i){
 var isBust=S.dadoBust===name;
 var row=div("dado-player-row"+(i===S.dadoCurrentIdx?" current":"")+(S.dadoScores[name]>=S.dadoTarget?" winner":""));
 if(isBust) row.style.borderColor="var(--red)";
 var nameEl=div("dado-player-name");
 nameEl.textContent=name+(isBust?" · "+T("dadoBust"):"");
 row.appendChild(nameEl);
 var scoreEl=div("dado-player-score"+(S.dadoScores[name]>=12?" close":"")+(S.dadoScores[name]>=S.dadoTarget?" win":""));
 scoreEl.textContent=S.dadoScores[name]+"/15";row.appendChild(scoreEl);
 playersDiv.appendChild(row);
 });
 wrap.appendChild(playersDiv);

 // Actions (only show after rolling)
 if(S.dadoRolled){
 var actDiv=div("dado-actions");

 // Add to self - show preview
 var myScore=S.dadoScores[currentName];
 var myNew=myScore+S.dadoValue;
 var addLabel;
 if(myNew===S.dadoTarget){addLabel="+"+S.dadoValue+" "+T("dadoAddMe")+" · "+T("dadoWinMe");}
 else if(myNew>S.dadoTarget){addLabel="+"+S.dadoValue+" "+T("dadoAddMe")+" · "+T("dadoBustMe");}
 else{addLabel="+"+S.dadoValue+" "+T("dadoAddMe")+" ("+myNew+"/15)";}
 var addBtn=btn("ebtn",addLabel,function(){dadoAction("add",null);});
 // Verde se si arriva esattamente a 15, rosso se si sballa
 if(myNew===S.dadoTarget) addBtn.classList.add("dado-good");
 if(myNew>S.dadoTarget) addBtn.classList.add("dado-bad");
 actDiv.appendChild(addBtn);

 // Subtract from others - show preview
 S.dadoPlayerNames.forEach(function(name,i){
 if(i!==S.dadoCurrentIdx){
 (function(targetName){
 var theirScore=S.dadoScores[targetName];
 var theirNew=Math.max(0,theirScore-S.dadoValue);
 var subBtn=btn("ebtn out","\u2212"+S.dadoValue+" "+T("dadoSubTo")+targetName+" ("+theirNew+"/15)",function(){dadoAction("sub",targetName);});
 actDiv.appendChild(subBtn);
 })(name);
 }
 });
 wrap.appendChild(actDiv);
 }

 document.getElementById("root").appendChild(wrap);
}

function renderDadoWin(){
 clr();
 addBackArrow(goBackToGames);
 // Find winner
 var winner="";
 S.dadoPlayerNames.forEach(function(n){if(S.dadoScores[n]>=S.dadoTarget)winner=n;});
 var wrap=div("dado-wrap");
  var wt=div("end-title");wt.textContent=winTxt(winner);wrap.appendChild(wt);
 wrap.appendChild(div("end-sub",T("dadoFirst15")));
 // Final scores
 var pd=div("dado-players");
 S.dadoPlayerNames.forEach(function(name){
 var row=div("dado-player-row"+(name===winner?" winner":""));
 var ne=div("dado-player-name");ne.textContent=name;row.appendChild(ne);
 var se=div("dado-player-score");se.textContent=S.dadoScores[name];row.appendChild(se);
 pd.appendChild(row);
 });
 wrap.appendChild(pd);
 var btns=div("endbtns");
 btns.appendChild(btn("ebtn",T("qvPlayAgain"),function(){startDado(S.dadoPlayerNames);}));
 btns.appendChild(btn("ebtn out",T("pcEnd"),endNow()));
 wrap.appendChild(btns);
 document.getElementById("root").appendChild(wrap);
}


function renderCodiceSetup(){
 clr();
 var cat=getCatById(S.cat);
 var wrap=div("codice-wrap");
 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 hdr.appendChild(div("dtitle",T("codiceTitle")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 var ed=namesEditor({min:1,max:20,get:function(){return S.codicePlayerNames;},set:function(v){S.codicePlayerNames=v;S.codiceNumPlayers=v.length;}});
 body.appendChild(ed.el);
 body.appendChild(nmStart(T("qvStart"),function(){var names=ed.names();S.codicePlayerNames=names;S.codiceNumPlayers=names.length;startCodice(names);}));
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

// ══════════════════════════════════════════
// INDOVINA IL CODICE — codici segreti salvati dall'app,
// tentativi con la sequenza completa e risposta automatica
// (verde = cifra giusta al posto giusto, giallo = cifra giusta al posto sbagliato)
// ══════════════════════════════════════════
function codiceScore(code,guess){
 var g=0,y=0,cc={},gc={};
 for(var k=0;k<4;k++){if(code[k]===guess[k])g++;else{cc[code[k]]=(cc[code[k]]||0)+1;gc[guess[k]]=(gc[guess[k]]||0)+1;}}
 Object.keys(gc).forEach(function(d){if(cc[d])y+=Math.min(cc[d],gc[d]);});
 return {g:g,y:y};
}
var CODICE_APP="__app"; // da soli il codice segreto lo sceglie l'app
function startCodice(players){
 S.codicePlayers=players;
 S.codiceCodes={};
 S.codiceHist={};
 players.forEach(function(p){S.codiceHist[p]=[];});
 S.codiceSecretIdx=0;S.codiceSecretShown=false;S.codiceEntry=[];
 S.codiceCurrentIdx=0;S.codiceTarget=null;S.codiceLast=null;
 S.codiceSolo=players.length<2;
 if(S.codiceSolo){
  // Da soli: l'app sceglie un codice segreto di 4 cifre e si prova a indovinarlo
  var c=[];for(var k=0;k<4;k++)c.push(String(Math.floor(Math.random()*10)));
  S.codiceCodes[CODICE_APP]=c;S.codiceHist[CODICE_APP]=[];
  S.screen="codice";render();return;
 }
 S.screen="codice_secret";
 render();
}
// Campo di 4 cifre che usa la tastiera numerica del telefono (niente freccette).
// Si può toccare la casella che si vuole e scrivere lì; poi si passa da sola alla casella vuota successiva.
// Cancella: svuota la casella attiva (o quella prima, se è già vuota).
function codiceOtp(onChange){
 var Z="​"; // segnaposto invisibile: serve per accorgersi del tasto Cancella anche sul telefono
 var box=div("codice-otp");
 var inp=document.createElement("input");
 inp.type="text";inp.setAttribute("inputmode","numeric");inp.setAttribute("pattern","[0-9]*");
 inp.setAttribute("autocomplete","off");inp.className="codice-otp-input";
 inp.setAttribute("aria-label",({it:"Codice",en:"Code",es:"Código"})[LANG]||"Codice");inp.value=Z;
 var vals=["","","",""],cur=0;
 var slots=[];var row=div("codice-slots big");
 for(var k=0;k<4;k++){var sl=div("codice-slot");slots.push(sl);row.appendChild(sl);}
 function emit(){var full=vals.every(function(x){return x!=="";});onChange(full?vals.slice():vals.filter(function(x){return x!=="";}));}
 function paint(){
  var on=document.activeElement===inp;
  for(var k=0;k<4;k++){slots[k].textContent=vals[k];slots[k].className="codice-slot"+(vals[k]!==""?" filled":"")+(on&&k===cur?" active":"");}
 }
 function nextEmpty(from){for(var k=from;k<4;k++)if(vals[k]==="")return k;for(var j=0;j<from;j++)if(vals[j]==="")return j;return Math.min(from,3);}
 function reset(){inp.value=Z;try{inp.setSelectionRange(1,1);}catch(e){}}
 function put(d){vals[cur]=d;cur=nextEmpty(cur<3?cur+1:3);}
 function back(){if(vals[cur]!==""){vals[cur]="";}else if(cur>0){cur--;vals[cur]="";}}
 inp.addEventListener("input",function(){
  var v=inp.value,dg=v.replace(/[^0-9]/g,"");
  if(dg){dg.split("").slice(0,4).forEach(put);}
  else if(v.indexOf(Z)<0){back();}
  reset();paint();emit();
 });
 inp.addEventListener("keydown",function(e){
  if(e.key==="Backspace"&&inp.value===Z){e.preventDefault();back();paint();emit();}
  else if(e.key==="ArrowLeft"){e.preventDefault();cur=Math.max(0,cur-1);paint();}
  else if(e.key==="ArrowRight"){e.preventDefault();cur=Math.min(3,cur+1);paint();}
 });
 // Tocco su una casella: quella diventa la casella attiva
 function pick(e){
  var x=(e.touches&&e.touches[0]?e.touches[0].clientX:e.clientX);if(x==null)return;
  for(var k=0;k<4;k++){var r=slots[k].getBoundingClientRect();if(x>=r.left-6&&x<=r.right+6){cur=k;break;}}
  paint();
 }
 inp.addEventListener("pointerdown",pick);
 inp.addEventListener("focus",function(){reset();paint();});inp.addEventListener("blur",paint);
 box.onclick=function(){inp.focus();};
 box.appendChild(row);box.appendChild(inp);
 box._input=inp;box._paint=paint;
 box._set=function(arr){vals=["","","",""];(arr||[]).slice(0,4).forEach(function(d,i){vals[i]=String(d);});cur=nextEmpty(0);paint();emit();};
 setTimeout(function(){try{inp.focus({preventScroll:true});}catch(e){}paint();},60);
 return box;
}
function codiceSlots(arr,cls){
 var row=div("codice-slots"+(cls?" "+cls:""));
 for(var k=0;k<4;k++){var v=arr[k];var sl=div("codice-slot"+(v!==undefined?" filled":""));sl.textContent=v===undefined?"":v;row.appendChild(sl);}
 return row;
}
function renderCodiceSecret(){
 clr();
 addBackArrow(goBackToGames);
 var wrap=div("codice-wrap");wrap.style.textAlign="center";
 var name=S.codicePlayers[S.codiceSecretIdx];
 if(!S.codiceSecretShown){
  wrap.appendChild(div("codice-step",(S.codiceSecretIdx+1)+" / "+S.codicePlayers.length));
  wrap.appendChild(div("codice-big",T("codicePassTo")+name));
  wrap.appendChild(div("codice-sub",T("codicePassSub")));
  wrap.appendChild(btn("codice-cta",T("codiceIAm")+name,function(){S.codiceSecretShown=true;S.codiceEntry=[];render();}));
  document.getElementById("root").appendChild(wrap);return;
 }
 wrap.appendChild(div("codice-big",name+T("codiceChooseSecret")));
 wrap.appendChild(div("codice-sub",T("codiceSecretSub")));
 var ok;S.codiceEntry=[];
 var otp=codiceOtp(function(arr){S.codiceEntry=arr;if(ok){ok.disabled=arr.length!==4;}});
 wrap.appendChild(otp);
 ok=btn("codice-cta",T("codiceSave"),function(){
  if(S.codiceEntry.length!==4)return;
  S.codiceCodes[name]=S.codiceEntry.slice();
  S.codiceEntry=[];S.codiceSecretShown=false;S.codiceSecretIdx++;
  if(S.codiceSecretIdx>=S.codicePlayers.length){S.codiceCurrentIdx=0;S.codiceTarget=null;S.codiceLast=null;S.screen="codice";}
  render();
 });
 ok.disabled=S.codiceEntry.length!==4;
 wrap.appendChild(ok);
 document.getElementById("root").appendChild(wrap);
}
// Con 3 o più giocatori: elenco chiaro degli avversari, con quanti tentativi sono stati fatti
// sul loro codice e il miglior indizio ottenuto finora. Si tocca una riga per scegliere.
function codicePicker(opps,target,histOf,onPick,labelOf,title){
 var box=div("codice-pick");
 box.appendChild(div("codice-section",title||T("codiceWho")));
 opps.forEach(function(p){
  var h=histOf(p)||[];var best=null;
  h.forEach(function(x){if(!best||x.g>best.g||(x.g===best.g&&x.y>best.y))best=x;});
  var row=btn("codice-pick-row"+(p===target?" on":""),"",function(){if(p!==target)onPick(p);});
  row.appendChild(div("codice-pick-name",labelOf?labelOf(p):p));
  row.appendChild(div("codice-pick-n",h.length===0?T("codiceTry0"):h.length===1?T("codiceTry1"):T("codiceTriesN").replace("{n}",h.length)));
  if(best)row.appendChild(codiceFeedback(best.g,best.y,false));else row.appendChild(div("codice-pick-empty",""));
  box.appendChild(row);
 });
 return box;
}
function codiceOpponents(){if(S.codiceSolo)return [CODICE_APP];var me=S.codicePlayers[S.codiceCurrentIdx];return S.codicePlayers.filter(function(p){return p!==me;});}
function codiceFeedback(g,y,big){
 var f=div("codice-fb"+(big?" big":""));
 for(var k=0;k<4;k++){f.appendChild(div("codice-peg"+(k<g?" g":k<g+y?" y":"")));}
 return f;
}
function codiceFeedbackText(g,y){
 return T("codiceFbG").replace("{n}",g)+" · "+T("codiceFbY").replace("{n}",y);
}
function renderCodice(){
 clr();
 addBackArrow(goBackToGames);
 var wrap=div("codice-wrap");
 var me=S.codicePlayers[S.codiceCurrentIdx];
 var opps=codiceOpponents();
 if(!S.codiceTarget||opps.indexOf(S.codiceTarget)<0)S.codiceTarget=opps[0];
 var target=S.codiceTarget;
 if(!S.codiceEntry)S.codiceEntry=[];
 // Esito dell'ultimo tentativo e passaggio del turno
 if(S.codiceLast){
  var L=S.codiceLast;
  wrap.style.textAlign="center";
  wrap.appendChild(div("codice-sub",L.by+T("codiceTriedOn")+L.target+":"));
  wrap.appendChild(codiceSlots(L.guess,"big"));
  wrap.appendChild(codiceFeedback(L.g,L.y,true));
  wrap.appendChild(div("codice-result",codiceFeedbackText(L.g,L.y)));
  var next=S.codicePlayers[(S.codiceCurrentIdx+1)%S.codicePlayers.length];
  wrap.appendChild(btn("codice-cta",T("codicePassTurn")+next,function(){
   S.codiceLast=null;S.codiceCurrentIdx=(S.codiceCurrentIdx+1)%S.codicePlayers.length;S.codiceTarget=null;S.codiceEntry=[];render();
  }));
  document.getElementById("root").appendChild(wrap);return;
 }
 var th=div("codice-head");th.appendChild(div("codice-big",S.codiceSolo?T("codiceSoloTitle"):T("codiceTurnBig").replace("{n}",me)));wrap.appendChild(th);
 if(S.codiceSolo)wrap.appendChild(div("codice-sub",T("codiceSoloSub")));
 if(opps.length>1){
  wrap.appendChild(codicePicker(opps,target,function(p){return S.codiceHist[p]||[];},function(p){S.codiceTarget=p;S.codiceEntry=[];render();}));
 }
 if(!S.codiceSolo)wrap.appendChild(div("codice-target",T("codiceGuessShort")+target));
 // Storico dei tentativi su questo avversario
 var hist=S.codiceHist[target]||[];
 if(hist.length){
  wrap.appendChild(div("codice-section",T("codiceTries")));
  var hd=div("codice-hist");
  hist.forEach(function(h){
   var r=div("codice-hist-row");
   r.appendChild(div("codice-hist-by",h.by));
   r.appendChild(div("codice-hist-guess",h.guess.join(" ")));
   r.appendChild(codiceFeedback(h.g,h.y,false));
   hd.appendChild(r);
  });
  wrap.appendChild(hd);
 } else {
  wrap.appendChild(div("codice-sub",T("codiceNoTries")));
 }
 var box=div("");box.style.textAlign="center";
 var tryB;S.codiceEntry=[];
 box.appendChild(codiceOtp(function(arr){S.codiceEntry=arr;if(tryB)tryB.disabled=arr.length!==4;}));
 tryB=btn("codice-cta",T("codiceTry"),function(){
  var guess=S.codiceEntry.slice();if(guess.length!==4)return;
  var sc=codiceScore(S.codiceCodes[target],guess);
  S.codiceHist[target].push({by:me,guess:guess,g:sc.g,y:sc.y});
  S.codiceEntry=[];
  if(sc.g===4){S.codiceWinner=me;S.codiceWinnerTarget=target;S.screen="codice_win";render();return;}
  // Da soli non si passa il turno: il tentativo compare subito nello storico
  if(S.codiceSolo){render();return;}
  S.codiceLast={by:me,target:target,guess:guess,g:sc.g,y:sc.y};
  render();
 });
 tryB.disabled=S.codiceEntry.length!==4;
 box.appendChild(tryB);
 box.appendChild(div("codice-legend",T("codiceLegend")));
 wrap.appendChild(box);
 document.getElementById("root").appendChild(wrap);
}

function renderCodiceWin(){
 clr();
 addBackArrow(goBackToGames);
 var wrap=div("codice-wrap");wrap.style.textAlign="center";
  var wt=div("end-title");
 if(S.codiceSolo){
  var nt=(S.codiceHist[CODICE_APP]||[]).length;
  wt.textContent=T("codiceSoloWon");wrap.appendChild(wt);
  wrap.appendChild(div("end-sub",(nt===1?T("codiceSoloTries1"):T("codiceSoloTriesN").replace("{n}",nt))));
  wrap.appendChild(codiceSlots(S.codiceCodes[CODICE_APP]||[],"big"));
  var b0=div("endbtns");
  b0.appendChild(btn("ebtn",T("qvPlayAgain"),function(){startCodice(S.codicePlayers);}));
  b0.appendChild(btn("ebtn out",T("backToGames"),goBackToGames));
  wrap.appendChild(b0);
  document.getElementById("root").appendChild(wrap);return;
 }
 wt.textContent=winTxt(S.codiceWinner);wrap.appendChild(wt);
 wrap.appendChild(div("end-sub",T("codiceWonBy")+S.codiceWinnerTarget+"!"));
 // Reveal all codes
 var revDiv=div("dado-players");
 S.codicePlayers.forEach(function(name){
 var row=div("dado-player-row");
 var ne=div("dado-player-name");ne.textContent=name;row.appendChild(ne);
 var ce=div("dado-player-score");ce.textContent=(S.codiceCodes[name]||[]).join(" - ");ce.style.fontSize="18px";row.appendChild(ce);
 revDiv.appendChild(row);
 });
 wrap.appendChild(revDiv);
 var btns=div("endbtns");
 btns.appendChild(btn("ebtn",T("qvPlayAgain"),function(){S.screen="codice_setup";render();}));
 btns.appendChild(btn("ebtn out",T("pcEnd"),endNow()));
 wrap.appendChild(btns);
 document.getElementById("root").appendChild(wrap);
}


// Quanto vale: il punto va a chi si avvicina di più; a pari distanza, a tutti i pari merito
function agYear(v){v=Number(v)||0;return v<0?Math.abs(v)+" "+T("ui_bc"):String(v);}
function qvWinners(q,answers,players){
 var best=Infinity,w=[];
 (players||Object.keys(answers||{})).forEach(function(p){
  var a=answers?answers[p]:undefined;if(typeof a!=="number"||isNaN(a))return;
  var d=Math.abs(a-q.risposta);
  if(d<best){best=d;w=[p];}else if(d===best){w.push(p);}
 });
 return w;
}
function qvScoreRound(q,players){
 // Un solo conteggio per round, anche se il pulsante viene toccato due volte
 if(S.qvScoredRound===S.qvRound&&S.qvRoundWinner)return S.qvRoundWinner;
 S.qvScoredRound=S.qvRound;
 var w=qvWinners(q,S.qvAnswers,players);
 w.forEach(function(p){S.qvScores[p]=(S.qvScores[p]||0)+1;});
 S.qvRoundWinner=w;
 return w;
}
// Le domande si ricordano per numero: l'elenco ha lo stesso ordine in tutte le lingue,
// così ognuno (anche a distanza, o cambiando lingua) le legge nella propria lingua
function qvPickIdx(n,avoid){
 var tot=(typeof QUANTO_VALE_DATA!=="undefined")?QUANTO_VALE_DATA.length:qvData().length;
 var idx=[];for(var i=0;i<tot;i++)idx.push(i);
 // Prima le domande mai uscite su questo telefono
 return freshPick("qv",idx,n,avoid);
}
// Chi risponde alla domanda attuale: tutti, oppure solo chi è a pari punti durante lo spareggio
function qvPlaying(){var b=S.qvTb;if(b&&S.qvRound>=b.f)return b.p.slice();return (S.qvPlayers||[]).slice();}
function qvTbTop(){
 var pl=S.qvPlayers||[];if(pl.length<2||S.qvDistanza)return [];
 var group=S.qvTb?S.qvTb.p:pl;
 var best=Math.max.apply(null,group.map(function(p){return S.qvScores[p]||0;}));
 return group.filter(function(p){return (S.qvScores[p]||0)===best;});
}
function qvStartTb(top){
 var add=qvPickIdx(3,S.qvQIdx||[]);if(!add.length)return false;
 S.qvTb={f:S.qvQuestions.length,p:top.slice()};
 qvSetQuestions((S.qvQIdx||[]).concat(add));
 S.qvTotalRounds=S.qvQuestions.length;
 S.qvRound=S.qvTb.f;S.qvAnswers={};S.qvCurrentPlayerIdx=0;S.qvPhase="answer";S.qvRoundWinner=null;S.qvScoredRound=-1;
 S.screen="quantovale";
 return true;
}
function qvRoundLabel(){
 if(S.qvTb&&S.qvRound>=S.qvTb.f)return T("rlTbRound").replace("{n}",S.qvRound-S.qvTb.f+1).replace("{t}",RL_TB_LOCAL);
 return T("qvQuestion")+" "+(S.qvRound+1)+" "+T("qvOf")+" "+(S.qvMain||S.qvTotalRounds);
}
function qvSetQuestions(idx){
 var L=qvData();
 S.qvQIdx=idx.slice();
 S.qvQuestions=idx.map(function(i){return L[i]||(typeof QUANTO_VALE_DATA!=="undefined"?QUANTO_VALE_DATA[i]:null);}).filter(Boolean);
}
function qvRefreshLang(){if(S.qvQIdx&&S.qvQIdx.length)qvSetQuestions(S.qvQIdx);}
function startQuantoVale(players){
 S.qvPlayers=players;
 S.qvScores={};
 players.forEach(function(p){S.qvScores[p]=0;});
 S.qvRound=0;S.qvScoredRound=-1;S.qvRoundWinner=null;
 S.qvTotalRounds=10;S.qvMain=10;S.qvTb=null;
 // Domande a caso (per numero)
 qvSetQuestions(qvPickIdx(S.qvTotalRounds));
 S.qvAnswers={};
 S.qvCurrentPlayerIdx=0;
 S.qvPhase="answer"; // answer -> reveal -> scores
 S.qvRoundWinner=null; // track winner per round (to avoid double scoring)
 S.screen="quantovale";
 render();
}

function startQuantoValeDistanza(playerNames){
 var qi=qvPickIdx(10);
 qvSetQuestions(qi);
 var qs=S.qvQuestions;
 var scores={};
 playerNames.forEach(function(p){scores[p]=0;});
 S.qvPlayers=playerNames;
 S.qvScores=scores;
 S.qvRound=0;S.qvScoredRound=-1;S.qvRoundWinner=null;
 S.qvTotalRounds=10;
 S.qvQuestions=qs;
 S.qvAnswers={};
 S.qvPhase="answer";
 S.qvRoundWinner=null;
 S.qvDistanza=true;
 S.screen="quantovale";
 // Sync to Firebase
 if(fbDB && fbRoomCode && fbIsHost){
 fbSet(fbRef(fbDB,'rooms/'+fbRoomCode+'/screen'),{
 type:'qv_question',
 round:0,
 totalRounds:10,
 players:playerNames,
 scores:scores,
 qi:qi,
 questions:qs
 });
 }
 render();
}


// ══════════════════════════════════════════
// IL SOPRANNOME — timer 5 minuti
// ══════════════════════════════════════════

// ══════════════════════════════════════════
// IL MIMO — timer 3 minuti
// ══════════════════════════════════════════

// ══════════════════════════════════════════
// SCULTURA UMANA — timer 1 minuto
// ══════════════════════════════════════════

// ══════════════════════════════════════════
// SPECCHIO — timer 2 minuti
// ══════════════════════════════════════════

var _pubTimer=null;
var PUB_IDEAS=[["un profumo che sa di pizza", "a perfume that smells of pizza", "un perfume que huele a pizza"], ["scarpe per gatti", "shoes for cats", "zapatos para gatos"], ["un corso per russare meglio", "a course to snore better", "un curso para roncar mejor"], ["un ombrello per pesci", "an umbrella for fish", "un paraguas para peces"], ["una sveglia che ti insulta", "an alarm clock that insults you", "un despertador que te insulta"], ["un cuscino che racconta barzellette", "a pillow that tells jokes", "una almohada que cuenta chistes"], ["vernice invisibile", "invisible paint", "pintura invisible"], ["gelato al gusto di broccoli", "broccoli-flavoured ice cream", "helado de brócoli"], ["il Wi-Fi per le piante", "Wi-Fi for plants", "wifi para plantas"], ["occhiali da sole per la notte", "sunglasses for the night", "gafas de sol para la noche"], ["silenzio in bottiglia", "bottled silence", "silencio embotellado"], ["una sedia che scappa", "a chair that runs away", "una silla que se escapa"], ["uno spazzolino che canta", "a singing toothbrush", "un cepillo de dientes que canta"], ["un telefono di formaggio", "a phone made of cheese", "un teléfono de queso"], ["una bici con le ruote quadrate", "a bike with square wheels", "una bici con ruedas cuadradas"], ["un ombrello che piove dentro", "an umbrella that rains inside", "un paraguas que llueve por dentro"], ["vacanze nel tuo salotto", "holidays in your own living room", "vacaciones en tu propio salón"], ["un GPS per calzini spaiati", "a GPS for lost socks", "un GPS para calcetines perdidos"], ["un caffè che fa dormire", "coffee that makes you sleepy", "un café que da sueño"], ["un frigo che parla di politica", "a fridge that talks about politics", "una nevera que habla de política"]];
var SCUL_IDEAS=[["una partita di calcio", "a football match", "un partido de fútbol"], ["un concerto rock", "a rock concert", "un concierto de rock"], ["una famiglia in vacanza", "a family on holiday", "una familia de vacaciones"], ["un matrimonio", "a wedding", "una boda"], ["la foto di classe", "the class photo", "la foto de clase"], ["dal dentista", "at the dentist", "en el dentista"], ["una rapina in banca", "a bank robbery", "un atraco a un banco"], ["un ristorante elegante", "a fancy restaurant", "un restaurante elegante"], ["sulle montagne russe", "on a roller coaster", "en una montaña rusa"], ["una lezione di yoga", "a yoga class", "una clase de yoga"], ["una spiaggia affollata", "a crowded beach", "una playa abarrotada"], ["la fila alla posta", "the queue at the post office", "la cola de correos"], ["un selfie di gruppo", "a group selfie", "un selfi de grupo"], ["un'orchestra", "an orchestra", "una orquesta"], ["l'arrivo di una gara di corsa", "the finish of a running race", "la llegada de una carrera"], ["supereroi in azione", "superheroes in action", "superhéroes en acción"], ["la cena di Natale", "Christmas dinner", "la cena de Navidad"], ["un museo delle cere", "a wax museum", "un museo de cera"], ["una giornata allo zoo", "a day at the zoo", "un día en el zoo"], ["un temporale in campeggio", "a storm at the campsite", "una tormenta en el camping"]];
function ideaCard(list,key,o){
 var pk=key+"Pick",sk=key+"Show";
 if(S[pk]===undefined||S[pk]===null)S[pk]=Math.floor(Math.random()*list.length);
 var li=LANG==="en"?1:LANG==="es"?2:0;
 var box=div("mimo-pick");box.style.cssText="width:100%;max-width:300px;background:var(--f-fill,#F0F3F6);border-radius:16px;padding:14px 16px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;";
 var lb=div("");lb.style.cssText="font-size:12px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:var(--f-ink-2,#5B626B);";lb.textContent=T(o.label);box.appendChild(lb);
 var visible=!o.show||S[sk];
 function other(){var i=Math.floor(Math.random()*list.length);if(i===S[pk])i=(i+1)%list.length;S[pk]=i;}
 if(visible){
  var tt=div("");tt.style.cssText="font-size:21px;font-weight:800;line-height:1.25;color:var(--f-ink,#1A1D21);overflow-wrap:anywhere;";var tx=list[S[pk]][li];tt.textContent=tx.charAt(0).toUpperCase()+tx.slice(1);box.appendChild(tt);
  var row=div("");row.style.cssText="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;";
  if(o.show)row.appendChild(btn("ebtn out",T("mimoHide"),function(){S[sk]=false;o.rerender();}));
  row.appendChild(btn("ebtn out",T(o.other),function(){other();o.rerender();}));
  box.appendChild(row);
 } else {
  box.appendChild(btn("ebtn out",T(o.show),function(){S[sk]=true;o.rerender();}));
 }
 return box;
}
function renderPub(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.pubTime!==undefined?S.pubTime:120;
 var running=S.pubRunning||false;
 var gameName=(curGame()||{}).name||T("ui_pubblicita_assurda");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_pubTimer){clearInterval(_pubTimer);_pubTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_pubTimer){clearInterval(_pubTimer);_pubTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_2_minuti_per_convincere_tutti")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 var mins=Math.floor(timeLeft/60);
 var secs=timeLeft%60;
 var timerEl=div("");
 timerEl.style.cssText="font-size:90px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=mins+":"+(secs<10?"0":"")+secs;
 body.appendChild(timerEl);

 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/120*100)+"%;background:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"#388E3C")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_presenta_il_tuo_prodotto_assurdo");
 body.appendChild(rule);
 if(timeLeft>0)body.appendChild(ideaCard(PUB_IDEAS,"pubIdea",{label:"pubIdeaLabel",show:null,other:"pubIdeaOther",rerender:renderPub}));

 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_votate_lo_spot_migliore");
  body.appendChild(scaduto);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_pubTimer){clearInterval(_pubTimer);_pubTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
  var riBtn=btn("ebtn",T("ui_prossimo_giocatore"),function(){
   S.pubTime=120;S.pubRunning=false;S.pubIdeaPick=null;renderPub();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===120?T("ui_inizia_lo_spot"):T("ui_riprendi"),function(){
   S.pubRunning=true;
   _pubTimer=setInterval(function(){
    S.pubTime=(S.pubTime||1)-1;
    if(S.pubTime<=0){S.pubTime=0;S.pubRunning=false;clearInterval(_pubTimer);_pubTimer=null;}
    renderPub();
   },1000);
   renderPub();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<120){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_pubTimer){clearInterval(_pubTimer);_pubTimer=null;}
    S.pubTime=120;S.pubRunning=false;renderPub();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.pubRunning=false;
   if(_pubTimer){clearInterval(_pubTimer);_pubTimer=null;}
   renderPub();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}
var _robotTimer=null;
function renderRobot(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.robotTime!==undefined?S.robotTime:120;
 var running=S.robotRunning||false;
 var gameName=(curGame()||{}).name||T("ui_il_robot");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_robotTimer){clearInterval(_robotTimer);_robotTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_robotTimer){clearInterval(_robotTimer);_robotTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_2_minuti_per_completare_la")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 var mins=Math.floor(timeLeft/60);
 var secs=timeLeft%60;
 var timerEl=div("");
 timerEl.style.cssText="font-size:90px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=mins+":"+(secs<10?"0":"")+secs;
 body.appendChild(timerEl);

 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/120*100)+"%;background:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"#388E3C")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_il_programmatore_da_comandi_precisi");
 body.appendChild(rule);

 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_cambiate_ruolo");
  body.appendChild(scaduto);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_robotTimer){clearInterval(_robotTimer);_robotTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
  var riBtn=btn("ebtn",T("ui_nuovo_turno"),function(){
   S.robotTime=120;S.robotRunning=false;renderRobot();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===120?T("ui_inizia_il_turno"):T("ui_riprendi"),function(){
   S.robotRunning=true;
   _robotTimer=setInterval(function(){
    S.robotTime=(S.robotTime||1)-1;
    if(S.robotTime<=0){S.robotTime=0;S.robotRunning=false;clearInterval(_robotTimer);_robotTimer=null;}
    renderRobot();
   },1000);
   renderRobot();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<120){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_robotTimer){clearInterval(_robotTimer);_robotTimer=null;}
    S.robotTime=120;S.robotRunning=false;renderRobot();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.robotRunning=false;
   if(_robotTimer){clearInterval(_robotTimer);_robotTimer=null;}
   renderRobot();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}
var _specTimer=null;

function renderSpecchio(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.specTime!==undefined?S.specTime:120;
 var running=S.specRunning||false;
 var gameName=(curGame()||{}).name||T("ui_specchio");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_specTimer){clearInterval(_specTimer);_specTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_specTimer){clearInterval(_specTimer);_specTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_2_minuti_come_riflesso_poi")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 var mins=Math.floor(timeLeft/60);
 var secs=timeLeft%60;
 var timerEl=div("");
 timerEl.style.cssText="font-size:90px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=mins+":"+(secs<10?"0":"")+secs;
 body.appendChild(timerEl);

 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/120*100)+"%;background:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"#00838F")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_uno_guida_l_altro_imita");
 body.appendChild(rule);

 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_scambiate_i_ruoli");
  body.appendChild(scaduto);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_specTimer){clearInterval(_specTimer);_specTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
  var riBtn=btn("ebtn",T("ui_nuovo_turno"),function(){
   S.specTime=120;S.specRunning=false;renderSpecchio();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===120?T("ui_inizia_il_turno"):T("ui_riprendi"),function(){
   S.specRunning=true;
   _specTimer=setInterval(function(){
    S.specTime=(S.specTime||1)-1;
    if(S.specTime<=0){S.specTime=0;S.specRunning=false;clearInterval(_specTimer);_specTimer=null;}
    renderSpecchio();
   },1000);
   renderSpecchio();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<120){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_specTimer){clearInterval(_specTimer);_specTimer=null;}
    S.specTime=120;S.specRunning=false;renderSpecchio();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.specRunning=false;
   if(_specTimer){clearInterval(_specTimer);_specTimer=null;}
   renderSpecchio();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

var _sculTimer=null;

function renderScultura(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.sculTime!==undefined?S.sculTime:60;
 var running=S.sculRunning||false;
 var gameName=(curGame()||{}).name||T("ui_scultura_umana");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_sculTimer){clearInterval(_sculTimer);_sculTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_sculTimer){clearInterval(_sculTimer);_sculTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_1_minuto_per_indovinare_la")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 var timerEl=div("");
 timerEl.style.cssText="font-size:110px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=10?"#e53935":timeLeft<=20?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=timeLeft;
 body.appendChild(timerEl);

 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/60*100)+"%;background:"+(timeLeft<=10?"#e53935":timeLeft<=20?"#f57c00":"#5E35B1")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_le_statue_non_possono_muoversi");
 body.appendChild(rule);
 if(timeLeft>0)body.appendChild(ideaCard(SCUL_IDEAS,"sculIdea",{label:"sculIdeaLabel",show:"sculIdeaShow",other:"sculIdeaOther",rerender:renderScultura}));

 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_tempo_rivelate_la_scena");
  body.appendChild(scaduto);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_sculTimer){clearInterval(_sculTimer);_sculTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
  var riBtn=btn("ebtn",T("ui_prossimo_scultore"),function(){
   S.sculTime=60;S.sculRunning=false;S.sculIdeaPick=null;S.sculIdeaShow=false;renderScultura();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===60?T("ui_inizia_il_timer"):T("ui_riprendi"),function(){
   S.sculRunning=true;
   _sculTimer=setInterval(function(){
    S.sculTime=(S.sculTime||1)-1;
    if(S.sculTime<=0){S.sculTime=0;S.sculRunning=false;clearInterval(_sculTimer);_sculTimer=null;}
    renderScultura();
   },1000);
   renderScultura();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<60){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_sculTimer){clearInterval(_sculTimer);_sculTimer=null;}
    S.sculTime=60;S.sculRunning=false;renderScultura();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.sculRunning=false;
   if(_sculTimer){clearInterval(_sculTimer);_sculTimer=null;}
   renderScultura();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

var _mimoTimer=null;

var MIMO_TITLES=[["f", "Titanic", "Titanic", "Titanic"], ["f", "Il Re Leone", "The Lion King", "El Rey León"], ["f", "Lo squalo", "Jaws", "Tiburón"], ["f", "Harry Potter", "Harry Potter", "Harry Potter"], ["f", "Il Signore degli Anelli", "The Lord of the Rings", "El Señor de los Anillos"], ["f", "Ritorno al futuro", "Back to the Future", "Regreso al futuro"], ["f", "Frozen", "Frozen", "Frozen"], ["f", "Jurassic Park", "Jurassic Park", "Jurassic Park"], ["f", "La Bella e la Bestia", "Beauty and the Beast", "La Bella y la Bestia"], ["f", "Spider-Man", "Spider-Man", "Spider-Man"], ["f", "Il Padrino", "The Godfather", "El Padrino"], ["f", "Shrek", "Shrek", "Shrek"], ["f", "Rocky", "Rocky", "Rocky"], ["f", "Star Wars", "Star Wars", "Star Wars"], ["f", "Toy Story", "Toy Story", "Toy Story"], ["f", "Alla ricerca di Nemo", "Finding Nemo", "Buscando a Nemo"], ["f", "Il mago di Oz", "The Wizard of Oz", "El mago de Oz"], ["f", "Mary Poppins", "Mary Poppins", "Mary Poppins"], ["f", "Indiana Jones", "Indiana Jones", "Indiana Jones"], ["f", "Avatar", "Avatar", "Avatar"], ["f", "La Sirenetta", "The Little Mermaid", "La Sirenita"], ["f", "Cenerentola", "Cinderella", "La Cenicienta"], ["s", "Volare", "Volare", "Volare"], ["s", "Bella ciao", "Bella ciao", "Bella ciao"], ["s", "Macarena", "Macarena", "Macarena"], ["s", "Despacito", "Despacito", "Despacito"], ["s", "Jingle Bells", "Jingle Bells", "Jingle Bells"], ["s", "Tanti auguri a te", "Happy Birthday", "Cumpleaños feliz"], ["s", "Let It Be", "Let It Be", "Let It Be"], ["s", "We Will Rock You", "We Will Rock You", "We Will Rock You"], ["s", "Thriller", "Thriller", "Thriller"], ["s", "Imagine", "Imagine", "Imagine"], ["b", "Il Piccolo Principe", "The Little Prince", "El Principito"], ["b", "Don Chisciotte", "Don Quixote", "Don Quijote"], ["b", "Romeo e Giulietta", "Romeo and Juliet", "Romeo y Julieta"], ["b", "Cappuccetto Rosso", "Little Red Riding Hood", "Caperucita Roja"], ["b", "Alice nel Paese delle Meraviglie", "Alice in Wonderland", "Alicia en el país de las maravillas"], ["b", "Il giro del mondo in 80 giorni", "Around the World in 80 Days", "La vuelta al mundo en 80 días"], ["b", "Moby Dick", "Moby Dick", "Moby Dick"], ["b", "Robinson Crusoe", "Robinson Crusoe", "Robinson Crusoe"], ["b", "Peter Pan", "Peter Pan", "Peter Pan"], ["b", "La Divina Commedia", "The Divine Comedy", "La Divina Comedia"], ["b", "I tre porcellini", "The Three Little Pigs", "Los tres cerditos"], ["b", "Pinocchio", "Pinocchio", "Pinocho"]];
function mimoPick(){var o=freshOrder("mimo",MIMO_TITLES.length).filter(function(x){return x!==S.mimoPick;});var i=o[0]||0;freshMark("mimo",i);S.mimoPick=i;S.mimoShow=false;}
function mimoTitleCard(){
 if(S.mimoPick===undefined||S.mimoPick===null)mimoPick();
 var it=MIMO_TITLES[S.mimoPick];var li=LANG==="en"?2:LANG==="es"?3:1;
 var box=div("mimo-pick");box.style.cssText="width:100%;max-width:300px;background:var(--f-fill,#F0F3F6);border-radius:16px;padding:14px 16px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;";
 var lb=div("");lb.style.cssText="font-size:12px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;color:var(--f-ink-2,#5B626B);";lb.textContent=T("mimoOnly");box.appendChild(lb);
 if(S.mimoShow){
  var ty=div("");ty.style.cssText="font-size:13px;color:var(--f-ink-2,#5B626B);";ty.textContent=T("mimoType_"+it[0]);box.appendChild(ty);
  var tt=div("");tt.style.cssText="font-size:22px;font-weight:800;line-height:1.25;color:var(--f-ink,#1A1D21);overflow-wrap:anywhere;";tt.textContent=it[li];box.appendChild(tt);
  var row=div("");row.style.cssText="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;";
  row.appendChild(btn("ebtn out",T("mimoHide"),function(){S.mimoShow=false;renderMimo();}));
  row.appendChild(btn("ebtn out",T("mimoOther"),function(){mimoPick();S.mimoShow=true;renderMimo();}));
  box.appendChild(row);
 } else {
  box.appendChild(btn("ebtn out",T("mimoShowBtn"),function(){S.mimoShow=true;renderMimo();}));
 }
 return box;
}
function renderMimo(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.mimoTime!==undefined?S.mimoTime:180;
 var running=S.mimoRunning||false;
 var gameName=(curGame()||{}).name||T("ui_il_mimo");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_mimoTimer){clearInterval(_mimoTimer);_mimoTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_mimoTimer){clearInterval(_mimoTimer);_mimoTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_3_minuti_per_far_indovinare")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 var mins=Math.floor(timeLeft/60);
 var secs=timeLeft%60;
 var timerEl=div("");
 timerEl.style.cssText="font-size:90px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=mins+":"+(secs<10?"0":"")+secs;
 body.appendChild(timerEl);

 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/180*100)+"%;background:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"#1565C0")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_mima_senza_parlare_fare_suoni");
 body.appendChild(rule);
 if(S.mimoGuessed===undefined)S.mimoGuessed=null;
 if(S.mimoGuessed===null&&timeLeft>0)body.appendChild(mimoTitleCard());

 if(S.mimoGuessed!==null){
  var ok=div("");ok.style.cssText="font-size:20px;font-weight:700;color:var(--f-ok,#3E8E5A);text-align:center;";
  var gs=S.mimoGuessed;ok.textContent=T("mimoGuessedIn").replace("{t}",Math.floor(gs/60)+":"+((gs%60)<10?"0":"")+(gs%60));body.appendChild(ok);
  var nx=btn("ebtn",T("ui_prossimo_mimo"),function(){S.mimoGuessed=null;S.mimoTime=180;S.mimoRunning=false;mimoPick();renderMimo();});nx.style.cssText="width:100%;max-width:280px;";body.appendChild(nx);
  var fb=btn("ebtn out",T("endGame"),function(){S.mimoGuessed=null;endGame(gameName);});fb.style.cssText="width:100%;max-width:280px;";body.appendChild(fb);
 } else if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_tempo_prossimo_giocatore");
  body.appendChild(scaduto);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_mimoTimer){clearInterval(_mimoTimer);_mimoTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
  var riBtn=btn("ebtn",T("ui_prossimo_mimo"),function(){
   S.mimoTime=180;S.mimoRunning=false;mimoPick();renderMimo();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===180?T("ui_inizia_il_mimo"):T("ui_riprendi"),function(){
   S.mimoRunning=true;
   _mimoTimer=setInterval(function(){
    S.mimoTime=(S.mimoTime||1)-1;
    if(S.mimoTime<=0){S.mimoTime=0;S.mimoRunning=false;clearInterval(_mimoTimer);_mimoTimer=null;}
    renderMimo();
   },1000);
   renderMimo();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<180){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_mimoTimer){clearInterval(_mimoTimer);_mimoTimer=null;}
    S.mimoTime=180;S.mimoRunning=false;renderMimo();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.mimoRunning=false;
   if(_mimoTimer){clearInterval(_mimoTimer);_mimoTimer=null;}
   renderMimo();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";
  var gBtn=btn("ebtn",T("mimoGuessedBtn"),function(){
   S.mimoRunning=false;
   if(_mimoTimer){clearInterval(_mimoTimer);_mimoTimer=null;}
   S.mimoGuessed=180-S.mimoTime;renderMimo();
  });gBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(gBtn);
  body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

var _sopTimer=null;

function renderSoprannome(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.sopTime!==undefined?S.sopTime:300;
 var running=S.sopRunning||false;
 var gameName=(curGame()||{}).name||T("ui_il_soprannome");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_sopTimer){clearInterval(_sopTimer);_sopTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_sopTimer){clearInterval(_sopTimer);_sopTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_5_minuti_di_conversazione_libera")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 var mins=Math.floor(timeLeft/60);
 var secs=timeLeft%60;
 var timerEl=div("");
 timerEl.style.cssText="font-size:90px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=30?"#e53935":timeLeft<=60?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=mins+":"+(secs<10?"0":"")+secs;
 body.appendChild(timerEl);

 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/300*100)+"%;background:"+(timeLeft<=30?"#e53935":timeLeft<=60?"#f57c00":"#6a1b9a")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_chiacchierate_liberamente_allo_scadere_del");
 body.appendChild(rule);

 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_tempo_rivelate_i_soprannomi");
  body.appendChild(scaduto);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_sopTimer){clearInterval(_sopTimer);_sopTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
  var riBtn=btn("ebtn",T("ui_nuovo_giro"),function(){
   S.sopTime=300;S.sopRunning=false;renderSoprannome();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===300?T("ui_inizia_la_conversazione"):T("ui_riprendi"),function(){
   S.sopRunning=true;
   _sopTimer=setInterval(function(){
    S.sopTime=(S.sopTime||1)-1;
    if(S.sopTime<=0){S.sopTime=0;S.sopRunning=false;clearInterval(_sopTimer);_sopTimer=null;}
    renderSoprannome();
   },1000);
   renderSoprannome();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<300){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_sopTimer){clearInterval(_sopTimer);_sopTimer=null;}
    S.sopTime=300;S.sopRunning=false;renderSoprannome();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.sopRunning=false;
   if(_sopTimer){clearInterval(_sopTimer);_sopTimer=null;}
   renderSoprannome();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

// ══════════════════════════════════════════
// COSA HAI IN COMUNE? — timer 4 minuti
// ══════════════════════════════════════════

// Cosa hai in comune: 2 minuti a coppia
var CIC_SECS=120;
var _cicTimer=null;

function renderCosaInComune(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.cicTime!==undefined?S.cicTime:CIC_SECS;
 var running=S.cicRunning||false;
 var gameName=(curGame()||{}).name||T("ui_cosa_hai_in_comune");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_cicTimer){clearInterval(_cicTimer);_cicTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_cicTimer){clearInterval(_cicTimer);_cicTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_4_minuti_per_scoprirlo")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 // Timer mm:ss
 var mins=Math.floor(timeLeft/60);
 var secs=timeLeft%60;
 var timerEl=div("");
 timerEl.style.cssText="font-size:90px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=30?"#e53935":timeLeft<=60?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=mins+":"+(secs<10?"0":"")+secs;
 body.appendChild(timerEl);

 // Barra progresso
 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/CIC_SECS*100)+"%;background:"+(timeLeft<=30?"#e53935":timeLeft<=60?"#f57c00":"#2e7d32")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_trovate_almeno_3_cose_inaspettate");
 body.appendChild(rule);

 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_tempo_presentatevi_al_gruppo");
  body.appendChild(scaduto);
  var nextBtn=btn("ebtn",T("ui_nuova_coppia"),function(){
   S.cicTime=CIC_SECS;S.cicRunning=false;renderCosaInComune();
  });nextBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(nextBtn);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_cicTimer){clearInterval(_cicTimer);_cicTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===CIC_SECS?T("ui_inizia_2"):T("ui_riprendi"),function(){
   S.cicRunning=true;
   _cicTimer=setInterval(function(){
    S.cicTime=(S.cicTime||1)-1;
    if(S.cicTime<=0){S.cicTime=0;S.cicRunning=false;clearInterval(_cicTimer);_cicTimer=null;}
    renderCosaInComune();
   },1000);
   renderCosaInComune();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<CIC_SECS){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_cicTimer){clearInterval(_cicTimer);_cicTimer=null;}
    S.cicTime=CIC_SECS;S.cicRunning=false;renderCosaInComune();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.cicRunning=false;
   if(_cicTimer){clearInterval(_cicTimer);_cicTimer=null;}
   renderCosaInComune();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

// ══════════════════════════════════════════
// CHI SEI DAVVERO? — timer 20 s per risposta
// ══════════════════════════════════════════

var _csdTimer=null;

function renderChiSeiDavvero(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.csdTime!==undefined?S.csdTime:20;
 var running=S.csdRunning||false;
 var gameName=(curGame()||{}).name||T("ui_chi_sei_davvero");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_csdTimer){clearInterval(_csdTimer);_csdTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_csdTimer){clearInterval(_csdTimer);_csdTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_20_secondi_per_rispondere")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 // Timer grande
 var timerEl=div("");
 timerEl.style.cssText="font-size:120px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=5?"#e53935":timeLeft<=10?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=timeLeft;
 body.appendChild(timerEl);

 // Barra progresso
 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/20*100)+"%;background:"+(timeLeft<=5?"#e53935":timeLeft<=10?"#f57c00":"#1565c0")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_il_moderatore_fa_una_domanda");
 body.appendChild(rule);
 var _aq=adultiPick("csdQ");
 if(_aq){
  rule.style.display="none";
  var qc=div("adulti-q");qc.appendChild(div("adulti-q-text",_aq));
  if(!running){var cb=btn("adulti-q-next",T("adultiOther"),function(){adultiNext("csdQ");render();});qc.appendChild(cb);}
  body.appendChild(qc);
 }


 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_tempo_prossima_domanda");
  body.appendChild(scaduto);
  var nextBtn=btn("ebtn",T("ui_nuova_domanda"),function(){
   S.csdTime=20;adultiNext("csdQ");S.csdRunning=false;renderChiSeiDavvero();
  });nextBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(nextBtn);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_csdTimer){clearInterval(_csdTimer);_csdTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===20?T("ui_inizia_il_round"):T("ui_riprendi"),function(){
   S.csdRunning=true;
   _csdTimer=setInterval(function(){
    S.csdTime=(S.csdTime||1)-1;
    if(S.csdTime<=0){S.csdTime=0;S.csdRunning=false;clearInterval(_csdTimer);_csdTimer=null;}
    renderChiSeiDavvero();
   },1000);
   renderChiSeiDavvero();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<20){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_csdTimer){clearInterval(_csdTimer);_csdTimer=null;}
    S.csdTime=20;S.csdRunning=false;renderChiSeiDavvero();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.csdRunning=false;
   if(_csdTimer){clearInterval(_csdTimer);_csdTimer=null;}
   renderChiSeiDavvero();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

// ══════════════════════════════════════════
// IL SUPERPOTERE — timer 30 s per turno
// ══════════════════════════════════════════

var _superTimer=null;

function renderSuperpotere(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.superTime!==undefined?S.superTime:30;
 var running=S.superRunning||false;
 var gameName=(curGame()||{}).name||T("ui_il_superpotere");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_superTimer){clearInterval(_superTimer);_superTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_superTimer){clearInterval(_superTimer);_superTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_30_secondi_per_convincerli_tutti")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 // Timer grande
 var timerEl=div("");
 timerEl.style.cssText="font-size:120px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=5?"#e53935":timeLeft<=10?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=timeLeft;
 body.appendChild(timerEl);

 // Barra progresso
 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/30*100)+"%;background:"+(timeLeft<=5?"#e53935":timeLeft<=10?"#f57c00":"#7b1fa2")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_scegli_un_superpotere_e_spiega");
 body.appendChild(rule);

 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_tempo_scaduto");
  body.appendChild(scaduto);
  var nextBtn=btn("ebtn",T("ui_prossimo_giocatore_2"),function(){
   S.superTime=30;S.superRunning=false;renderSuperpotere();
  });nextBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(nextBtn);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_superTimer){clearInterval(_superTimer);_superTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===30?T("ui_inizia_il_turno"):T("ui_riprendi"),function(){
   S.superRunning=true;
   _superTimer=setInterval(function(){
    S.superTime=(S.superTime||1)-1;
    if(S.superTime<=0){S.superTime=0;S.superRunning=false;clearInterval(_superTimer);_superTimer=null;}
    renderSuperpotere();
   },1000);
   renderSuperpotere();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<30){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_superTimer){clearInterval(_superTimer);_superTimer=null;}
    S.superTime=30;S.superRunning=false;renderSuperpotere();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.superRunning=false;
   if(_superTimer){clearInterval(_superTimer);_superTimer=null;}
   renderSuperpotere();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

// ══════════════════════════════════════════
// APPELLO / ROLL CALL / LISTA — timer 60 s
// ══════════════════════════════════════════

var _appelloTimer=null;

function renderAppello(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.appelloTime!==undefined?S.appelloTime:60;
 var running=S.appelloRunning||false;
 var gameName=(curGame()||{}).name||T("ui_appello");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_appelloTimer){clearInterval(_appelloTimer);_appelloTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_appelloTimer){clearInterval(_appelloTimer);_appelloTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_memorizza_tutti_i_nomi_in")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 // Timer display
 var timerEl=div("");
 timerEl.style.cssText="font-size:100px;font-weight:900;letter-spacing:-.02em;color:"+(timeLeft<=10?"#e53935":timeLeft<=20?"#f57c00":"var(--dark)")+";line-height:1;font-variant-numeric:tabular-nums;";
 timerEl.textContent=timeLeft;
 body.appendChild(timerEl);

 // Barra progresso
 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:10px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;transition:width .4s;width:"+(timeLeft/60*100)+"%;background:"+(timeLeft<=10?"#e53935":timeLeft<=20?"#f57c00":"#43a047")+";";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 // Regola breve
 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_il_moderatore_punta_il_dito");
 body.appendChild(rule);

 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:20px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_via_iniziate_a_giocare");
  body.appendChild(scaduto);
  var riBtn=btn("ebtn",T("ui_nuovo_giro_2"),function(){
   S.appelloTime=60;S.appelloRunning=false;renderAppello();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_appelloTimer){clearInterval(_appelloTimer);_appelloTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===60?T("ui_inizia_memorizzazione"):T("ui_riprendi"),function(){
   S.appelloRunning=true;
   _appelloTimer=setInterval(function(){
    S.appelloTime=(S.appelloTime||1)-1;
    if(S.appelloTime<=0){S.appelloTime=0;S.appelloRunning=false;clearInterval(_appelloTimer);_appelloTimer=null;}
    renderAppello();
   },1000);
   renderAppello();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<60){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_appelloTimer){clearInterval(_appelloTimer);_appelloTimer=null;}
    S.appelloTime=60;S.appelloRunning=false;renderAppello();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.appelloRunning=false;
   if(_appelloTimer){clearInterval(_appelloTimer);_appelloTimer=null;}
   renderAppello();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

// ══════════════════════════════════════════
// SÌ, NO, NON — timer 3 minuti
// ══════════════════════════════════════════

var _sinonTimer=null;

function renderSiNon(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.sinonTime!==undefined?S.sinonTime:180;
 var running=S.sinonRunning||false;

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_sinonTimer){clearInterval(_sinonTimer);_sinonTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_sinonTimer){clearInterval(_sinonTimer);_sinonTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",T("ui_si_no_non")));
 hdr.appendChild(div("intesa-desc",T("ui_rispondi_senza_mai_dire_si")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 // Timer display
 var mins=Math.floor(timeLeft/60);
 var secs=timeLeft%60;
 var timeStr=mins+":"+(secs<10?"0":"")+secs;
 var timerEl=div("");
 timerEl.style.cssText="font-size:80px;font-weight:900;letter-spacing:-.02em;color:"+(timeLeft<=10?"#e53935":timeLeft<=30?"#f57c00":"var(--dark)")+";line-height:1;font-variant-numeric:tabular-nums;";
 timerEl.textContent=timeStr;
 body.appendChild(timerEl);

 // Parole vietate
 var forbidWrap=div("");forbidWrap.style.cssText="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;";
 [T("ui_si"),T("ui_no"),T("ui_non")].forEach(function(w){
  var badge=div("");badge.style.cssText="font-size:18px;font-weight:900;padding:8px 20px;border-radius:30px;background:#e53935;color:#fff;letter-spacing:.06em;text-decoration:line-through;";
  badge.textContent=w;
  forbidWrap.appendChild(badge);
 });
 body.appendChild(forbidWrap);

 function sinonFmt(t){return Math.floor(t/60)+":"+((t%60)<10?"0":"")+(t%60);}
 // Stato
 if(S.sinonLost!==undefined&&S.sinonLost!==null){
  timerEl.textContent=sinonFmt(S.sinonLost);timerEl.style.color="var(--dark)";
  var lost=div("");lost.style.cssText="font-size:18px;font-weight:700;color:var(--f-bad,#C2513F);text-align:center;line-height:1.4;";
  lost.textContent=T("sinonLost").replace("{t}",sinonFmt(S.sinonLost));
  body.appendChild(lost);
  var nxB=btn("ebtn",T("ui_prossimo_giocatore_2"),function(){S.sinonLost=null;S.sinonTime=180;S.sinonRunning=false;renderSiNon();});nxB.style.cssText="width:100%;max-width:280px;";body.appendChild(nxB);
  var fnB=btn("ebtn out",T("endGame"),function(){S.sinonLost=null;endGame(T("ui_si_no_non"));});fnB.style.cssText="width:100%;max-width:280px;";body.appendChild(fnB);
 } else if(timeLeft<=0){
  // Tempo scaduto
  var scaduto=div("");scaduto.style.cssText="font-size:18px;font-weight:700;color:#2E7D32;text-align:center;";
  scaduto.textContent=T("ui_tempo_scaduto_hai_resistito");
  body.appendChild(scaduto);
  var riBtn=btn("ebtn",T("ui_prossimo_giocatore_2"),function(){
   S.sinonTime=180;S.sinonRunning=false;renderSiNon();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_sinonTimer){clearInterval(_sinonTimer);_sinonTimer=null;}
   endGame(T("ui_si_no_non"));
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===180?T("ui_inizia_2"):T("ui_riprendi"),function(){
   S.sinonRunning=true;
   _sinonTimer=setInterval(function(){
    S.sinonTime=(S.sinonTime||1)-1;
    if(S.sinonTime<=0){S.sinonTime=0;S.sinonRunning=false;clearInterval(_sinonTimer);_sinonTimer=null;}
    renderSiNon();
   },1000);
   renderSiNon();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<180){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    S.sinonTime=180;S.sinonRunning=false;renderSiNon();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
  // Bottone "ha sbagliato" per azzerare
  if(timeLeft<180){
   var errBtn=btn("ebtn out",T("ui_ha_detto_si_no_non"),function(){
    S.sinonLost=180-S.sinonTime;S.sinonTime=180;S.sinonRunning=false;renderSiNon();
   });errBtn.style.cssText="width:100%;max-width:280px;font-size:13px;";body.appendChild(errBtn);
  }
 } else {
  // In esecuzione — mostra pausa e pulsante "ha sbagliato"
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.sinonRunning=false;
   if(_sinonTimer){clearInterval(_sinonTimer);_sinonTimer=null;}
   renderSiNon();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
  var errBtn2=btn("ebtn",T("ui_ha_detto_si_no_non_2"),function(){
   S.sinonRunning=false;
   if(_sinonTimer){clearInterval(_sinonTimer);_sinonTimer=null;}
   S.sinonLost=180-S.sinonTime;S.sinonTime=180;renderSiNon();
  });errBtn2.style.cssText="width:100%;max-width:280px;background:#e53935;";body.appendChild(errBtn2);
 }

 document.getElementById("root").appendChild(wrap);
}

// ══════════════════════════════════════════
// IL TRADITORE (Lupus in Tabula)
// ══════════════════════════════════════════

var TRAD_ROLES = [
 {id:"lupo", name:" LUPO", plural:"Lupi", color:"#8B0000",
  power:"Ogni notte, insieme agli altri lupi (senza parlare), indicate chi eliminare.",
  win:"Vincete quando i lupi sono in parità numerica con i villici."},
 {id:"veggente", name:" VEGGENTE", plural:"Veggente", color:"#4B0082",
  power:"Ogni notte puoi indicare un giocatore: il narratore ti rivelerà in silenzio se è un lupo o un villico.",
  win:"Vinci con i villici se vengono eliminati tutti i lupi."},
 {id:"medico", name:" MEDICO", plural:"Medico", color:"#006400",
  power:"Ogni notte puoi salvare una persona dall'eliminazione (anche te stesso, ma non la stessa persona due notti di fila).",
  win:"Vinci con i villici se vengono eliminati tutti i lupi."},
 {id:"strega", name:" STREGA", plural:"Strega", color:"#556B2F",
  power:"Hai due pozioni: una per salvare la vittima della notte, una per uccidere un giocatore. Puoi usarne una per notte, ciascuna una sola volta in tutta la partita.",
  win:"Vinci con i villici se vengono eliminati tutti i lupi."},
 {id:"cacciatore", name:" CACCIATORE", plural:"Cacciatore", color:"#8B4513",
  power:"Se vieni eliminato (di notte o di giorno), puoi subito indicare un giocatore da eliminare insieme a te.",
  win:"Vinci con i villici se vengono eliminati tutti i lupi."},
 {id:"cupido", name:" CUPIDO", plural:"Cupido", color:"#C71585",
  power:"La prima notte, indica due giocatori: diventano gli innamorati. Gli innamorati vincono insieme (e muoiono insieme: se uno muore, l'altro muore di crepacuore).",
  win:"Vinci con i villici, salvo che tu sia un innamorato: in quel caso vinci solo se entrambi gli innamorati sopravvivono."},
 {id:"serpe", name:" SERPE", plural:"Serpe", color:"#8B0000",
  power:"Sei un lupo travestito. Il veggente ti vede come villico. Agisci di notte con gli altri lupi.",
  win:"Vinci con i lupi."},
 {id:"guardiaboschi", name:" GUARDIA DEL BOSCO", plural:"Guardia del Bosco", color:"#2E8B57",
  power:"Ogni notte puoi proteggere un giocatore: se i lupi lo attaccano, non viene eliminato. Non puoi proteggere la stessa persona due notti consecutive.",
  win:"Vinci con i villici se vengono eliminati tutti i lupi."},
 {id:"villico", name:" VILLICO", plural:"Villici", color:"#4A4A4A",
  power:"Non hai poteri speciali. Di giorno discuti, ragiona e vota con gli altri per eliminare i sospettati.",
  win:"Vinci se vengono eliminati tutti i lupi."}
];

// Quanti di ogni ruolo in base al numero di giocatori
// [n_giocatori] → {lupo, veggente, medico, strega, cacciatore, cupido, serpe, guardiaboschi, villico}
function tradGetDistribution(n){
 if(n<=6) return {lupo:1,veggente:1,medico:0,strega:0,cacciatore:0,cupido:0,serpe:0,guardiaboschi:0,villico:n-2};
 if(n<=8) return {lupo:2,veggente:1,medico:1,strega:0,cacciatore:0,cupido:0,serpe:0,guardiaboschi:0,villico:n-4};
 if(n<=10) return {lupo:2,veggente:1,medico:1,strega:1,cacciatore:0,cupido:0,serpe:0,guardiaboschi:0,villico:n-5};
 if(n<=12) return {lupo:2,veggente:1,medico:1,strega:1,cacciatore:1,cupido:1,serpe:0,guardiaboschi:0,villico:n-7};
 if(n<=15) return {lupo:3,veggente:1,medico:1,strega:1,cacciatore:1,cupido:1,serpe:1,guardiaboschi:0,villico:n-9};
 return {lupo:3,veggente:1,medico:1,strega:1,cacciatore:1,cupido:1,serpe:1,guardiaboschi:1,villico:n-10};
}

function tradBuildDeck(n){
 var dist=tradGetDistribution(n);
 var deck=[];
 TRAD_ROLES.forEach(function(r){
  var count=dist[r.id]||0;
  for(var i=0;i<count;i++) deck.push(r);
 });
 // Fisher-Yates shuffle
 for(var i=deck.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=deck[i];deck[i]=deck[j];deck[j]=t;}
 return deck;
}

// Ordine dei turni di notte
var TRAD_NIGHT_ORDER=["cupido","serpe","lupo","veggente","medico","strega","cacciatore","guardiaboschi"];

function renderTradSetup(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 top.appendChild(btn("card-nav-btn","Esci",goHome));
 hdr.appendChild(div("intesa-title","IL TRADITORE"));
 hdr.appendChild(div("intesa-desc","Quanti giocatori siete?\n(escluso il Narratore)"));
 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:20px;padding:24px 16px;";

 var numWrap=div("");numWrap.style.cssText="display:flex;align-items:center;gap:20px;";
 var minus=btn("trad-num-btn","−",function(){if((S.tradN||6)>6){S.tradN=(S.tradN||6)-1;renderTradSetup();}});
 var numDisp=div("trad-num-disp");numDisp.textContent=(S.tradN||6)+"";
 var plus=btn("trad-num-btn plus","+",function(){S.tradN=(S.tradN||6)+1;renderTradSetup();});
 numWrap.appendChild(minus);numWrap.appendChild(numDisp);numWrap.appendChild(plus);
 body.appendChild(numWrap);

 // Preview ruoli
 var n=S.tradN||6;
 var dist=tradGetDistribution(n);
 var previewWrap=div("");previewWrap.style.cssText="width:100%;max-width:340px;";
 var previewTitle=div("");previewTitle.style.cssText="font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--fg);opacity:.6;text-align:center;margin-bottom:10px;";
 previewTitle.textContent="RUOLI IN GIOCO";
 previewWrap.appendChild(previewTitle);
 TRAD_ROLES.forEach(function(r){
  var count=dist[r.id]||0;
  if(!count)return;
  var row=div("");row.style.cssText="display:flex;justify-content:space-between;align-items:center;padding:6px 12px;border-radius:8px;margin-bottom:4px;background:var(--bg2,rgba(128,128,128,.08));";
  var label=div("");label.style.cssText="font-size:14px;color:"+r.color+";font-weight:600;";
  label.textContent=r.name+" × "+count;
  row.appendChild(label);
  previewWrap.appendChild(row);
 });
 body.appendChild(previewWrap);

 var startBtn=btn("ebtn","DISTRIBUISCI I RUOLI",function(){
  S.tradN=n;
  var deck=tradBuildDeck(n);
  S.tradDeck=deck;
  S.tradPlayers=deck.map(function(r){return {role:r,alive:true};});
  S.tradRound=1;S.tradLastElim=null;S.tradLastElim2=null;S.tradWin=null;S.tradPlayerIdx=0;S.tradRevealed=false;
  S.screen="traditore_role";render();
 });
 startBtn.style.cssText="margin-top:8px;width:100%;max-width:300px;";
 body.appendChild(startBtn);
 document.getElementById("root").appendChild(wrap);
}

function renderTradRole(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var deck=S.tradDeck||[];
 var idx=S.tradPlayerIdx||0;
 var total=deck.length;
 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);

 // Se abbiamo distribuito tutti i ruoli → schermata del narratore
 if(idx>=total){
  var hdr2=div("dhdr");hdr2.style.background=bg;card.appendChild(hdr2);
  var top2=div("dhdr-top");hdr2.appendChild(top2);
  top2.appendChild(btn("card-nav-btn back",T("ui_indietro"),function(){S.tradPlayerIdx=total-1;S.screen="traditore_role";render();}));
  top2.appendChild(btn("card-nav-btn","Esci",goHome));
  hdr2.appendChild(div("intesa-title","NARRATORE"));
  hdr2.appendChild(div("intesa-desc","Tutti i ruoli sono stati distribuiti.\nOra leggi la filastrocca per iniziare la prima notte."));
  var body2=div("dbody");card.appendChild(body2);
  body2.style.cssText="display:flex;flex-direction:column;align-items:center;gap:18px;padding:24px 16px;";

  // Filastrocca
  var filWrap=div("");filWrap.style.cssText="background:rgba(0,0,0,.06);border-radius:14px;padding:20px 18px;width:100%;max-width:400px;";
  var filTitle=div("");filTitle.style.cssText="font-size:11px;font-weight:800;letter-spacing:.1em;opacity:.5;margin-bottom:12px;text-transform:uppercase;";
  filTitle.textContent=" FILASTROCCA DEL NARRATORE";
  filWrap.appendChild(filTitle);
  var filText=div("");filText.style.cssText="font-size:15px;line-height:1.8;font-style:italic;white-space:pre-line;";
  filText.textContent="Cala la notte sul villaggio...\nOgni abitante chiude gli occhi\ne il silenzio avvolge ogni cosa.\n\nMa nell'oscurità si muovono i lupi.\nChi sopravviverà all'alba?";
  filWrap.appendChild(filText);
  body2.appendChild(filWrap);

  // Ordine turni di notte
  var ordWrap=div("");ordWrap.style.cssText="width:100%;max-width:400px;";
  var ordTitle=div("");ordTitle.style.cssText="font-size:11px;font-weight:800;letter-spacing:.1em;opacity:.5;margin-bottom:10px;text-transform:uppercase;";
  ordTitle.textContent=" ORDINE DEI TURNI DI NOTTE";
  ordWrap.appendChild(ordTitle);
  // Solo i ruoli presenti in questa partita
  var dist=tradGetDistribution(total);
  var nightSteps=[];
  TRAD_NIGHT_ORDER.forEach(function(rid){
   if((dist[rid]||0)>0){
    var r=TRAD_ROLES.find(function(x){return x.id===rid;});
    if(r) nightSteps.push(r);
   }
  });
  nightSteps.forEach(function(r,i){
   var row=div("");row.style.cssText="display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:8px;margin-bottom:4px;background:var(--bg2,rgba(128,128,128,.08));";
   var num=div("");num.style.cssText="font-size:12px;font-weight:800;opacity:.4;min-width:20px;";num.textContent=(i+1)+".";
   var label=div("");label.style.cssText="font-size:14px;font-weight:700;color:"+r.color+";";label.textContent=r.name;
   row.appendChild(num);row.appendChild(label);
   ordWrap.appendChild(row);
  });
  body2.appendChild(ordWrap);

  var nightBtn=btn("ebtn"," INIZIA LA PRIMA NOTTE",function(){S.screen="traditore_night";render();});
  nightBtn.style.cssText="margin-top:8px;width:100%;max-width:300px;";
  body2.appendChild(nightBtn);
  document.getElementById("root").appendChild(wrap);
  return;
 }

 // Schermata: "Passa il telefono al giocatore N"
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn","Esci",goHome));
 hdr.appendChild(div("intesa-title","GIOCATORE "+(idx+1)+" di "+total));
 hdr.appendChild(div("intesa-desc","Passa il telefono in segreto al giocatore "+(idx+1)+".\nSolo tu guarda il tuo ruolo."));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:20px;padding:24px 16px;";

 if(!S.tradRevealed){
  // Bottone per rivelare il ruolo
  var revBtn=btn("ebtn"," GUARDA IL TUO RUOLO",function(){S.tradRevealed=true;renderTradRole();});
  revBtn.style.cssText="width:100%;max-width:280px;font-size:16px;padding:18px;";
  body.appendChild(revBtn);
 } else {
  // Mostra il ruolo
  var role=deck[idx];
  var roleCard=div("");roleCard.style.cssText="width:100%;max-width:360px;border-radius:18px;padding:24px 20px;text-align:center;background:"+role.color+";color:#fff;";
  var roleName=div("");roleName.style.cssText="font-size:28px;font-weight:900;letter-spacing:.04em;margin-bottom:12px;";
  roleName.textContent=role.name;
  roleCard.appendChild(roleName);
  var rolePow=div("");rolePow.style.cssText="font-size:14px;line-height:1.6;margin-bottom:14px;opacity:.95;";
  rolePow.textContent=" "+role.power;
  roleCard.appendChild(rolePow);
  var roleWin=div("");roleWin.style.cssText="font-size:13px;line-height:1.5;padding-top:12px;border-top:1px solid rgba(255,255,255,.3);opacity:.85;";
  roleWin.textContent=" "+role.win;
  roleCard.appendChild(roleWin);
  body.appendChild(roleCard);

  // Avviso lupi (si conoscono tra loro)
  if(role.id==="lupo"||role.id==="serpe"){
   var lupiInDeck=deck.filter(function(r){return r.id==="lupo"||r.id==="serpe";});
   if(lupiInDeck.length>1){
    var lupoNote=div("");lupoNote.style.cssText="font-size:13px;background:rgba(139,0,0,.12);border-radius:10px;padding:10px 14px;max-width:360px;text-align:center;color:var(--fg);";
    lupoNote.textContent=" Ricordati: questa notte, quando il narratore chiama i lupi, apri gli occhi e guarda in silenzio chi sono i tuoi compagni.";
    body.appendChild(lupoNote);
   }
  }

  var nextBtn=btn("ebtn",idx+1<total?"FATTO — PASSA AL GIOCATORE "+(idx+2)+"":"FATTO — VAI AL NARRATORE",function(){
   S.tradRevealed=false;
   S.tradPlayerIdx=idx+1;
   renderTradRole();
  });
  nextBtn.style.cssText="margin-top:4px;width:100%;max-width:300px;";
  body.appendChild(nextBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

// Helper: conteggio lupi e villici vivi
function tradCountTeams(players){
 var lupi=0,villici=0;
 players.forEach(function(p){
  if(!p.alive) return;
  if(p.role.id==="lupo"||p.role.id==="serpe") lupi++;
  else villici++;
 });
 return {lupi:lupi,villici:villici};
}

// Controlla vittoria: restituisce "lupi","villici","innamorati" o null
function tradCheckWin(players){
 var t=tradCountTeams(players);
 if(t.lupi===0) return "villici";
 if(t.lupi>=t.villici) return "lupi";
 // Innamorati: se sono gli unici due vivi
 var vivi=players.filter(function(p){return p.alive;});
 if(vivi.length===2&&vivi[0].innamorato&&vivi[1].innamorato) return "innamorati";
 return null;
}

function tradPlayerName(i){return (({it:"Giocatore",en:"Player",es:"Jugador"})[LANG]||"Giocatore")+" "+(i+1);}

// ── NOTTE ──
function renderTradNight(){
 clr();
 var players=S.tradPlayers;
 var round=S.tradRound||1;
 var isFirst=round===1;
 // Costruisci nightSteps dai ruoli vivi in questa partita
 var NIGHT_SCRIPTS={
  cupido:function(){return " Cupido, apri gli occhi. Indica due giocatori: diventeranno gli innamorati — vinceranno e moriranno insieme. Cupido, chiudi gli occhi.";},
  lupo:function(){
   var lupiVivi=players.filter(function(p){return p.alive&&(p.role.id==="lupo"||p.role.id==="serpe");});
   return " Lupi, aprite gli occhi."+(lupiVivi.length>1?" Guardatevi in silenzio.":"")+" Indicate chi volete eliminare stanotte. Lupi, chiudete gli occhi.";
  },
  veggente:function(){return " Veggente, apri gli occhi. Indica un giocatore: annuirò se è un lupo , scuoterò la testa se è innocente. Veggente, chiudi gli occhi.";},
  medico:function(){return " Medico, apri gli occhi. Indica chi vuoi salvare stanotte (anche te stesso, ma non la stessa persona due notti di fila). Medico, chiudi gli occhi.";},
  strega:function(){return " Strega, apri gli occhi. [Mostrali chi è stato attaccato.] Vuoi usare la pozione salvavita? Vuoi usare la pozione della morte su qualcun altro? Strega, chiudi gli occhi.";},
  guardiaboschi:function(){return " Guardia del Bosco, apri gli occhi. Indica chi vuoi proteggere stanotte (non la stessa persona due notti di fila). Guardia del Bosco, chiudi gli occhi.";}
 };
 var nightOrder=isFirst?["cupido","lupo","veggente","medico","strega","guardiaboschi"]:["lupo","veggente","medico","strega","guardiaboschi"];
 var steps=[];
 nightOrder.forEach(function(rid){
  var alive=players.some(function(p){return p.alive&&p.role.id===rid;});
  // serpe conta come lupo
  if(rid==="lupo"){
   var hasLupo=players.some(function(p){return p.alive&&(p.role.id==="lupo"||p.role.id==="serpe");});
   if(hasLupo) steps.push({rid:"lupo",script:NIGHT_SCRIPTS.lupo()});
  } else if(NIGHT_SCRIPTS[rid]&&alive){
   steps.push({rid:rid,script:NIGHT_SCRIPTS[rid]()});
  }
 });

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background="#1a1a2e";card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn","Esci",goHome));
 hdr.appendChild(div("intesa-title"," NOTTE "+(round)));
 hdr.appendChild(div("intesa-desc","Tutti chiudono gli occhi.\nLeggi ad alta voce ogni passo."));
 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;gap:10px;padding:20px 16px;";

 // Giocatori vivi
 var viviWrap=div("");viviWrap.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px;";
 players.forEach(function(p,i){
  if(!p.alive) return;
  var badge=div("");badge.style.cssText="font-size:12px;padding:4px 10px;border-radius:20px;background:rgba(255,255,255,.1);color:#fff;";
  badge.textContent=tradPlayerName(i);
  viviWrap.appendChild(badge);
 });
 body.appendChild(viviWrap);

 steps.forEach(function(s,i){
  var roleObj=TRAD_ROLES.find(function(x){return x.id===s.rid;})||{color:"#888",plural:s.rid};
  var step=div("");step.style.cssText="border-radius:12px;padding:14px 16px;background:rgba(255,255,255,.05);border-left:4px solid "+roleObj.color+";";
  var stepNum=div("");stepNum.style.cssText="font-size:11px;font-weight:800;letter-spacing:.08em;opacity:.5;margin-bottom:6px;color:#fff;";
  stepNum.textContent="PASSO "+(i+1)+(roleObj.plural?" · "+roleObj.plural.toUpperCase():"");
  step.appendChild(stepNum);
  var sc=div("");sc.style.cssText="font-size:14px;line-height:1.65;color:#eee;";
  sc.textContent=s.script;
  step.appendChild(sc);
  body.appendChild(step);
 });

 var hasCupido=players.some(function(p){return p.alive&&p.role.id==="cupido";});
 var albaLabel=(round===1&&hasCupido&&!S.tradInnamoratiSet)?" CUPIDO HA SCELTO — SEGNA GLI INNAMORATI":" ALBA — CHI È STATO ELIMINATO?";
 var albaBtn=btn("ebtn",albaLabel,function(){
  if(round===1&&hasCupido&&!S.tradInnamoratiSet){S.screen="traditore_cupido";render();}
  else{S.screen="traditore_dawn";render();}
 });
 albaBtn.style.cssText="margin-top:12px;width:100%;max-width:340px;align-self:center;";
 body.appendChild(albaBtn);
 document.getElementById("root").appendChild(wrap);
}

// ── CUPIDO: segna i due innamorati (solo notte 1) ──
function renderTradCupido(){
 clr();
 var players=S.tradPlayers;
 if(!S.tradCupidoSel) S.tradCupidoSel=[];
 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background="#C71585";card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn","Esci",goHome));
 hdr.appendChild(div("intesa-title"," CUPIDO"));
 hdr.appendChild(div("intesa-desc","Seleziona i due giocatori che Cupido ha indicato come innamorati."));
 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;gap:8px;padding:20px 16px;";
 players.forEach(function(p,i){
  if(!p.alive) return;
  var sel=S.tradCupidoSel.indexOf(i)>=0;
  var b=btn("ebtn"+(sel?" ":" out"),tradPlayerName(i)+(sel?" ":""),function(idx){return function(){
   var s=S.tradCupidoSel;
   var pos=s.indexOf(idx);
   if(pos>=0){s.splice(pos,1);}
   else if(s.length<2){s.push(idx);}
   renderTradCupido();
  };}(i));
  b.style.cssText="width:100%;max-width:340px;";
  body.appendChild(b);
 });
 var confBtn=btn("ebtn","CONFERMA GLI INNAMORATI",function(){
  var s=S.tradCupidoSel;
  if(s.length===2){
   players[s[0]].innamorato=s[1];
   players[s[1]].innamorato=s[0];
   S.tradInnamoratiSet=true;
   S.tradCupidoSel=[];
   S.screen="traditore_dawn";render();
  }
 });
 confBtn.style.cssText="margin-top:8px;width:100%;max-width:340px;"+(S.tradCupidoSel.length===2?"":"opacity:.45;pointer-events:none;");
 body.appendChild(confBtn);
 document.getElementById("root").appendChild(wrap);
}

// ── ALBA: scelta di chi è stato eliminato ──
function renderTradDawn(){
 clr();
 var players=S.tradPlayers;
 var round=S.tradRound||1;
 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background="#b5400a";card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn","Esci",goHome));
 hdr.appendChild(div("intesa-title"," ALBA — Notte "+round));
 hdr.appendChild(div("intesa-desc","Chi è stato eliminato stanotte?\n(nessuno se il medico ha salvato)"));
 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;gap:8px;padding:20px 16px;";

 // Bottone "Nessuno eliminato"
 var nessuno=btn("ebtn out","Nessuno — tutti salvi",function(){
  S.tradLastElim=null;
  S.screen="traditore_day";render();
 });
 nessuno.style.cssText="width:100%;max-width:340px;margin-bottom:8px;";
 body.appendChild(nessuno);

 var sep=div("");sep.style.cssText="font-size:11px;font-weight:700;letter-spacing:.08em;opacity:.5;text-align:center;margin:4px 0;";
 sep.textContent="OPPURE SELEZIONA IL GIOCATORE ELIMINATO";
 body.appendChild(sep);

 players.forEach(function(p,i){
  if(!p.alive) return;
  var b=btn("ebtn out",tradPlayerName(i),function(idx){return function(){
   players[idx].alive=false;
   S.tradLastElim=idx;
   // Se innamorato muore, muore anche l'altro
   if(players[idx].innamorato!==undefined){
    var partner=players[idx].innamorato;
    if(players[partner]&&players[partner].alive){
     players[partner].alive=false;
     S.tradLastElim2=partner;
    }
   }
   var win=tradCheckWin(players);
   if(win){S.tradWin=win;S.screen="traditore_win";render();}
   else{S.screen="traditore_day";render();}
  };}(i));
  b.style.cssText="width:100%;max-width:340px;";
  body.appendChild(b);
 });
 document.getElementById("root").appendChild(wrap);
}

// ── GIORNO: dibattito e voto ──
function renderTradDay(){
 clr();
 var players=S.tradPlayers;
 var round=S.tradRound||1;
 var lastElim=S.tradLastElim;
 var lastElim2=S.tradLastElim2;
 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background="#c8a84b";card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn","Esci",goHome));
 hdr.appendChild(div("intesa-title"," GIORNO "+(round)));

 // Annuncio eliminati
 var msg="";
 if(lastElim===null||lastElim===undefined){msg="Nessuno è stato eliminato stanotte.";}
 else{
  msg="Questa notte è stato eliminato: "+tradPlayerName(lastElim)+".";
  if(lastElim2!==undefined&&lastElim2!==null) msg+=" Di crepacuore muore anche "+tradPlayerName(lastElim2)+".";
 }
 hdr.appendChild(div("intesa-desc",msg));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;gap:10px;padding:20px 16px;";

 // Giocatori vivi
 var viviTitle=div("");viviTitle.style.cssText="font-size:11px;font-weight:800;letter-spacing:.08em;opacity:.5;";viviTitle.textContent="GIOCATORI ANCORA IN GIOCO";
 body.appendChild(viviTitle);
 var viviWrap=div("");viviWrap.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;";
 players.forEach(function(p,i){
  if(!p.alive) return;
  var badge=div("");badge.style.cssText="font-size:13px;padding:6px 12px;border-radius:20px;background:var(--dark);color:#fff;font-weight:600;";
  badge.textContent=tradPlayerName(i);
  viviWrap.appendChild(badge);
 });
 body.appendChild(viviWrap);

 var dibTitle=div("");dibTitle.style.cssText="font-size:14px;line-height:1.6;padding:12px 16px;background:rgba(200,168,75,.12);border-radius:10px;border-left:4px solid #c8a84b;";
 dibTitle.textContent=" Apri il dibattito: ognuno ha la parola per accusare, difendersi e convincere. Quando siete pronti, votate a maggioranza chi eliminare.";
 body.appendChild(dibTitle);

 var votoTitle=div("");votoTitle.style.cssText="font-size:11px;font-weight:800;letter-spacing:.08em;opacity:.5;margin-top:8px;";votoTitle.textContent="VOTO — CHI VIENE ELIMINATO DAL VILLAGGIO?";
 body.appendChild(votoTitle);

 players.forEach(function(p,i){
  if(!p.alive) return;
  var b=btn("ebtn out",tradPlayerName(i)+" viene eliminato",function(idx){return function(){
   players[idx].alive=false;
   S.tradLastElim=null;S.tradLastElim2=null;
   // Morte per crepacuore innamorato
   if(players[idx].innamorato!==undefined){
    var partner=players[idx].innamorato;
    if(players[partner]&&players[partner].alive){
     players[partner].alive=false;
     S.tradDayElim2=partner;
    }
   }
   // Cacciatore: se il cacciatore viene eliminato di giorno, mostra schermata cacciatore
   if(players[idx].role.id==="cacciatore"){
    S.tradCacciatore=idx;
    S.tradDayElim=idx;
    S.screen="traditore_cacciatore";render();return;
   }
   var win=tradCheckWin(players);
   if(win){S.tradWin=win;S.screen="traditore_win";render();}
   else{S.tradRound=(S.tradRound||1)+1;S.tradLastElim=null;S.tradLastElim2=null;S.screen="traditore_night";render();}
  };}(i));
  b.style.cssText="width:100%;max-width:340px;";
  body.appendChild(b);
 });

 // Patta: nessuno viene eliminato
 var patta=btn("ebtn out","Nessuno — il villaggio non trova accordo",function(){
  S.tradRound=(S.tradRound||1)+1;
  S.tradLastElim=null;S.tradLastElim2=null;
  S.screen="traditore_night";render();
 });
 patta.style.cssText="width:100%;max-width:340px;margin-top:4px;font-size:13px;opacity:.7;";
 body.appendChild(patta);
 document.getElementById("root").appendChild(wrap);
}

// ── CACCIATORE eliminato: sceglie chi portare con sé ──
function renderTradCacciatore(){
 clr();
 var players=S.tradPlayers;
 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background="#8B4513";card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn","Esci",goHome));
 hdr.appendChild(div("intesa-title"," CACCIATORE"));
 hdr.appendChild(div("intesa-desc","Il Cacciatore è stato eliminato!\nPuò portare con sé un altro giocatore."));
 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;gap:8px;padding:20px 16px;";

 var skip=btn("ebtn out","Rinuncia al colpo finale",function(){
  var win=tradCheckWin(players);
  if(win){S.tradWin=win;S.screen="traditore_win";render();}
  else{S.tradRound=(S.tradRound||1)+1;S.tradLastElim=null;S.tradLastElim2=null;S.screen="traditore_night";render();}
 });
 skip.style.cssText="width:100%;max-width:340px;margin-bottom:6px;";
 body.appendChild(skip);

 players.forEach(function(p,i){
  if(!p.alive||i===S.tradCacciatore) return;
  var b=btn("ebtn out","Elimina "+tradPlayerName(i),function(idx){return function(){
   players[idx].alive=false;
   if(players[idx].innamorato!==undefined){
    var partner=players[idx].innamorato;
    if(players[partner]&&players[partner].alive) players[partner].alive=false;
   }
   var win=tradCheckWin(players);
   if(win){S.tradWin=win;S.screen="traditore_win";render();}
   else{S.tradRound=(S.tradRound||1)+1;S.tradLastElim=null;S.tradLastElim2=null;S.screen="traditore_night";render();}
  };}(i));
  b.style.cssText="width:100%;max-width:340px;";
  body.appendChild(b);
 });
 document.getElementById("root").appendChild(wrap);
}

// ── VITTORIA ──
function renderTradWin(){
 clr();
 var win=S.tradWin;
 var players=S.tradPlayers;
 var bgMap={villici:"#2E7D32",lupi:"#8B0000",innamorati:"#C71585"};
 var titleMap={villici:" VINCONO I VILLICI!",lupi:" VINCONO I LUPI!",innamorati:" VINCONO GLI INNAMORATI!"};
 var msgMap={
  villici:"I lupi sono stati smascherati. Il villaggio è salvo!",
  lupi:"I lupi hanno conquistato il villaggio. Il traditore ha vinto!",
  innamorati:"Gli innamorati sono sopravvissuti insieme. L'amore ha trionfato!"
 };
 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bgMap[win]||"#333";card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn","Esci",goHome));
 hdr.appendChild(div("intesa-title",titleMap[win]||"FINE PARTITA"));
 hdr.appendChild(div("intesa-desc",msgMap[win]||""));
 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;gap:10px;padding:20px 16px;";

 // Rivela i ruoli di tutti
 var revTitle=div("");revTitle.style.cssText="font-size:11px;font-weight:800;letter-spacing:.08em;opacity:.5;margin-bottom:4px;";revTitle.textContent="I RUOLI DI TUTTI";
 body.appendChild(revTitle);
 players.forEach(function(p,i){
  var row=div("");row.style.cssText="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:10px;margin-bottom:4px;background:var(--bg2,rgba(128,128,128,.08));opacity:"+(p.alive?"1":".5")+";";
  var name=div("");name.style.cssText="font-size:14px;font-weight:600;";name.textContent=tradPlayerName(i)+(p.alive?"":" ");
  var roleLabel=div("");roleLabel.style.cssText="font-size:13px;font-weight:700;color:"+p.role.color+";";roleLabel.textContent=p.role.name+(p.innamorato!==undefined?" ":"");
  row.appendChild(name);row.appendChild(roleLabel);
  body.appendChild(row);
 });

 var rigiocaBtn=btn("ebtn","GIOCA ANCORA",function(){
  S.tradDeck=tradBuildDeck(players.length);
  S.tradPlayers=null;S.tradRound=1;S.tradLastElim=null;S.tradLastElim2=null;S.tradWin=null;S.tradPlayerIdx=0;S.tradRevealed=false;
  S.screen="traditore_role";render();
 });
 rigiocaBtn.style.cssText="margin-top:12px;width:100%;max-width:300px;align-self:center;";
 body.appendChild(rigiocaBtn);
 document.getElementById("root").appendChild(wrap);
}

// ══════════════════════════════════════════

function renderQvSetup(){
 // Collegamento a distanza: stessa interfaccia di Indovina il codice
 if(typeof qvrLobby==="function"){
  if(S.qvMode==='distanza'&&fbRoomCode){qvrLobby();return;}
  if(S.cat==='relax'){S.qvMode='locale';qvrStartScreen();return;}
 }
 clr();
 var cat=getCatById(S.cat);
 var wrap=div("intesa-wrap intesa-setup");
 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 hdr.appendChild(div("dtitle",T("qvTitle")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);

 // ── STATO DISTANZA: HOST in attesa ──
 if(S.qvMode==='distanza' && fbRoomCode && fbIsHost){
  var waitTitle=document.createElement("div");
  waitTitle.style.cssText="font-size:13px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#aaa;text-align:center;margin:20px 0 6px;";
  waitTitle.textContent=T("ui_in_attesa_degli_altri");
  body.appendChild(waitTitle);

  var playersDiv=document.createElement("div");
  playersDiv.id="qv-players-list";
  playersDiv.style.cssText="text-align:center;font-size:15px;color:#444;min-height:32px;margin-bottom:20px;font-weight:500;";
  playersDiv.textContent=T("ui_nessun_giocatore_ancora");
  body.appendChild(playersDiv);

  if(fbDB && !window._qvPlayersListening){
   window._qvPlayersListening=true;
   fbOnValue(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_players'),function(snap){
    var pl=snap.val();
    var el=document.getElementById("qv-players-list");
    if(!el){window._qvPlayersListening=false;return;}
    if(pl){
     var names=Object.keys(pl);
     el.innerHTML="";var _sp=document.createElement("span");_sp.style.cssText="font-weight:700;color:var(--dark);";_sp.textContent=names.join(" · ");el.appendChild(_sp);
    } else {
     el.textContent=T("ui_nessun_giocatore_ancora");
    }
   });
  }

  var startBtn=document.createElement("button");
  startBtn.style.cssText="width:100%;padding:16px;background:var(--dark);color:#fff;border:none;border-radius:16px;font-family:inherit;font-weight:800;font-size:18px;cursor:pointer;margin-top:4px;";
  startBtn.textContent=T("ui_inizia_3");
  startBtn.onclick=function(){
   if(!fbDB||!fbRoomCode)return;
   fbGet(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_players')).then(function(snap){
    var pl=snap.val()||{};
    var playerNames=Object.keys(pl);
    if(playerNames.length<2){alert(T("ui_aspetta_che_si_colleghi_almeno"));return;}
    window._qvPlayersListening=false;
    startQuantoValeDistanza(playerNames);
   });
  };
  body.appendChild(startBtn);

  var leaveBtn=document.createElement("button");
  leaveBtn.style.cssText="width:100%;padding:10px;background:transparent;border:none;font-family:inherit;font-weight:600;font-size:13px;cursor:pointer;color:#bbb;margin-top:14px;";
  leaveBtn.textContent=T("ui_annulla_sfida");
  leaveBtn.onclick=function(){window._qvPlayersListening=false;fbLeaveRoom();S.qvMode='locale';renderQvSetup();};
  body.appendChild(leaveBtn);

 // ── STATO DISTANZA: CLIENT in attesa ──
 } else if(S.qvMode==='distanza' && fbRoomCode && !fbIsHost){
  var clientTitle=document.createElement("div");
  clientTitle.style.cssText="font-size:13px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#aaa;text-align:center;margin:20px 0 6px;";
  clientTitle.textContent=T("ui_connesso");
  body.appendChild(clientTitle);

  var waitMsg=document.createElement("div");
  waitMsg.style.cssText="text-align:center;font-size:16px;color:#666;margin-bottom:24px;";
  waitMsg.textContent=T("ui_aspetta_che_l_altro_giocatore");
  body.appendChild(waitMsg);

  var discBtn=document.createElement("button");
  discBtn.style.cssText="width:100%;padding:10px;background:transparent;border:none;font-family:inherit;font-weight:600;font-size:13px;cursor:pointer;color:#bbb;margin-top:8px;";
  discBtn.textContent=T("ui_esci_dalla_stanza");
  discBtn.onclick=function(){fbLeaveRoom();S.qvMode='locale';renderQvSetup();};
  body.appendChild(discBtn);

 // ── SCHERMATA PRINCIPALE: selezione giocatori ──
 } else {
  var ed=namesEditor({min:1,max:20,get:function(){return S.qvPlayerNames;},set:function(v){S.qvPlayerNames=v;S.qvNumPlayers=v.length;}});
  body.appendChild(ed.el);
  body.appendChild(nmStart(T("qvStart"),function(){
   var names=ed.names();
   S.qvPlayerNames=names;S.qvNumPlayers=names.length;
   S.qvDistanza=false;
   startQuantoVale(names);
  }));

  // SFIDA UN ALTRO TAVOLO
  if(fbDB){
   var sfidaSep=document.createElement("div");
   sfidaSep.style.cssText="display:flex;align-items:center;gap:10px;margin:20px 0 16px;";
   sfidaSep.innerHTML='<div style="flex:1;height:1px;background:#eee;"></div><span style="font-size:12px;color:#ccc;font-weight:600;white-space:nowrap;">'+T("ui_oppure_qv")+'</span><div style="flex:1;height:1px;background:#eee;"></div>';
   body.appendChild(sfidaSep);

   var sfidaBtn=document.createElement("button");
   sfidaBtn.style.cssText="width:100%;padding:14px;background:#fff;color:#555;border:1.5px solid #e0e0e0;border-radius:14px;font-family:inherit;font-weight:700;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;";
   sfidaBtn.innerHTML='<svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 2a8 8 0 1 1 0 16A8 8 0 0 1 10 2z" stroke="#aaa" stroke-width="1.8"/><path d="M6 10h8M10 6v8" stroke="#aaa" stroke-width="1.8" stroke-linecap="round"/></svg><span></span>';sfidaBtn.querySelector("span").textContent=T("ui_sfida_un_altro_tavolo");

   var sfidaHint=document.createElement("div");
   sfidaHint.style.cssText="font-size:12px;color:#c0c0c0;text-align:center;margin-top:8px;margin-bottom:4px;";
   sfidaHint.textContent=T("ui_gli_altri_dispositivi_riceveranno_una");

   sfidaBtn.onclick=function(){
    sfidaBtn.disabled=true;
    sfidaBtn.style.opacity="0.5";
    sfidaBtn.querySelector("span").textContent=T("ui_invio_sfida");
    if(typeof qxrChallenge==="function"){qxrChallenge();return;}
    sendQvChallenge(function(code){
     S.qvMode='distanza';
     renderQvSetup();
    });
   };
   body.appendChild(sfidaBtn);
   body.appendChild(sfidaHint);
  }
 }

 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}
function renderChiPaga(){
 clr();
 document.body.style.overflow='hidden';
 document.body.style.userSelect='none';
 document.body.style.webkitUserSelect='none';

 var wrap=document.createElement('div');
 wrap.style.cssText='position:fixed;inset:0;background:#1a0000;touch-action:none;overflow:hidden;font-family:inherit;';
 document.getElementById('root').appendChild(wrap);

 // Canvas per esplosione
 var canvas=document.createElement('canvas');
 canvas.width=window.innerWidth;canvas.height=window.innerHeight;
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
 wrap.appendChild(canvas);
 var ctx=canvas.getContext('2d');
 window.addEventListener('resize',function(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;});

 // Messaggio centrale
 var msgEl=document.createElement('div');
 msgEl.style.cssText='position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:clamp(18px,4.5vw,28px);font-weight:700;text-align:center;color:rgba(255,255,255,0.25);line-height:1.4;white-space:pre-line;pointer-events:none;transition:opacity 0.4s;width:80%;';
 msgEl.textContent=T('chiPagaInstr');
 wrap.appendChild(msgEl);

 // Conto alla rovescia
 var cdEl=document.createElement('div');
 cdEl.style.cssText='position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:clamp(100px,30vw,180px);font-weight:900;color:#cc0000;opacity:0;transition:opacity 0.2s;pointer-events:none;font-family:"Space Grotesk",sans-serif;text-shadow:0 0 60px rgba(200,0,0,0.8);';
 wrap.appendChild(cdEl);

 // Back button
 var backBtn2=document.createElement('button');backBtn2.className='fb-back';
 backBtn2.style.cssText='position:absolute;top:env(safe-area-inset-top,16px);left:16px;padding:10px 16px;background:transparent;color:rgba(255,255,255,0.3);border:none;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;letter-spacing:.05em;z-index:20;';
 backBtn2.textContent=T('chiPagaBack');
 backBtn2.onclick=function(){cleanup();document.body.style.overflow='';document.body.style.userSelect='';document.body.style.webkitUserSelect='';S.screen='games';render();};
 wrap.appendChild(backBtn2);

 // Banner perdente
 var banner=document.createElement('div');
 banner.style.cssText='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,0.88);opacity:0;pointer-events:none;transition:opacity 0.6s;gap:12px;padding:40px;z-index:15;';
 wrap.appendChild(banner);

 var bLabel=document.createElement('div');
 bLabel.style.cssText='font-size:13px;font-weight:700;letter-spacing:.25em;text-transform:uppercase;color:rgba(255,255,255,0.4);';
 bLabel.textContent=T('chiPagaLoser');
 banner.appendChild(bLabel);

 var bName=document.createElement('div');
 bName.style.cssText='font-size:clamp(60px,18vw,120px);font-weight:900;color:#ff2222;text-align:center;line-height:1;letter-spacing:-.03em;text-shadow:0 0 40px rgba(255,30,30,0.7);';
 banner.appendChild(bName);

 var bSub=document.createElement('div');
 bSub.style.cssText='font-size:clamp(16px,4vw,22px);color:rgba(255,255,255,0.6);text-align:center;margin-top:8px;';
 bSub.textContent=T('chiPagaSub');
 banner.appendChild(bSub);

 var rBtn=document.createElement('button');
 rBtn.style.cssText='margin-top:28px;padding:16px 44px;background:#cc0000;color:#fff;border:none;border-radius:100px;font-family:inherit;font-size:17px;font-weight:800;cursor:pointer;pointer-events:auto;letter-spacing:.05em;';
 rBtn.textContent=T('chiPagaRestart');
 rBtn.onclick=resetGame;
 rBtn.ontouchend=function(ev){ev.stopPropagation();resetGame();};
 banner.appendChild(rBtn);

 // Stato
 var phase='waiting';
 var touches2={};
 var cdVal=4;
 var cdTimer=null;
 var loserTouchId=null;
 var animId=null;
 var particles=[];
 var shakeT=0;

 // — Bottoni DOM per ogni touch —
 var btns={}; // id → elemento DOM

 function makeBtnEl(id, x, y){
  var outer=document.createElement('div');
  var R=56; // raggio base
  outer.dataset.tid=id;
  outer.style.cssText='position:absolute;left:'+(x-R)+'px;top:'+(y-R)+'px;width:'+(R*2)+'px;height:'+(R*2*1.35)+'px;pointer-events:none;';

  // Cilindro corpo (parte superiore rossa)
  var body=document.createElement('div');
  body.className='cpbody';
  body.style.cssText=[
   'position:absolute;left:0;right:0;',
   'top:0;height:'+Math.round(R*0.55)+'px;',
   'background:radial-gradient(ellipse at 35% 30%, #ff4444 0%, #cc0000 55%, #880000 100%);',
   'border-radius:'+R+'px '+R+'px 0 0;',
   'box-shadow:inset 0 6px 14px rgba(255,120,120,0.35), inset 0 -4px 8px rgba(0,0,0,0.4);',
   'transition:height 0.08s, top 0.08s;'
  ].join('');
  outer.appendChild(body);

  // Ellisse top
  var top=document.createElement('div');
  top.className='cptop';
  top.style.cssText=[
   'position:absolute;left:0;right:0;',
   'top:-'+Math.round(R*0.22)+'px;',
   'height:'+Math.round(R*0.44)+'px;',
   'background:radial-gradient(ellipse at 40% 30%, #ff6666 0%, #dd1111 60%, #990000 100%);',
   'border-radius:50%;',
   'box-shadow:0 4px 18px rgba(200,0,0,0.7), inset 0 3px 8px rgba(255,150,150,0.4);',
   'transition:top 0.08s;'
  ].join('');
  outer.appendChild(top);

  // Pedana base scura
  var base=document.createElement('div');
  base.style.cssText=[
   'position:absolute;left:-6px;right:-6px;',
   'bottom:0;height:'+Math.round(R*0.55)+'px;',
   'background:linear-gradient(180deg,#3a0000 0%,#1a0000 100%);',
   'border-radius:0 0 '+(R+6)+'px '+(R+6)+'px;',
   'box-shadow:0 8px 24px rgba(0,0,0,0.8);'
  ].join('');
  outer.appendChild(base);

  wrap.insertBefore(outer,canvas);
  return outer;
 }

 function pressBtnEl(el, pressed){
  var body=el.querySelector('.cpbody');
  var top=el.querySelector('.cptop');
  var R=56;
  if(pressed){
   body.style.height=Math.round(R*0.35)+'px';
   body.style.top=Math.round(R*0.18)+'px';
   top.style.top='-'+Math.round(R*0.13)+'px';
  } else {
   body.style.height=Math.round(R*0.55)+'px';
   body.style.top='0px';
   top.style.top='-'+Math.round(R*0.22)+'px';
  }
 }

 function removeBtnEl(id){
  if(btns[id]){btns[id].remove();delete btns[id];}
 }

 function onTouchStart(ev){
  ev.preventDefault();
  if(phase==='result')return;
  for(var i=0;i<ev.changedTouches.length;i++){
   var t=ev.changedTouches[i];
   if(!touches2[t.identifier]){
    touches2[t.identifier]={x:t.clientX,y:t.clientY,alive:true,name:'P'+(Object.keys(touches2).length+1)};
    btns[t.identifier]=makeBtnEl(t.identifier,t.clientX,t.clientY);
    pressBtnEl(btns[t.identifier],true);
   }
  }
  if(phase==='countdown'){resetCd();phase='waiting';}
  updateMsg();
 }

 function onTouchMove(ev){
  ev.preventDefault();
  for(var i=0;i<ev.changedTouches.length;i++){
   var t=ev.changedTouches[i];
   if(touches2[t.identifier]){
    touches2[t.identifier].x=t.clientX;
    touches2[t.identifier].y=t.clientY;
    if(btns[t.identifier]){
     var R=56;
     btns[t.identifier].style.left=(t.clientX-R)+'px';
     btns[t.identifier].style.top=(t.clientY-R)+'px';
    }
   }
  }
 }

 function onTouchEnd(ev){
  ev.preventDefault();
  if(phase==='result')return;
  for(var i=0;i<ev.changedTouches.length;i++){
   var id=ev.changedTouches[i].identifier;
   removeBtnEl(id);
   delete touches2[id];
  }
  if(phase==='countdown'){resetCd();phase='waiting';}
  updateMsg();
 }

 wrap.addEventListener('touchstart',onTouchStart,{passive:false});
 wrap.addEventListener('touchmove',onTouchMove,{passive:false});
 wrap.addEventListener('touchend',onTouchEnd,{passive:false});
 wrap.addEventListener('touchcancel',onTouchEnd,{passive:false});

 function updateMsg(){
  var n=Object.keys(touches2).length;
  if(n===0){msgEl.textContent=T('chiPagaInstr');msgEl.style.opacity='1';cdEl.style.opacity='0';}
  else if(n===1){msgEl.textContent=T('chiPagaWait');msgEl.style.opacity='1';}
  else{msgEl.style.opacity='0';startCd();}
 }

 function startCd(){
  if(phase==='countdown')return;
  phase='countdown';cdVal=4;cdEl.style.opacity='1';cdEl.textContent=cdVal;tickCd();
 }
 function tickCd(){
  cdTimer=setTimeout(function(){
   cdVal--;
   if(cdVal>0){cdEl.textContent=cdVal;tickCd();}
   else{cdEl.style.opacity='0';pickLoser();}
  },1000);
 }
 function resetCd(){clearTimeout(cdTimer);cdEl.style.opacity='0';cdEl.textContent='';cdVal=4;}

 function pickLoser(){
  phase='result';
  var ids=Object.keys(touches2);
  if(!ids.length){resetGame();return;}
  var loserId=ids[Math.floor(Math.random()*ids.length)];
  loserTouchId=loserId;
  // Rimuovi tutti tranne il perdente
  for(var id in btns){
   if(id!=loserId){removeBtnEl(id);}
   else{
    // Il perdente: animazione shake + rimane su
    pressBtnEl(btns[id],false);
   }
  }
  // Scatta esplosione dopo 0.6s
  setTimeout(function(){
   var lt=touches2[loserId];
   if(lt){spawnExplosion(lt.x,lt.y);}
   shakeT=1;
   setTimeout(function(){
    removeBtnEl(loserId);
    banner.style.opacity='1';banner.style.pointerEvents='auto';
    var idx2=1;for(var id in touches2){touches2[id].name='P'+idx2;idx2++;}
    if(touches2[loserId]) bName.textContent=touches2[loserId].name;
   },600);
  },600);
 }

 function spawnExplosion(cx,cy){
  for(var i=0;i<120;i++){
   var angle=Math.random()*Math.PI*2;
   var speed=60+Math.random()*260;
   var size=3+Math.random()*10;
   var hue=Math.random()<0.7?(Math.random()*30):(180+Math.random()*60);
   particles.push({
    x:cx,y:cy,
    vx:Math.cos(angle)*speed,
    vy:Math.sin(angle)*speed,
    size:size,life:1,
    decay:0.012+Math.random()*0.018,
    color:'hsl('+hue+',90%,'+(45+Math.random()*25)+'%)',
    gravity:120+Math.random()*80
   });
  }
 }

 function animate(ts){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  var dt=0.016;

  // Sfondo che pulsa rosso durante il countdown
  if(phase==='countdown'){
   var fl=(Math.sin(Date.now()/140)+1)/2;
   ctx.fillStyle='rgba(180,0,0,'+(fl*0.12)+')';
   ctx.fillRect(0,0,canvas.width,canvas.height);
  }

  // Particles esplosione
  for(var i=particles.length-1;i>=0;i--){
   var p=particles[i];
   p.x+=p.vx*dt;p.y+=p.vy*dt;
   p.vy+=p.gravity*dt;
   p.vx*=0.97;p.vy*=0.97;
   p.life-=p.decay;
   if(p.life<=0){particles.splice(i,1);continue;}
   ctx.globalAlpha=Math.max(0,p.life);
   ctx.fillStyle=p.color;
   ctx.beginPath();
   ctx.arc(p.x,p.y,p.size*p.life,0,Math.PI*2);
   ctx.fill();
  }
  ctx.globalAlpha=1;

  // Shake del wrap durante esplosione
  if(shakeT>0){
   shakeT-=0.04;
   var sx=(Math.random()-0.5)*shakeT*14;
   var sy=(Math.random()-0.5)*shakeT*14;
   canvas.style.transform='translate('+sx+'px,'+sy+'px)';
  } else {
   canvas.style.transform='';
   shakeT=0;
  }

  animId=requestAnimationFrame(animate);
 }
 animId=requestAnimationFrame(animate);

 function resetGame(){
  banner.style.opacity='0';banner.style.pointerEvents='none';
  for(var id in btns){removeBtnEl(id);}
  touches2={};loserTouchId=null;phase='waiting';
  particles=[];shakeT=0;canvas.style.transform='';
  resetCd();
  msgEl.textContent=T('chiPagaInstr');msgEl.style.opacity='1';
 }

 function cleanup(){
  cancelAnimationFrame(animId);
  wrap.removeEventListener('touchstart',onTouchStart);
  wrap.removeEventListener('touchmove',onTouchMove);
  wrap.removeEventListener('touchend',onTouchEnd);
  wrap.removeEventListener('touchcancel',onTouchEnd);
 }
}

function renderQuantoVale(){
 clr();
 qvRefreshLang();
 var c=flCard(function(){fbLeaveRoom();goBackToGames();});
 var wrap=c.body,_qvRl=null;
 var q=S.qvQuestions[S.qvRound];
 var players=S.qvDistanza?S.qvPlayers:qvPlaying();var allPl=S.qvPlayers;
 // Turno locale: la parte alta prende il colore di chi risponde
 var _qvTurn=S.qvPhase==="answer"&&!S.qvDistanza&&Object.keys(S.qvAnswers||{}).length<players.length;
 if(_qvTurn){
  var _cp=players[S.qvCurrentPlayerIdx],_ci=allPl.indexOf(_cp);if(_ci<0)_ci=S.qvCurrentPlayerIdx;
  flTurnHead(c,{game:T("qvTitle"),round:qvRoundLabel(),player:_cp,players:players,idx:S.qvCurrentPlayerIdx,color:_ci});
 } else flHead(c,T("qvTitle"),qvRoundLabel());
 if(S.qvTb&&S.qvRound>=S.qvTb.f)wrap.appendChild(div("rl-tb",T("rlTbBetween").replace("{n}",rlNames(S.qvTb.p,null))));
 flQuestion(wrap,null,q.q);

 if(S.qvPhase==="answer"){
 if(S.qvDistanza && fbIsHost && !S.qvHostAnswered){
 // HOST distanza: risponde anche lui col cursore
 var midVal2=Math.round((q.min+q.max)/2);
 var currentVal2=midVal2;
 var turnDiv2=div("dado-turn");turnDiv2.textContent=T("qvYourAnswer")+S.qvMyName+"):";wrap.appendChild(turnDiv2);
 var sliderWrap2=div("qv-slider-wrap");
 var valDisp2=div("qv-slider-val");valDisp2.textContent=currentVal2.toLocaleString(LANG==="en"?"en-US":LANG==="es"?"es-ES":"it-IT");
 sliderWrap2.appendChild(valDisp2);
 sliderWrap2.appendChild(el("span","qv-slider-unit",q.unit));
 var slider2=document.createElement("input");
 slider2.type="range";slider2.className="qv-slider";
 slider2.min=q.min;slider2.max=q.max;
 slider2.step=Math.max(1,Math.round((q.max-q.min)/200));
 slider2.value=midVal2;
 slider2.oninput=function(){currentVal2=parseInt(this.value);valDisp2.textContent=currentVal2.toLocaleString(LANG==="en"?"en-US":LANG==="es"?"es-ES":"it-IT");};
 sliderWrap2.appendChild(slider2);
 var labels2=div("qv-slider-labels");
 labels2.innerHTML="<span>"+q.min.toLocaleString(LANG==="en"?"en-US":LANG==="es"?"es-ES":"it-IT")+"</span><span>"+q.max.toLocaleString(LANG==="en"?"en-US":LANG==="es"?"es-ES":"it-IT")+"</span>";
 sliderWrap2.appendChild(labels2);
 wrap.appendChild(sliderWrap2);
 wrap.appendChild(btn("ebtn",T("qvConfirm"),function(){
 var ansVal=parseInt(slider2.value);
 if(fbDB&&fbRoomCode)fbSet(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_answers/'+S.qvMyName),ansVal);
 S.qvHostAnswered=true;
 // Ora mostra attesa
 clr();
 var ww=div("qv-wrap");
 ww.appendChild(div("qv-round",T("qvQuestion")+" "+(S.qvRound+1)+" "+T("qvOf")+" "+S.qvTotalRounds));
 ww.appendChild(div("qv-question",q.q));
 var waitDiv=document.createElement("div");
 waitDiv.style.cssText="text-align:center;padding:24px;";
 waitDiv.innerHTML='<div style="width:56px;height:56px;border-radius:50%;background:#34c759;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><div style="font-weight:700;font-size:18px;color:var(--dark);">'+T("qvAnswerSent")+'</div><div style="font-size:14px;color:#888;margin-top:8px;">'+T("qvWaitingOthers")+'</div>';
 ww.appendChild(waitDiv);
 var qvRoundId="qv-ac-"+S.qvRound;
 var ansCountDiv=div("qv-scores");ansCountDiv.id=qvRoundId;ww.appendChild(ansCountDiv);
 document.getElementById("root").appendChild(ww);
 if(fbDB&&fbRoomCode){
 fbOnValue(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_answers'),function(snap){
 var ans=snap.val()||{};
 var el2=document.getElementById(qvRoundId);if(!el2)return;
 el2.innerHTML="";
 players.forEach(function(p){
 var chip=div("qv-score-chip"+(ans[p]!==undefined?" leader":""));
 chip.textContent=p;if(ans[p]===undefined)chip.style.opacity="0.45";
 el2.appendChild(chip);
 });
 var allDone=players.every(function(p){return ans[p]!==undefined;});
 if(allDone&&!document.getElementById("qv-rb")){
 S.qvAnswers=ans;
 var rb=btn("ebtn",T("qvRevealAnswers"),function(){
 if(window._qvRevealTimer)clearTimeout(window._qvRevealTimer);
 if(window._qvRevealInterval){clearInterval(window._qvRevealInterval);window._qvRevealInterval=null;}
 qvScoreRound(q,players);
 S.qvPhase="reveal";S.qvHostAnswered=false;
 if(fbDB&&fbRoomCode){
 fbSet(fbRef(fbDB,'rooms/'+fbRoomCode+'/screen'),{type:'qv_reveal',answers:S.qvAnswers,scores:S.qvScores});
 fbRemove(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_answers'));
 }
 render();
 });
 rb.id="qv-rb";rb.style.marginTop="20px";ww.appendChild(rb);
 // Timer automatico 40s per rivelare (conta da quando tutti hanno risposto)
 if(!window._qvRevealTimer){
  var _timerEl=document.createElement("div");
  _timerEl.id="qv-reveal-timer";
  _timerEl.style.cssText="text-align:center;font-size:12px;color:#aaa;margin-top:8px;";
  _timerEl.textContent=T("ui_rivelazione_automatica_tra_40s");
  ww.appendChild(_timerEl);
  var _revSec=40;
  if(window._qvRevealInterval)clearInterval(window._qvRevealInterval);
  window._qvRevealInterval=setInterval(function(){
   _revSec--;
   var tel=document.getElementById("qv-reveal-timer");
   if(tel)tel.textContent=T("ui_rivelazione_automatica_tra")+_revSec+"s";
   if(_revSec<=0)clearInterval(window._qvRevealInterval);
  },1000);
  window._qvRevealTimer=setTimeout(function(){
   clearInterval(window._qvRevealInterval);
   window._qvRevealTimer=null;
   rb.click();
  },40000);
 }
 }
 });
 }
 }));
 } else if(S.qvDistanza && fbIsHost && S.qvHostAnswered){
 // HOST ha già risposto: mostra attesa
 var waitDiv=document.createElement("div");
 waitDiv.style.cssText="text-align:center;padding:24px;";
 waitDiv.innerHTML='<div style="width:56px;height:56px;border-radius:50%;background:#34c759;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><div style="font-weight:700;font-size:18px;color:var(--dark);">'+T("qvAnswerSent")+'</div><div style="font-size:14px;color:#888;margin-top:8px;">'+T("qvWaitingOthers2")+'</div>';
 wrap.appendChild(waitDiv);
 var qvRoundId="qv-ac-"+S.qvRound;
 var ansCountDiv=div("qv-scores");ansCountDiv.id=qvRoundId;wrap.appendChild(ansCountDiv);
 if(fbDB&&fbRoomCode){
 fbOnValue(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_answers'),function(snap){
 var ans=snap.val()||{};
 var el2=document.getElementById(qvRoundId);if(!el2)return;
 el2.innerHTML="";
 players.forEach(function(p){
 var chip=div("qv-score-chip"+(ans[p]!==undefined?" leader":""));
 chip.textContent=p;if(ans[p]===undefined)chip.style.opacity="0.45";
 el2.appendChild(chip);
 });
 var allDone=players.every(function(p){return ans[p]!==undefined;});
 if(allDone&&!document.getElementById("qv-rb")){
 S.qvAnswers=ans;
 var rb=btn("ebtn",T("qvRevealAnswers"),function(){
 qvScoreRound(q,players);
 S.qvPhase="reveal";S.qvHostAnswered=false;
 if(fbDB&&fbRoomCode){
 fbSet(fbRef(fbDB,'rooms/'+fbRoomCode+'/screen'),{type:'qv_reveal',answers:S.qvAnswers,scores:S.qvScores});
 fbRemove(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_answers'));
 }
 render();
 });
 rb.id="qv-rb";rb.style.marginTop="20px";wrap.appendChild(rb);
 }
 });
 }
 } else {
 // Current player answers (local mode)
 var currentPlayer=players[S.qvCurrentPlayerIdx];
 var alreadyAnswered=Object.keys(S.qvAnswers).length;

 if(alreadyAnswered<players.length){
 if(S.qvDistanza&&!fbIsHost){var turnDiv=div("dado-turn");turnDiv.textContent=T("qvYourAnswer")+S.qvMyName+"):";wrap.appendChild(turnDiv);}
 var _qvLoc=LANG==="en"?"en-US":LANG==="es"?"es-ES":"it-IT";
 _qvRl=flRuler({min:q.min,max:q.max,step:Math.max(1,Math.round((q.max-q.min)/200)),px:6,minor:2,label:20,
  value:Math.round((q.min+q.max)/2),aria:q.q,fmt:flNum,fmtStep:function(v){return flNum(v,1e6);}});
 if(q.unit)_qvRl.extra.appendChild(div("ag-unit",q.unit));
 wrap.appendChild(_qvRl.el);
 var slider={get value(){return _qvRl.get();}};
 // Timer automatico 40 secondi
 var timerDiv=div("ag-timer");timerDiv.id="qv-timer";
 timerDiv.textContent=T("ui_risposta_automatica_tra_40s");
 if(window._qvAutoTimer)clearTimeout(window._qvAutoTimer);
 var _qvSecondi=40;
 if(window._qvCountdownInterval)clearInterval(window._qvCountdownInterval);
 window._qvCountdownInterval=setInterval(function(){
  _qvSecondi--;
  var el=document.getElementById("qv-timer");
  if(!el){clearInterval(window._qvCountdownInterval);return;}
  el.textContent=T("ui_risposta_automatica_tra")+_qvSecondi+"s";
  if(_qvSecondi<=0){clearInterval(window._qvCountdownInterval);}
 },1000);
 window._qvAutoTimer=setTimeout(function(){
  clearInterval(window._qvCountdownInterval);
  window._qvCountdownInterval=null;
  window._qvAutoTimer=null;
  // A distanza: invia la risposta del righello come se avessi confermato
  if(S.qvDistanza&&!fbIsHost){var cb=document.getElementById("qv-confirm");if(cb)cb.click();return;}
  if(!document.getElementById("qv-timer"))return;
  // Registra la risposta del giocatore corrente con il valore attuale del righello
  _qvRl.stop();
  S.qvAnswers[currentPlayer]=_qvRl.get();
  S.qvCurrentPlayerIdx++;
  if(S.qvCurrentPlayerIdx>=players.length){
   var _q2=S.qvQuestions[S.qvRound];
   qvScoreRound(_q2,players);
   S.qvPhase="reveal";
  }
  render();window.scrollTo(0,0);
 },40000);

var _qvConfirmBtn=btn("ebtn ag-go",T("qvConfirm"),function(){
 _qvRl.stop();
 if(window._qvAutoTimer){clearTimeout(window._qvAutoTimer);window._qvAutoTimer=null;}
 if(window._qvCountdownInterval){clearInterval(window._qvCountdownInterval);window._qvCountdownInterval=null;}
 var ansVal=parseInt(slider.value);
 if(S.qvDistanza && !fbIsHost){
 // Client: invia risposta via Firebase
 if(fbDB&&fbRoomCode){
 fbSet(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_answers/'+S.qvMyName),ansVal);
 }
 // Mostra schermata attesa
 clr();
 var ww=div("qv-wrap");
 ww.appendChild(div("qv-round",T("qvQuestion")+" "+(S.qvRound+1)+" "+T("qvOf")+" "+S.qvTotalRounds));
 ww.appendChild(div("qv-question",q.q));
 var sentDiv=document.createElement("div");
 sentDiv.style.cssText="text-align:center;margin-top:40px;font-size:18px;color:var(--dark);";
 sentDiv.innerHTML='<div style="width:56px;height:56px;border-radius:50%;background:#34c759;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><div style="font-weight:700;">'+T("qvAnswerSent")+'</div><div style="font-size:14px;color:#888;margin-top:8px;">'+T("qvWaitingOthers2")+'</div><div style="font-size:48px;font-weight:900;color:var(--orange);margin-top:20px;font-family:\'Space Grotesk\',sans-serif;">'+ansVal.toLocaleString(LANG==="en"?"en-US":LANG==="es"?"es-ES":"it-IT")+'</div><div style="font-size:13px;color:#888;">'+q.unit+'</div>';
 ww.appendChild(sentDiv);
 document.getElementById("root").appendChild(ww);
 return;
 }
 S.qvAnswers[currentPlayer]=ansVal;
 S.qvCurrentPlayerIdx++;
 if(S.qvCurrentPlayerIdx>=players.length){
 // Calcola vincitore round (locale)
 if(window._qvAutoTimer){clearTimeout(window._qvAutoTimer);window._qvAutoTimer=null;}
 if(window._qvCountdownInterval){clearInterval(window._qvCountdownInterval);window._qvCountdownInterval=null;}
 var q2=S.qvQuestions[S.qvRound];
 qvScoreRound(q2,players);
 S.qvPhase="reveal";
 if(S.qvDistanza && fbIsHost && fbDB && fbRoomCode){
 fbSet(fbRef(fbDB,'rooms/'+fbRoomCode+'/screen'),{
 type:'qv_reveal',
 answers:S.qvAnswers,
 scores:S.qvScores
 });
 }
 }
 render();window.scrollTo(0,0);
 });
 _qvConfirmBtn.id="qv-confirm";
 wrap.appendChild(_qvConfirmBtn);
 if(!S.qvDistanza)flNext(wrap,players[S.qvCurrentPlayerIdx+1]);
 wrap.appendChild(timerDiv);
 }

 // Show confirmed players
 if(alreadyAnswered>0&&S.qvDistanza){
 var answeredDiv=div("qv-players-answers");
 players.forEach(function(p){
 if(S.qvAnswers[p]!==undefined){
 var row=div("qv-player-answer");
 row.appendChild(el("span","qv-answer-name",p+" "));
 var val=div("qv-answer-val confirmed");val.textContent=T("qvAnswerSentShort");row.appendChild(val);
 answeredDiv.appendChild(row);
 }
 });
 wrap.appendChild(answeredDiv);
 }

 } // end else local

 } else if(S.qvPhase==="reveal"){
 var _qvL=LANG==="en"?"en-US":LANG==="es"?"es-ES":"it-IT";
 flAnswerBox(wrap,T("qvCorrectAnswer"),flNum(q.risposta)+(q.unit?" "+q.unit:""),q.curiosita);
 // Usa il vincitore già calcolato (evita doppio incremento)
 var roundWinners=Array.isArray(S.qvRoundWinner)?S.qvRoundWinner:(S.qvRoundWinner?[S.qvRoundWinner]:[]);
 flRankRows(wrap,players.filter(function(p){return S.qvAnswers[p]!==undefined;}).map(function(p){
  var diff=Math.abs(S.qvAnswers[p]-q.risposta);
  return {name:p,diff:diff,win:roundWinners.indexOf(p)>=0,val:flNum(S.qvAnswers[p])+" ("+T("ui_scarto")+" "+flNum(diff)+")"};
 }).sort(function(a,b){return a.diff-b.diff;}));
 flScores(wrap,T("ui_punteggi_totali"),allPl.slice().sort(function(a,b){return (S.qvScores[b]||0)-(S.qvScores[a]||0);}).map(function(p){return [p,S.qvScores[p]||0];}));

 // A distanza solo chi ha creato la stanza fa avanzare il gioco: gli altri aspettano la domanda successiva
 if(S.qvDistanza&&!fbIsHost){
  if(window._qvNextTimer){clearTimeout(window._qvNextTimer);window._qvNextTimer=null;}
  if(window._qvNextInterval){clearInterval(window._qvNextInterval);window._qvNextInterval=null;}
  wrap.appendChild(div("fl-note",T("ui_attesa_host_domanda")));
  document.getElementById("root").appendChild(c.panel);
  return;
 }
 // Next round or end
 var isLast=(S.qvRound>=S.qvTotalRounds-1);
 // Timer automatico 40s
 var _ntDiv=div("ag-timer");_ntDiv.id="qv-next-timer";
 var _ntSec=40;_ntDiv.textContent=T("ui_avanzamento_automatico_tra")+_ntSec+"s";
 if(window._qvNextInterval)clearInterval(window._qvNextInterval);
 if(window._qvNextTimer)clearTimeout(window._qvNextTimer);
 window._qvNextInterval=setInterval(function(){_ntSec--;var te=document.getElementById("qv-next-timer");if(te)te.textContent=T("ui_avanzamento_automatico_tra")+_ntSec+"s";if(_ntSec<=0)clearInterval(window._qvNextInterval);},1000);
 var _ntBtn=btn("ebtn ag-go",isLast?T("qvFinalScore"):T("qvNextQuestion"),function(){
 if(window._qvNextTimer){clearTimeout(window._qvNextTimer);window._qvNextTimer=null;}
 if(window._qvNextInterval){clearInterval(window._qvNextInterval);window._qvNextInterval=null;}
 if(isLast){
 if(S.qvDistanza && fbIsHost && fbDB && fbRoomCode){
 fbSet(fbRef(fbDB,'rooms/'+fbRoomCode+'/screen'),{type:'qv_end',scores:S.qvScores});
 }
 S.screen="qv_end";render();return;
 }
 S.qvRound++;
 S.qvAnswers={};
 S.qvCurrentPlayerIdx=0;
 S.qvPhase="answer";
 S.qvRoundWinner=null;
 if(S.qvDistanza && fbIsHost && fbDB && fbRoomCode){
 fbSet(fbRef(fbDB,'rooms/'+fbRoomCode+'/screen'),{
 type:'qv_question',
 round:S.qvRound,
 totalRounds:S.qvTotalRounds,
 players:S.qvPlayers,
 scores:S.qvScores,
 qi:S.qvQIdx||null,
 questions:S.qvQuestions
 });
 // Also clear previous answers on Firebase
 fbRemove(fbRef(fbDB,'rooms/'+fbRoomCode+'/qv_answers'));
 }
 render();window.scrollTo(0,0);
 });
 wrap.appendChild(_ntBtn);
 wrap.appendChild(_ntDiv);
 window._qvNextTimer=setTimeout(function(){
  clearInterval(window._qvNextInterval);window._qvNextInterval=null;
  window._qvNextTimer=null;
  _ntBtn.click();
 },40000);
 }

 document.getElementById("root").appendChild(c.panel);
 if(_qvRl)_qvRl.start();
}

function renderQvEnd(){
 clr();
 addBackArrow(function(){fbLeaveRoom();goBackToGames();});
 var wrap=div("qv-wrap");
 var tbTop=qvTbTop();
 if(tbTop.length>1){
  wrap.appendChild(div("end-title",T("rlTbTitle")));
  wrap.appendChild(div("end-sub",T("rlTbSubQv").replace("{n}",rlNames(tbTop,null))));
  var tbB=div("endbtns");tbB.appendChild(btn("ebtn",T("rlTbGo"),function(){if(qvStartTb(tbTop))render();}));wrap.appendChild(tbB);
  document.getElementById("root").appendChild(wrap);return;
 }
 // Find overall winner
 var maxScore=Math.max.apply(null,S.qvPlayers.map(function(p){return S.qvScores[p];}));
 var _winners=S.qvPlayers.filter(function(p){return S.qvScores[p]===maxScore;});
 var winner=_winners[0];
  var wt=div("end-title");wt.textContent=_winners.length>1?T("qvTie")+" "+_winners.join(", "):winTxt(winner);wrap.appendChild(wt);
 wrap.appendChild(div("end-sub",S.qvTb?T("rlWonTb"):T("qvPoints")+" "+maxScore+" "+T("qvPointsOf")+" "+(S.qvMain||S.qvTotalRounds)));
 var pd=div("qv-players-answers");
 S.qvPlayers.sort(function(a,b){return S.qvScores[b]-S.qvScores[a];}).forEach(function(p,i){
 var row=div("qv-player-answer"+(S.qvScores[p]===maxScore?" winner":""));
 row.appendChild(el("span","qv-answer-name",p));
 row.appendChild(el("span","qv-answer-val",S.qvScores[p]+" pt"));
 pd.appendChild(row);
 });
 wrap.appendChild(pd);
 var btns=div("endbtns");
 btns.appendChild(btn("ebtn",T("qvPlayAgain"),function(){
  if(S.qvDistanza && fbIsHost){startQuantoValeDistanza(S.qvPlayers);}
  else if(S.qvDistanza && !fbIsHost){/* client attende che host riavvii */}
  else{startQuantoVale(S.qvPlayers);}
 }));
 btns.appendChild(btn("ebtn out",T("pcEnd"),endNow(function(){fbLeaveRoom();})));
 wrap.appendChild(btns);
 document.getElementById("root").appendChild(wrap);
}

function renderAgSetup(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var wrap=div("intesa-wrap intesa-setup");
 var hdr=div("dhdr");hdr.style.background=bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 hdr.appendChild(div("dtitle",T("ui_anno_giusto")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 var ed=namesEditor({min:1,max:8,get:function(){return S.agPlayerNames;},set:function(v){S.agPlayerNames=v;S.agNumPlayers=v.length;}});
 body.appendChild(ed.el);
 body.appendChild(nmStart(T("ui_inizia_2"),function(){var names=ed.names();S.agPlayerNames=names;S.agNumPlayers=names.length;startAnnoGiusto(names);}));
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

function startAnnoGiusto(players){
 S.agPlayers=players;
 S.agScores={};
 players.forEach(function(p){S.agScores[p]=0;});
 S.agRound=0;S.agScoredKey=null;S.agGameId=Date.now();
 S.agTotalRounds=10;S.agMain=10;S.agTb=null;
 // Prima le domande mai uscite su questo telefono (si ricordano per numero: stesso ordine in tutte le lingue)
 var _all=[];for(var i=0;i<agData().length;i++)_all.push(i);
 S.agQIdx=freshPick("ag_local"+(S.agDeck?"_"+S.agDeck:""),_all,10);
 S.agQuestions=S.agQIdx.map(function(k){return agData()[k];});
 S.agAnswers={};
 S.agCurrentPlayerIdx=0;
 S.agPhase="answer";
 S.agRoundWinner=null;
 S.screen="annogiusto";
 render();
}

// Chi risponde alla domanda attuale: tutti, oppure solo chi è a pari punti durante lo spareggio
var AG_SOLO_RANGE=10;
function agPlaying(){var b=S.agTb;if(b&&S.agRound>=b.f)return b.p.slice();return (S.agPlayers||[]).slice();}
function agTbTop(){
 var pl=S.agPlayers||[];if(pl.length<2)return [];
 var group=S.agTb?S.agTb.p:pl;
 var best=Math.max.apply(null,group.map(function(p){return S.agScores[p]||0;}));
 return group.filter(function(p){return (S.agScores[p]||0)===best;});
}
function agStartTb(top){
 var n=agData().length;var hard=[];if(S.agDeck){for(var i=0;i<n;i++)hard.push(i);}else{for(var i=84;i<=Math.min(151,n-1);i++)hard.push(i);}
 var add=freshPick("ag_local_hard",hard,3,S.agQIdx||[]);if(!add.length)return false;
 S.agTb={f:S.agQuestions.length,p:top.slice()};
 add.forEach(function(k){S.agQIdx.push(k);S.agQuestions.push(agData()[k]);});
 S.agTotalRounds=S.agQuestions.length;
 S.agRound=S.agTb.f;S.agAnswers={};S.agCurrentPlayerIdx=0;S.agPhase="answer";S.agCurrentSlider=undefined;
 S.screen="annogiusto";return true;
}
// ===== Stile "a turni": comune a tutti i giochi in cui il telefono passa di mano =====
// Colori dei giocatori presi dalla palette Pop notte (il giallo solo più avanti, per non abusarne)
var FL_TURN_COLS=["#FF8A5B","#FF6FA0","#3FC57A","#8F7CFF","#38BDF8","#22C3B4","#FFBE00","#E5487F"];
function flTurnS(){
 var L=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";
 return {it:{turn:"Tocca a {n}",hide:"Gli altri non guardano!",next:"Poi tocca a",drag:"Trascina il righello a destra o a sinistra"},
  en:{turn:"{n}'s turn",hide:"No peeking, everyone else!",next:"Next up:",drag:"Drag the ruler left or right"},
  es:{turn:"Le toca a {n}",hide:"¡Los demás no miran!",next:"Después le toca a",drag:"Arrastra la regla a la derecha o a la izquierda"}}[L];
}
// Carta del gioco: intestazione nel colore della categoria, corpo bianco
function flCard(onBack){
 var cat=getCatById(S.cat);
 var bg=(typeof CAT_PASTEL!=="undefined"&&CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:(cat?cat.bg:"#FFBE00");
 var panel=div("panel");
 var card=div("dcard");panel.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),onBack||goBackToGames));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),goHome));
 var body=div("dbody ag-body");card.appendChild(body);
 return {panel:panel,card:card,hdr:hdr,body:body};
}
// Intestazione normale: nome del gioco e domanda n/N
function flHead(c,title,sub){
 c.hdr.appendChild(div("intesa-title",title));
 if(sub)c.hdr.appendChild(div("intesa-desc",flSentence(sub)));
}
// Numeri leggibili: fino a 9.999.999 con i puntini, oltre in parole ("38.000 miliardi", "38 trillion", "38 billones")
function flNum(v,lim){
 var L=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";
 var loc=L==="en"?"en-US":L==="es"?"es-ES":"it-IT",a=Math.abs(v);
 if(a<(lim||1e7))return v.toLocaleString(loc,{useGrouping:"always"});
 var U={it:[[1e9,"miliardo","miliardi"],[1e6,"milione","milioni"]],
  en:[[1e12,"trillion","trillion"],[1e9,"billion","billion"],[1e6,"million","million"]],
  es:[[1e12,"billón","billones"],[1e9,"mil millones","mil millones"],[1e6,"millón","millones"]]}[L];
 for(var i=0;i<U.length;i++){if(a>=U[i][0]){var n=Math.round(v/U[i][0]*100)/100;
  return n.toLocaleString(loc,{useGrouping:"always",maximumFractionDigits:2})+" "+(Math.abs(n)===1?U[i][1]:U[i][2]);}}
 return v.toLocaleString(loc,{useGrouping:"always"});
}
// "QUANTO VALE?" -> "Quanto vale?" (anche con ¿ e ¡ davanti); i testi già scritti normalmente restano come sono
function flSentence(t){
 t=String(t||"");if(t!==t.toUpperCase())return t;
 t=t.toLowerCase();var m=t.match(/[a-zà-ÿ]/);
 return m?t.slice(0,m.index)+m[0].toUpperCase()+t.slice(m.index+1):t;
}
// Intestazione del turno: colore del giocatore, "Tocca a NOME", pallini dei giocatori
// o: {game, round, player, players (chi gioca questo turno), idx, color (indice colore)}
// Sfumature del colore della categoria (k=0 bianco, k=1 colore pieno della freccia in home)
function flTone(k){
 var h=(window.FL_ACC&&FL_ACC[S.cat])||(typeof CAT_PASTEL!=="undefined"&&CAT_PASTEL[S.cat])||"#E9C94A";
 var n=parseInt(h.slice(1),16),rgb=[n>>16&255,n>>8&255,n&255];
 return "#"+rgb.map(function(c){var v=Math.round(255+(c-255)*k);return ("0"+v.toString(16)).slice(-2);}).join("");
}
function flTurnHead(c,o){
 var tS=flTurnS();
 // stesso colore della categoria per tutti i turni (chi gioca lo dicono il nome e i pallini)
 c.hdr.style.background=(typeof CAT_PASTEL!=="undefined"&&CAT_PASTEL[S.cat])||FL_TURN_COLS[0];c.hdr.classList.add("ag-hdr");
 var meta=div("ag-meta");meta.appendChild(el("span","",flSentence(o.game)+(o.round?" · "+flSentence(o.round):"")));
 var pl=o.players||[];
 if(pl.length>1){var dots=div("ag-dots");pl.forEach(function(p,i){dots.appendChild(div("ag-dot"+(i<o.idx?" done":(i===o.idx?" on":""))));});meta.appendChild(dots);}
 c.hdr.appendChild(meta);
 c.hdr.appendChild(div("ag-who",tS.turn.replace("{n}",o.player)));
 if(pl.length>1&&o.hide!==false)c.hdr.appendChild(div("ag-hide",tS.hide));
}
// Domanda in evidenza (etichetta piccola + testo grande)
function flQuestion(body,label,text){
 var qb=div("ag-q");
 if(label)qb.appendChild(div("ag-q-lbl",label));
 var qt=div("ag-q-txt");qt.textContent=text;qb.appendChild(qt);
 body.appendChild(qb);return qb;
}
function flNext(body,name){if(name)body.appendChild(div("ag-next",flTurnS().next+" "+name));}
// Righello da trascinare sotto una lancetta fissa, con slancio e bottoni di precisione.
// o: {min,max,step,value,px (pixel per passo),minor (passi tra le tacche),label (passi tra i numeri),fmt,bands:[[da,a,colore]],aria,onChange(v)}
function flRuler(o){
 var step=o.step||1,PX=o.px||1.2,min=o.min,max=o.max;
 var fmt=o.fmt||function(v){return String(v);};
 var pick=div("ag-pick");
 var yearDisp=div("ag-year");pick.appendChild(yearDisp);
 var extra=div("ag-extra");pick.appendChild(extra);
 var ruler=div("ag-ruler");ruler.tabIndex=0;ruler.setAttribute("role","slider");
 ruler.setAttribute("aria-label",o.aria||"");ruler.setAttribute("aria-valuemin",min);ruler.setAttribute("aria-valuemax",max);
 var strip=div("ag-strip");strip.style.width=Math.round((max-min)/step*PX)+"px";
 if(o.bands){
  var bands=div("ag-bands");
  o.bands.forEach(function(e){var bd=div("ag-band");bd.style.left=Math.round((e[0]-min)/step*PX)+"px";bd.style.width=Math.round((e[1]-e[0])/step*PX)+"px";bd.style.background=e[2];bands.appendChild(bd);});
  strip.appendChild(bands);
 } else ruler.classList.add("no-bands");
 var ticks=div("ag-ticks");
 var gap=(o.minor||10)*PX;
 ticks.style.backgroundImage="repeating-linear-gradient(90deg,#CDD2D8 0 2px,transparent 2px "+gap.toFixed(2)+"px)";
 var lab=(o.label||100)*step,first=Math.ceil(min/lab)*lab;
 for(var y=first;y<=max;y+=lab){var tk=div("ag-tk",fmt(y));tk.style.left=Math.round((y-min)/step*PX)+"px";ticks.appendChild(tk);}
 strip.appendChild(ticks);
 ruler.appendChild(strip);ruler.appendChild(div("ag-needle"));
 pick.appendChild(ruler);
 pick.appendChild(div("ag-hint",flTurnS().drag));
 var cur=o.value;
 var place=function(v,bump){
  v=min+Math.round((v-min)/step)*step;v=Math.max(min,Math.min(max,v));cur=v;
  var w=ruler.clientWidth||320;
  strip.style.transform="translateX("+(w/2-(v-min)/step*PX).toFixed(1)+"px)";
  var t=fmt(v);
  if(yearDisp.textContent!==t){yearDisp.textContent=t;yearDisp.style.fontSize=t.length>14?"28px":t.length>10?"34px":"";if(bump){yearDisp.classList.remove("bump");void yearDisp.offsetWidth;yearDisp.classList.add("bump");}}
  ruler.setAttribute("aria-valuenow",v);ruler.setAttribute("aria-valuetext",t);
  if(o.onChange)o.onChange(v);
 };
 var drag=null,anim=null;
 var stop=function(){if(anim){cancelAnimationFrame(anim);anim=null;}};
 // posizione "continua" durante il trascinamento, così i passi grandi non bloccano il movimento
 ruler.addEventListener("pointerdown",function(e){stop();drag={x:e.clientX,v:cur,lx:e.clientX,lt:e.timeStamp,vel:0};try{ruler.setPointerCapture(e.pointerId);}catch(_){}ruler.classList.add("grab");});
 ruler.addEventListener("pointermove",function(e){if(!drag)return;var dt=Math.max(1,e.timeStamp-drag.lt);drag.vel=0.8*drag.vel+0.2*((e.clientX-drag.lx)/dt);drag.lx=e.clientX;drag.lt=e.timeStamp;place(drag.v-(e.clientX-drag.x)/PX*step,false);});
 var endDrag=function(e){if(!drag)return;var vel=(e&&e.timeStamp-drag.lt>80)?0:drag.vel;drag=null;ruler.classList.remove("grab");
  if(Math.abs(vel)<0.15)return;var last=null,pos=cur;
  var go=function(ts){if(last===null)last=ts;var dt=ts-last;last=ts;pos-=vel*dt/PX*step;place(pos,false);vel*=Math.pow(0.9965,dt);if(Math.abs(vel)>0.02&&cur>min&&cur<max)anim=requestAnimationFrame(go);else anim=null;};
  anim=requestAnimationFrame(go);};
 ruler.addEventListener("pointerup",endDrag);ruler.addEventListener("pointercancel",endDrag);
 ruler.addEventListener("keydown",function(e){var d={ArrowLeft:-1,ArrowRight:1,PageDown:-10,PageUp:10}[e.key];if(d){e.preventDefault();stop();place(cur+d*step,true);}});
 var fine=div("ag-fine");
 [-10,-1,1,10].forEach(function(dv){
  var fb=document.createElement("button");fb.type="button";fb.className="ag-step";
  var amt=Math.abs(dv)*step;
  fb.textContent=(dv>0?"+":"−")+(o.fmtStep?o.fmtStep(amt):String(amt));if(fb.textContent.replace(/ .*/,"").length>6)fb.classList.add("long");
  fb.onclick=function(){stop();place(cur+dv*step,true);};
  fine.appendChild(fb);
 });
 pick.appendChild(fine);
 // posizione iniziale quando la carta è nella pagina (serve la larghezza)
 var start=function(){place(cur,false);setTimeout(function(){place(cur,false);},0);if(window.ResizeObserver){new ResizeObserver(function(){place(cur,false);}).observe(ruler);}};
 return {el:pick,extra:extra,get:function(){return cur;},set:function(v){place(v,true);},stop:stop,start:start};
}

// Risposta giusta, classifica del turno e punteggi: uguale in tutti i giochi a turni
function flAnswerBox(body,label,value,note){
 var b=div("fl-ans");b.appendChild(div("fl-ans-lbl",flSentence(label)));b.appendChild(div("fl-ans-val",value));
 if(note)b.appendChild(div("fl-ans-note",note));body.appendChild(b);return b;
}
function flRankRows(body,rows){
 var w=div("fl-rows");
 rows.forEach(function(r){var row=div("fl-row"+(r.win?" win":""));row.appendChild(el("span","fl-row-name",r.name+(r.win?" +1":"")));row.appendChild(el("span","fl-row-val",r.val));w.appendChild(row);});
 body.appendChild(w);return w;
}
function flScores(body,label,list){
 var w=div("fl-scores");w.appendChild(div("fl-scores-lbl",label));
 list.forEach(function(it){var r=div("fl-score");r.appendChild(el("span","",it[0]));r.appendChild(el("span","",it[1]+" pt"));w.appendChild(r);});
 body.appendChild(w);return w;
}

function renderAnnoGiusto(){
 clr();
 if(S.agQIdx&&S.agQIdx.length)S.agQuestions=S.agQIdx.map(function(k){return agData()[k];});
 var c=flCard(goBackToGames);var body=c.body;
 var _agTb=S.agTb&&S.agRound>=S.agTb.f;
 var _roundTxt=_agTb?T("rlTbRound").replace("{n}",S.agRound-S.agTb.f+1).replace("{t}",RL_TB_LOCAL):T("ui_round")+(S.agRound+1)+" / "+(S.agMain||S.agTotalRounds);
 var _agL=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";
 var _agS={it:{q:"In che anno?",eras:["Antichità","Medioevo","Età moderna","Età contemporanea"]},
  en:{q:"What year?",eras:["Antiquity","Middle Ages","Early modern age","Modern age"]},
  es:{q:"¿En qué año?",eras:["Edad Antigua","Edad Media","Edad Moderna","Edad Contemporánea"]}}[_agL];
 var _ans=S.agPhase==="answer";
 var _pl=agPlaying(),curPlayer=_pl[S.agCurrentPlayerIdx];
 if(_ans){
  var _ci=(S.agPlayers||[]).indexOf(curPlayer);if(_ci<0)_ci=S.agCurrentPlayerIdx;
  flTurnHead(c,{game:T("ui_anno_giusto"),round:_roundTxt,player:curPlayer,players:_pl,idx:S.agCurrentPlayerIdx,color:_ci});
 } else flHead(c,T("ui_anno_giusto"),_roundTxt);
 var q=S.agQuestions[S.agRound];
 if(_agTb)body.appendChild(div("rl-tb",T("rlTbBetween").replace("{n}",rlNames(S.agTb.p,null))));
 flQuestion(body,_agS.q,q.q);
 var card=c.panel;
 if(_ans){
  // Righello della storia con le epoche colorate
  var AG_MIN=-3000,AG_MAX=new Date().getFullYear();
  var ERAS=[[AG_MIN,476,flTone(.22)],[476,1492,flTone(.42)],[1492,1789,flTone(.22)],[1789,AG_MAX,flTone(.42)]];
  var eraChip=div("ag-era");
  var rl=flRuler({min:AG_MIN,max:AG_MAX,step:1,px:1.2,minor:10,label:100,fmt:agYear,bands:ERAS,aria:_agS.q,
   value:S.agCurrentSlider!==undefined?S.agCurrentSlider:1000,
   onChange:function(v){S.agCurrentSlider=v;
    for(var ei=0;ei<ERAS.length;ei++){if(v<ERAS[ei][1]||ei===ERAS.length-1){if(eraChip.textContent!==_agS.eras[ei]){eraChip.textContent=_agS.eras[ei];eraChip.style.background=ERAS[ei][2];}break;}}}});
  rl.extra.appendChild(eraChip);
  body.appendChild(rl.el);
  var confirmBtn=btn("ebtn ag-go",T("ui_conferma_risposta"),function(){
   rl.stop();
   if(!S.agAnswers)S.agAnswers={};
   S.agAnswers[curPlayer]=rl.get();
   S.agCurrentSlider=undefined;
   S.agCurrentPlayerIdx++;
   if(S.agCurrentPlayerIdx>=agPlaying().length){
    S.agPhase="reveal";
   }
   renderAnnoGiusto();window.scrollTo(0,0);
  });
  body.appendChild(confirmBtn);
  flNext(body,_pl[S.agCurrentPlayerIdx+1]);
  document.getElementById("root").appendChild(c.panel);
  rl.start();
  return;
 } else {
  // Fase reveal
  var risposta=q.risposta;
  flAnswerBox(body,T("ui_risposta_corretta"),agYear(risposta),q.curiosita);
  var ranked=agPlaying().map(function(p){
   var ans=S.agAnswers[p];
   return{p:p,ans:ans,diff:Math.abs(ans-risposta)};
  }).sort(function(a,b){return a.diff-b.diff;});
  // Un punto a chi si avvicina di più (a pari distanza, a tutti i più vicini); assegnato una sola volta per round
  var bestD=ranked[0].diff;
  var agKey=S.agGameId+"|"+S.agRound;
  if(S.agScoredKey!==agKey){
   S.agScoredKey=agKey;
   // Da soli: punto se si sbaglia di 10 anni al massimo (con più giocatori: punto a chi si avvicina di più)
   if(S.agPlayers.length===1){if(ranked[0].diff<=AG_SOLO_RANGE)S.agScores[ranked[0].p]=(S.agScores[ranked[0].p]||0)+1;}
   else ranked.forEach(function(r){if(r.diff===bestD)S.agScores[r.p]=(S.agScores[r.p]||0)+1;});
  }
  flRankRows(body,ranked.map(function(r){
   var win=S.agPlayers.length===1?r.diff<=AG_SOLO_RANGE:r.diff===bestD;
   return {name:r.p,val:agYear(r.ans)+" (±"+r.diff+")",win:win};
  }));
  if(S.agPlayers.length===1)body.appendChild(div("fl-note",T("agSoloRule")));
  flScores(body,T("ui_punteggi_totali"),S.agPlayers.slice().sort(function(a,b){return S.agScores[b]-S.agScores[a];}).map(function(p){return [p,S.agScores[p]];}));
  var nextBtn;
  if(S.agRound+1>=S.agTotalRounds){
   nextBtn=btn("ebtn ag-go",T("ui_risultati_finali"),function(){
    S.screen="ag_end";render();
   });
  } else {
   nextBtn=btn("ebtn ag-go",T("ui_prossima_domanda"),function(){
    S.agRound++;
    S.agAnswers={};
    S.agCurrentPlayerIdx=0;
    S.agPhase="answer";
    S.agCurrentSlider=undefined;
    renderAnnoGiusto();window.scrollTo(0,0);
   });
  }
  body.appendChild(nextBtn);
 }
 document.getElementById("root").appendChild(c.panel);
}

function renderAgEnd(){
 clr();
 addBackArrow(goBackToGames);
 var wrap=div("qv-wrap");
 var tbTop=agTbTop();
 if(tbTop.length>1){
  wrap.appendChild(div("end-title",T("rlTbTitle")));
  wrap.appendChild(div("end-sub",T("rlTbSub").replace("{n}",rlNames(tbTop,null))));
  var tbB=div("endbtns");tbB.appendChild(btn("ebtn",T("rlTbGo"),function(){if(agStartTb(tbTop))render();}));wrap.appendChild(tbB);
  document.getElementById("root").appendChild(wrap);return;
 }
 var maxScore=Math.max.apply(null,S.agPlayers.map(function(p){return S.agScores[p];}));
 var winner=S.agPlayers.filter(function(p){return S.agScores[p]===maxScore;})[0];
 var solo=S.agPlayers.length===1;
 var wt=div("end-title");wt.textContent=solo?maxScore+" / "+(S.agMain||S.agTotalRounds):winTxt(winner);wrap.appendChild(wt);
 if(solo){var pct=maxScore/(S.agMain||10);wrap.appendChild(div("end-sub",pct>=0.9?T("ui_fenomenale"):pct>=0.7?T("ui_ottimo"):pct>=0.5?T("ui_non_male"):T("ui_riprova")));}
 wrap.appendChild(div("end-sub",S.agTb?T("rlWonTb"):solo?T("agSoloRule"):T("ui_con")+maxScore+T("ui_punti_su")+(S.agMain||S.agTotalRounds)+" "+T("agQWord")));
 var pd=div("qv-players-answers");
 S.agPlayers.slice().sort(function(a,b){return S.agScores[b]-S.agScores[a];}).forEach(function(p,i){
  var row=div("qv-player-answer"+(i===0?" winner":""));
  row.appendChild(el("span","qv-answer-name",(i===0?" ":i===1?" ":i===2?" ":"")+p));
  row.appendChild(el("span","qv-answer-val",S.agScores[p]+" pt"));
  pd.appendChild(row);
 });
 wrap.appendChild(pd);
 var btns=div("endbtns");
 btns.appendChild(btn("ebtn",T("ui_gioca_ancora"),function(){startAnnoGiusto(S.agPlayers);}));
 btns.appendChild(btn("ebtn out",T("pcEnd"),endNow()));
 wrap.appendChild(btns);
 document.getElementById("root").appendChild(wrap);
}

/* ============================================================
   L'EX — timer 2 minuti
   ============================================================ */
var _lexTimer=null;
function renderLex(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var timeLeft=S.lexTime!==undefined?S.lexTime:120;
 var running=S.lexRunning||false;
 var gameName=(curGame()||{}).name||T("ui_l_ex");

 var wrap=div("panel");
 var card=div("dcard");wrap.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=bg;card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(){
  if(_lexTimer){clearInterval(_lexTimer);_lexTimer=null;}
  goBackToGames();
 }));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){
  if(_lexTimer){clearInterval(_lexTimer);_lexTimer=null;}
  goHome();
 }));
 hdr.appendChild(div("intesa-title",gameName));
 hdr.appendChild(div("intesa-desc",T("ui_2_minuti_per_raccontare_la")));

 var body=div("dbody");card.appendChild(body);
 body.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;padding:32px 16px;";

 var mins=Math.floor(timeLeft/60);
 var secs=timeLeft%60;
 var timerEl=div("");
 timerEl.style.cssText="font-size:90px;font-weight:900;letter-spacing:-.02em;line-height:1;font-variant-numeric:tabular-nums;color:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"var(--dark)")+";";
 timerEl.textContent=mins+":"+(secs<10?"0":"")+secs;
 body.appendChild(timerEl);

 var barWrap=div("");barWrap.style.cssText="width:100%;max-width:260px;height:12px;background:var(--border);border-radius:10px;overflow:hidden;";
 var barFill=div("");barFill.style.cssText="height:100%;border-radius:10px;width:"+(timeLeft/120*100)+"%;background:"+(timeLeft<=15?"#e53935":timeLeft<=30?"#f57c00":"#c2185b")+";transition:width .4s;";
 barWrap.appendChild(barFill);body.appendChild(barWrap);

 var rule=div("rtext");rule.style.cssText="text-align:center;font-size:14px;max-width:280px;";
 rule.textContent=T("ui_racconta_la_storia_piu_assurda");
 body.appendChild(rule);
 var _aq=adultiPick("lexQ");
 if(_aq){
  rule.style.display="none";
  var qc=div("adulti-q");qc.appendChild(div("adulti-q-text",_aq));
  if(!running){var cb=btn("adulti-q-next",T("adultiOther"),function(){adultiNext("lexQ");render();});qc.appendChild(cb);}
  body.appendChild(qc);
 }


 if(timeLeft<=0){
  var scaduto=div("");scaduto.style.cssText="font-size:22px;font-weight:700;color:var(--f-ink,#1A1D21);text-align:center;";
  scaduto.textContent=T("ui_votate_la_storia_migliore");
  body.appendChild(scaduto);
  var fineBtn=btn("ebtn out",T("endGame"),function(){
   if(_lexTimer){clearInterval(_lexTimer);_lexTimer=null;}
   endGame(gameName);
  });fineBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(fineBtn);
  var riBtn=btn("ebtn",T("ui_prossimo_giocatore"),function(){
   S.lexTime=120;adultiNext("lexQ");S.lexRunning=false;renderLex();
  });riBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(riBtn);
 } else if(!running){
  var startBtn=btn("ebtn",timeLeft===120?T("ui_inizia_2"):T("ui_riprendi"),function(){
   S.lexRunning=true;
   _lexTimer=setInterval(function(){
    S.lexTime=(S.lexTime||1)-1;
    if(S.lexTime<=0){S.lexTime=0;S.lexRunning=false;clearInterval(_lexTimer);_lexTimer=null;}
    renderLex();
   },1000);
   renderLex();
  });startBtn.style.cssText="width:100%;max-width:280px;font-size:18px;padding:18px;";
  body.appendChild(startBtn);
  if(timeLeft<120){
   var resetBtn=btn("ebtn out",T("ui_ricomincia"),function(){
    if(_lexTimer){clearInterval(_lexTimer);_lexTimer=null;}
    S.lexTime=120;S.lexRunning=false;renderLex();
   });resetBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(resetBtn);
  }
 } else {
  var pauseBtn=btn("ebtn out",T("ui_pausa"),function(){
   S.lexRunning=false;
   if(_lexTimer){clearInterval(_lexTimer);_lexTimer=null;}
   renderLex();
  });pauseBtn.style.cssText="width:100%;max-width:280px;";body.appendChild(pauseBtn);
 }

 document.getElementById("root").appendChild(wrap);
}

/* ============================================================
   CONFESSIONI ANONIME
   ============================================================ */
function renderCaSetup(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var wrap=div("intesa-wrap intesa-setup");
 var hdr=div("dhdr");hdr.style.background=bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 hdr.appendChild(div("dtitle",T("ui_confessioni_anonime")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 var ed=namesEditor({min:1,max:10,get:function(){return S.caPlayerNames;},set:function(v){S.caPlayerNames=v;S.caNumPlayers=v.length;}});
 body.appendChild(ed.el);
 body.appendChild(nmStart(T("ui_inizia_2"),function(){var names=ed.names();S.caPlayerNames=names;S.caNumPlayers=names.length;startCa(names);}));
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

function startCa(players){
 S.caPlayers=players;
 S.caConfessioni=[];
 S.caCurrentPlayer=0;
 S.caOrder=null;
 S.caReadIdx=0;
 S.screen="ca_write";
 render();
}

function renderCaWrite(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var wrap=div("intesa-wrap");
 var hdr=div("dhdr");hdr.style.background=bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 hdr.appendChild(div("dtitle",T("ui_confessioni_anonime")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 var pidx=S.caCurrentPlayer;
 var total=S.caPlayers.length;
 /* Indicatore turno */
 var stepDiv=document.createElement("div");
 stepDiv.style.cssText="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#aaa;text-align:center;margin:18px 0 6px;";
 stepDiv.textContent=(pidx+1)+" / "+total;
 body.appendChild(stepDiv);
 var nameDiv=document.createElement("div");
 nameDiv.style.cssText="font-size:22px;font-weight:900;text-align:center;margin-bottom:4px;color:var(--dark);";
 nameDiv.textContent=S.caPlayers[pidx];
 body.appendChild(nameDiv);
 var instrDiv=document.createElement("div");
 instrDiv.style.cssText="font-size:14px;text-align:center;color:#888;margin-bottom:20px;line-height:1.4;padding:0 12px;";
 instrDiv.textContent=T("ui_scrivi_una_confessione_anonima_qualcosa");
 body.appendChild(instrDiv);
 var _sq=adultiPick("caQ");
 if(_sq){
  var qc=div("adulti-q");qc.appendChild(div("adulti-q-label",T("adultiIdea")));
  var qt=div("adulti-q-text",_sq);qc.appendChild(qt);
  qc.appendChild(btn("adulti-q-next",T("adultiOtherIdea"),function(){adultiNext("caQ");qt.textContent=adultiPick("caQ");}));
  body.appendChild(qc);
 }
 var ta=document.createElement("textarea");
 ta.placeholder=T("ui_la_mia_confessione");
 ta.style.cssText="width:100%;min-height:120px;border:2px solid #e0e0e0;border-radius:14px;padding:14px;font-size:16px;font-family:inherit;resize:none;box-sizing:border-box;outline:none;color:var(--dark);background:var(--bg);";
 ta.onfocus=function(){this.style.borderColor=bg;};
 ta.onblur=function(){this.style.borderColor="#e0e0e0";};
 body.appendChild(ta);
 var hint=document.createElement("div");
 hint.style.cssText="font-size:12px;color:#aaa;text-align:center;margin:8px 0 20px;";
 hint.textContent=T("ui_tieni_il_telefono_verso_di");
 body.appendChild(hint);
 var btnLabel=pidx<total-1?T("ui_passa_al_prossimo"):T("ui_mescola_e_inizia");
 var submitWrap=div("");submitWrap.style.cssText="text-align:center;";
 submitWrap.appendChild(btn("ebtn",btnLabel,function(){
  var txt=ta.value.trim();
  if(!txt){ta.style.borderColor="#e44";ta.focus();return;}
  S.caConfessioni.push(txt);
  if(S.caCurrentPlayer<total-1){
   S.caCurrentPlayer++;
   render();
  } else {
   /* mescola */
   var arr=S.caConfessioni.slice();
   for(var i=arr.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=arr[i];arr[i]=arr[j];arr[j]=t;}
   S.caOrder=arr;
   S.caReadIdx=0;
   S.screen="ca_read";
   render();
  }
 }));
 body.appendChild(submitWrap);
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

function renderCaRead(){
 clr();
 var cat=getCatById(S.cat);
 var bg=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;
 var wrap=div("intesa-wrap");
 var hdr=div("dhdr");hdr.style.background=bg;
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 hdr.appendChild(div("dtitle",T("ui_confessioni_anonime")));
 var card=div("dcard");card.appendChild(hdr);
 var body=div("dbody");card.appendChild(body);
 var idx=S.caReadIdx;
 var total=S.caOrder.length;
 /* Contatore */
 var stepDiv=document.createElement("div");
 stepDiv.style.cssText="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#aaa;text-align:center;margin:18px 0 14px;";
 stepDiv.textContent=T("ui_confessione")+(idx+1)+T("ui_di_2")+total;
 body.appendChild(stepDiv);
 /* Bolla confessione */
 var bubble=document.createElement("div");
 bubble.style.cssText="background:"+bg+";border-radius:20px;padding:24px 20px;margin:0 8px 24px;font-size:18px;line-height:1.5;font-weight:600;text-align:center;color:#1A1D21;min-height:80px;overflow-wrap:anywhere;display:flex;align-items:center;justify-content:center;";
 bubble.textContent=S.caOrder[idx];
 body.appendChild(bubble);
 var voteDiv=document.createElement("div");
 voteDiv.style.cssText="font-size:14px;color:#888;text-align:center;margin-bottom:24px;";
 voteDiv.textContent=T("ui_il_gruppo_vota_di_chi");
 body.appendChild(voteDiv);
 var btnsWrap=div("endbtns");
 if(idx<total-1){
  btnsWrap.appendChild(btn("ebtn",T("ui_prossima_confessione"),function(){
   S.caReadIdx++;
   render();
  }));
 } else {
  btnsWrap.appendChild(btn("ebtn",T("endGame"),function(){
   S.screen="ca_end";render();
  }));
 }
 body.appendChild(btnsWrap);
 wrap.appendChild(card);
 document.getElementById("root").appendChild(wrap);
}

function renderCaEnd(){
 clr();
 addBackArrow(goBackToGames);
 var wrap=div("qv-wrap");
 var wt=div("end-title");wt.textContent=T("ui_fine_del_gioco");wrap.appendChild(wt);
 wrap.appendChild(div("end-sub",T("ui_tutte_le")+S.caOrder.length+T("ui_confessioni_sono_state_svelate")));
 var btns=div("endbtns");
 btns.appendChild(btn("ebtn",T("ui_gioca_ancora"),function(){startCa(S.caPlayers);}));
 btns.appendChild(btn("ebtn out",T("pcEnd"),endNow()));
 wrap.appendChild(btns);
 document.getElementById("root").appendChild(wrap);
}

function renderGame(){
 clr();
 var cat=getCatById(S.cat);
 var g=curGame();
 if(!g){S.screen="games";S.game=null;render();return;}
 var panel=div("panel");var card=div("dcard");panel.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:cat.bg;card.appendChild(hdr);
 var dhdrTop=div("dhdr-top");hdr.appendChild(dhdrTop);
 dhdrTop.appendChild(btn("card-nav-btn back",g.mrwhite?T("backBtn"):T("backToGames"),goBackToGames));
 hdr.appendChild(div("dtitle",g.name));
 var bdg=div("dbadges");hdr.appendChild(bdg);
 bdg.appendChild(el("span","dbadge",playersTxt(g.players)));
 bdg.appendChild(el("span","dbadge",g.time));
 var body=div("dbody");card.appendChild(body);
 
 body.appendChild(div("rlabel",T("howToPlay")));body.appendChild(rulesList(g.rules));
 if(g.tip){var tip=div("tip");tip.innerHTML="<strong>"+T("tipLabel")+"</strong> \u2014 "+g.tip;body.appendChild(tip);}
 var ew=div("");ew.style.cssText="text-align:center;margin-top:26px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap;";
 // Prima le regole: se il gioco ha la sua schermata, qui c'è solo «Inizia».
 // Se invece il gioco si gioca da questa pagina (domande, regole), resta «Fine gioco».
 if(gameHasLaunch(g)){
  ew.appendChild(btn("ebtn",T("ui_inizia"),function(){S.fromStarter=false;gameLaunch(g);}));
 } else {
  ew.appendChild(btn("ebtn",T("endGame"),function(){S.fromStarter=false;endGame(g.name);}));
 }
 body.appendChild(ew);
 document.getElementById("root").appendChild(panel);
}

var EW_STARS=[2,3,4,5],EW_UID=0;
function endLevelOf(st){return st>=5?3:st>=4?2:st>=3?1:0;}
function endWheelTxt(){
 var L=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";
 return {it:{w:["Mah","Ci sta","Bello","Figo!"],hint:"Trascina la palla per dire com'è andata",menuAll:"Vedi tutto il menu",menuOpen:"Vedi il menu",menuClose:"Chiudi il menu"},
  en:{w:["Meh","It's OK","Nice","Awesome!"],hint:"Drag the ball to say how it went",menuAll:"See the full menu",menuOpen:"See the menu",menuClose:"Close the menu"},
  es:{w:["Bah","Está bien","Bonito","¡Genial!"],hint:"Arrastra la bola para decir qué tal",menuAll:"Ver toda la carta",menuOpen:"Ver la carta",menuClose:"Cerrar la carta"}}[L];
}
// Porzione di ruota con 4 spicchi nelle sfumature della categoria e una lancetta; si tocca o si trascina
function endWheel(sel,onPick){
 var NS="http://www.w3.org/2000/svg",W=320,H=184,cx=160,cy=176,R1=158,R0=70,SPAN=164,N=4,GAP=1.6;
 var EW=endWheelTxt();
 function mk(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
 function pt(r,deg){var t=deg*Math.PI/180;return [cx+r*Math.sin(t),cy-r*Math.cos(t)];}
 function arc(a0,a1){var p0=pt(R1,a0),p1=pt(R1,a1),q1=pt(R0,a1),q0=pt(R0,a0);
  return "M"+p0[0].toFixed(1)+" "+p0[1].toFixed(1)+"A"+R1+" "+R1+" 0 0 1 "+p1[0].toFixed(1)+" "+p1[1].toFixed(1)+
   "L"+q1[0].toFixed(1)+" "+q1[1].toFixed(1)+"A"+R0+" "+R0+" 0 0 0 "+q0[0].toFixed(1)+" "+q0[1].toFixed(1)+"Z";}
 var box=div("ew");
 var svg=mk("svg",{viewBox:"0 0 "+W+" "+H,"class":"ew-svg",role:"radiogroup"});box.appendChild(svg);
 var tones=[.3,.5,.75,1],segs=[],step=SPAN/N,start=-SPAN/2;
 for(var i=0;i<N;i++){(function(i){
  var a0=start+i*step+GAP/2,a1=start+(i+1)*step-GAP/2,mid=(a0+a1)/2;
  var g=mk("g",{"class":"ew-seg",role:"radio",tabindex:"0","aria-label":EW.w[i],"aria-checked":i===sel?"true":"false"});
  g.appendChild(mk("path",{d:arc(a0,a1),fill:flTone(tones[i]),"class":"ew-fill"}));
  // niente scritte negli spicchi: la parola scelta compare solo sotto la lancetta
  g.addEventListener("click",function(){pick(i);});
  g.addEventListener("keydown",function(k){if(k.key==="Enter"||k.key===" "){k.preventDefault();pick(i);}if(k.key==="ArrowRight"&&i<N-1){k.preventDefault();pick(i+1);segs[i+1].focus();}if(k.key==="ArrowLeft"&&i>0){k.preventDefault();pick(i-1);segs[i-1].focus();}});
  svg.appendChild(g);segs.push(g);
 })(i);}
 // lancetta
 var nd=mk("g",{"class":"ew-needle"});
 nd.appendChild(mk("path",{d:"M"+(cx-7)+" "+cy+" L"+cx+" "+(cy-R0+10)+" L"+(cx+7)+" "+cy+" Z",fill:"#172038"}));
 nd.appendChild(mk("circle",{cx:cx,cy:cy,r:12,fill:"#172038"}));
 nd.appendChild(mk("circle",{cx:cx,cy:cy,r:4.5,fill:"#fff"}));
 svg.appendChild(nd);
 function setNeedle(deg){nd.style.transform="rotate("+deg+"deg)";}
 function draw(){segs.forEach(function(g,j){g.classList.toggle("on",j===sel);g.classList.toggle("off",sel>=0&&j!==sel);g.setAttribute("aria-checked",j===sel?"true":"false");});
  setNeedle(sel>=0?start+(sel+.5)*step:0);}
 function pick(i){if(i===sel)return;sel=i;draw();try{if(navigator.vibrate)navigator.vibrate(18);}catch(e){}onPick(i);}
 // trascinando il dito sulla ruota la lancetta segue e sceglie lo spicchio sotto
 function fromEvent(e){var rc=svg.getBoundingClientRect(),sx=W/rc.width,x=(e.clientX-rc.left)*sx-cx,y=(e.clientY-rc.top)*(H/rc.height)-cy;
  var deg=Math.atan2(x,-y)*180/Math.PI;deg=Math.max(start,Math.min(-start,deg));return Math.min(N-1,Math.max(0,Math.floor((deg-start)/step)));}
 var drag=false;
 svg.addEventListener("pointerdown",function(e){drag=true;try{svg.setPointerCapture(e.pointerId);}catch(x){}});
 svg.addEventListener("pointermove",function(e){if(drag)pick(fromEvent(e));});
 svg.addEventListener("pointerup",function(e){if(drag){drag=false;pick(fromEvent(e));}});
 svg.addEventListener("pointercancel",function(){drag=false;});
 draw();
 return box;
}
// Vibrazione breve: Android con navigator.vibrate; su iPhone (iOS 18 o più) col piccolo «clic» dell'interruttore di sistema
var EW_HAP=null;
function endHaptic(){
 try{if(navigator.vibrate&&navigator.vibrate(18))return;}catch(e){}
 try{
  if(!EW_HAP){var lb=document.createElement("label");lb.setAttribute("aria-hidden","true");lb.style.cssText="position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none";
   var ip=document.createElement("input");ip.type="checkbox";ip.setAttribute("switch","");ip.tabIndex=-1;lb.appendChild(ip);document.body.appendChild(lb);EW_HAP=lb;}
  EW_HAP.click();
 }catch(e){}
}
// Barra con la palla da trascinare: 4 posizioni (Mah · Ci sta · Bello · Figo!), la parola sopra.
// La palla segue il dito in modo continuo e a fine trascinamento scivola sulla posizione più vicina;
// la guida si gonfia intorno alla palla come una coperta (forme unite e ammorbidite da un filtro «goo»). Vibra a ogni scatto.
var ES_UID=0;
function endSlider(sel,onPick){
 var EW=endWheelTxt(),N=4,NS="http://www.w3.org/2000/svg";
 var W=340,H=100,CY=50,TH=62,BR=27,X0=TH/2,X1=W-TH/2,STEP=(X1-X0)/(N-1);
 function mk(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e;}
 var box=div("es"),fid="esgoo"+(++ES_UID);
 var svg=mk("svg",{viewBox:"0 0 "+W+" "+H,"class":"es-svg",role:"slider",tabindex:"0","aria-label":EW.hint,"aria-valuemin":"0","aria-valuemax":String(N-1)});
 var defs=mk("defs",{}),flt=mk("filter",{id:fid,x:"-20%",y:"-60%",width:"140%",height:"220%"});
 flt.appendChild(mk("feGaussianBlur",{"in":"SourceGraphic",stdDeviation:"7",result:"b"}));
 flt.appendChild(mk("feColorMatrix",{"in":"b",mode:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11",result:"g"}));
 flt.appendChild(mk("feComposite",{"in":"SourceGraphic",in2:"g",operator:"atop"}));
 defs.appendChild(flt);svg.appendChild(defs);
 var col="#fff";
 var goo=mk("g",{filter:"url(#"+fid+")","class":"es-guide"});
 goo.appendChild(mk("rect",{x:0,y:CY-TH/2,width:W,height:TH,rx:TH/2,fill:col}));
 var blob=mk("ellipse",{cx:X0,cy:CY,rx:TH/2,ry:TH/2,fill:col});goo.appendChild(blob);
 svg.appendChild(goo);
 var ball=mk("circle",{cx:X0,cy:CY,r:BR,fill:"#fff","class":"es-ball"});svg.appendChild(ball);
 box.appendChild(svg);
 var ends=div("es-ends");ends.appendChild(el("span","",EW.w[0]));ends.appendChild(el("span","",EW.w[N-1]));box.appendChild(ends);
 // stato: x posizione della palla, amp gonfiore della guida, v velocità (per allungare la «coperta»)
 var lv=sel>=0?sel:-1,st={x:X0+STEP*(sel>=0?sel:1),tx:null,amp:9,v:0,drag:false,lastX:0,lastT:0},raf=0;
 if(sel<0)box.classList.add("idle");
 function levelAt(x){return Math.max(0,Math.min(N-1,Math.round((x-X0)/STEP)));}
 function draw(){
  var stretch=Math.min(16,Math.abs(st.v)*10);
  blob.setAttribute("cx",st.x.toFixed(1));blob.setAttribute("rx",(TH/2+st.amp+stretch).toFixed(1));blob.setAttribute("ry",(TH/2+st.amp*.9).toFixed(1));
  ball.setAttribute("cx",st.x.toFixed(1)); // la palla resta sempre grande
 }
 function tick(){
  raf=0;var moving=false;
  if(!st.drag&&st.tx!==null){var d=st.tx-st.x;st.v=d*.18;st.x+=d*.22;if(Math.abs(d)<.3){st.x=st.tx;st.tx=null;st.v=0;}else moving=true;}
  var ta=9;st.amp+=(ta-st.amp)*.2;if(Math.abs(ta-st.amp)>.05)moving=true;else st.amp=ta; // la guida resta sempre gonfia intorno alla palla
  if(!st.drag&&st.tx===null){st.v*=.8;if(Math.abs(st.v)>.01)moving=true;else st.v=0;}
  draw();if(moving)raf=requestAnimationFrame(tick);
 }
 function kick(){if(!raf)raf=requestAnimationFrame(tick);}
 function setLevel(n,final){
  if(n!==lv){lv=n;endHaptic();box.classList.remove("idle");svg.setAttribute("aria-valuenow",String(n));svg.setAttribute("aria-valuetext",EW.w[n]);onPick(n,!!final);}
  else if(final){box.classList.remove("idle");onPick(n,true);}
 }
 function toX(e){var rc=svg.getBoundingClientRect();return (e.clientX-rc.left)*(W/rc.width);}
 svg.addEventListener("pointerdown",function(e){
  st.drag=true;st.tx=null;try{svg.setPointerCapture(e.pointerId);}catch(x){}
  var x=Math.max(X0,Math.min(X1,toX(e)));st.lastX=x;st.lastT=performance.now();st.x=x;setLevel(levelAt(x));kick();e.preventDefault();
 });
 svg.addEventListener("pointermove",function(e){
  if(!st.drag)return;var x=Math.max(X0,Math.min(X1,toX(e))),t=performance.now(),dt=Math.max(8,t-st.lastT);
  st.v=st.v*.6+((x-st.lastX)/dt)*.4;st.lastX=x;st.lastT=t;st.x=x;setLevel(levelAt(x));kick();
 });
 function release(){if(!st.drag)return;st.drag=false;var n=levelAt(st.x);st.tx=X0+STEP*n;setLevel(n,true);kick();}
 svg.addEventListener("pointerup",release);svg.addEventListener("pointercancel",release);
 svg.addEventListener("keydown",function(k){
  var n=lv<0?1:lv;
  if(k.key==="ArrowRight"||k.key==="ArrowUp")n=Math.min(N-1,n+1);else if(k.key==="ArrowLeft"||k.key==="ArrowDown")n=Math.max(0,n-1);
  else if(k.key==="Enter"||k.key===" "){k.preventDefault();setLevel(n,true);return;}else return;
  k.preventDefault();st.tx=X0+STEP*n;st.amp=6;setLevel(n,true);kick();
 });
 draw();
 return box;
}
function renderEnd(){
 clr();
 // «Indietro» sta in basso, accanto a «Gioca ancora» (il tasto indietro del telefono porta comunque ai giochi)
 var panel=div("panel");var screen=div("endscreen end2");panel.appendChild(screen);
 var v=filosVenue();var prof=pubProfileCached(v)||{};
 // Il locale: logo tondo e nome
 var head=div("end2-head");screen.appendChild(head);
 if(prof.logo&&/^data:image\//.test(prof.logo)){var lg=document.createElement("img");lg.className="end2-logo";lg.src=prof.logo;lg.alt="";head.appendChild(lg);}
 head.appendChild(div("end2-title",T("endThanks")));
 if(prof.name)head.appendChild(div("end2-at",T("endAt").replace("{n}",prof.name)));
 // Stelle
 var rate=div("end2-rate");screen.appendChild(rate);
 rate.appendChild(div("end2-q",T("endRateQ").replace("{g}",S.lastGame||"")));
 var EW=endWheelTxt();
 var rMsg=div("ew-word"+(S.stars?"":" hint"),S.stars?EW.w[endLevelOf(S.stars)]:EW.hint);
 var follow=div("end2-follow");
 function showFollow(){
  follow.innerHTML="";var href=pubHref(prof.url);if(!href)return;
  var a=document.createElement("a");a.className="pub-link end2-link";a.href=href;a.target="_blank";a.rel="noopener noreferrer";
  a.textContent=String(prof.txt||"").trim()||href.replace(/^https?:\/\/(www\.)?/i,"").replace(/\/$/,"");
  a.addEventListener("click",function(){fbStat("links",{ts:Date.now()});});
  follow.appendChild(a);
 }
 // Barra con la palla: Mah · Ci sta · Bello · Figo! (si salva come 2, 3, 4 o 5 stelle)
 rate.appendChild(rMsg);rate.appendChild(endSlider(S.stars?endLevelOf(S.stars):-1,function(lv){
  rMsg.textContent=EW.w[lv];rMsg.className="ew-word";
  if(!arguments[1])return; // mentre si trascina cambia solo la parola
  var n=EW_STARS[lv];if(!S.stars)logRating(S.lastGame,n);S.stars=n;showFollow();
 }));
 rate.appendChild(follow);
 if(S.stars)showFollow();
 // Recensione Google: sempre visibile, a prescindere dal voto dato al gioco
 var _rvh=rvHref(prof.rv);
 if(_rvh){var rva=document.createElement("a");rva.className="end2-rv";rva.href=_rvh;rva.target="_blank";rva.rel="noopener noreferrer";
  rva.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/></svg>';
  rva.appendChild(document.createTextNode(rvT("btn")));
  rva.addEventListener("click",function(){fbStat("links",{ts:Date.now(),k:"rv"});});
  screen.appendChild(rva);}
 // Proposta del momento e menu (del locale; sul telefono del gestore i suoi)
 var shop=div("end2-shop");screen.appendChild(shop);
 function fill(d){
  if(S.screen!=="end")return;
  shop.innerHTML="";
  var menu=d&&d.menu?d.menu:{drink:[],food:[]};
  var of=d&&d.offer;var ofItem=null;
  if(of&&typeof offerActive==="function"&&!offerActive(of))of=null; // fuori dai giorni o dagli orari scelti
  if(of&&of.name){(menu[of.tab]||[]).forEach(function(it){if(!ofItem&&it&&it.name===of.name)ofItem=it;});}
  if(ofItem){
   var oc=div("end2-offer");shop.appendChild(oc);
   oc.appendChild(div("end2-offer-l",T("offerTitle")));
   var ob=div("end2-offer-b");oc.appendChild(ob);
   ob.appendChild(endPic(ofItem,of.tab,"end2-offer-pic"));
   var ot=div("end2-offer-t");ob.appendChild(ot);
   ot.appendChild(div("end2-offer-n",ofItem.name));
   if(of.note)ot.appendChild(div("end2-offer-note",of.note));
   if(ofItem.price)ot.appendChild(div("end2-offer-p","€ "+ofItem.price));
   oc.appendChild(btn("end2-offer-btn",T("offerWant"),function(){logMenuClick("offerta",ofItem.name);endSheet(ofItem,of.tab,of.note,true);}));
  }
  var tabs=["drink","food"].filter(function(t){return (menu[t]||[]).length>0;});
  if(!tabs.length)return;
  if(tabs.indexOf(S.menuTab)<0)S.menuTab=tabs[0];
  // Menu a schede inclinate, come nella categoria Menu (decisione dell'utente del 14/12/2026; le strisce restano nel codice)
  // dal 17/12/2026 anche le storie dei prodotti di punta (cerchi sopra le schede)
  var ms=div("end2-menu");shop.appendChild(ms);
  var mw=div("mf mf-end");ms.appendChild(mw);
  (function build(){mw.innerHTML="";mw.classList.remove("has-st");mfBuild(mw,menu,{k:"mfe",venue:v,title:false,stories:true,redo:build});})();
  ms.appendChild(div("menu-note",T("menuNote")));
 }
 pubMenuFor(v,function(d){
  // Senza locale (o senza rete) si usa il menu salvato su questo telefono, se c'è
  if(!d)d={menu:typeof MENU!=="undefined"?MENU:{drink:[],food:[]},offer:null};
  fill(d);
 });
 // Pulsanti: restare a giocare è la scelta principale
 var eb=div("pc-nav end2-nav");screen.insertBefore(eb,shop); // sotto la valutazione, sopra il menu
 eb.appendChild(btn("pc-btn end2-back",T("pcPrev"),function(){S.screen="games";render();window.scrollTo(0,0);}));
 eb.appendChild(btn("pc-btn pc-next",T("pcAgain"),function(){
  var g=(typeof curGame==="function")?curGame():null;window.scrollTo(0,0);
  if(g&&typeof gameHasLaunch==="function"&&gameHasLaunch(g)){S.starterIdx=0;S.starterDeck=null;S.qOrder=null;gameLaunch(g);}
  else if(g){S.screen="game";render();}
  else{S.screen="games";render();}
 }));
 document.getElementById("root").appendChild(panel);
}
// ══ Menu a strisce ══ (come il video di riferimento)
// Un gruppo alla volta (drink oppure cibo), strisce attaccate che riempiono la larghezza:
// quella attiva è larga, le altre sottili. Toccando la striscia larga si aprono i dettagli.
// Drink: «Drink» a sinistra, si parte da sinistra e si scorre verso sinistra.
// Finiti i drink, continuando, compaiono i cibi: «Cibo» a destra, si parte da destra e si scorre al contrario (verso destra).
// Finiti i cibi, continuando, si torna ai drink. Giro continuo.
function menuStrips(menu){
 var groups=[];
 ["drink","food"].forEach(function(g){var its=(menu[g]||[]).filter(function(it){return it&&it.name;});if(its.length)groups.push({tab:g,items:its});});
 var box=div("ms");if(!groups.length)return box;
 var ci=0;groups.forEach(function(g){g.cols=g.items.map(function(){return MC_COL[(ci++)%MC_COL.length];});});
 var head=div("ms-head");box.appendChild(head);
 var gD=div("ms-grp l",T("menuDrink"));var gF=div("ms-grp r",T("menuFood"));head.appendChild(gD);head.appendChild(gF);
 var trk=div("ms-track");box.appendChild(trk);
 trk.tabIndex=0;trk.setAttribute("role","listbox");trk.setAttribute("aria-label",T("menuDrink")+" · "+T("menuFood"));
 var G=groups.length,gi=0,q=0,qv=0,raf=0,lastT=0,drag=null,target=null,vel=0,moved=false,strips=[];
 function grp(){return groups[gi];}
 function rev(){return grp().tab==="food";} // il cibo va da destra a sinistra
 function len(){return grp().items.length;}
 function openAt(i){var g=grp(),it=g.items[i];logMenuClick(g.tab,it.name);endSheet(it,g.tab,"",false);}
 function build(fade){
  // Cambio di gruppo: le strisce vecchie sfumano via sopra le nuove (dissolvenza incrociata, niente salti)
  if(fade&&strips.length){var old=div("ms-old");strips.forEach(function(s){old.appendChild(s);});trk.appendChild(old);
   requestAnimationFrame(function(){old.classList.add("out");});setTimeout(function(){old.remove();},380);}
  else trk.innerHTML="";
  strips=[];var g=grp();
  g.items.forEach(function(it,i){
   var s=document.createElement("button");s.type="button";s.className="ms-strip";s.style.setProperty("--mb",g.cols[i][1]);
   s.setAttribute("aria-label",it.name+(it.price?" · € "+it.price:""));
   if(it.photo&&/^data:image\//.test(it.photo)){var im=document.createElement("img");im.src=it.photo;im.alt="";s.appendChild(im);s.classList.add("has-ph");}
   s.addEventListener("click",function(){if(moved)return;if(Math.round(q)===i)openAt(i);else go(i);});
   if(fade)s.classList.add("new");
   trk.appendChild(s);strips.push(s);
  });
  gD.classList.toggle("on",g.tab==="drink");gF.classList.toggle("on",g.tab==="food");
  if(fade)requestAnimationFrame(function(){strips.forEach(function(s){s.classList.remove("new");});});
 }
 function layout(){
  var W=trk.clientWidth||320,n=len(),GAP=1;
  var thin=n>1?Math.max(8,Math.min(W*.2,(W*.4-(n-1)*GAP)/(n-1))):0,wide=W-(n-1)*(thin+GAP);
  // larghezze continue; oltre i bordi (trascinando) si riscalano per riempire sempre tutta la riga
  var sq=rev()?(n-1-q):q;var ws=[],sum=0;
  for(var sl=0;sl<n;sl++){var t=Math.max(0,1-Math.abs(sl-sq));var w=thin+(wide-thin)*t;ws.push([w,t]);sum+=w;}
  var k=n>1?(W-(n-1)*GAP)/sum:W/sum;var x=0;
  for(var sl2=0;sl2<n;sl2++){var i=rev()?(n-1-sl2):sl2;var s=strips[i];var w2=ws[sl2][0]*k;var on=ws[sl2][1]>.5;
   s.style.transform="translate3d("+x.toFixed(2)+"px,0,0)";s.style.width=w2.toFixed(2)+"px";
   if(s._on!==on){s._on=on;s.classList.toggle("on",on);s.setAttribute("aria-selected",on?"true":"false");
    // striscia larga: foto grande nitida al posto della miniatura
    var _it=grp().items[i];if(on&&_it&&_it.ph&&!s._big&&typeof menuPhotoBig==="function"){s._big=1;(function(st){menuPhotoBig(filosVenue(),_it.ph).then(function(d){var im=d&&st.querySelector("img");if(im)im.src=d;});})(s);}}
   x+=w2+GAP;}
 }
 function kick(){if(!raf){lastT=0;raf=requestAnimationFrame(tick);}}
 // Molla smorzata a tempo (uguale a 60 o 120 Hz): parte con la velocità del dito, così non c'è il «fermo e riparto»
 function tick(now){
  raf=0;if(drag){layout();return;}
  if(target===null)return;
  var dt=lastT?Math.min(.034,(now-lastT)/1000):.016;lastT=now;
  var K=210,C=2*Math.sqrt(K)*.92;
  var a=-K*(q-target)-C*qv;qv+=a*dt;q+=qv*dt;
  if(Math.abs(q-target)<.0015&&Math.abs(qv)<.02){q=target;qv=0;target=null;}
  layout();if(target!==null)raf=requestAnimationFrame(tick);
 }
 function go(i){target=i;kick();}
 // Oltre la fine del gruppo si passa all'altro (dal suo primo prodotto); prima dell'inizio, all'ultimo dell'altro.
 // Il nuovo gruppo entra dal bordo con la stessa spinta (q parte appena fuori e la molla lo porta al posto).
 function switchTo(next){gi=((gi+(next?1:-1))%G+G)%G;var n=len();q=next?-.55:n-1+.55;qv=next?Math.abs(qv)*.5+1.2:-(Math.abs(qv)*.5+1.2);build(true);layout();go(next?0:n-1);}
 function settle(k){
  var n=len();
  if(k>n-1){if(G>1)switchTo(true);else go(0);return;}
  if(k<0){if(G>1)switchTo(false);else go(n-1);return;}
  go(k);
 }
 trk.addEventListener("pointerdown",function(e){drag={x:e.clientX,y:e.clientY,q:q,lx:e.clientX,lt:performance.now(),axis:null,dir:rev()?1:-1};vel=0;qv=0;target=null;moved=false;});
 trk.addEventListener("pointermove",function(e){
  if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.axis){if(Math.abs(dx)<6&&Math.abs(dy)<6)return;drag.axis=Math.abs(dx)>Math.abs(dy)?"x":"y";if(drag.axis==="x"){moved=true;try{trk.setPointerCapture(e.pointerId);}catch(x){}}}
  if(drag.axis!=="x")return;
  var W=trk.clientWidth||320;var step=Math.max(40,W*.3);
  var t=performance.now(),dtm=Math.max(4,t-drag.lt);vel=vel*.6+(drag.dir*(e.clientX-drag.lx)/step/dtm)*.4;drag.lx=e.clientX;drag.lt=t;
  var n=len();var raw=drag.q+drag.dir*dx/step;
  // oltre i bordi si va avanti solo un poco (poi, lasciando, si cambia gruppo)
  q=raw<0?raw*.35:raw>n-1?(n-1)+(raw-(n-1))*.35:raw;q=Math.max(-.6,Math.min(n-1+.6,q));drag.raw=raw;
  kick();e.preventDefault();
 });
 function end(){
  if(!drag)return;var was=drag.axis==="x",raw=drag.raw,drag_lt=drag.lt;drag=null;
  if(was){var n=len();
   // se il dito si è fermato prima di lasciare, niente spinta
   if(performance.now()-drag_lt>90)vel=0;
   qv=Math.max(-14,Math.min(14,vel*1000));
   var proj=q+qv*.09;
   if(raw>n-1+.35||proj>n-1+.6)settle(n);else if(raw<-.35||proj<-.6)settle(-1);
   else settle(Math.max(0,Math.min(n-1,Math.round(Math.max(Math.round(q)-1,Math.min(Math.round(q)+1,proj))))));}
  setTimeout(function(){moved=false;},0);
 }
 trk.addEventListener("pointerup",end);trk.addEventListener("pointercancel",end);
 trk.addEventListener("keydown",function(e){
  var fwd=e.key==="ArrowRight"?(rev()?-1:1):e.key==="ArrowLeft"?(rev()?1:-1):0;
  if(fwd){settle(Math.round(q)+fwd);e.preventDefault();}else if(e.key==="Enter"){openAt(Math.round(Math.max(0,Math.min(len()-1,q))));e.preventDefault();}
 });
 try{new ResizeObserver(function(){layout();}).observe(trk);}catch(e){}
 build();setTimeout(layout,0);
 return box;
}
// Foto del prodotto, oppure un'icona pulita (bicchiere o piatto)
// Menu a schede grandi da scorrere di lato: una alla volta, le vicine si vedono inclinate; toccando si apre la scheda con tutto
var MC_COL=[["#F7E394","#E9C94A"],["#F6C3D6","#E991B3"],["#BFE7D9","#7FCBB2"],["#D2BFF4","#A98BE6"],["#EDAD92","#DE8261"],["#C8DBF8","#97B8EE"],["#E5EDA6","#C2CF78"],["#BCE3EC","#7DC3D3"]];
function menuCarousel(items,tab){
 var box=div("mc"),cnt=div("mc-count"),trk=div("mc-track");box.appendChild(cnt);box.appendChild(trk);
 var cards=[];
 items.forEach(function(it,i){
  var col=MC_COL[i%MC_COL.length];
  var c=document.createElement("button");c.type="button";c.className="mc-card";c.style.setProperty("--ma",col[1]);
  var hd=div("mc-tab");hd.appendChild(el("span","mc-dot",""));hd.appendChild(document.createTextNode(tab==="food"?T("menuFood"):T("menuDrink")));c.appendChild(hd);
  c.appendChild(div("mc-name",it.name));
  if(it.desc)c.appendChild(div("mc-desc",it.desc));
  if(it&&typeof it.photo==="string"&&/^data:image\//.test(it.photo))c.appendChild(endPic(it,tab,"mc-pic"));
  var ft=div("mc-ft");ft.appendChild(div("mc-price",it.price?"€ "+it.price:""));ft.appendChild(el("span","mc-more",({it:"Dettagli",en:"Details",es:"Detalles"})[LANG]||"Dettagli"));c.appendChild(ft);
  c.setAttribute("aria-label",it.name+(it.price?" · € "+it.price:""));
  c.onclick=function(){logMenuClick(tab,it.name);endSheet(it,tab,"",false);};
  trk.appendChild(c);cards.push(c);
 });
 var cur=-1;
 function tilt(){
  var r=trk.getBoundingClientRect(),mid=r.left+r.width/2,best=0,bd=1e9;
  cards.forEach(function(c,i){var cr=c.getBoundingClientRect(),cc=cr.left+cr.width/2,d=(cc-mid)/cr.width;
   var a=Math.max(-1,Math.min(1,d));c.style.transform="rotate("+(a*3).toFixed(2)+"deg) scale("+(1-Math.abs(a)*.06).toFixed(3)+")";c.style.opacity=String(1-Math.abs(a)*.25);
   if(Math.abs(d)<bd){bd=Math.abs(d);best=i;}});
  if(best!==cur){cur=best;cnt.textContent=(best+1)+" / "+cards.length;}
 }
 var raf=0;trk.addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;tilt();});},{passive:true});
 setTimeout(tilt,30);
 return box;
}
function endPic(it,tab,cls){
 var w=div(cls);
 if(it&&typeof it.photo==="string"&&/^data:image\//.test(it.photo)){var im=document.createElement("img");im.src=it.photo;im.alt="";w.appendChild(im);}
 else{w.classList.add("ico");w.innerHTML=tab==="food"
  ?'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="3.2"/><path d="M3 4v5a2 2 0 0 0 2 2v9M5 4v4M21 4c-1.5 1-2 3-2 5v2h2v9"/></svg>'
  :'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l-1.2 7.5A4.8 4.8 0 0 1 12 14.5a4.8 4.8 0 0 1-4.8-4l-1.2-7.5z"/><path d="M6.7 7.5h10.6M12 14.5V21M8.5 21h7"/></svg>';}
 return w;
}
var ALLERG_TR={"Glutine":["Gluten","Gluten"],"Latte":["Milk","Leche"],"Uova":["Eggs","Huevos"],"Arachidi":["Peanuts","Cacahuetes"],"Frutta a guscio":["Tree nuts","Frutos de cáscara"],"Soia":["Soy","Soja"],"Pesce":["Fish","Pescado"],"Molluschi":["Molluscs","Moluscos"],"Sedano":["Celery","Apio"],"Senape":["Mustard","Mostaza"],"Sesamo":["Sesame","Sésamo"],"Lupini":["Lupin","Altramuces"],"Anidride solforosa":["Sulphites","Sulfitos"]};
function allergName(a){var t=ALLERG_TR[a];if(!t||LANG==="it")return a;return LANG==="en"?t[0]:t[1];}
// Scheda grande da mostrare al cameriere
function endSheet(it,tab,note,isOffer){
 var old=document.getElementById("end2-sheet");if(old)old.remove();
 var ov=div("end2-sheet");ov.id="end2-sheet";
 var card=div("end2-sheet-c");ov.appendChild(card);
 card.appendChild(div("end2-sheet-l",isOffer?T("offerTitle"):T("showWaiterTitle")));
 if(it.photo&&/^data:image\//.test(it.photo)){var im=document.createElement("img");im.className="end2-sheet-img";im.src=it.photo;im.alt="";card.appendChild(im);}
 card.appendChild(div("end2-sheet-n",it.name));
 if(it.desc)card.appendChild(div("end2-sheet-d",it.desc));
 if(note)card.appendChild(div("end2-offer-note",note));
 if(it.price)card.appendChild(div("end2-sheet-p","€ "+it.price));
 if(it.allergeni&&it.allergeni.length)card.appendChild(div("end2-sheet-a",T("allergLabel")+": "+it.allergeni.map(allergName).join(", ")));
 if(isOffer){var code=String(1000+Math.floor(Math.random()*9000));card.appendChild(div("end2-sheet-code",T("offerCode").replace("{c}",code)));}
 card.appendChild(div("end2-sheet-w",T("showWaiter")));
 card.appendChild(btn("ebtn",T("closeBtn"),function(){ov.remove();}));
 ov.onclick=function(e){if(e.target===ov)ov.remove();};
 document.body.appendChild(ov);
}

function startQuizWithLevel(level){
 S.quizLevel=level;
 S.quizIdx=0;S.quizRevealed=false;S.quizScore=0;S.quizCountedIdx=-1;
 if(!S.quizPlayers||!S.quizPlayers.length)S.quizPlayers=[(typeof FILOS_NAME!=="undefined"&&FILOS_NAME)||(T("qvPlayer")+"1")];
 S.quizScores={};S.quizPlayers.forEach(function(p){S.quizScores[p]=0;});S.quizPick={};
 var allQ=quizDataFor(S.quizGame).questions;
 // Tre livelli: primo terzo facile, secondo medio, ultimo difficile. Si pescano prima le domande mai uscite
 var picks=freshPick("q_"+S.quizGame+"_"+level,quizLevelIdx(allQ.length,level),10);
 S.quizPickIdx=picks.slice();S.quizMain=picks.length;S.quizTb=null;
 S.quizQuestions=picks.map(function(i){return allQ[i];});
 S.quizOpts=null;S.quizQIdx=null;S.quizChoice={};S.quizTurn=0;
 if(S.quizGame===LINGUA_QUIZ_ID){
  // Che lingua è: 4 lingue tra cui scegliere (numeri dell'elenco lingue, così si traducono cambiando lingua)
  S.quizQIdx=picks.slice();
  S.quizOpts=picks.map(function(qi){return lgOpts(qi);});
 }
 if(S.quizGame===FLAG_QUIZ){
  // Bandiere: 4 paesi tra cui scegliere, quello giusto più 3 bandiere che le somigliano.
  // Si ricordano per numero, così cambiando lingua i nomi si traducono
  S.quizQIdx=picks.slice();
  S.quizOpts=picks.map(function(qi){return flagOpts(qi);});
 }
 S.screen="quiz";render();
}
var FLAG_QUIZ="CHE BANDIERA \u00c8?";
var LINGUA_QUIZ_ID="CHE LINGUA \u00c8?";
// Quiz con 4 risposte tra cui scegliere (bandiere, lingue)
function quizIsOpts(g){return g===FLAG_QUIZ||g===LINGUA_QUIZ_ID;}
var RL_TB_LOCAL=3;
function quizLevelIdx(n,level){var t=Math.floor(n/3);var a=level==="facile"?0:level==="media"?t:2*t,b=level==="facile"?t:level==="media"?2*t:n;var o=[];for(var i=a;i<b;i++)o.push(i);return o;}
// Chi gioca la domanda attuale: tutti, oppure solo chi è a pari punti durante lo spareggio
function quizPlaying(){var b=S.quizTb;if(b&&S.quizIdx>=b.f)return b.p.slice();return (S.quizPlayers||[]).slice();}
// Spareggio al tavolo: 3 domande più difficili, solo per chi è a pari punti in testa
function quizStartTb(top){
 var allQ=quizDataFor(S.quizGame).questions;
 var add=freshPick("q_"+S.quizGame+"_difficile",quizLevelIdx(allQ.length,"difficile"),3,S.quizPickIdx||[]);
 if(!add.length)return false;
 S.quizTb={f:S.quizQuestions.length,p:top.slice()};
 add.forEach(function(i){S.quizPickIdx.push(i);S.quizQuestions.push(allQ[i]);if(S.quizQIdx){S.quizQIdx.push(i);S.quizOpts.push(S.quizGame===LINGUA_QUIZ_ID?lgOpts(i):flagOpts(i));}});
 S.quizRevealed=false;S.quizChoice={};S.quizTurn=0;S.quizPick={};
 return true;
}
function quizTbTop(){
 var pl=S.quizPlayers||[];if(pl.length<2)return [];
 var group=S.quizTb?S.quizTb.p:pl;
 var best=Math.max.apply(null,group.map(function(p){return S.quizScores[p]||0;}));
 return group.filter(function(p){return (S.quizScores[p]||0)===best;});
}
// Bandiere con la scelta: si risponde a turno (le scelte degli altri restano nascoste), poi l'app mostra chi ha indovinato e conta i punti
function quizFlagBody(body,q){
 var all=quizDataFor(S.quizGame).questions;
 var qi=S.quizQIdx[S.quizIdx],opts=S.quizOpts[S.quizIdx]||[];
 var pl=quizPlaying();
 if(!S.quizChoice)S.quizChoice={};
 var isLg=S.quizGame===LINGUA_QUIZ_ID;
 var name=function(i){return isLg?lgLangName(i):(all[i]?String(all[i].a):"");};
 // Risposta giusta: per le bandiere il paese stesso, per le lingue la lingua della frase
 var key=isLg?lgAnswer(qi):qi;
 if(!S.quizRevealed){
  var who=pl[S.quizTurn]||pl[0];
  if(pl.length>1){
   body.appendChild(div("quiz-turn",T("quizFlagTurn").replace("{n}",who)));
   var done=pl.slice(0,S.quizTurn);
   if(done.length)body.appendChild(div("quiz-turn-sub",T("quizFlagDone").replace("{n}",done.join(", "))));
  }
  var box=div("pdr-opts quiz-flag-opts");
  opts.forEach(function(i){
   box.appendChild(btn("pdr-opt fgr-opt",name(i),function(){
    if(S.quizRevealed)return;
    S.quizChoice[who]=i;
    S.quizTurn++;
    if(S.quizTurn>=pl.length){
     S.quizRevealed=true;
     // Punti contati una volta sola per bandiera
     if(S.quizCountedIdx!==S.quizIdx){S.quizCountedIdx=S.quizIdx;pl.forEach(function(p){if(S.quizChoice[p]===key)S.quizScores[p]=(S.quizScores[p]||0)+1;});}
    }
    renderQuiz();
   }));
  });
  body.appendChild(box);
  return;
 }
 var ans=div("quiz-answer correct");ans.textContent=name(key);body.appendChild(ans);
 if(isLg)body.appendChild(lgSolutionEl(qi));
 else if(all[qi]&&all[qi].extra)body.appendChild(div("quiz-answer-sub",all[qi].extra));
 var list=div("agr-list quiz-flag-res");
 pl.forEach(function(p){
  var c=S.quizChoice[p],ok=c===key;
  // Che lingua è: giusta in verde, sbagliata in rosso
  var r=div("agr-row"+(isLg?(ok?" lg-ok":" lg-bad"):(ok?" win":"")));
  r.appendChild(div("agr-row-n",pl.length>1?p:(ok?T("quizFlagRight"):T("quizFlagWrong"))));
  r.appendChild(div("agr-row-v",(c!==undefined?name(c):"")+(ok?"  ✓":"  ✗")));
  list.appendChild(r);
 });
 body.appendChild(list);
 var nav=div("quiz-nav");body.appendChild(nav);
 var last=S.quizIdx+1>=S.quizQuestions.length;
 var nb=btn("ebtn",last?T("ui_risultati_finali"):T("qvNextQuestion"),function(){
  S.quizChoice={};S.quizTurn=0;S.quizIdx++;S.quizRevealed=false;render();
 });
 nb.style.cssText="flex:1;";
 nav.appendChild(nb);
}

function renderQuizLevel(){
 clr();
 var cat=getCatById(S.cat);
 var wrap=div("quiz-level-wrap");
 var gameName=(curGame()||{}).name||S.quizGame;
 var title=div("quiz-level-title",gameName);wrap.appendChild(title);
 // Prima i giocatori (ognuno ha il suo punteggio), poi «Inizia» e il livello
 if(S.quizStep!==2){
  addBackArrow(goBackToGames);
  var ed=namesEditor({min:1,max:10,get:function(){return S.quizPlayers;},set:function(v){S.quizPlayers=v;S.quizNumPlayers=v.length;}});
  wrap.appendChild(ed.el);
  wrap.appendChild(nmStart(T("ui_inizia"),function(){S.quizPlayers=ed.names();S.quizNumPlayers=S.quizPlayers.length;S.quizStep=2;renderQuizLevel();window.scrollTo(0,0);}));
  document.getElementById("root").appendChild(wrap);
  return;
 }
 addBackArrow(function(){S.quizStep=1;renderQuizLevel();});
 if(!S.quizPlayers||!S.quizPlayers.length)S.quizPlayers=[(typeof FILOS_NAME!=="undefined"&&FILOS_NAME)||(T("qvPlayer")+"1")];
 var step=div("nm-step");wrap.appendChild(step);
 step.appendChild(div("rlabel nm-step-l",T("quizChooseLevel")));
 var grid=div("quiz-level-grid");step.appendChild(grid);

 var levels=[
 {id:"facile",stars:"",name:T("ui_facile"),desc:T("ui_domande_accessibili_per_tutti"),cls:"ql-facile"},
 {id:"media",stars:"",name:T("ui_media"),desc:T("ui_qualche_sfida_in_piu"),cls:"ql-media"},
 {id:"difficile",stars:"",name:T("ui_difficile"),desc:T("ui_solo_per_esperti"),cls:"ql-difficile"}
 ];

 for(var i=0;i<levels.length;i++){
 (function(lv){
 var card=div("quiz-level-card "+lv.cls);
 card.appendChild(el("span","ql-stars",lv.stars));
 card.appendChild(el("span","ql-name",lv.name));
 card.appendChild(el("span","ql-desc",lv.desc));
 card.onclick=function(){startQuizWithLevel(lv.id);};
 grid.appendChild(card);
 })(levels[i]);
 }
 document.getElementById("root").appendChild(wrap);
}

function renderQuiz(){
 clr();
 addBackArrow(goBackToGames);
 var qdata=quizDataFor(S.quizGame);var total=S.quizQuestions.length;
 if(S.quizIdx>=total){
 var wrap=div("quiz-wrap");var sc=div("quiz-score");wrap.appendChild(sc);
 // Pareggio in testa: niente fine, si fa lo spareggio
 var tbTop=quizTbTop();
 if(tbTop.length>1){
  sc.appendChild(div("quiz-score-title",T("rlTbTitle")));
  sc.appendChild(div("quiz-score-sub",T("rlTbSub").replace("{n}",rlNames(tbTop,null))));
  var tbB=div("endbtns");sc.appendChild(tbB);
  tbB.appendChild(btn("ebtn",T("rlTbGo"),function(){if(quizStartTb(tbTop))render();}));
  document.getElementById("root").appendChild(wrap);return;
 }
 
 sc.appendChild(div("quiz-score-title",T("ui_quiz_terminato")));
 var pl=S.quizPlayers||[];
 if(pl.length<=1){
  var my=pl.length?(S.quizScores[pl[0]]||0):S.quizScore;
  sc.appendChild(div("quiz-score-num",my+"/"+total));
  sc.appendChild(div("quiz-score-sub",T("ui_domande_corrette_su")+total));
  var pct=my/total;
  var msg=pct>=0.9?T("ui_fenomenale"):pct>=0.7?T("ui_ottimo"):pct>=0.5?T("ui_non_male"):T("ui_riprova");
  var msgEl=div("quiz-score-msg",msg);msgEl.style.color=pct>=0.7?"var(--orange)":"var(--muted)";sc.appendChild(msgEl);
 } else {
  var best=Math.max.apply(null,pl.map(function(p){return S.quizScores[p]||0;}));
  var winners=pl.filter(function(p){return (S.quizScores[p]||0)===best;});
  sc.appendChild(div("quiz-score-msg",winners.length>1?T("qvTie")+" "+winners.join(", "):winTxt(winners[0])));
  if(S.quizTb)sc.appendChild(div("quiz-score-sub",T("rlWonTb")));
  var lb=div("quiz-board");sc.appendChild(lb);
  pl.slice().sort(function(a,b){return (S.quizScores[b]||0)-(S.quizScores[a]||0);}).forEach(function(p,i){
   var r=div("quiz-board-row"+((S.quizScores[p]||0)===best&&best>0?" win":""));
   r.appendChild(el("span","quiz-board-pos",String(i+1)));
   r.appendChild(el("span","quiz-board-name",p));
   r.appendChild(el("span","quiz-board-pts",S.quizTb?(S.quizScores[p]||0)+" pt":(S.quizScores[p]||0)+" / "+total));
   lb.appendChild(r);
  });
 }
 var btns=div("endbtns");sc.appendChild(btns);
 btns.appendChild(btn("ebtn",T("qvPlayAgain"),function(){startQuizWithLevel(S.quizLevel);}));
 btns.appendChild(btn("ebtn out",T("changeLevel"),function(){S.screen="quizlevel";render();}));
 btns.appendChild(btn("ebtn out",T("pcEnd"),endNow()));
 document.getElementById("root").appendChild(wrap);return;
 }
 if(S.quizOpts&&S.quizQIdx&&quizIsOpts(S.quizGame)){var _all=quizDataFor(S.quizGame).questions;S.quizQuestions=S.quizQIdx.map(function(i){return _all[i];});}
 var q=S.quizQuestions[S.quizIdx];
 var wrap=div("quiz-wrap");
 var hdr=div("quiz-header");wrap.appendChild(hdr);
 var _inTb=S.quizTb&&S.quizIdx>=S.quizTb.f;var _main=S.quizMain||total;
 hdr.appendChild(div("quiz-title",(curGame()||{}).name||S.quizGame));hdr.appendChild(div("quiz-counter",_inTb?T("rlTbRound").replace("{n}",S.quizIdx-S.quizTb.f+1).replace("{t}",RL_TB_LOCAL):T("quizQuestion")+(S.quizIdx+1)+" / "+_main));
 var prog=div("quiz-progress");wrap.appendChild(prog);
 var bar=div("quiz-progress-bar");bar.style.width=(_inTb?Math.round(((S.quizIdx-S.quizTb.f)/RL_TB_LOCAL)*100):Math.round((S.quizIdx/_main)*100))+"%";prog.appendChild(bar);
 if(_inTb){var _tbn=div("rl-tb",T("rlTbBetween").replace("{n}",rlNames(S.quizTb.p,null)));var _tbw=div("");_tbw.style.textAlign="center";_tbw.appendChild(_tbn);wrap.appendChild(_tbw);}
 var sb=div("qv-scores");wrap.appendChild(sb);
 var _pl=S.quizPlayers||[];var _mx=Math.max.apply(null,_pl.map(function(p){return S.quizScores[p]||0;}).concat([0]));
 _pl.forEach(function(p){var c=div("qv-score-chip"+((S.quizScores[p]||0)===_mx&&_mx>0?" leader":""));c.textContent=p+": "+(S.quizScores[p]||0);sb.appendChild(c);});
 var card=div("quiz-card");wrap.appendChild(card);
 var chdr=div("quiz-card-hdr");chdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:qdata.bg;card.appendChild(chdr);
 // Bandiere: sfondo bianco, così i colori delle bandiere si vedono bene
 if(S.quizGame==="CHE BANDIERA \u00c8?"){chdr.style.background="#fff";chdr.classList.add("light");}
 var qnav=div("dhdr-top");chdr.appendChild(qnav);
 qnav.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 qnav.appendChild(btn("card-nav-btn",T("exitBtn"),goHome));
 var qqEl=document.createElement("div");qqEl.className="quiz-q";
 if(S.quizGame===LINGUA_QUIZ_ID&&S.quizQIdx)qqEl=lgPhraseEl(S.quizQIdx[S.quizIdx],"quiz-q lg-phrase");
 else if(q.q.indexOf("<img")>=0||q.q.indexOf("data:image")>=0||q.q.indexOf("flagcdn")>=0){qqEl.innerHTML=q.q;}else{qqEl.textContent=q.q;}
 chdr.appendChild(qqEl);chdr.appendChild(div("quiz-hint",qdata.hint));
 var body=div("quiz-body");card.appendChild(body);
 if(S.quizOpts&&S.quizQIdx&&quizIsOpts(S.quizGame)){quizFlagBody(body,q);document.getElementById("root").appendChild(wrap);return;}
 if(!S.quizRevealed){
 body.appendChild(btn("quiz-reveal-btn",T("quizReveal"),function(){S.quizRevealed=true;renderQuiz();}));
 } else {
 var ans=div("quiz-answer correct");ans.textContent=q.a;body.appendChild(ans);
 if(q.extra){body.appendChild(div("quiz-answer-sub",q.extra));}
 var pl=quizPlaying();
 body.appendChild(div("quiz-who",pl.length>1?T("ui_chi_ha_indovinato"):T("ui_hai_indovinato")));
 var picks=div("quiz-picks");body.appendChild(picks);
 if(!S.quizPick)S.quizPick={};
 pl.forEach(function(p){
  var b=btn("quiz-pick"+(S.quizPick[p]?" on":""),p,function(){S.quizPick[p]=!S.quizPick[p];b.className="quiz-pick"+(S.quizPick[p]?" on":"");});
  picks.appendChild(b);
 });
 var nav=div("quiz-nav");body.appendChild(nav);
 var last=S.quizIdx+1>=total;
 var nb=btn("ebtn",last?T("ui_risultati_finali"):T("qvNextQuestion"),function(){
  if(S.quizCountedIdx!==S.quizIdx){S.quizCountedIdx=S.quizIdx;pl.forEach(function(p){if(S.quizPick[p]){S.quizScores[p]=(S.quizScores[p]||0)+1;}});}
  S.quizPick={};S.quizIdx++;S.quizRevealed=false;render();
 });
 nb.style.cssText="flex:1;";
 nav.appendChild(nb);
 }
 document.getElementById("root").appendChild(wrap);
}

// Fine di una partita: si va alla schermata con valutazione e menu del locale (in tutti i giochi)
function endNow(pre){return function(){try{if(pre)pre();}catch(e){}var g=(typeof curGame==="function")?curGame():null;endGame((g&&g.name)||S.lastGame||"");};}
// Scheda dei giochi a frasi e a domande (come da bozza):
// in alto, nella parte colorata: freccia, «Regole», titolo, «FRASE 4/10» e barra; sotto, nel bianco: la frase e «Indietro» / «Prossima».
function playCard(o){
 var cat=getCatById(S.cat);
 var wrap=div("starter-wrap pc-wrap");
 var card=div("starter-card pc-card");wrap.appendChild(card);
 var hdr=div("starter-card-hdr pc-hdr");hdr.style.background=(CAT_PASTEL&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:(cat?cat.bg:"#FFE89A");card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 top.appendChild(btn("card-nav-btn back",T("backToGames"),goBackToGames));
 hdr.appendChild(div("starter-title pc-title",o.title));
 hdr.appendChild(div("pc-count",o.counter));
 var tr=div("pc-track");var bar=div("pc-bar");bar.style.width=Math.max(0,Math.min(100,Math.round(o.progress*100)))+"%";tr.appendChild(bar);hdr.appendChild(tr);
 var body=div("starter-body pc-body");card.appendChild(body);
 var box=div("starter-phrase-box pc-box");body.appendChild(box);
 if(o.label)box.appendChild(div("q-round",o.label));
 box.appendChild(div("starter-phrase",o.text));
 var nav=div("pc-nav");body.appendChild(nav);
 var pv=btn("pc-btn pc-prev",T("pcPrev"),o.onPrev);if(o.prevDisabled)pv.disabled=true;nav.appendChild(pv);
 nav.appendChild(btn("pc-btn pc-next",o.nextLabel,o.onNext));
 return wrap;
}
// Domande una alla volta (36 domande, vulnerabilità, 3 livelli…): stessa scheda della partita a frasi
function renderQplay(){
 clr();
 addBackArrow(goBackToGames);
 var g=curGame();
 if(!g||!g.questions){goBackToGames();return;}
 var flat=[];g.questions.forEach(function(rd){(rd.items||[]).forEach(function(it){flat.push({label:rd.label,text:it});});});
 var qKey=(g._it||g.name);
 if(S.qCardKey!==qKey){S.qCardKey=qKey;S.qCardIdx=0;S.qOrder=null;}
 if(g.qShuffle){
  if(!S.qOrder||S.qOrder.length!==flat.length){var o=flat.map(function(_,i){return i;});for(var i=o.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=o[i];o[i]=o[j];o[j]=t;}S.qOrder=o;}
  flat=S.qOrder.map(function(i){return flat[i];});
 }
 // Giochi a domande precise: si fanno sempre tutte le domande (il limite di 10 vale solo per i mazzi di frasi pescate a caso)
 var total=flat.length;
 if(S.qCardIdx<0)S.qCardIdx=0;
 if(S.qCardIdx>=total)S.qCardIdx=total-1;
 var cur=flat[S.qCardIdx];var last=S.qCardIdx>=total-1;
 var wrap=playCard({title:g.name,counter:T("qDomanda")+" "+(S.qCardIdx+1)+"/"+total,progress:(S.qCardIdx+1)/total,label:cur.label,text:cur.text,
  prevDisabled:S.qCardIdx===0,onPrev:function(){if(S.qCardIdx>0){S.qCardIdx--;renderQplay();window.scrollTo(0,0);}},
  nextLabel:last?T("pcEnd"):T("pcNext"),onNext:function(){if(last){endGame(g.name);return;}S.qCardIdx++;renderQplay();window.scrollTo(0,0);}});
 document.getElementById("root").appendChild(wrap);
}
function renderStarter(){
 clr();
 addBackArrow(goBackToGames);
 var gameName=S.starterGame;var allPhrases=spDeck(gameName,S.starterGameIt)||[];
 // Shuffle and pick random phrases each session (10 for IL SUSSURRO, 25 for others)
 // Mescola una volta sola per partita (prima si rimescolava a ogni frase e alcune si ripetevano)
 var _dk=gameName+"|"+LANG;
 if(!S.starterDeck||S.starterDeck.key!==_dk||S.starterIdx===0||S.starterDeck.src!==allPhrases.length){
  // Prima le frasi mai uscite su questo telefono
  var _sk="sp_"+(S.starterGameIt||gameName);var _ord=freshOrder(_sk,allPhrases.length);
  var sh=_ord.map(function(i){return allPhrases[i];});
  S.starterDeck={key:_dk,list:sh,src:allPhrases.length,ord:_ord,sk:_sk};
 }
 var shuffled=S.starterDeck.list;
 var maxPhrases=10; // massimo 10 frasi per partita, in tutti i giochi
 var phrases=shuffled.slice(0,Math.min(maxPhrases,shuffled.length));var total=phrases.length;
 if(S.starterIdx>=total){endGame(gameName);return;}
 var phrase=phrases[S.starterIdx];var cat=getCatById(S.cat);
 if(S.starterDeck&&S.starterDeck.ord)freshMark(S.starterDeck.sk,S.starterDeck.ord[S.starterIdx]);
 var last=S.starterIdx>=total-1;
 var wrap=playCard({title:gameName,counter:T("ui_frase").trim()+" "+(S.starterIdx+1)+"/"+total,progress:(S.starterIdx+1)/total,text:phrase,
  prevDisabled:S.starterIdx===0,onPrev:function(){if(S.starterIdx>0){S.starterIdx--;renderStarter();window.scrollTo(0,0);}},
  nextLabel:last?T("pcEnd"):T("pcNext"),onNext:function(){S.starterIdx++;renderStarter();window.scrollTo(0,0);}});
 document.getElementById("root").appendChild(wrap);
}

// ══ Area privata → Menù (nuova grafica del 15/12/2026) ══
// In alto la Proposta del momento, poi «Prepara il menu» (PDF, foto, svuota) con una frase che spiega ognuno,
// poi i prodotti come schede separate: toccandone uno si apre la sua pagina di modifica a blocchi.
var MED_TX={
 it:{offT:"Proposta del momento",offHint:"I clienti la vedono in evidenza a fine partita: toccando «La voglio» ricevono un codice da mostrare al cameriere.",offChange:"Cambia",offDone:"Fatto",offPick:"Prodotto",offNote:"Frase per chi gioca (facoltativa)",offNotePH:"Es. Il secondo a metà prezzo",offWhen:"Quando si vede",offAlways:"Sempre",offHours:"In certi giorni e orari",offFrom:"Dalle",offTo:"alle",offAllDays:"tutti i giorni",offCount0:"Non ancora richiesta negli ultimi 7 giorni",offCount1:"Richiesta 1 volta negli ultimi 7 giorni",offCountN:"Richiesta {n} volte negli ultimi 7 giorni",offIsOff:"Spenta: a fine partita non compare",offNotNow:"Adesso è fuori orario: a fine partita non compare",offNoProd:"Aggiungi prima almeno un prodotto al menu.",offToggle:"Mostra la proposta a fine partita",
  days:["L","M","M","G","V","S","D"],daysS:["lun","mar","mer","gio","ven","sab","dom"],daysL:["lunedì","martedì","mercoledì","giovedì","venerdì","sabato","domenica"],
  prepT:"Prepara il menu",pdfT:"Importa il menu da un PDF",pdfD:"Leggo nomi, prezzi e descrizioni e creo i prodotti. Le foto le aggiungi dopo.",fotoT:"Aggiungi le foto a tutti i prodotti",fotoD:"Scegli più foto o uno ZIP: le abbino ai prodotti dal nome del file e le ritaglio da solo.",wipeT:"Svuota il menu",wipeD:"Cancella tutti i prodotti con le loro foto e storie, per caricare un menu nuovo. Non si può annullare.",
  prodT:"I tuoi prodotti",add:"+ Aggiungi",noPhoto:"senza foto",st1:"1 storia",stN:"{n} storie",empty:"Ancora nessun prodotto: aggiungine uno o importa il menu da un PDF.",back:"Prodotti",done:"Fatto",addPhoto:"Aggiungi una foto",chPhoto:"Cambia foto",rmPhoto:"Togli foto",photoWait:"Preparo la foto…",namePrice:"Nome e prezzo",name:"Nome",price:"Prezzo (€)",type:"Tipo",desc:"Descrizione",descPH:"Ingredienti o una breve frase",alg:"Allergeni",algNone:"Nessuno",del:"Elimina prodotto",noType:"Senza tipo",max:"Massimo {n} prodotti per gruppo"},
 en:{offT:"Today's pick",offHint:"Customers see it highlighted at the end of the game: tapping “I want it” gives them a code to show the waiter.",offChange:"Change",offDone:"Done",offPick:"Item",offNote:"Line for players (optional)",offNotePH:"E.g. Second one half price",offWhen:"When it shows",offAlways:"Always",offHours:"On certain days and times",offFrom:"From",offTo:"to",offAllDays:"every day",offCount0:"Not requested in the last 7 days",offCount1:"Requested once in the last 7 days",offCountN:"Requested {n} times in the last 7 days",offIsOff:"Off: it doesn't show at the end of the game",offNotNow:"Outside its hours right now: it doesn't show at the end of the game",offNoProd:"Add at least one item to the menu first.",offToggle:"Show the pick at the end of the game",
  days:["M","T","W","T","F","S","S"],daysS:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],daysL:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
  prepT:"Prepare the menu",pdfT:"Import the menu from a PDF",pdfD:"I read names, prices and descriptions and create the items. You add the photos afterwards.",fotoT:"Add photos to all items",fotoD:"Choose several photos or a ZIP: I match them to the items by file name and crop them automatically.",wipeT:"Empty the menu",wipeD:"Deletes all items with their photos and stories, to upload a new menu. This can't be undone.",
  prodT:"Your items",add:"+ Add",noPhoto:"no photo",st1:"1 story",stN:"{n} stories",empty:"No items yet: add one or import the menu from a PDF.",back:"Items",done:"Done",addPhoto:"Add a photo",chPhoto:"Change photo",rmPhoto:"Remove photo",photoWait:"Preparing the photo…",namePrice:"Name and price",name:"Name",price:"Price (€)",type:"Type",desc:"Description",descPH:"Ingredients or a short line",alg:"Allergens",algNone:"None",del:"Delete item",noType:"No type",max:"Maximum {n} items per group"},
 es:{offT:"Propuesta del momento",offHint:"Los clientes la ven destacada al final de la partida: al tocar «La quiero» reciben un código para enseñar al camarero.",offChange:"Cambiar",offDone:"Hecho",offPick:"Producto",offNote:"Frase para quien juega (opcional)",offNotePH:"Ej. El segundo a mitad de precio",offWhen:"Cuándo se ve",offAlways:"Siempre",offHours:"Ciertos días y horas",offFrom:"De",offTo:"a",offAllDays:"todos los días",offCount0:"Aún no pedida en los últimos 7 días",offCount1:"Pedida 1 vez en los últimos 7 días",offCountN:"Pedida {n} veces en los últimos 7 días",offIsOff:"Apagada: no aparece al final de la partida",offNotNow:"Ahora está fuera de horario: no aparece al final de la partida",offNoProd:"Añade primero al menos un producto a la carta.",offToggle:"Mostrar la propuesta al final de la partida",
  days:["L","M","X","J","V","S","D"],daysS:["lun","mar","mié","jue","vie","sáb","dom"],daysL:["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],
  prepT:"Prepara la carta",pdfT:"Importar la carta desde un PDF",pdfD:"Leo nombres, precios y descripciones y creo los productos. Las fotos las añades después.",fotoT:"Añadir fotos a todos los productos",fotoD:"Elige varias fotos o un ZIP: las asocio a los productos por el nombre del archivo y las recorto solo.",wipeT:"Vaciar la carta",wipeD:"Borra todos los productos con sus fotos e historias, para subir una carta nueva. No se puede deshacer.",
  prodT:"Tus productos",add:"+ Añadir",noPhoto:"sin foto",st1:"1 historia",stN:"{n} historias",empty:"Aún no hay productos: añade uno o importa la carta desde un PDF.",back:"Productos",done:"Hecho",addPhoto:"Añadir una foto",chPhoto:"Cambiar foto",rmPhoto:"Quitar foto",photoWait:"Preparando la foto…",namePrice:"Nombre y precio",name:"Nombre",price:"Precio (€)",type:"Tipo",desc:"Descripción",descPH:"Ingredientes o una frase corta",alg:"Alérgenos",algNone:"Ninguno",del:"Eliminar producto",noType:"Sin tipo",max:"Máximo {n} productos por grupo"}
};
function medT(k,v){var s=(MED_TX[LANG]||MED_TX.it)[k];if(s===undefined)s=MED_TX.it[k];if(typeof s==="string"&&v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s;}
function medAlgName(a){return (typeof ALLERG_TR!=="undefined"&&ALLERG_TR[a]&&LANG!=="it")?ALLERG_TR[a][LANG==="es"?1:0]:a;}

// Proposta del momento: è attiva adesso? (h = solo in certi giorni e orari; d = giorni 1-7 da lunedì; f/t = "HH:MM")
function offerActive(of,now){
 if(!of||!of.on||!of.name)return false;
 if(!of.h)return true;
 now=now||new Date();
 var d=/^[1-7]{1,7}$/.test(of.d||"")?of.d:"1234567";
 var tm=function(s){var m=/^(\d\d):(\d\d)$/.exec(s||"");return m?(+m[1])*60+(+m[2]):null;};
 var f=tm(of.f),t=tm(of.t);
 var day=now.getDay()||7,yday=day===1?7:day-1,m=now.getHours()*60+now.getMinutes();
 var dok=function(x){return d.indexOf(String(x))>=0;};
 if(f===null||t===null||f===t)return dok(day);
 if(f<t)return dok(day)&&m>=f&&m<t;
 return (dok(day)&&m>=f)||(dok(yday)&&m<t); // fascia che passa la mezzanotte
}
function offerWhenText(of){
 if(!of.h)return "";
 var d=/^[1-7]{1,7}$/.test(of.d||"")?of.d:"1234567",L=medT("daysS");
 // giorni di fila scritti come intervallo: «lun–ven», «lun–mer, sab»
 var n=d.split("").map(Number).sort(),parts=[],i=0;
 while(i<n.length){var j=i;while(j+1<n.length&&n[j+1]===n[j]+1)j++;parts.push(j-i>=2?L[n[i]-1]+"–"+L[n[j]-1]:n.slice(i,j+1).map(function(x){return L[x-1];}).join(", "));i=j+1;}
 var days=d.length===7?medT("offAllDays"):parts.join(", ");
 return days+(of.f&&of.t&&of.f!==of.t?" · "+of.f+"–"+of.t:"");
}
// Quante volte è stata chiesta negli ultimi 7 giorni (statistiche dei clienti del locale)
function offerWeekCount(name,cb){
 var v=(typeof filosVenue==="function")?filosVenue():"";
 if(!v||typeof fbDB==="undefined"||!fbDB||!fbGet||!fbRef){cb(null);return;}
 var since=Date.now()-7*864e5;
 fbGet(fbRef(fbDB,"filos_stats/"+v+"/menu")).then(function(s){var o=s&&s.val?s.val():null,n=0;
  if(o)for(var k in o){var x=o[k];if(x&&x.tab==="offerta"&&x.item===name&&x.ts>=since)n++;}cb(n);}).catch(function(){cb(null);});
}

function renderOfferAdmin(page){
 var sec=div("med-sec med-top");page.appendChild(sec);
 sec.appendChild(div("med-h",medT("offT")));
 var of=offerLocal()||{on:false,tab:"drink",name:"",note:""};
 var all=[];["drink","food"].forEach(function(t){(MENU[t]||[]).forEach(function(it){if(it&&String(it.name||"").trim())all.push({tab:t,name:String(it.name),it:it});});});
 var card=div("med-card med-off");sec.appendChild(card);
 if(!all.length){card.appendChild(div("med-d",medT("offNoProd")));return;}
 var found=all.filter(function(x){return x.tab===of.tab&&x.name===of.name;})[0];
 if(!found){found=all[0];of.tab=found.tab;of.name=found.name;if(of.on)offerSaveLocal(of);}
 var editing=false;
 function save(){offerSaveLocal(of);pubMenuChanged();}
 function paint(){
  card.innerHTML="";card.classList.toggle("on",!!of.on);
  var top=div("med-off-top");card.appendChild(top);
  top.appendChild(endPic(found.it,found.tab,"med-th"));
  var tx=div("med-off-tx");top.appendChild(tx);
  tx.appendChild(div("med-t",found.name+(found.it.price?" · € "+found.it.price:"")));
  var line=[of.note||"",offerWhenText(of)].filter(Boolean).join(" · ");
  if(line)tx.appendChild(div("med-d",line));
  var tog=document.createElement("button");tog.type="button";tog.className="med-tog"+(of.on?" on":"");tog.setAttribute("role","switch");tog.setAttribute("aria-checked",of.on?"true":"false");tog.setAttribute("aria-label",medT("offToggle"));
  tog.appendChild(div("med-tog-k"));tog.onclick=function(){of.on=!of.on;save();paint();};top.appendChild(tog);
  var st=div("med-off-st");card.appendChild(st);
  var info=div("med-d");st.appendChild(info);
  if(!of.on)info.textContent=medT("offIsOff");
  else if(!offerActive(of))info.textContent=medT("offNotNow");
  else{info.textContent="";offerWeekCount(of.name,function(n){if(n===null||!info.isConnected)return;info.textContent=n===0?medT("offCount0"):n===1?medT("offCount1"):medT("offCountN",{n:n});});}
  st.appendChild(btn("med-link",editing?medT("offDone"):medT("offChange"),function(){editing=!editing;paint();}));
  if(!editing){var h=div("med-d med-off-hint",medT("offHint"));card.appendChild(h);return;}
  var ed=div("med-off-ed");card.appendChild(ed);
  ed.appendChild(div("med-lab",medT("offPick")));
  var sel=document.createElement("select");sel.className="med-in";
  all.forEach(function(x,i){var o=document.createElement("option");o.value=String(i);o.textContent=(x.tab==="drink"?T("menuDrink"):T("menuFood"))+" · "+x.name;if(x===found)o.selected=true;sel.appendChild(o);});
  sel.onchange=function(){found=all[+sel.value];of.tab=found.tab;of.name=found.name;save();paint();};
  ed.appendChild(sel);
  ed.appendChild(div("med-lab",medT("offNote")));
  var note=document.createElement("input");note.type="text";note.className="med-in";note.maxLength=80;note.placeholder=medT("offNotePH");note.value=of.note||"";
  note.onblur=function(){if((of.note||"")!==note.value){of.note=note.value;save();paint();}};
  ed.appendChild(note);
  ed.appendChild(div("med-lab",medT("offWhen")));
  var mode=div("med-chips");ed.appendChild(mode);
  [[0,medT("offAlways")],[1,medT("offHours")]].forEach(function(m){var b=btn("med-chip"+((!!of.h)===!!m[0]?" on":""),m[1],function(){of.h=m[0]?1:0;if(of.h){if(!of.d)of.d="1234567";if(!of.f)of.f="18:00";if(!of.t)of.t="20:00";}save();paint();});b.setAttribute("aria-pressed",(!!of.h)===!!m[0]?"true":"false");mode.appendChild(b);});
  if(of.h){
   var dw=div("med-days");ed.appendChild(dw);
   var D=medT("days"),DL=medT("daysL");
   D.forEach(function(lb,i){var n=String(i+1),on=(of.d||"").indexOf(n)>=0;
    var b=btn("med-day"+(on?" on":""),lb,function(){var cur=(of.d||"").split("").filter(function(x){return /[1-7]/.test(x);});
     var p=cur.indexOf(n);if(p>=0){if(cur.length===1)return;cur.splice(p,1);}else cur.push(n);of.d=cur.sort().join("");save();paint();});
    b.setAttribute("aria-label",DL[i]);b.setAttribute("aria-pressed",on?"true":"false");dw.appendChild(b);});
   var hr=div("med-hours");ed.appendChild(hr);
   function tin(v,on){var i=document.createElement("input");i.type="time";i.className="med-in med-time";i.value=v||"";i.onchange=function(){if(/^\d\d:\d\d$/.test(i.value)){on(i.value);save();paint();}};return i;}
   hr.appendChild(div("med-d",medT("offFrom")));hr.appendChild(tin(of.f,function(v){of.f=v;}));
   hr.appendChild(div("med-d",medT("offTo")));hr.appendChild(tin(of.t,function(v){of.t=v;}));
  }
 }
 paint();
 var sy=div("med-d med-sync");sy.id="menu-sync";sy.textContent=nfcCleanVenue(getPubCode())?T("menuSyncNote"):T("pubNeedCode");sec.appendChild(sy);
}

function renderMenuEditor(panel){
 var me=div("med");panel.appendChild(me);
 var ALLERGENI=["Glutine","Latte","Uova","Arachidi","Frutta a guscio","Soia","Pesce","Molluschi","Sedano","Senape","Sesamo","Lupini","Anidride solforosa"];
 if(S.menuEdTab!=="food")S.menuEdTab="drink";
 // entrare o uscire dalla pagina di un prodotto ridisegna tutta la scheda (la proposta in alto si aggiorna)
 function open(e){S.menuEdItem=e;render();window.scrollTo(0,0);}
 function redraw(){me.innerHTML="";var e=S.menuEdItem;
  if(e&&MENU[e.tab]&&MENU[e.tab][e.idx])productPage(e.tab,e.idx);else{S.menuEdItem=null;listPage();}}

 // ── Pagina principale: prepara il menu + elenco dei prodotti ──
 function listPage(){
  if(typeof menuPdfButton==="function"){
   var sec=div("med-sec");me.appendChild(sec);
   sec.appendChild(div("med-h",medT("prepT")));
   var card=div("med-card med-tools");sec.appendChild(card);
   function tool(cls,icon,t,d,el){var r=el||document.createElement("button");if(!el)r.type="button";r.className="med-tool "+cls;
    var ic=div("med-ic");ic.innerHTML=icon;r.appendChild(ic);var tx=div("med-tool-tx");tx.appendChild(div("med-t",t));tx.appendChild(div("med-d",d));r.appendChild(tx);r.appendChild(div("med-go"));card.appendChild(r);return r;}
   function asLabel(btnEl){var lb=document.createElement("label");lb.tabIndex=0;lb.setAttribute("role","button");var fi=btnEl.querySelector("input");lb.appendChild(fi);
    lb.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();fi.click();}});return lb;}
   var IC_PDF='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
   var IC_PH='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/></svg>';
   var IC_TR='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
   tool("pdf",IC_PDF,medT("pdfT"),medT("pdfD"),asLabel(menuPdfButton(function(){S.menuEdItem=null;render();})));
   if(typeof menuFotoButton==="function")tool("foto",IC_PH,medT("fotoT"),medT("fotoD"),asLabel(menuFotoButton(function(){redraw();})));
   if(typeof menuWipe==="function"){var w=tool("wipe",IC_TR,medT("wipeT"),medT("wipeD"));w.onclick=function(){menuWipe(function(){render();});};}
  }
  var ps=div("med-sec");me.appendChild(ps);
  ps.appendChild(div("med-h",medT("prodT")));
  var bar=div("med-bar");ps.appendChild(bar);
  ["drink","food"].forEach(function(t){var n=(MENU[t]||[]).length;
   var b=btn("med-tab"+(S.menuEdTab===t?" on":""),(t==="drink"?T("menuDrink"):T("menuFood"))+" · "+n,function(){S.menuEdTab=t;redraw();});
   b.setAttribute("aria-pressed",S.menuEdTab===t?"true":"false");bar.appendChild(b);});
  bar.appendChild(btn("med-add",medT("add"),function(){var t=S.menuEdTab;
   if((MENU[t]||[]).length>=MENU_MAX){alert(medT("max",{n:MENU_MAX}));return;}
   MENU[t].push({name:T("ui_nuovo_prodotto"),desc:"",price:"",photo:null,allergeni:[]});saveMenu();
   open({tab:t,idx:MENU[t].length-1});}));
  var tab=S.menuEdTab,items=MENU[tab]||[];
  if(!items.length){ps.appendChild(div("med-card med-d med-empty",medT("empty")));return;}
  items.forEach(function(it,i){
   var r=document.createElement("button");r.type="button";r.className="med-prod";
   r.appendChild(it.photo?endPic(it,tab,"med-th"):(function(){var e=div("med-th med-th-none");e.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';return e;})());
   var tx=div("med-prod-tx");r.appendChild(tx);
   tx.appendChild(div("med-t",it.name||"—"));
   var subN=(it.sub&&typeof menuSubName==="function"&&menuSubName(tab,it.sub))||"";
   var d=div("med-d");d.textContent=[subN,it.price?"€ "+it.price:""].filter(Boolean).join(" · ");
   if(!it.photo){if(d.textContent)d.appendChild(document.createTextNode(" · "));var np=document.createElement("span");np.className="med-warn";np.textContent=medT("noPhoto");d.appendChild(np);}
   tx.appendChild(d);
   var ns=(typeof mvSt==="function")?mvSt(it).length:0;
   if(ns)tx.appendChild(div("med-tag",ns===1?medT("st1"):medT("stN",{n:ns})));
   r.appendChild(div("med-go"));
   r.onclick=function(){open({tab:tab,idx:i});};
   ps.appendChild(r);
  });
 }

 // ── Pagina di un prodotto: blocchi ben separati ──
 function productPage(tab,idx){
  var it=MENU[tab][idx];
  var head=div("med-phead");me.appendChild(head);
  function back(){saveFields();open(null);}
  var bk=btn("med-back","‹ "+medT("back"),back);head.appendChild(bk);
  head.appendChild(btn("med-done",medT("done"),back));
  me.appendChild(div("med-ptitle",it.name||""));

  // Foto
  var pb=div("med-card med-photo");me.appendChild(pb);
  function photo(){
   pb.innerHTML="";var cur=MENU[tab][idx];
   var fi=document.createElement("input");fi.type="file";fi.accept="image/*";fi.className="med-file";
   fi.onchange=function(){var file=fi.files&&fi.files[0];fi.value="";if(!file)return;
    pb.classList.add("busy");msg.textContent=medT("photoWait");
    menuPhotoMake(file).then(function(ph){var c=MENU[tab][idx];return menuPhotoUpload(ph.big,c.ph).then(function(id){c.photo=ph.thumb;if(id)c.ph=id;else delete c.ph;if(ph.edge)c.phe=1;else delete c.phe;saveMenu();photo();});})
    .catch(function(){pb.classList.remove("busy");msg.textContent="";});};
   var msg=div("med-d");
   if(cur.photo){
    var pv=div("med-photo-pv");pv.style.setProperty("--ma",MC_COL[idx%MC_COL.length][1]);
    var im=document.createElement("img");im.src=cur.photo;im.alt="";pv.appendChild(im);pb.appendChild(pv);
    var acts=div("med-photo-acts");pb.appendChild(acts);
    var ch=document.createElement("label");ch.className="med-link";ch.tabIndex=0;ch.setAttribute("role","button");ch.textContent=medT("chPhoto");ch.appendChild(fi);acts.appendChild(ch);
    acts.appendChild(btn("med-link",medT("rmPhoto"),function(){var c=MENU[tab][idx];if(c.ph&&typeof menuPhotoDelete==="function")menuPhotoDelete(c.ph);c.photo=null;delete c.ph;delete c.phe;saveMenu();photo();}));
    acts.appendChild(msg);
   } else {
    var add=document.createElement("label");add.className="med-photo-add";add.tabIndex=0;add.setAttribute("role","button");
    add.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
    add.appendChild(div("med-t",medT("addPhoto")));add.appendChild(msg);add.appendChild(fi);pb.appendChild(add);
   }
  }
  photo();

  // Nome e prezzo
  var nb=div("med-card");me.appendChild(nb);
  nb.appendChild(div("med-lab",medT("namePrice")));
  var row=div("med-np");nb.appendChild(row);
  var inName=document.createElement("input");inName.type="text";inName.className="med-in";inName.value=it.name||"";inName.placeholder=T("ui_nome_prodotto");inName.setAttribute("aria-label",medT("name"));
  var inPrice=document.createElement("input");inPrice.type="text";inPrice.inputMode="decimal";inPrice.className="med-in med-price";inPrice.value=it.price||"";inPrice.placeholder="0.00";inPrice.setAttribute("aria-label",medT("price"));
  row.appendChild(inName);var pw=div("med-pw");pw.appendChild(div("med-eur","€"));pw.appendChild(inPrice);row.appendChild(pw);

  // Tipo
  var tb=div("med-card");me.appendChild(tb);
  tb.appendChild(div("med-lab",medT("type")));
  var chips=div("med-chips");tb.appendChild(chips);
  function subs(){chips.innerHTML="";(MENU_SUBS[tab]||[]).forEach(function(sx){var on=MENU[tab][idx].sub===sx[0];
   var b=btn("med-chip"+(on?" on":""),sx[1][LANG]||sx[1].it,function(){var c=MENU[tab][idx];if(c.sub===sx[0])delete c.sub;else c.sub=sx[0];saveMenu();subs();});
   b.setAttribute("aria-pressed",on?"true":"false");chips.appendChild(b);});}
  subs();

  // Descrizione
  var db=div("med-card");me.appendChild(db);
  db.appendChild(div("med-lab",medT("desc")));
  var inDesc=document.createElement("textarea");inDesc.className="med-in med-ta";inDesc.rows=2;inDesc.value=it.desc||"";inDesc.placeholder=medT("descPH");inDesc.setAttribute("aria-label",medT("desc"));db.appendChild(inDesc);

  // Allergeni: chiusi in una riga, si aprono toccando
  var ab=div("med-card med-alg");me.appendChild(ab);var algOpen=false;
  function alg(){
   ab.innerHTML="";var cur=MENU[tab][idx].allergeni||[];
   var hd=document.createElement("button");hd.type="button";hd.className="med-alg-h";hd.setAttribute("aria-expanded",algOpen?"true":"false");
   var tx=div("med-prod-tx");tx.appendChild(div("med-lab",medT("alg")));tx.appendChild(div("med-t med-alg-v",cur.length?cur.map(medAlgName).join(", "):medT("algNone")));
   hd.appendChild(tx);hd.appendChild(div("med-go"+(algOpen?" up":"")));hd.onclick=function(){algOpen=!algOpen;alg();};ab.appendChild(hd);
   if(!algOpen)return;
   var g=div("med-chips");ab.appendChild(g);
   ALLERGENI.forEach(function(a){var on=cur.indexOf(a)>=0;
    var b=btn("med-chip"+(on?" on":""),medAlgName(a),function(){var c=MENU[tab][idx].allergeni||[];var p=c.indexOf(a);if(p>=0)c.splice(p,1);else c.push(a);MENU[tab][idx].allergeni=c;saveMenu();alg();});
    b.setAttribute("aria-pressed",on?"true":"false");g.appendChild(b);});
  }
  alg();

  // Storie
  if(typeof mvEditorField==="function"){var sb=div("med-card med-stories");me.appendChild(sb);sb.appendChild(mvEditorField(MENU[tab][idx],saveMenu));}

  // Elimina
  me.appendChild(btn("med-del",medT("del"),function(){
   if(!confirm(T("ui_eliminare_questo_prodotto")))return;
   var dc=MENU[tab][idx]||{};if(dc.ph&&typeof menuPhotoDelete==="function")menuPhotoDelete(dc.ph);if(typeof mvStDeleteAll==="function")mvStDeleteAll(dc);
   MENU[tab].splice(idx,1);saveMenu();open(null);}));

  function saveFields(){var c=MENU[tab]&&MENU[tab][idx];if(!c)return;
   var nn=inName.value.trim().toUpperCase();if(nn)c.name=nn;c.desc=inDesc.value;c.price=inPrice.value.trim();saveMenu();}
  inName.onblur=function(){saveFields();var t=me.querySelector(".med-ptitle");if(t)t.textContent=MENU[tab][idx].name;};
  inDesc.onblur=saveFields;inPrice.onblur=saveFields;
 }
 redraw();
}

// ── Editor di logo e link del locale (creazione del profilo e scheda Profilo) ──
// Restituisce il riquadro; .get() dà {logo,url,txt}; .error() dice cosa non va (o "")
function pubEditor(init){
 init=init||{};var st={logo:init.logo||"",url:init.url||"",txt:init.txt||"",rv:init.rv||""};
 var box=div("pub-ed");
 var top=div("pub-ed-top");box.appendChild(top);
 var pv=div("pub-ed-logo");top.appendChild(pv);
 var side=div("pub-ed-side");top.appendChild(side);
 var file=document.createElement("input");file.type="file";file.accept="image/*";file.style.display="none";box.appendChild(file);
 var pick=btn("pub-ed-btn","",function(){file.click();});side.appendChild(pick);
 var rm=btn("pub-ed-rm",T("pubLogoRemove"),function(){st.logo="";paint();});side.appendChild(rm);
 var err=div("pub-ed-err");side.appendChild(err);
 function paint(){
  pv.innerHTML="";
  if(st.logo){var im=document.createElement("img");im.src=st.logo;im.alt="";pv.appendChild(im);}
  else pv.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#8E8E93" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="3"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/></svg>';
  pick.textContent=st.logo?T("pubLogoChange"):T("pubLogoPick");
  rm.style.display=st.logo?"":"none";
 }
 file.onchange=function(){
  var f=file.files&&file.files[0];file.value="";if(!f)return;
  err.textContent="";
  pubLogoFromFile(f,function(d){if(!d){err.textContent=T("pubLogoBad");return;}st.logo=d;paint();});
 };
 function field(label,ph,val,max,key){
  var w=div("pub-ed-f");w.appendChild(div("pub-ed-l",label));
  var i=document.createElement("input");i.type="text";i.placeholder=ph;i.value=val;i.maxLength=max;i.autocapitalize="off";i.spellcheck=false;
  i.addEventListener("input",function(){st[key]=i.value;});
  w.appendChild(i);box.appendChild(w);return i;
 }
 var iu=field(T("pubUrlLabel"),T("pubUrlPH"),st.url,300,"url");iu.inputMode="url";
 field(T("pubTxtLabel"),T("pubTxtPH"),st.txt,60,"txt");
 box.appendChild(div("pub-ed-hint",T("pubHint")));
 var ir=field(rvT("label"),rvT("ph"),st.rv,300,"rv");ir.inputMode="url";
 box.appendChild(div("pub-ed-hint",rvT("hint")));
 paint();
 box.get=function(){return {logo:st.logo,url:String(st.url||"").trim(),txt:String(st.txt||"").trim(),rv:rvHref(st.rv)};};
 box.error=function(){var u=String(st.url||"").trim();if(u&&!pubHref(u))return T("pubUrlBad");var r=String(st.rv||"").trim();return (r&&!rvHref(r))?rvT("bad"):"";};
 return box;
}
// ── DATI DEL LOCALE PER ANALYTICS E REPORT ──
// Si leggono da Firebase (partite, stelle, menu e clic sul link di tutti i telefoni entrati dal tag del locale).
// Se la connessione non c'è, si usano i dati salvati su questo telefono.
function anBuild(raw,resetAt){
 raw=raw||{};resetAt=+resetAt||0;
 function list(o){var out=[];if(o&&typeof o==="object")Object.keys(o).forEach(function(k){var x=o[k];if(x&&typeof x==="object"&&(+x.ts||0)>=resetAt)out.push(x);});return out.sort(function(a,b){return (+a.ts||0)-(+b.ts||0);});}
 var D={plays:[],ratings:{},menuClicks:{},ratingList:[],menuList:[],linkList:[],remote:true};
 list(raw.plays).forEach(function(x){D.plays.push({cat:String(x.cat||""),game:String(x.game||""),ts:+x.ts||0,dur:+x.dur||0});});
 list(raw.ratings).forEach(function(x){var st=+x.stars||0;if(st<1||st>5)return;var g=String(x.game||"");D.ratingList.push({game:g,stars:st,ts:+x.ts||0});if(!D.ratings[g])D.ratings[g]={t:0,c:0};D.ratings[g].t+=st;D.ratings[g].c++;});
 list(raw.menu).forEach(function(x){var k=String(x.tab||"")+":"+String(x.item||"");D.menuList.push({key:k,ts:+x.ts||0});D.menuClicks[k]=(D.menuClicks[k]||0)+1;});
 list(raw.links).forEach(function(x){if(x.k==="rv")(D.rvList=D.rvList||[]).push({ts:+x.ts||0});else D.linkList.push({ts:+x.ts||0});});
 return D;
}
function anLoad(v,cb){
 if(!v||!fbDB||!fbGet||!fbRef){cb(null);return;}
 var done=false;var tm=setTimeout(function(){if(!done){done=true;cb(null);}},12000);
 Promise.all([fbGet(fbRef(fbDB,"filos_stats/"+v)),fbGet(fbRef(fbDB,"filos_pub/"+v+"/p/resetAt"))]).then(function(r){
  if(done)return;done=true;clearTimeout(tm);
  var raw=r[0]&&r[0].val?r[0].val():null;var ra=r[1]&&r[1].val?r[1].val():null;
  cb(anBuild(raw,ra));
 }).catch(function(){if(done)return;done=true;clearTimeout(tm);cb(null);});
}
// Dati da mostrare: quelli del locale se arrivati, altrimenti quelli di questo telefono
function anData(){var v=filosVenue();if(S.anRemote&&S.anRemote.v===v&&S.anRemote.d)return S.anRemote.d;return ANALYTICS;}
function anRefresh(force){
 var v=filosVenue();if(!v||!fbDB)return;
 if(S.anLoading===v)return;
 if(!force&&S.anRemote&&S.anRemote.v===v&&Date.now()-S.anRemote.at<60000)return;
 S.anLoading=v;
 anLoad(v,function(d){S.anLoading=null;S.anRemote={v:v,d:d,at:Date.now(),ok:!!d};if(S.screen==="analytics"&&S.pinOK&&(S.settingsTab==="analytics"||S.settingsTab==="report"))renderAnalytics();});
}
function renderAnalytics(){
 clr();
 addBackArrow(goHome);
 var root=document.getElementById("root");

 // ── PIN SCREEN ──
 if(!S.pinOK){
  var panel=div("panel");root.appendChild(panel);
  // Schermata PIN stile Apple — usa tastiera nativa del telefono
  var ps=div("");
  ps.style.cssText="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh;gap:20px;padding:40px 32px;";
  panel.appendChild(ps);

  var lockIcon=div("");lockIcon.style.cssText="width:60px;height:60px;border-radius:16px;background:#1c1c1e;display:flex;align-items:center;justify-content:center;margin-bottom:4px;";
  lockIcon.innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
  ps.appendChild(lockIcon);

  var titleEl=div("");titleEl.style.cssText="font-family:-apple-system,'Helvetica Neue',sans-serif;font-size:22px;font-weight:700;color:var(--dark,#111);letter-spacing:-0.4px;";titleEl.textContent=T("pinTitle");ps.appendChild(titleEl);
  var subEl=div("");subEl.style.cssText="font-size:14px;color:#8e8e93;margin-top:-8px;";subEl.textContent=T("pinSub");ps.appendChild(subEl);

  var pinInp=document.createElement("input");
  pinInp.type="password";pinInp.inputMode="numeric";pinInp.pattern="[0-9]*";
  pinInp.maxLength=4;pinInp.placeholder="• • • •";
  pinInp.autocomplete="off";
  pinInp.style.cssText=[
   "width:160px;text-align:center;font-size:32px;letter-spacing:12px;",
   "padding:14px 16px;border-radius:14px;border:1.5px solid "+(S.pinErr?"#ff3b30":"rgba(0,0,0,0.12)")+";",
   "background:var(--surface,#fff);color:var(--dark,#111);outline:none;",
   "font-family:-apple-system,sans-serif;-webkit-appearance:none;",
   "box-shadow:0 1px 4px rgba(0,0,0,0.06);"
  ].join("");
  ps.appendChild(pinInp);

  var _lock=pinLockLeft();
  if(S.pinErr||_lock){
   var errEl=div("");errEl.style.cssText="font-size:13px;color:#ff3b30;font-weight:600;margin-top:-8px;text-align:center;";errEl.textContent=_lock?T("pinLocked").replace("{n}",_lock):T("pinError");ps.appendChild(errEl);
  }
  if(_lock){pinInp.disabled=true;clearTimeout(window._pinLockT);window._pinLockT=setTimeout(function(){if(S.screen==="analytics"&&!S.pinOK)renderAnalytics();},1000);}

  // Auto-submit quando si raggiungono 4 cifre
  pinInp.addEventListener("input",function(){
   this.value=this.value.replace(/[^0-9]/g,"").slice(0,4);
   if(this.value.length===4){
    if(pinAttempt(this.value)){S.pinOK=true;S.pinErr=false;S.pinInput="";render();}
    else{S.pinErr=true;S.pinInput="";setTimeout(function(){S.pinErr=false;renderAnalytics();},900);renderAnalytics();}
   }
  });

  // Focus automatico → apre tastiera numerica sul telefono
  if(!_lock)setTimeout(function(){try{pinInp.focus();}catch(e){}},120);
  return;
 }

 // ── ONBOARDING PRIMO ACCESSO ──
 var _pubNameOB="";try{_pubNameOB=localStorage.getItem("filos_pub_name")||"";}catch(e){}
 var _pubCodeOB="";try{_pubCodeOB=localStorage.getItem("filos_pub_code")||"";}catch(e){}
 if(!_pubNameOB||!_pubCodeOB){
  // Prima volta — schermata di benvenuto e configurazione
  var ob=div("");ob.style.cssText="max-width:480px;margin:0 auto;padding:32px 24px 48px;display:flex;flex-direction:column;gap:28px;";root.appendChild(ob);
  // Header benvenuto
  var obHdr=div("");obHdr.style.cssText="display:flex;flex-direction:column;align-items:center;gap:12px;padding-top:8px;";
  var obIcon=div("");obIcon.style.cssText="width:72px;height:72px;border-radius:20px;background:#1c1c1e;display:flex;align-items:center;justify-content:center;";
  obIcon.innerHTML='<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>';
  obHdr.appendChild(obIcon);
  var obTitle=div("");obTitle.style.cssText="font-size:24px;font-weight:800;color:var(--dark,#111);letter-spacing:-0.5px;text-align:center;";obTitle.textContent=T("obTitle");obHdr.appendChild(obTitle);
  var obSub=div("");obSub.style.cssText="font-size:15px;color:#636366;text-align:center;line-height:1.5;max-width:300px;";obSub.textContent=T("obSub");obHdr.appendChild(obSub);
  ob.appendChild(obHdr);
  // Form card
  var obCard=div("");obCard.style.cssText="background:var(--surface,#fff);border-radius:18px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);";
  function obField(label,placeholder,value,maxLen,filterFn){
   var wrap=div("");wrap.style.cssText="padding:14px 18px;display:flex;flex-direction:column;gap:6px;border-bottom:1px solid rgba(0,0,0,0.07);";
   var lbl=div("");lbl.style.cssText="font-size:11px;font-weight:700;color:#8e8e93;text-transform:uppercase;letter-spacing:0.6px;";lbl.textContent=label;
   var inp=document.createElement("input");inp.type="text";inp.value=value||"";inp.placeholder=placeholder;inp.maxLength=maxLen||40;
   inp.style.cssText="border:none;outline:none;background:transparent;font-size:17px;color:var(--dark,#111);font-family:inherit;width:100%;padding:0;";
   if(filterFn){inp.addEventListener("input",function(){var c=this.selectionStart;this.value=filterFn(this.value);this.selectionStart=this.selectionEnd=c;});}
   wrap.appendChild(lbl);wrap.appendChild(inp);inp._isField=true;
   return wrap;
  }
  var fNome=obField(T("obFieldName"),T("obFieldNamePH"),"",40);
  var fCode=obField(T("obFieldCode"),T("obFieldCodePH"),"",30,function(v){return v.toLowerCase().replace(/[^a-z0-9_]/g,"");});
  // rimuovi bordo ultimo
  var fPin=obField(T("pinNewLabel"),"• • • •","",4,function(v){return v.replace(/[^0-9]/g,"").slice(0,4);});
  var fPin2=obField(T("pinRepeatLabel"),"• • • •","",4,function(v){return v.replace(/[^0-9]/g,"").slice(0,4);});
  [fPin,fPin2].forEach(function(f){var i=f.querySelector("input");i.type="password";i.inputMode="numeric";i.autocomplete="new-password";});
  fPin2.style.borderBottom="none";
  obCard.appendChild(fNome);obCard.appendChild(fCode);obCard.appendChild(fPin);obCard.appendChild(fPin2);
  ob.appendChild(obCard);
  var obHint=div("");obHint.style.cssText="font-size:12px;color:#aeaeb2;text-align:center;margin-top:-12px;";obHint.textContent=T("ui_il_codice_pub_identifica_il");ob.appendChild(obHint);
  // Logo tondo e link del locale (si possono mettere anche dopo, dal Profilo)
  var obEd=pubEditor({});
  var obEdCard=div("pub-ed-card");obEdCard.appendChild(div("pub-ed-title",T("pubLogoTitle")));obEdCard.appendChild(obEd);ob.appendChild(obEdCard);
  // Bottone
  var obErr=div("");obErr.style.cssText="font-size:13px;color:#ff3b30;font-weight:600;text-align:center;min-height:18px;";ob.appendChild(obErr);
  var obBtn=document.createElement("button");
  obBtn.style.cssText="width:100%;padding:16px;border-radius:14px;border:none;background:var(--f-sand,#FFBE00);color:var(--f-sand-ink,#2F2B0E);font-size:17px;font-weight:700;font-family:inherit;cursor:pointer;letter-spacing:-0.2px;";
  obBtn.textContent=T("obBtn");
  obBtn.onclick=function(){
   var nome=fNome.querySelector("input").value.trim();
   var code=fCode.querySelector("input").value.trim();
   if(!nome){obErr.textContent=T("obErrName");return;}
   if(!code||code.length<3){obErr.textContent=T("obErrCode");return;}
   var pinE=pinValidNew(fPin.querySelector("input").value,fPin2.querySelector("input").value);if(pinE){obErr.textContent=T(pinE);return;}
   var edErr=obEd.error();if(edErr){obErr.textContent=edErr;return;}
   pinSet(fPin.querySelector("input").value);
   try{localStorage.setItem("filos_pub_name",nome);}catch(e){}
   try{localStorage.setItem("filos_pub_code",code);}catch(e){}
   // Azzera analytics alla prima configurazione
   ANALYTICS={plays:[],ratings:{},menuClicks:{}};saveA();
   // Mostra conferma; logo e link si salvano per il locale (se ci sono)
   obBtn.textContent=T("obBtnDone");obBtn.style.background="#D8F0E6";obBtn.disabled=true;
   var ed=obEd.get();var go=function(){setTimeout(function(){S.settingsTab="profilo";renderAnalytics();},800);};
   if(ed.logo||ed.url||ed.txt||ed.rv){
    pubProfileSave(code,{name:nome,logo:ed.logo,url:ed.url,txt:ed.txt,rv:ed.rv},function(ok){if(!ok)alert(T("pubObWarn"));go();});
   } else go();
  };
  ob.appendChild(obBtn);
  return;
 }

 // ── APPLE-STYLE SETTINGS ──
 if(!S.settingsTab) S.settingsTab="analytics";

 // Stili globali Apple Settings
 var style=document.createElement("style");
 style.textContent=[
  ".as-page{max-width:640px;margin:0 auto;padding:0 0 40px 0;font-family:-apple-system,'SF Pro Text','Helvetica Neue',sans-serif;}",
  ".as-header{display:flex;align-items:center;justify-content:space-between;padding:18px 20px 4px;position:sticky;top:0;z-index:10;background:#fff;}",
  ".as-title{font-size:28px;font-weight:700;letter-spacing:-0.5px;color:var(--dark,#111);}",
  ".as-close{background:none;border:none;width:32px;height:32px;border-radius:50%;background:rgba(120,120,128,0.16);cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:16px;color:var(--dark,#111);}",
  ".as-tabs{display:flex;flex-wrap:wrap;gap:4px 2px;overflow-x:visible;padding:8px 16px;-webkit-overflow-scrolling:touch;scrollbar-width:none;}",
  ".as-tabs::-webkit-scrollbar{display:none;}",
  ".as-tab{flex-shrink:0;padding:7px 13px;border-radius:20px;border:none;font-size:13px;font-weight:600;cursor:pointer;background:transparent;color:#888;transition:all .18s;}",
  ".as-tab.on{background:var(--f-sand,#FFBE00);color:var(--f-sand-ink,#2F2B0E);}",
  ".as-section{margin:20px 16px 0;}",
  ".as-section-title{font-size:12px;font-weight:600;color:#8e8e93;text-transform:uppercase;letter-spacing:.5px;padding:0 8px;margin-bottom:6px;}",
  ".as-group{background:var(--f-fill,#F0F3F6);border-radius:12px;overflow:hidden;}",
  ".as-row{display:flex;align-items:center;padding:13px 16px;gap:12px;border-bottom:1px solid rgba(0,0,0,.07);cursor:default;}",
  ".as-row:last-child{border-bottom:none;}",
  ".as-row-icon{width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;}",
  ".as-row-body{flex:1;min-width:0;}",
  ".as-row-label{font-size:16px;color:var(--dark,#111);font-weight:400;}",
  ".as-row-sub{font-size:13px;color:#8e8e93;margin-top:2px;}",
  ".as-row-right{color:#8e8e93;font-size:15px;font-weight:400;flex-shrink:0;}",
  ".as-row-chevron{color:#c7c7cc;font-size:13px;flex-shrink:0;}",
  ".as-input{width:100%;background:none;border:none;outline:none;font-family:inherit;font-size:16px;color:var(--dark,#111);padding:0;}",
  ".as-input::placeholder{color:#c7c7cc;}",
  ".as-toggle{width:52px;height:32px;border-radius:16px;border:none;cursor:pointer;position:relative;transition:background .22s;flex-shrink:0;}",
  ".as-toggle-knob{position:absolute;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:left .22s;}",
  ".as-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:20px 16px 0;}",
  ".as-stat{background:var(--f-fill,#F0F3F6);border-radius:12px;padding:14px 16px;}",
  ".as-stat-val{font-size:28px;font-weight:700;color:var(--dark,#111);letter-spacing:-1px;line-height:1;}",
  ".as-stat-label{font-size:12px;color:#8e8e93;margin-top:4px;font-weight:500;}",
  ".as-bar-row{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(0,0,0,.05);}",
  ".as-bar-row:last-child{border-bottom:none;}",
  ".as-bar-rank{width:18px;font-size:12px;color:#8e8e93;text-align:right;flex-shrink:0;}",
  ".as-bar-name{font-size:14px;color:var(--dark,#111);min-width:80px;max-width:130px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;}",
  ".as-bar-track{flex:1;height:5px;background:rgba(0,0,0,.07);border-radius:3px;overflow:hidden;}",
  ".as-bar-fill{height:100%;border-radius:3px;background:#1A1D21;}",
  ".as-bar-val{font-size:12px;color:#8e8e93;flex-shrink:0;min-width:40px;text-align:right;}",
  ".as-btn{display:block;width:100%;padding:14px;border:none;border-radius:12px;font-family:inherit;font-size:16px;font-weight:600;cursor:pointer;text-align:center;margin-top:10px;}",
  ".as-btn-primary{background:var(--f-sand,#FFBE00);color:var(--f-sand-ink,#2F2B0E);}",
  ".as-btn-destructive{background:none;border:1.5px solid #ff3b30;color:#ff3b30;}",
  ".as-btn-pdf{background:var(--f-sand,#FFBE00);color:var(--f-sand-ink,#2F2B0E);}",
  ""
 ].join("");
 root.appendChild(style);

 var page=div("as-page");root.appendChild(page);

 // Header
 var hdr=div("as-header");page.appendChild(hdr);
 hdr.appendChild(div("as-title",T("ui_impostazioni")));
 var closeX=document.createElement("button");closeX.className="as-close";closeX.innerHTML="&#10005;";
 closeX.onclick=function(){S.screen="home";S.pinOK=false;render();};hdr.appendChild(closeX);

 // Tab bar
 var tabsEl=div("as-tabs");page.appendChild(tabsEl);
 var TAB_DEFS=[
  {id:"profilo",label:T("tabProfilo")},
  {id:"analytics",label:T("tabAnalytics")},
  {id:"menu",label:T("ui_menu")},
  {id:"report",label:T("tabReport")},
  {id:"speciali",label:T("tabSerate")},
  {id:"eventi",label:(typeof evT==="function"?evT("title"):"Eventi")},
  {id:"admin",label:T("tabAdmin")}
 ].filter(function(td){return td.id!=="eventi"||(typeof EVENTI_ON!=="undefined"&&EVENTI_ON);}); // Eventi in pausa
 TAB_DEFS.forEach(function(td){
  var t=document.createElement("button");t.className="as-tab"+(S.settingsTab===td.id?" on":"");
  t.textContent=td.label;t.onclick=function(){S.settingsTab=td.id;renderAnalytics();};tabsEl.appendChild(t);
 });

 // ─────────────────────────────────────────────
 // Helper: crea un gruppo di righe
 function section(title,rows){
  var sec=div("as-section");page.appendChild(sec);
  if(title){var tl=div("as-section-title");tl.textContent=title;sec.appendChild(tl);}
  var grp=div("as-group");sec.appendChild(grp);
  rows.forEach(function(r){grp.appendChild(r);});
  return grp;
 }
 function row(icon,iconBg,label,sub,right,chevron){
  var r=div("as-row");
  if(icon){var ic=div("as-row-icon");ic.style.background=iconBg||"#e5e5ea";ic.textContent=icon;r.appendChild(ic);}
  var body=div("as-row-body");body.appendChild(Object.assign(div("as-row-label"),{textContent:label}));
  if(sub){body.appendChild(Object.assign(div("as-row-sub"),{textContent:sub}));}
  r.appendChild(body);
  if(right!=null){var rv=div("as-row-right");rv.textContent=right;r.appendChild(rv);}
  if(chevron){var ch=div("as-row-chevron");ch.innerHTML="&#8250;";r.appendChild(ch);}
  return r;
 }
 function inputRow(icon,iconBg,label,placeholder,value,maxlen,filter){
  var r=div("as-row");
  if(icon){var ic=div("as-row-icon");ic.style.background=iconBg||"#e5e5ea";ic.textContent=icon;r.appendChild(ic);}
  var body=div("as-row-body");body.appendChild(Object.assign(div("as-row-label"),{textContent:label}));
  var inp=document.createElement("input");inp.className="as-input";inp.placeholder=placeholder;inp.value=value||"";inp.maxLength=maxlen||50;
  if(filter)inp.oninput=function(){this.value=filter(this.value);};
  body.appendChild(inp);r.appendChild(body);
  r._input=inp;return r;
 }
 function toggleRow(icon,iconBg,label,sub,isOn,onChange){
  var r=div("as-row");
  if(icon){var ic=div("as-row-icon");ic.style.background=iconBg||"#e5e5ea";ic.textContent=icon;r.appendChild(ic);}
  var body=div("as-row-body");body.appendChild(Object.assign(div("as-row-label"),{textContent:label}));
  if(sub){body.appendChild(Object.assign(div("as-row-sub"),{textContent:sub}));}
  r.appendChild(body);
  var tog=document.createElement("button");tog.className="as-toggle";
  tog.style.background=isOn?"#34c759":"#e5e5ea";
  var knob=div("as-toggle-knob");knob.style.left=isOn?"23px":"3px";tog.appendChild(knob);
  tog.onclick=function(){isOn=!isOn;tog.style.background=isOn?"#34c759":"#e5e5ea";knob.style.left=isOn?"23px":"3px";if(onChange)onChange(isOn);};
  r.appendChild(tog);return r;
 }
 function savedBanner(parent){
  var b=div("");b.style.cssText="font-size:13px;color:#34c759;font-weight:600;padding:0 16px 4px;min-height:20px;";parent.appendChild(b);return b;
 }

 // ═══════════════════════════════════════════════
 // TAB PROFILO
 // ═══════════════════════════════════════════════
 if(S.settingsTab==="profilo"){
  var pubName="";var pubCode="";
  try{pubName=localStorage.getItem("filos_pub_name")||"";}catch(e){}
  try{pubCode=localStorage.getItem("filos_pub_code")||"";}catch(e){}

  var rName=inputRow("","#ff9f0a",T("obFieldName"),T("ui_es_osteria_mario"),pubName,40);
  var rCode=inputRow("","#636366",T("obFieldCode"),T("obFieldCodePH"),pubCode,30,function(v){return v.toLowerCase().replace(/[^a-z0-9_]/g,"");});
  section(T("settingsIlTuoLocale"),[rName,rCode]);

  var banner=savedBanner(page);
  var sec2=div("as-section");page.appendChild(sec2);
  var saveB=document.createElement("button");saveB.className="as-btn as-btn-primary";saveB.textContent=T("settingsSave");
  saveB.onclick=function(){
   var name=rName._input.value.trim();var code=rCode._input.value.trim();
   try{localStorage.setItem("filos_pub_name",name);}catch(e){}
   try{localStorage.setItem("filos_pub_code",code);}catch(e){}
   banner.textContent=T("settingsSaved");setTimeout(function(){banner.textContent="";},2500);
  };
  sec2.appendChild(saveB);

  if(pubCode){
   section(T("settingsStato"),[row("","#34c759",T("settingsLocaleConf"),pubCode,"","")]);
  }

  // ── SEZIONE TAG NFC (verifica online) ──
  (function(){
   var BTN="margin-top:4px;padding:8px 14px;border-radius:8px;background:transparent;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;width:fit-content;";
   var box=div("");box.style.cssText="padding:12px 16px;display:flex;flex-direction:column;gap:8px;";
   var info=div("",T("nfcInfo"));info.style.cssText="font-size:13px;color:#636366;line-height:1.5;";box.appendChild(info);
   var msg=div("");msg.style.cssText="font-size:13px;font-weight:600;";
   var cleanPub=nfcCleanVenue(pubCode);
   function publish(){
    msg.style.color="#636366";msg.textContent=T("nfcSaving");
    nfcPublish(cleanPub,function(ok,why){
     if(ok){renderAnalytics();return;}
     msg.style.color="#ff3b30";msg.textContent=T(why==="offline"?"nfcOffline":why==="nopub"?"nfcNeedPub":"nfcDenied");
    });
   }
   if(!cleanPub){
    var np=div("",T("nfcNeedPub"));np.style.cssText="font-size:13px;color:#ff9f0a;font-weight:600;";box.appendChild(np);
   } else {
    var url="";var mv="";try{mv=localStorage.getItem("filos_nfc_master_venue")||"";}catch(e){}
    if(mv===cleanPub)url=nfcTagUrl();
    if(url){
     var lbl=div("",T("nfcUrlLabel"));lbl.style.cssText="font-size:11px;font-weight:700;color:#8e8e93;text-transform:uppercase;letter-spacing:0.6px;";box.appendChild(lbl);
     var uv=div("",url);uv.style.cssText="font-size:13px;color:#3478f6;word-break:break-all;font-family:monospace;";box.appendChild(uv);
     var cb=document.createElement("button");cb.style.cssText=BTN+"border:1.5px solid #3478f6;color:#3478f6;";cb.textContent=T("nfcCopyBtn");
     cb.onclick=function(){try{navigator.clipboard.writeText(url);cb.textContent=T("nfcCopied");setTimeout(function(){cb.textContent=T("nfcCopyBtn");},2000);}catch(e){}};
     box.appendChild(cb);
     var rb=document.createElement("button");rb.style.cssText=BTN+"border:1.5px solid #ff3b30;color:#ff3b30;";rb.textContent=T("nfcRegenBtn");
     rb.onclick=function(){if(confirm(T("nfcRegenConfirm")))publish();};
     box.appendChild(rb);
    } else {
     var gb=document.createElement("button");gb.style.cssText=BTN+"border:none;background:#FFBE00;color:#2F2B0E;";gb.textContent=T("nfcGenerate");
     gb.onclick=publish;box.appendChild(gb);
    }
    // Chiave del gestore: serve per gestire i tag da un altro telefono
    var key=nfcOwnerKey();
    var kl=div("",T("nfcKeyLabel"));kl.style.cssText="font-size:11px;font-weight:700;color:#8e8e93;text-transform:uppercase;letter-spacing:0.6px;margin-top:8px;";box.appendChild(kl);
    if(key){var kv=div("",key);kv.style.cssText="font-size:13px;font-family:monospace;color:#111;word-break:break-all;";box.appendChild(kv);
     var kh=div("",T("nfcKeyHint"));kh.style.cssText="font-size:12px;color:#8e8e93;";box.appendChild(kh);}
    var ki=document.createElement("input");ki.placeholder=T("nfcKeyPlaceholder");ki.maxLength=64;
    ki.style.cssText="padding:8px 10px;border:1.5px solid #d1d1d6;border-radius:8px;font-family:monospace;font-size:13px;";
    var kb=document.createElement("button");kb.style.cssText=BTN+"border:1.5px solid #E4E9EE;background:#fff;color:#1A1D21;";kb.textContent=T("nfcKeyUse");
    kb.onclick=function(){var v=(ki.value||"").trim();if(!/^[A-Za-z0-9]{16,64}$/.test(v)){msg.style.color="#ff3b30";msg.textContent=T("nfcKeyBad");return;}
     try{localStorage.setItem("filos_nfc_owner_key",v);}catch(e){}renderAnalytics();};
    box.appendChild(ki);box.appendChild(kb);
   }
   box.appendChild(msg);
   section(T("nfcSection"),[box]);
  })();

  // ── POSIZIONE DEL LOCALE ──
  if(typeof geoPanelSection==="function")geoPanelSection(section,pubCode);

  // ── PIN DEL PANNELLO ──
  (function(){
   var box=div("");box.style.cssText="padding:12px 16px;display:flex;flex-direction:column;gap:8px;";
   var inf=div("",T(pinCustom()?"pinInfo":"pinInfoDefault"));inf.style.cssText="font-size:13px;color:"+(pinCustom()?"#636366":"#ff9f0a")+";line-height:1.5;font-weight:"+(pinCustom()?"400":"600")+";";box.appendChild(inf);
   function pf(ph){var i=document.createElement("input");i.type="password";i.inputMode="numeric";i.maxLength=4;i.placeholder=ph;i.autocomplete="new-password";
    i.style.cssText="padding:10px 12px;border:1.5px solid #d1d1d6;border-radius:8px;font-size:16px;width:100%;max-width:280px;box-sizing:border-box;font-family:inherit;background:#fff;";
    i.addEventListener("input",function(){this.value=this.value.replace(/[^0-9]/g,"").slice(0,4);});box.appendChild(i);return i;}
   var iOld=pf(T("pinOldLabel")),iNew=pf(T("pinNewLabel")),iNew2=pf(T("pinRepeatLabel"));
   var m=div("");m.style.cssText="font-size:13px;font-weight:600;min-height:18px;";
   var b=document.createElement("button");b.className="as-btn as-btn-primary";b.style.margin="4px 0 0";b.textContent=T("pinChangeBtn");
   b.onclick=function(){
    var lk=pinLockLeft();if(lk){m.style.color="#ff3b30";m.textContent=T("pinLocked").replace("{n}",lk);return;}
    if(!pinAttempt(iOld.value)){m.style.color="#ff3b30";m.textContent=T("pinError");iOld.value="";return;}
    var e=pinValidNew(iNew.value,iNew2.value);if(e){m.style.color="#ff3b30";m.textContent=T(e);return;}
    if(!pinSet(iNew.value)){m.style.color="#ff3b30";m.textContent=T("pinErrStore");return;}
    iOld.value=iNew.value=iNew2.value="";m.style.color="#34c759";m.textContent=T("pinChanged");inf.textContent=T("pinInfo");inf.style.color="#636366";inf.style.fontWeight="400";
   };
   box.appendChild(b);box.appendChild(m);
   section(T("pinSection"),[box]);
  })();

  // ── LOGO E LINK DEL LOCALE ──
  (function(){
   var v=nfcCleanVenue(pubCode);
   var wrapP=div("");wrapP.style.cssText="padding:12px 16px;display:flex;flex-direction:column;gap:10px;";
   if(!v){var np=div("",T("pubNeedCode"));np.style.cssText="font-size:13px;color:#ff9f0a;font-weight:600;";wrapP.appendChild(np);section(T("pubLogoTitle"),[wrapP]);return;}
   var cur=pubProfileCached(v)||{};
   var ed=pubEditor(cur);wrapP.appendChild(ed);
   var m=div("");m.style.cssText="font-size:13px;font-weight:600;min-height:18px;";
   var sb=document.createElement("button");sb.className="as-btn as-btn-primary";sb.style.margin="4px 0 0";sb.textContent=T("pubSave");
   sb.onclick=function(){
    var e=ed.error();if(e){m.style.color="#ff3b30";m.textContent=e;return;}
    var g=ed.get();var base=pubProfileCached(v)||{};
    sb.disabled=true;m.style.color="#636366";m.textContent=T("nfcSaving");
    pubProfileSave(v,{name:pubName,logo:g.logo,url:g.url,txt:g.txt,rv:g.rv,resetAt:base.resetAt||0},function(ok){
     sb.disabled=false;m.style.color=ok?"#34c759":"#ff3b30";m.textContent=ok?T("pubSaved"):T("pubSaveErr");
    });
   };
   wrapP.appendChild(sb);wrapP.appendChild(m);
   section(T("pubLogoTitle"),[wrapP]);
   // Se sul server c'è una versione più recente (salvata da un altro telefono) si aggiorna la scheda
   if(!PUB_FETCHED[v]){PUB_FETCHED[v]=1;pubProfileFetch(v,function(np){if(np&&JSON.stringify(np)!==JSON.stringify(cur)&&S.screen==="analytics"&&S.settingsTab==="profilo")renderAnalytics();});}
  })();

 // ═══════════════════════════════════════════════
 // TAB ANALYTICS
 // ═══════════════════════════════════════════════
 } else if(S.settingsTab==="analytics"){
  anRefresh(false);
  var AD=anData();
  // Da dove vengono i numeri
  var _src=S.anLoading?T("anSrcLoading"):(S.anRemote&&S.anRemote.ok&&AD.remote)?T("anSrcVenue"):filosVenue()?T("anSrcLocal"):T("anSrcNoVenue");
  page.appendChild(div("as-src",_src));
  var total=AD.plays.length;
  var todayStr=new Date().toDateString();
  var today=0;for(var i=0;i<AD.plays.length;i++){if(new Date(AD.plays[i].ts).toDateString()===todayStr)today++;}
  
  // Sessioni uniche (per giorno diverso)
  var days={};for(var i=0;i<AD.plays.length;i++){days[new Date(AD.plays[i].ts).toDateString()]=1;}
  var dayCount=Object.keys(days).length;

  // Tempo totale
  var totalSec=0;for(var i=0;i<AD.plays.length;i++){totalSec+=(AD.plays[i].dur||0);}
  function fmtTime(s){if(!s||s===0)return"0s";if(s<60)return s+"s";if(s<3600)return Math.floor(s/60)+"m";return Math.floor(s/3600)+"h "+Math.floor((s%3600)/60)+"m";}
  
  // Valutazione media
  var rVals=[];for(var k in AD.ratings)rVals.push(AD.ratings[k]);
  var avgR=rVals.length?(rVals.reduce(function(s,r){return s+r.t/r.c;},0)/rVals.length).toFixed(1):"—";
  
  // Menu clicks totali
  // Le richieste della proposta del momento si contano a parte (non nel menu)
  var totalMenuClicks=0,offerN=0;for(var k in AD.menuClicks){if(k.indexOf("offerta:")===0)offerN+=AD.menuClicks[k];else totalMenuClicks+=AD.menuClicks[k];}

  // Stat grid
  var grid=div("as-stat-grid");page.appendChild(grid);
  function stat(val,label){var c=div("as-stat");c.appendChild(Object.assign(div("as-stat-val"),{textContent:String(val)}));c.appendChild(Object.assign(div("as-stat-label"),{textContent:label}));return c;}
  grid.appendChild(stat(total,T("ui_partite_totali")));
  grid.appendChild(stat(today,T("ui_oggi")));
  grid.appendChild(stat(fmtTime(totalSec),T("ui_tempo_totale")));
  grid.appendChild(stat(avgR,T("ui_valutazione")));
  grid.appendChild(stat((AD.linkList||[]).length,T("anLinkClicks")));
  if(pubProfileCached(nfcCleanVenue(getPubCode()))&&rvHref((pubProfileCached(nfcCleanVenue(getPubCode()))||{}).rv))grid.appendChild(stat((AD.rvList||[]).length,rvT("stat")));
  grid.appendChild(stat(offerN,T("anOffer")));

  // Giochi top
  var gc={};for(var i=0;i<AD.plays.length;i++){var p=AD.plays[i];gc[p.game]=(gc[p.game]||0)+1;}
  var topGames=[];for(var k in gc)topGames.push([k,gc[k]]);topGames.sort(function(a,b){return b[1]-a[1];});topGames=topGames.slice(0,8);
  var maxG=topGames.length?topGames[0][1]:1;

  if(topGames.length){
   var gSec=div("as-section");page.appendChild(gSec);
   gSec.appendChild(Object.assign(div("as-section-title"),{textContent:T("ui_giochi_piu_giocati")}));
   var gGrp=div("as-group");gGrp.style.padding="10px 16px";gSec.appendChild(gGrp);
   topGames.forEach(function(g,idx){
    var br=div("as-bar-row");
    br.appendChild(Object.assign(div("as-bar-rank"),{textContent:String(idx+1)}));
    br.appendChild(Object.assign(div("as-bar-name"),{textContent:g[0]}));
    var track=div("as-bar-track");var fill=div("as-bar-fill");fill.style.width=Math.round(g[1]/maxG*100)+"%";track.appendChild(fill);br.appendChild(track);
    br.appendChild(Object.assign(div("as-bar-val"),{textContent:g[1]+" "+T("anPlays")}));
    gGrp.appendChild(br);
   });
  }

  // Menu click
  if(totalMenuClicks>0){
   var menuArr=[];for(var k in AD.menuClicks){if(k.indexOf("offerta:")===0)continue;var ci=k.indexOf(":");menuArr.push({tab:k.slice(0,ci),name:ci>=0?k.slice(ci+1):k,count:AD.menuClicks[k]});}
   menuArr.sort(function(a,b){return b.count-a.count;});menuArr=menuArr.slice(0,8);
   var maxM=menuArr[0].count;
   var mSec=div("as-section");page.appendChild(mSec);
   mSec.appendChild(Object.assign(div("as-section-title"),{textContent:T("ui_menu_piu_richiesti")+totalMenuClicks+T("ui_click_totali")}));
   var mGrp=div("as-group");mGrp.style.padding="10px 16px";mSec.appendChild(mGrp);
   menuArr.forEach(function(m,idx){
    var br=div("as-bar-row");
    br.appendChild(Object.assign(div("as-bar-rank"),{textContent:String(idx+1)}));
    var nm=div("as-bar-name");nm.textContent=(m.tab==="drink"?"":"")+" "+m.name;nm.style.maxWidth="160px";br.appendChild(nm);
    var track=div("as-bar-track");var fill=div("as-bar-fill");fill.style.background="#FFBE00";fill.style.width=Math.round(m.count/maxM*100)+"%";track.appendChild(fill);br.appendChild(track);
    br.appendChild(Object.assign(div("as-bar-val"),{textContent:m.count+"x"}));
    mGrp.appendChild(br);
   });
  } else {
   section(T("ui_menu"),[row("","#e5e5ea",T("ui_nessun_click_menu_ancora"),T("ui_i_click_verranno_tracciati_quando"),"","")]);
  }

  // Ultimi 10
  var recent=AD.plays.slice().reverse().slice(0,10);
  if(recent.length){
   var rSec=div("as-section");page.appendChild(rSec);
   rSec.appendChild(Object.assign(div("as-section-title"),{textContent:T("ui_recenti")}));
   var rGrp=div("as-group");rSec.appendChild(rGrp);
   recent.forEach(function(p){
    var d=new Date(p.ts);var hm=d.getHours().toString().padStart(2,"0")+":"+d.getMinutes().toString().padStart(2,"0");
    var dateStr=d.toLocaleDateString(anLoc(),{day:"2-digit",month:"short"});
    rGrp.appendChild(row("","#5856d6",p.game,anCat(p.cat),dateStr+" "+hm,""));
   });
  }

  // Reset
  var resetSec=div("as-section");page.appendChild(resetSec);
  var resetB=document.createElement("button");resetB.className="as-btn as-btn-destructive";resetB.textContent=T("ui_reset_tutti_i_dati");
  resetB.onclick=function(){
   if(!confirm(T("ui_cancellare_tutti_i_dati_analytics")))return;
   ANALYTICS={plays:[],ratings:{},menuClicks:{}};saveA();
   // Per i dati del locale si segna da quando ricominciare a contare (i vecchi dati non si vedono più)
   var v=filosVenue();
   if(v&&fbDB){var pr=pubProfileCached(v)||{};pr.resetAt=Date.now();pubProfileSave(v,pr,function(ok){S.anRemote=null;if(!ok)alert(T("anResetErr"));renderAnalytics();});}
   else renderAnalytics();
  };
  resetSec.appendChild(resetB);

 // ═══════════════════════════════════════════════
 // TAB MENU
 // ═══════════════════════════════════════════════
 } else if(S.settingsTab==="menu"){
  // ── PROPOSTA DEL MOMENTO (in alto, tranne dentro la pagina di un prodotto) ──
  var _ei=S.menuEdItem;if(!(_ei&&MENU[_ei.tab]&&MENU[_ei.tab][_ei.idx]))renderOfferAdmin(page);
  var mWrap=div("med-wrap");page.appendChild(mWrap);
  renderMenuEditor(mWrap);

 // ═══════════════════════════════════════════════
 // TAB REPORT PDF
 // ═══════════════════════════════════════════════
 } else if(S.settingsTab==="report"){
  var pubName2="";try{pubName2=localStorage.getItem("filos_pub_name")||T("ui_il_tuo_locale");}catch(e){}

  section(T("ui_periodo"),[ 
   (function(){var r=div("as-row");var body=div("as-row-body");body.appendChild(Object.assign(div("as-row-label"),{textContent:T("ui_seleziona_periodo")}));
   var sel=document.createElement("select");sel.className="as-input";sel.style.cssText="font-size:15px;background:transparent;color:var(--dark,#111);border:none;outline:none;width:100%;";
   [["oggi",T("ui_oggi")],["settimana",T("ui_questa_settimana")],["mese",T("ui_questo_mese")],["trimestre",T("ui_ultimo_trimestre")],["tutto",T("ui_tutto")]].forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];sel.appendChild(op);});
   body.appendChild(sel);r.appendChild(body);r._sel=sel;return r;})()
  ]);

  var periodRow=page.querySelector(".as-group .as-row");

  var repSec=div("as-section");page.appendChild(repSec);
  var genBtn=document.createElement("button");genBtn.className="as-btn as-btn-pdf";genBtn.textContent=T("ui_genera_e_scarica_pdf");
  genBtn.onclick=function(){
   var period=periodRow&&periodRow._sel?periodRow._sel.value:"tutto";
   generatePDFReport(pubName2,period);
  };
  repSec.appendChild(genBtn);

  anRefresh(false);
  section(T("ui_cosa_include_il_report"),[
   row("","#5856d6",T("ui_partite_totali_e_giornaliere"),T("ui_conteggio_per_periodo"),"",""),
   row("","#ff9f0a",T("ui_giochi_piu_popolari"),T("ui_top_10_con_barra_di"),"",""),
   row("","#34c759",T("ui_menu_piu_richiesti_2"),T("ui_click_su_drink_e_food"),"",""),
   row("","#ff9f0a",T("ui_valutazioni_medie"),T("ui_per_gioco"),"",""),
   row("","#636366",T("ui_tempo_di_gioco"),T("ui_totale_e_per_gioco"),"",""),
   row("","#3478f6",T("anLinkClicks"),T("anLinkSub"),"",""),
   row("","#ff3b30",T("anOffer"),T("anOfferSub"),"","")
  ]);

 // ═══════════════════════════════════════════════
 // TAB SERATE SPECIALI
 // ═══════════════════════════════════════════════
 } else if(S.settingsTab==="speciali"){
  var qzEnabled=false;try{qzEnabled=localStorage.getItem("filos_quizzone")==="1";}catch(e){}
  section(T("ui_giochi_speciali"),[
   toggleRow("","#ff3b30","Quizzone",T("ui_quiz_multiplayer_per_la_serata"),qzEnabled,function(on){try{localStorage.setItem("filos_quizzone",on?"1":"0");}catch(e){}})
  ]);

 // ═══════════════════════════════════════════════
 // TAB ADMIN
 // ═══════════════════════════════════════════════
 } else if(S.settingsTab==="eventi"){
  var evBox=div("ev-priv");page.appendChild(evBox);
  if(typeof evRenderMgr==="function")evRenderMgr(evBox);
 } else if(S.settingsTab==="admin"){
  if(!fbDB){
   section(T("ui_stato"),[row("","#ff3b30",T("ui_firebase_non_disponibile"),T("ui_controlla_la_connessione"),"","")]);
  } else {
   var eventoRef=fbRef(fbDB,"filos_admin/evento");
   var ldGrp=section("",[row("","",T("anLoading"),"","","")]);var ldDone=false;
   function ldClear(){if(ldDone)return false;ldDone=true;try{ldGrp.parentNode.remove();}catch(e){}return S.screen==="analytics"&&S.settingsTab==="admin";}
   setTimeout(function(){if(ldClear())section(T("ui_errore"),[row("","#ff3b30",T("ui_impossibile_leggere_firebase"),T("ui_controlla_la_connessione"),"","")]);},10000);
   fbGet(eventoRef).then(function(snap){
    if(!ldClear())return;
    var ev=snap.val()||{attivo:false,nome:"",pubs:[]};
    var rEvNome=inputRow("","#ff9f0a",T("ui_nome_evento"),T("ui_es_quizzone_del_mercoledi"),ev.nome||"",50);
    var pubsRow=div("as-row");var pubBody=div("as-row-body");pubBody.appendChild(Object.assign(div("as-row-label"),{textContent:T("ui_codici_pub_partecipanti")}));
    var ta=document.createElement("textarea");ta.style.cssText="width:100%;background:none;border:none;outline:none;font-family:'SF Mono',monospace;font-size:13px;color:var(--dark,#111);resize:none;padding:6px 0;";ta.rows=4;ta.value=(ev.pubs||[]).join("\n");ta.placeholder="osteria_mario\nbar_centrale";
    pubBody.appendChild(ta);pubsRow.appendChild(pubBody);

    var isAttivo=ev.attivo||false;
    var togEv=toggleRow("","#34c759",T("ui_evento_attivo"),T("ui_visibile_a_tutti_i_pub"),isAttivo,function(on){isAttivo=on;});

    section(T("ui_evento_in_corso"),[rEvNome,pubsRow,togEv]);

    var adminBanner=savedBanner(page);
    var adminSec=div("as-section");page.appendChild(adminSec);
    var saveAdminB=document.createElement("button");saveAdminB.className="as-btn as-btn-primary";saveAdminB.textContent=T("adminSave");
    saveAdminB.onclick=function(){
     var pubList=ta.value.split("\n").map(function(s){return s.trim().toLowerCase();}).filter(Boolean);
     fbSet(eventoRef,{attivo:isAttivo,nome:rEvNome._input.value.trim(),pubs:pubList,ts:Date.now()}).then(function(){
      adminBanner.textContent=T("adminSaved");setTimeout(function(){adminBanner.textContent="";},2500);
     }).catch(function(){adminBanner.style.color="#ff3b30";adminBanner.textContent=T("ui_errore_salvataggio");});
    };
    adminSec.appendChild(saveAdminB);
   }).catch(function(){if(ldClear())section(T("ui_errore"),[row("","#ff3b30",T("ui_impossibile_leggere_firebase"),T("ui_controlla_la_connessione"),"","")]);});
  }
 }
}

function anLoc(){return LANG==="en"?"en-GB":LANG==="es"?"es-ES":"it-IT";}
function anCat(c){var k="cat"+String(c||"").charAt(0).toUpperCase()+String(c||"").slice(1);var v=T(k);if(v===k)return c;v=v.toLowerCase();return v.charAt(0).toUpperCase()+v.slice(1);}
function generatePDFReport(pubName, period){
 // Calcola range temporale
 var now=Date.now();var fromTs=0;
 var periodLabel=T("ui_tutto_il_periodo");
 if(period==="oggi"){fromTs=new Date().setHours(0,0,0,0);periodLabel=T("ui_oggi_2")+new Date().toLocaleDateString(anLoc(),{weekday:"long",day:"2-digit",month:"long",year:"numeric"});}
 else if(period==="settimana"){var d=new Date();d.setDate(d.getDate()-d.getDay()+1);d.setHours(0,0,0,0);fromTs=d.getTime();periodLabel=T("ui_settimana_corrente");}
 else if(period==="mese"){var d=new Date();d.setDate(1);d.setHours(0,0,0,0);fromTs=d.getTime();periodLabel=T("ui_mese")+new Date().toLocaleDateString(anLoc(),{month:"long",year:"numeric"});}
 else if(period==="trimestre"){var d=new Date();d.setMonth(d.getMonth()-2);d.setDate(1);d.setHours(0,0,0,0);fromTs=d.getTime();periodLabel=T("ui_ultimo_trimestre");}

 // Filtra dati (quelli del locale se disponibili)
 var AD=anData();
 var plays=AD.plays.filter(function(p){return p.ts>=fromTs;});
 var total=plays.length;
 var days={};plays.forEach(function(p){days[new Date(p.ts).toDateString()]=1;});
 var dayCount=Object.keys(days).length;

 // Tempo totale
 var totalSec=0;plays.forEach(function(p){totalSec+=(p.dur||0);});
 function fmtT(s){if(!s||s===0)return"0 min";if(s<60)return s+"s";if(s<3600)return Math.floor(s/60)+"m "+Math.floor(s%60)+"s";return Math.floor(s/3600)+"h "+Math.floor((s%3600)/60)+"m";}

 // Giochi top
 var gc={};plays.forEach(function(p){gc[p.game]=(gc[p.game]||0)+1;});
 var topGames=[];for(var k in gc)topGames.push([k,gc[k]]);topGames.sort(function(a,b){return b[1]-a[1];});
 var maxG=topGames.length?topGames[0][1]:1;

 // Valutazioni
 var allRatings={};
 if(AD.ratingList){AD.ratingList.forEach(function(r){if(r.ts<fromTs)return;if(!allRatings[r.game])allRatings[r.game]={t:0,c:0};allRatings[r.game].t+=r.stars;allRatings[r.game].c++;});}
 else{for(var k in AD.ratings){if(AD.ratings[k].c>0)allRatings[k]=AD.ratings[k];}}
 var rVals=Object.values(allRatings);
 var avgR=rVals.length?(rVals.reduce(function(s,r){return s+r.t/r.c;},0)/rVals.length).toFixed(1):"—";

 // Menu clicks
 var menuCount={};
 if(AD.menuList){AD.menuList.forEach(function(m){if(m.ts>=fromTs)menuCount[m.key]=(menuCount[m.key]||0)+1;});}else menuCount=AD.menuClicks;
 var menuArr=[],offerN=0;for(var k in menuCount){if(k.indexOf("offerta:")===0){offerN+=menuCount[k];continue;}var ci=k.indexOf(":");menuArr.push({tab:k.slice(0,ci),name:ci>=0?k.slice(ci+1):k,count:menuCount[k]});}
 var linkClicks=(AD.linkList||[]).filter(function(l){return l.ts>=fromTs;}).length;
 menuArr.sort(function(a,b){return b.count-a.count;});
 var totalClicks=menuArr.reduce(function(s,m){return s+m.count;},0);

 // Orari di punta
 var hourMap={};plays.forEach(function(p){var h=new Date(p.ts).getHours();hourMap[h]=(hourMap[h]||0)+1;});
 var peakHour="—";var peakCount=0;for(var h in hourMap){if(hourMap[h]>peakCount){peakCount=hourMap[h];peakHour=h+":00–"+(parseInt(h)+1)+":00";}}

 // Ora report
 var reportDate=new Date().toLocaleDateString(anLoc(),{weekday:"long",day:"2-digit",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});

 // Bar SVG
 function bar(pct,color){return '<div style="height:8px;background:#f0f0f0;border-radius:4px;overflow:hidden;flex:1;"><div style="width:'+Math.round(pct)+'%;height:100%;background:'+(color||"#1A1D21")+';border-radius:4px;"></div></div>';}

 // HTML del report
 function esc(x){return String(x==null?"":x).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
 pubName=esc(pubName);
 var html='<!DOCTYPE html><html lang="'+LANG+'"><head><meta charset="UTF-8"><title>Report '+pubName+'</title><style>';
 html+='*{box-sizing:border-box;margin:0;padding:0;}body{font-family:-apple-system,"Helvetica Neue",sans-serif;color:#111;background:#fff;padding:32px;max-width:800px;margin:0 auto;}';
 html+='h1{font-size:28px;font-weight:700;margin-bottom:4px;}h2{font-size:16px;font-weight:600;color:#333;margin:28px 0 10px;border-bottom:1.5px solid #e0e0e0;padding-bottom:6px;}';
 html+='.sub{font-size:14px;color:#666;margin-bottom:20px;}.header-meta{font-size:12px;color:#999;margin-top:4px;}';
 html+='.stat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:8px;}';
 html+='.stat-box{background:#f7f7f7;border-radius:10px;padding:14px 16px;}.stat-val{font-size:26px;font-weight:700;line-height:1;}.stat-label{font-size:11px;color:#888;margin-top:4px;text-transform:uppercase;letter-spacing:.5px;}';
 html+='.bar-row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid #f0f0f0;font-size:13px;}';
 html+='.bar-row:last-child{border-bottom:none;}.bar-rank{width:18px;color:#aaa;text-align:right;flex-shrink:0;}.bar-name{min-width:120px;max-width:200px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0;}';
 html+='.bar-val{min-width:48px;text-align:right;color:#666;flex-shrink:0;}';
 html+='.footer{margin-top:36px;padding-top:16px;border-top:1px solid #e0e0e0;font-size:11px;color:#aaa;text-align:center;}';
 html+='@media print{body{padding:16px;}button{display:none!important;}}';
 html+='</style></head><body>';

 html+='<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;">';
 html+='<div><h1>'+pubName+'</h1><div class="sub">'+periodLabel+'</div></div>';
 html+=T("ui_generato_il")+reportDate+'</div></div>';

 html+='<div class="stat-grid">';
 html+='<div class="stat-box"><div class="stat-val">'+total+T("ui_partite");
 html+='<div class="stat-box"><div class="stat-val">'+dayCount+T("ui_giorni_attivi");
 html+='<div class="stat-box"><div class="stat-val">'+fmtT(totalSec)+T("ui_tempo_totale_2");
 html+='<div class="stat-box"><div class="stat-val">'+avgR+T("ui_valutazione_2");
 html+='</div>';

 html+='<div class="stat-grid" style="grid-template-columns:1fr 1fr;margin-top:12px;">';
 html+='<div class="stat-box"><div class="stat-val">'+totalClicks+T("ui_click_menu");
 html+='<div class="stat-box"><div class="stat-val">'+peakHour+T("ui_ora_di_punta");
 html+='</div>';
 html+='<div class="stat-grid" style="grid-template-columns:1fr 1fr;margin-top:12px;"><div class="stat-box"><div class="stat-val">'+linkClicks+'</div><div class="stat-label">'+T("anLinkClicks")+'</div></div><div class="stat-box"><div class="stat-val">'+offerN+'</div><div class="stat-label">'+T("anOffer")+'</div></div></div>';

 if(topGames.length){
  html+=T("ui_giochi_piu_giocati_2");
  topGames.slice(0,10).forEach(function(g,i){
   html+='<div class="bar-row"><span class="bar-rank">'+(i+1)+'</span><span class="bar-name">'+esc(g[0])+'</span>'+bar(g[1]/maxG*100,"#1A1D21")+'<span class="bar-val">'+g[1]+T("ui_pt");
  });
 }

 if(menuArr.length){
  var maxM=menuArr[0].count;
  html+=T("ui_menu_piu_richiesti_3");
  menuArr.slice(0,10).forEach(function(m,i){
   var icon="";
   html+='<div class="bar-row"><span class="bar-rank">'+(i+1)+'</span><span class="bar-name">'+icon+' '+esc(m.name)+'</span>'+bar(m.count/maxM*100,"#FFBE00")+'<span class="bar-val">'+m.count+T("ui_x");
  });
 }

 if(Object.keys(allRatings).length){
  var ratArr=[];for(var k in allRatings)ratArr.push([k,allRatings[k]]);
  ratArr.sort(function(a,b){return (b[1].t/b[1].c)-(a[1].t/a[1].c);});var maxRat=5;
  html+=T("ui_valutazioni_per_gioco");
  ratArr.slice(0,10).forEach(function(r,i){
   var avg=(r[1].t/r[1].c).toFixed(1);
   html+='<div class="bar-row"><span class="bar-rank">'+(i+1)+'</span><span class="bar-name">'+esc(r[0])+'</span>'+bar(r[1].t/r[1].c/5*100,"#FFBE00")+'<span class="bar-val">&nbsp;'+avg+'</span></div>';
  });
 }

 html+=T("ui_fil_s_report_analitico_i");
 html+='<br><button onclick="window.print()" style="display:block;margin:0 auto;padding:12px 32px;background:#1A1D21;color:#fff;border:none;border-radius:8px;font-size:16px;font-weight:600;cursor:pointer;">'+T("anPrint")+'</button>';
 html+='</body></html>';

 var win=window.open("","_blank","width=860,height=700");
 if(win){win.document.write(html);win.document.close();}
 else{alert(T("ui_il_popup_e_stato_bloccato"));}
}


function pinPress(d){
 if(S.pinInput.length>=4)return;S.pinInput+=String(d);
 if(S.pinInput.length===4){
 if(pinAttempt(S.pinInput)){S.pinOK=true;S.pinErr=false;render();}
 else{S.pinErr=true;setTimeout(function(){S.pinInput="";S.pinErr=false;renderAnalytics();},800);renderAnalytics();}
 }else{renderAnalytics();}
}


function renderConnect(){
 clr();
 // Schermata a tutto schermo, layout fisso, no scroll
 // Misura header reale
 var hdrEl=document.querySelector(".hdr");
 var hdrH=hdrEl?hdrEl.offsetHeight:76;
 var availH=window.innerHeight-hdrH;

 var wrap=document.createElement("div");
 wrap.style.cssText="width:100%;height:"+availH+"px;background:#faf7f2;display:flex;flex-direction:column;";

 // ── CONTENT ── (occupa tutto lo spazio rimasto)
 var content=document.createElement("div");
 content.style.cssText="flex:1;display:flex;flex-direction:column;height:100%;";

 if(fbIsHost && fbRoomCode){
 // ── HOST: codice grande centrato ──
 var hostWrap=document.createElement("div");
 hostWrap.style.cssText="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;gap:12px;";
 var lbl=document.createElement("div");
 lbl.style.cssText="font-size:11px;font-weight:700;letter-spacing:2px;color:#999;text-transform:uppercase;";
 lbl.textContent=T("codeRoomLabel");
 var codeEl=document.createElement("div");
 codeEl.style.cssText="font-size:72px;font-weight:900;letter-spacing:16px;color:var(--orange);font-family:'Space Grotesk',sans-serif;line-height:1;";
 codeEl.textContent=fbRoomCode;
 var sub=document.createElement("div");
 sub.style.cssText="font-size:14px;color:#888;text-align:center;max-width:260px;line-height:1.5;";
 sub.textContent=T("otherDevicesCode");
 var disc=document.createElement("button");
 disc.style.cssText="margin-top:24px;padding:12px 28px;background:transparent;border:2px solid #ddd;border-radius:20px;font-family:inherit;font-weight:600;font-size:14px;cursor:pointer;color:#888;";
 disc.textContent=T("closeRoom");
 disc.onclick=function(){fbLeaveRoom();render();};
 hostWrap.appendChild(lbl);
 hostWrap.appendChild(codeEl);
 hostWrap.appendChild(sub);
 hostWrap.appendChild(disc);
 content.appendChild(hostWrap);

 } else if(!fbIsHost && fbRoomCode){
 // ── CLIENT: connesso ──
 var clientWrap=document.createElement("div");
 clientWrap.style.cssText="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;gap:12px;";
 var lbl2=document.createElement("div");
 lbl2.style.cssText="font-size:11px;font-weight:700;letter-spacing:2px;color:#999;text-transform:uppercase;";
 lbl2.textContent=T("connectedRoom");
 var codeEl2=document.createElement("div");
 codeEl2.style.cssText="font-size:72px;font-weight:900;letter-spacing:16px;color:var(--teal);font-family:'Space Grotesk',sans-serif;line-height:1;";
 codeEl2.textContent=fbRoomCode;
 var sub2=document.createElement("div");
 sub2.style.cssText="font-size:14px;color:#888;text-align:center;";
 sub2.textContent=T("syncedHost");
 var disc2=document.createElement("button");
 disc2.style.cssText="margin-top:24px;padding:12px 28px;background:transparent;border:2px solid #ddd;border-radius:20px;font-family:inherit;font-weight:600;font-size:14px;cursor:pointer;color:#888;";
 disc2.textContent=T("disconnectBtn");
 disc2.onclick=function(){fbLeaveRoom();render();};
 clientWrap.appendChild(lbl2);
 clientWrap.appendChild(codeEl2);
 clientWrap.appendChild(sub2);
 clientWrap.appendChild(disc2);
 content.appendChild(clientWrap);

 } else {
 // ── NON CONNESSO: due pannelli affiancati/sovrapposti ──
 // Su schermo largo: side by side. Su mobile: top/bottom al 50% ciascuno
 var panels=document.createElement("div");
 panels.style.cssText="flex:1;display:flex;flex-direction:row;overflow:hidden;min-height:0;height:100%;width:100%;";
 if(window.innerWidth<600) panels.style.flexDirection="column";

 // Stile comune per i blocchi interni — stessa altezza fissa per ogni riga
 // Struttura: [label 20px] [desc 44px] [elemento centrale 80px] [bottone 52px]
 // Tutto allineato alla stessa baseline tra i due pannelli

 function makePanel(bg,border){
 var p=document.createElement("div");
 p.style.cssText="flex:1;height:100%;display:flex;align-items:center;justify-content:center;padding:0 40px;background:"+bg+";"+border;
 return p;
 }
 function makeInner(){
 var i=document.createElement("div");
 i.style.cssText="display:flex;flex-direction:column;align-items:center;gap:24px;width:100%;max-width:300px;";
 return i;
 }
 function makeRow(h){
 var r=document.createElement("div");
 r.style.cssText="display:flex;align-items:center;justify-content:center;width:100%;"+(h?"min-height:"+h+"px;":"");
 return r;
 }

 var panelA=makePanel("#fff","border-right:1px solid #e8e4dc;");
 var panelB=makePanel("#f5f1eb","");

 // ── RIGA 1: label ──
 var rowA1=makeRow(24); var rowB1=makeRow(24);
 var lA=document.createElement("div");
 lA.style.cssText="font-size:11px;font-weight:700;letter-spacing:2.5px;color:#c0bab0;text-transform:uppercase;";
 lA.textContent=T("iAmHost");
 var lB=document.createElement("div");
 lB.style.cssText="font-size:11px;font-weight:700;letter-spacing:2.5px;color:#c0bab0;text-transform:uppercase;";
 lB.textContent=T("iJoin");
 rowA1.appendChild(lA); rowB1.appendChild(lB);

 // ── RIGA 2: descrizione ──
 var rowA2=makeRow(48); var rowB2=makeRow(48);
 var dA=document.createElement("div");
 dA.style.cssText="font-size:16px;color:#555;text-align:center;line-height:1.4;";
 dA.textContent=T("creatingRoom");
 var dB=document.createElement("div");
 dB.style.cssText="font-size:16px;color:#555;text-align:center;line-height:1.4;";
 dB.textContent=T("enterHostCode");
 rowA2.appendChild(dA); rowB2.appendChild(dB);

 // ── RIGA 3: elemento centrale (bottone→codice / input) ──
 var rowA3=makeRow(90); var rowB3=makeRow(90);

 // Pannello A: zona che passa da bottone a codice
 var codeZone=document.createElement("div");
 codeZone.style.cssText="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;height:90px;";
 var createBtn=document.createElement("button");
 createBtn.style.cssText="padding:18px 42px;background:var(--dark);color:#fff;border:none;border-radius:50px;font-family:inherit;font-weight:800;font-size:17px;letter-spacing:1px;cursor:pointer;white-space:nowrap;";
 createBtn.textContent=T("createRoom");
 createBtn.onclick=function(){
 createBtn.textContent="";
 createBtn.disabled=true;
 fbCreateRoom(function(code,err){
 if(err){ createBtn.textContent=T("createRoom"); createBtn.disabled=false; return; }
 codeZone.innerHTML="";
 var codeNum=document.createElement("div");
 codeNum.style.cssText="font-size:62px;font-weight:900;letter-spacing:12px;color:var(--orange);font-family:'Space Grotesk',sans-serif;line-height:1;";
 codeNum.textContent=code;
 codeZone.appendChild(codeNum);
 });
 };
 codeZone.appendChild(createBtn);
 rowA3.appendChild(codeZone);

 // Pannello B: input codice
 var joinStatus=null;
 var codeInput=document.createElement("input");
 codeInput.type="tel"; codeInput.inputMode="numeric";
 codeInput.placeholder="· · · ·"; codeInput.maxLength=4;
 codeInput.style.cssText="width:200px;height:72px;padding:0 12px;font-size:40px;font-weight:900;text-align:center;letter-spacing:10px;border:3px solid #ddd;border-radius:16px;font-family:'Space Grotesk',sans-serif;outline:none;background:#fff;color:var(--dark);transition:border-color 0.2s;box-sizing:border-box;";
 codeInput.oninput=function(){
 this.value=this.value.replace(/[^0-9]/g,"").slice(0,4);
 var full=this.value.length===4;
 this.style.borderColor=full?"var(--teal)":"var(--orange)";
 joinBtn.style.cssText=joinBtn.style.cssText.replace(/background:[^;]+/,"background:"+(full?"var(--teal)":"#ccc"));
 if(joinStatus) joinStatus.textContent="";
 };
 codeInput.onfocus=function(){ if(this.value.length!==4) this.style.borderColor="var(--orange)"; };
 codeInput.onblur=function(){ if(this.value.length!==4) this.style.borderColor="#ddd"; };
 rowB3.appendChild(codeInput);

 // ── RIGA 4: bottone azione ──
 var rowA4=makeRow(56); var rowB4=makeRow(56);

 // A: T("closeRoom") — appare dopo creazione
 var closeBtnRow=document.createElement("div");
 closeBtnRow.style.cssText="height:56px;display:flex;align-items:center;justify-content:center;width:100%;";
 // (inizialmente vuoto, appare dopo crea)
 // aggiunto dinamicamente nel click di createBtn
 rowA4.appendChild(closeBtnRow);

 // Aggiorno createBtn per mostrare anche chiudi
 var _origClick=createBtn.onclick;
 createBtn.onclick=function(){
 createBtn.textContent=""; createBtn.disabled=true;
 fbCreateRoom(function(code,err){
 if(err){ createBtn.textContent=T("createRoom"); createBtn.disabled=false; return; }
 codeZone.innerHTML="";
 var codeNum=document.createElement("div");
 codeNum.style.cssText="font-size:62px;font-weight:900;letter-spacing:12px;color:var(--orange);font-family:'Space Grotesk',sans-serif;line-height:1;";
 codeNum.textContent=code;
 codeZone.appendChild(codeNum);
 // mostra sottotitolo in riga 2 e chiudi in riga 4
 dA.textContent=T("othersInsertCode");
 closeBtnRow.innerHTML="";
 var cb=document.createElement("button");
 cb.style.cssText="padding:10px 24px;background:transparent;border:2px solid #ddd;border-radius:20px;font-family:inherit;font-weight:600;font-size:13px;cursor:pointer;color:#aaa;";
 cb.textContent=T("closeRoom");
 cb.onclick=function(){fbLeaveRoom();render();};
 closeBtnRow.appendChild(cb);
 });
 };

 var joinBtn=document.createElement("button");
 joinBtn.style.cssText="padding:18px 42px;background:#ccc;color:#fff;border:none;border-radius:50px;font-family:inherit;font-weight:800;font-size:17px;letter-spacing:1px;cursor:pointer;transition:background 0.2s;white-space:nowrap;";
 joinBtn.textContent=T("enterRoom");
 joinBtn.onclick=function(){
 var code=codeInput.value.trim();
 if(code.length<4){ codeInput.focus(); return; }
 joinBtn.textContent=""; joinBtn.disabled=true; codeInput.disabled=true;
 fbJoinRoom(code,function(ok,err){
 if(ok){ setTimeout(function(){render();},600); }
 else {
 codeInput.value=""; codeInput.style.borderColor="#ddd";
 joinBtn.textContent=T("enterRoom"); joinBtn.disabled=false;
 joinBtn.style.cssText=joinBtn.style.cssText.replace(/background:[^;]+/,"background:#ccc");
 codeInput.disabled=false; codeInput.focus();
 if(!joinStatus){ joinStatus=document.createElement("div"); joinStatus.style.cssText="font-size:13px;color:#c62828;text-align:center;position:absolute;bottom:16px;"; rowB4.style.position="relative"; rowB4.appendChild(joinStatus); }
 joinStatus.textContent=" "+err;
 }
 });
 };
 rowB4.appendChild(joinBtn);

 // Assembla pannelli
 var innerA=makeInner(); innerA.appendChild(rowA1); innerA.appendChild(rowA2); innerA.appendChild(rowA3); innerA.appendChild(rowA4); panelA.appendChild(innerA);
 var innerB=makeInner(); innerB.appendChild(rowB1); innerB.appendChild(rowB2); innerB.appendChild(rowB3); innerB.appendChild(rowB4); panelB.appendChild(innerB);
 panels.appendChild(panelA);
 panels.appendChild(panelB);
 content.appendChild(panels);
 }

 wrap.appendChild(content);
 document.getElementById("app").appendChild(wrap);
}

// ═══════════════════════════════════════════════════════════════
// QUIZZONE — Clone Kahoot con Firebase multiplayer
// ═══════════════════════════════════════════════════════════════

var QZ = {
 questions: [], // domande mescolate per questa partita
 qIdx: 0, // indice domanda corrente
 players: {}, // { nickname: { score, lastPoints, answered } }
 myNickname: '', // nickname del giocatore locale
 timer: null, // interval del countdown
 timerSec: 0, // secondi rimasti
 timerMax: 20, // secondi totali per risposta
 qStartTime: 0, // timestamp inizio domanda
 myAnswer: null, // risposta scelta dal giocatore locale
 answered: false, // ha già risposto questa domanda
 showAnswer: false, // host sta mostrando la risposta
 phase: 'lobby', // lobby | question | answer | leaderboard | end
};

// Il resto della logica (Quizzone, render(), Chi paga, inviti) vive in index.html.

// ══════════════════════════════════════════
// STESSO STILE PER TUTTE LE SCHERMATE DI GIOCO
// Le schermate che non hanno già la scheda dei giochi (intestazione colorata della categoria,
// "Torna ai giochi" ed "Esci", titolo del gioco) vengono messe dentro la stessa scheda.
// Il pulsante "Indietro" in alto, se c'è, diventa il "Torna ai giochi" della scheda.
// ══════════════════════════════════════════
var SHELL_SKIP={home:1,games:1,end:1,onboarding:1,splash:1,analytics:1,starter:1,qplay:1,quiz:1,chipaga:1,terms:1,legal:1,connect:1,game:1,riddle:1};
var SHELL_TITLES={cdr:"codiceTitle",codice_secret:"codiceTitle",codice:"codiceTitle",codice_win:"codiceTitle",agr:"ui_anno_giusto",pdr:"pdrTitle",fgr:"fgrTitle",lgr:"lgrTitle",qxr:"qvTitle",ocr:"ocTitle",tpr:"tpTitle"};
function shellTitle(){
 // Anno giusto di Natale ognuno col suo telefono: titolo della versione di Natale
 if(S.screen==="agr"&&typeof agrDeck==="function"&&agrDeck())return agrTitle();
 var k=SHELL_TITLES[S.screen];
 if(k){[typeof pdrStrings,typeof fgrStrings,typeof lgrStrings,typeof ocStrings,typeof tpStrings,typeof cdrStrings].forEach(function(){});try{if(k==="pdrTitle"&&typeof pdrStrings==="function")pdrStrings();if(k==="fgrTitle"&&typeof fgrStrings==="function")fgrStrings();if(k==="lgrTitle"&&typeof lgrStrings==="function")lgrStrings();if(k==="ocTitle"&&typeof ocStrings==="function")ocStrings();if(k==="tpTitle"&&typeof tpStrings==="function")tpStrings();if(typeof cdrStrings==="function")cdrStrings();}catch(e){}
  var v=T(k);if(v&&v!==k)return v;}
 var g=(typeof curGame==="function")?curGame():null;
 return g&&g.name?g.name:"";
}
function shellWrap(){
 var root=document.getElementById("root");if(!root||!root.firstChild)return;
 // Se la scheda ha già "Torna ai giochi", il pulsante "Indietro" in alto è un doppione
 if(root.querySelector(".card-nav-btn.back")){var lf=document.getElementById("hdrLeft");if(lf&&lf.firstChild)lf.innerHTML="";}
 if(SHELL_SKIP[S.screen])return;
 if(root.querySelector(".dcard,.dhdr,.shell-card"))return;
 if(root.querySelector(".mw-reveal-screen"))return;
 var title=shellTitle();if(!title)return;
 var cat=getCatById(S.cat)||getCatById("relax")||{};
 var left=document.getElementById("hdrLeft");var backBtn=left&&left.querySelector("button");
 var backFn=backBtn&&backBtn.onclick?backBtn.onclick:goBackToGames;
 if(left)left.innerHTML="";
 var panel=div("panel shell-panel");var card=div("dcard shell-card");panel.appendChild(card);
 var hdr=div("dhdr");hdr.style.background=(typeof CAT_PASTEL!=="undefined"&&CAT_PASTEL[S.cat])?CAT_PASTEL[S.cat]:(cat.bg||"#F2F4F7");card.appendChild(hdr);
 var top=div("dhdr-top");hdr.appendChild(top);
 if(SHELL_BACKONLY[S.screen]){
  // Mr. White: solo «Indietro» (niente «Torna ai giochi» ed «Esci»)
  top.appendChild(btn("card-nav-btn back",T("backBtn"),function(e){backFn.call(this,e);}));
 } else {
 top.appendChild(btn("card-nav-btn back",T("backToGames"),function(e){backFn.call(this,e);}));
 top.appendChild(btn("card-nav-btn",T("exitBtn"),function(){if(SHELL_REMOTE[S.screen]){backFn.call(this);if(S.screen!=="home")goHome();}else goHome();}));
 }
 hdr.appendChild(div("dtitle",title));
 var body=div("dbody shell-body");card.appendChild(body);
 while(root.firstChild)body.appendChild(root.firstChild);
 root.appendChild(panel);
 // Il titolo del gioco non si ripete dentro la scheda
 var low=String(title).toLowerCase().trim();
 [].forEach.call(body.querySelectorAll(".codice-big,.mw-title,.quiz-level-title,.intesa-title,.qv-title,.nc-title,.alfa-title"),function(e){if(String(e.textContent||"").toLowerCase().trim()===low)e.remove();});
}
var SHELL_BACKONLY={mrwhite_setup:1,mrwhite:1,sc_setup:1,sc_play:1,sc_rank:1,t10_setup:1,t10_play:1,t10_rank:1};
var SHELL_REMOTE={cdr:1,agr:1,pdr:1,fgr:1,lgr:1,qxr:1,ocr:1,tpr:1};
(function(){
 function start(){
  var root=document.getElementById("root");if(!root||typeof MutationObserver==="undefined")return;
  var busy=false;
  new MutationObserver(function(){if(busy)return;busy=true;try{shellWrap();}catch(e){}busy=false;}).observe(root,{childList:true});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();

// ══════════════════════════════════════════
// PULIZIA AUTOMATICA DEI DATI TEMPORANEI (privacy)
// Le stanze delle partite a distanza (nomi e risposte) e gli inviti non devono restare sul server.
// Ogni telefono, al massimo una volta ogni 6 ore, cancella:
//  - le stanze senza attività da più di 6 ore (si guarda l'orario più recente salvato nella stanza);
//  - gli inviti più vecchi di 10 minuti (di solito li cancella già chi li manda dopo 30 secondi).
// ══════════════════════════════════════════
var CLEAN_EVERY=6*3600*1000,ROOM_TTL=6*3600*1000,INV_TTL=10*60*1000;
function roomLastActivity(o,depth){
 var best=0;if(!o||typeof o!=="object"||depth>7)return 0;
 for(var k in o){if(!Object.prototype.hasOwnProperty.call(o,k))continue;var v=o[k];
  if(typeof v==="number"&&v>1e12&&v<4e12&&/^(created|t|ts|at|qt|st|en|joined)$/.test(k)){if(v>best)best=v;}
  else if(v&&typeof v==="object"){var b=roomLastActivity(v,depth+1);if(b>best)best=b;}}
 return best;
}
function filosCleanup(){
 try{
  if(!window.fbDB||!fbGet||!fbRef||!fbRemove)return;
  var last=0;try{last=+localStorage.getItem("filos_clean_at")||0;}catch(e){}
  var now=Date.now();if(now-last<CLEAN_EVERY)return;
  // La pulizia la fa il telefono del gestore, e solo ogni tanto un cliente: con tanti telefoni non si scarica tutto da tutti
  var owner=false;try{owner=!!localStorage.getItem("filos_pub_code");}catch(e){}
  if(!owner&&Math.random()>0.1){try{localStorage.setItem("filos_clean_at",String(now));}catch(e){}return;}
  try{localStorage.setItem("filos_clean_at",String(now));}catch(e){}
  fbGet(fbRef(fbDB,"rooms")).then(function(snap){
   var all=(snap&&snap.val&&snap.val())||{};
   Object.keys(all).forEach(function(code){
    var la=roomLastActivity(all[code],0);
    // Le stanze senza nessun orario non si toccano (non si può sapere se sono in uso)
    if(la&&now-la>ROOM_TTL){
     try{fbRemove(fbRef(fbDB,"rooms/"+code)).catch(function(){});}catch(e){}
    }
   });
  }).catch(function(){});
  // Inviti scaduti: sia quelli divisi per locale (filos_invites/{locale}/{id}) sia quelli vecchi senza locale
  fbGet(fbRef(fbDB,"filos_invites")).then(function(snap){
   var all=(snap&&snap.val&&snap.val())||{};
   function old(o,k){var ts=+(o&&o.ts)||0;var m=/^inv_(\d+)/.exec(k);if(!ts&&m)ts=+m[1];return ts&&now-ts>INV_TTL;}
   Object.keys(all).forEach(function(k){var o=all[k];if(!o||typeof o!=="object")return;
    if("from" in o||"ts" in o){if(old(o,k)){try{fbRemove(fbRef(fbDB,"filos_invites/"+k)).catch(function(){});}catch(e){}}return;}
    Object.keys(o).forEach(function(k2){if(old(o[k2],k2)){try{fbRemove(fbRef(fbDB,"filos_invites/"+k+"/"+k2)).catch(function(){});}catch(e){}}});
   });
  }).catch(function(){});
 }catch(e){}
}
setTimeout(filosCleanup,8000);
