// ══ Storie dei prodotti di punta (in alto nel Menu): immagini, video caricati e link ══
// Il gestore incolla il link del reel nella scheda del prodotto: quel prodotto diventa «di punta» e compare
// tra i cerchi in alto nel Menu. YouTube (anche Shorts) e Instagram (lettore ufficiale, con la sua musica) si guardano
// dentro Filòs; TikTok apre la sua app.
var MV_TX={
 it:{
  stTitle:"Storie del prodotto (fino a 3)",stHint:"Immagini e video compaiono tra le storie in alto nel Menu, in quest'ordine. Le immagini verticali (9:16) riempiono lo schermo e restano 5 secondi.",addImg:"+ Immagine",addVid:"+ Video",addLink:"+ Link video",kImg:"Immagine",kVid:"Video",kLink:"Link {s}",del:"Togli",moveUp:"Sposta su",linkAdd:"Aggiungi",full:"Hai già 3 storie: togline una per aggiungerne un'altra.",
  imgPrep:"Preparo l'immagine…",imgSend:"Carico l'immagine…",imgOk:"Immagine caricata.",imgErr:"L'immagine non si è caricata. Riprova.",imgBad:"Questa immagine non si apre su questo telefono.",imgAcct:"Per caricare un'immagine entra con l'account del locale.",vidHint:"Video fino a 30 secondi: se è più lungo uso i primi 30.",
  label:"Video del prodotto di punta (link)",ph:"Link di YouTube Shorts, Instagram o TikTok",bad:"Questo link non va bene: usa un link di YouTube, Instagram o TikTok (inizia con https://).",
  hint:"Con il video il prodotto compare tra le storie in alto nel Menu. YouTube e Instagram si guardano dentro l'app; TikTok si apre nella sua app.",
  open:"Guarda il video",openOn:"Guarda su {s}",close:"Chiudi",prev:"Video precedente",next:"Video successivo",sound:"Attiva l'audio",
  up:"Carica un video dalla galleria",upHint:"Video fino a 30 secondi: se è più lungo uso i primi 30. Il video caricato ha la precedenza sul link.",upPrep:"Preparo il video… {p}%",upSend:"Carico il video… {p}%",upOk:"Video caricato.",upDel:"Togli il video caricato",upHas:"Video caricato",upGo:"Carica questo video",upCancel:"Annulla",
  upOff:"Il caricamento dei video non è ancora attivo. Per ora usa un link.",upAcct:"Per caricare un video entra con l'account del locale.",upBig:"Questo video è troppo pesante. Prova con un video più corto.",upErr:"Il video non si è caricato. Riprova.",upBad:"Questo video non si apre su questo telefono.",upNoRec:"Questo telefono non riesce a preparare il video. Prova con un video più corto."},
 en:{
  stTitle:"Item stories (up to 3)",stHint:"Images and videos appear among the stories at the top of the Menu, in this order. Vertical images (9:16) fill the screen and stay for 5 seconds.",addImg:"+ Image",addVid:"+ Video",addLink:"+ Video link",kImg:"Image",kVid:"Video",kLink:"{s} link",del:"Remove",moveUp:"Move up",linkAdd:"Add",full:"You already have 3 stories: remove one to add another.",
  imgPrep:"Preparing the image…",imgSend:"Uploading the image…",imgOk:"Image uploaded.",imgErr:"The image didn't upload. Try again.",imgBad:"This image can't be opened on this phone.",imgAcct:"To upload an image, sign in with the venue account.",vidHint:"Videos up to 30 seconds: if longer, the first 30 are used.",
  label:"Featured item video (link)",ph:"YouTube Shorts, Instagram or TikTok link",bad:"This link won't work: use a YouTube, Instagram or TikTok link (starting with https://).",
  hint:"With a video the item appears among the stories at the top of the Menu. YouTube and Instagram play inside the app; TikTok opens in its own app.",
  open:"Watch the video",openOn:"Watch on {s}",close:"Close",prev:"Previous video",next:"Next video",sound:"Turn on sound",
  up:"Upload a video from your gallery",upHint:"Videos up to 30 seconds: if longer, the first 30 are used. An uploaded video takes priority over the link.",upPrep:"Preparing the video… {p}%",upSend:"Uploading the video… {p}%",upOk:"Video uploaded.",upDel:"Remove the uploaded video",upHas:"Video uploaded",upGo:"Upload this video",upCancel:"Cancel",
  upOff:"Video uploads aren't active yet. Use a link for now.",upAcct:"To upload a video, sign in with the venue account.",upBig:"This video is too large. Try a shorter one.",upErr:"The video didn't upload. Try again.",upBad:"This video can't be opened on this phone.",upNoRec:"This phone can't prepare the video. Try a shorter one."},
 es:{
  stTitle:"Historias del producto (hasta 3)",stHint:"Imágenes y vídeos aparecen entre las historias arriba en la Carta, en este orden. Las imágenes verticales (9:16) llenan la pantalla y duran 5 segundos.",addImg:"+ Imagen",addVid:"+ Vídeo",addLink:"+ Enlace de vídeo",kImg:"Imagen",kVid:"Vídeo",kLink:"Enlace de {s}",del:"Quitar",moveUp:"Subir",linkAdd:"Añadir",full:"Ya tienes 3 historias: quita una para añadir otra.",
  imgPrep:"Preparando la imagen…",imgSend:"Subiendo la imagen…",imgOk:"Imagen subida.",imgErr:"La imagen no se ha subido. Inténtalo de nuevo.",imgBad:"Esta imagen no se abre en este teléfono.",imgAcct:"Para subir una imagen entra con la cuenta del local.",vidHint:"Vídeos de hasta 30 segundos: si es más largo, uso los primeros 30.",
  label:"Vídeo del producto destacado (enlace)",ph:"Enlace de YouTube Shorts, Instagram o TikTok",bad:"Este enlace no sirve: usa un enlace de YouTube, Instagram o TikTok (que empiece por https://).",
  hint:"Con el vídeo el producto aparece entre las historias arriba en la Carta. YouTube e Instagram se ven dentro de la app; TikTok se abre en su app.",
  open:"Ver el vídeo",openOn:"Ver en {s}",close:"Cerrar",prev:"Vídeo anterior",next:"Vídeo siguiente",sound:"Activar sonido",
  up:"Subir un vídeo de la galería",upHint:"Vídeos de hasta 30 segundos: si es más largo, uso los primeros 30. El vídeo subido tiene prioridad sobre el enlace.",upPrep:"Preparando el vídeo… {p}%",upSend:"Subiendo el vídeo… {p}%",upOk:"Vídeo subido.",upDel:"Quitar el vídeo subido",upHas:"Vídeo subido",upGo:"Subir este vídeo",upCancel:"Cancelar",
  upOff:"La subida de vídeos aún no está activa. Por ahora usa un enlace.",upAcct:"Para subir un vídeo entra con la cuenta del local.",upBig:"Este vídeo pesa demasiado. Prueba con uno más corto.",upErr:"El vídeo no se ha subido. Inténtalo de nuevo.",upBad:"Este vídeo no se abre en este teléfono.",upNoRec:"Este teléfono no puede preparar el vídeo. Prueba con uno más corto."}
};
function mvT(k,v){var s=(MV_TX[LANG]||MV_TX.it)[k]||MV_TX.it[k]||k;if(v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s;}
// Link accettati: solo https e solo questi siti. Ritorna {src:"yt"|"ig"|"tt", id, url} oppure null
function mvParse(u){
 u=String(u||"").trim();if(!/^https:\/\/[^\s]{6,300}$/i.test(u))return null;
 var a;try{a=new URL(u);}catch(e){return null;}
 var h=a.hostname.replace(/^www\.|^m\./,"").toLowerCase(),m;
 if(h==="youtu.be"){m=a.pathname.match(/^\/([A-Za-z0-9_-]{6,20})/);return m?{src:"yt",id:m[1],url:u}:null;}
 if(h==="youtube.com"||h==="youtube-nocookie.com"){
  m=a.pathname.match(/^\/(?:shorts|embed|live)\/([A-Za-z0-9_-]{6,20})/);if(m)return {src:"yt",id:m[1],url:u};
  var v=a.searchParams.get("v");if(v&&/^[A-Za-z0-9_-]{6,20}$/.test(v))return {src:"yt",id:v,url:u};return null;}
 if(h==="instagram.com"){m=a.pathname.match(/^\/(?:[A-Za-z0-9._]{1,30}\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]{5,40})/);
  return m?{src:"ig",id:m[2],kind:m[1]==="p"?"p":"reel",url:u}:null;}
 if(h==="tiktok.com"||h==="vm.tiktok.com"||h==="vt.tiktok.com")return {src:"tt",url:u};
 return null;
}
function mvSiteName(s){return s==="ig"?"Instagram":s==="tt"?"TikTok":"YouTube";}

// ══ Storie del prodotto: fino a 3 tra immagini, video caricati e link (decisione dell'utente del 15/12/2026) ══
// it.st = [{k:"i",ph:id}, {k:"v",f:"uid/id"}, {k:"l",u:url}] nell'ordine scelto dal gestore.
// I vecchi campi (vfile, vid) valgono ancora finché il prodotto non viene modificato.
var MV_STMAX=3,MV_IMGS=5;
function mvStOk(x){return !!x&&((x.k==="v"&&mvFileOk(x.f))||(x.k==="i"&&typeof x.ph==="string"&&/^[a-z0-9]{6,24}$/.test(x.ph))||(x.k==="l"&&!!mvParse(x.u)));}
function mvSt(it){
 if(!it)return [];
 if(Array.isArray(it.st))return it.st.filter(mvStOk).slice(0,MV_STMAX).map(function(x){return x.k==="v"?{k:"v",f:x.f}:x.k==="i"?{k:"i",ph:x.ph}:{k:"l",u:String(x.u).trim()};});
 var o=[];if(mvFileOk(it.vfile))o.push({k:"v",f:it.vfile});else if(mvParse(it.vid))o.push({k:"l",u:String(it.vid).trim()});
 return o;
}
function mvStClean(it){var a=mvSt(it);return a.length?a:null;}
// Cancella i file di tutte le storie del prodotto (prodotto eliminato o «Elimina tutto il menu»)
function mvStDeleteAll(it){
 if(!it)return;
 mvSt(it).forEach(function(x){if(x.k==="v")mvFileDelete(x.f);else if(x.k==="i"&&typeof menuPhotoDelete==="function")menuPhotoDelete(x.ph);});
 if(Array.isArray(it.st)&&mvFileOk(it.vfile))mvFileDelete(it.vfile);
}

// Immagine della galleria: lato lungo fino a 1600, JPEG più leggero finché sta sotto il limite di Firebase (600 KB)
function mvImgMake(file){
 return new Promise(function(ok,ko){
  var url=URL.createObjectURL(file),im=new Image();
  im.onload=function(){
   URL.revokeObjectURL(url);
   var w=im.naturalWidth,h=im.naturalHeight;if(!w||!h){ko(new Error("BAD"));return;}
   var L=1600,q=.86,d="";
   for(var tries=0;tries<12;tries++){
    var k=Math.min(1,L/Math.max(w,h)),W=Math.round(w*k),H=Math.round(h*k);
    var c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d");
    x.fillStyle="#000";x.fillRect(0,0,W,H);x.drawImage(im,0,0,W,H);
    d=c.toDataURL("image/jpeg",q);
    if(d.length<560000){ok(d);return;}
    if(q>.62)q-=.08;else L=Math.round(L*.85);
   }
   ko(new Error("BIG"));
  };
  im.onerror=function(){URL.revokeObjectURL(url);ko(new Error("BAD"));};
  im.src=url;
 });
}

// Colore dei bordi di un'immagine per riempire lo spazio intorno quando non è 9:16.
// side=true: l'immagine lascia spazio a destra e sinistra (colori dei bordi laterali); altrimenti sopra e sotto.
function mvEdgeBg(im,side){
 try{
  var W=60,H=Math.max(1,Math.round(60*im.naturalHeight/im.naturalWidth));
  var c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0,W,H);
  var d=x.getImageData(0,0,W,H).data;
  function avg(x0,y0,x1,y1){var r=0,g=0,b=0,n=0;for(var y=y0;y<y1;y++)for(var xx=x0;xx<x1;xx++){var i=(y*W+xx)*4;if(d[i+3]<200)continue;r+=d[i];g+=d[i+1];b+=d[i+2];n++;}
   return n?"rgb("+Math.round(r/n)+","+Math.round(g/n)+","+Math.round(b/n)+")":null;}
  var a,b2;
  if(side){a=avg(0,0,2,H);b2=avg(W-2,0,W,H);return a&&b2?"linear-gradient(90deg,"+a+" 50%,"+b2+" 50%)":null;}
  a=avg(0,0,W,2);b2=avg(0,H-2,W,H);return a&&b2?"linear-gradient(180deg,"+a+" 50%,"+b2+" 50%)":null;
 }catch(e){return null;}
}

// Editor nell'area privata: lista delle storie + pulsanti per aggiungerne
function mvEditorField(it,onSave){
 var w=div("mv-ed");
 w.appendChild(div("mv-ed-t",mvT("stTitle")));
 w.appendChild(div("mv-ed-hint",mvT("stHint")));
 var list=div("mv-st-list"),adds=div("mv-st-adds"),zone=div("mv-st-zone"),msg=div("mv-up-msg");msg.setAttribute("role","status");
 w.appendChild(list);w.appendChild(adds);w.appendChild(zone);w.appendChild(msg);
 var busy=false;
 function cur(){return mvSt(it);}
 function commit(a){if(a.length)it.st=a;else delete it.st;delete it.vid;delete it.vfile;onSave();}
 function paint(){
  list.innerHTML="";adds.innerHTML="";
  var a=cur();
  a.forEach(function(x,i){
   var r=div("mv-st-item");
   var th=div("mv-st-th");
   if(x.k==="v"){var pv=document.createElement("video");pv.src=mvFileUrl(x.f)+"#t=0.1";pv.muted=true;pv.playsInline=true;pv.setAttribute("playsinline","");pv.preload="metadata";th.appendChild(pv);}
   else if(x.k==="i"){var im=document.createElement("img");im.alt="";th.appendChild(im);
    var v=(typeof nfcCleanVenue==="function"&&typeof getPubCode==="function")?nfcCleanVenue(getPubCode()):"";
    if(typeof menuPhotoBig==="function")menuPhotoBig(v,x.ph).then(function(d){if(d)im.src=d;});}
   else {th.classList.add("lk");th.textContent=(((mvParse(x.u)||{}).src)||"").toUpperCase();}
   r.appendChild(th);
   var p=mvParse(x.u||"");
   r.appendChild(div("mv-st-k",(i+1)+". "+(x.k==="i"?mvT("kImg"):x.k==="v"?mvT("kVid"):mvT("kLink",{s:mvSiteName(p&&p.src)}))));
   var bx=div("mv-st-btns");
   if(i>0){var up=btn("ebtn out mv-st-up","↑",function(){if(busy)return;var b=cur();var t=b[i-1];b[i-1]=b[i];b[i]=t;commit(b);paint();});up.setAttribute("aria-label",mvT("moveUp"));bx.appendChild(up);}
   bx.appendChild(btn("ebtn out mv-st-del",mvT("del"),function(){if(busy)return;var b=cur();var g=b.splice(i,1)[0];commit(b);
    if(g.k==="v")mvFileDelete(g.f);else if(g.k==="i"&&typeof menuPhotoDelete==="function")menuPhotoDelete(g.ph);msg.textContent="";paint();}));
   r.appendChild(bx);list.appendChild(r);
  });
  if(a.length>=MV_STMAX){adds.appendChild(div("mv-ed-hint",mvT("full")));return;}
  adds.appendChild(picker("image/*",mvT("addImg"),pickImg));
  adds.appendChild(picker("video/*",mvT("addVid"),pickVid));
  adds.appendChild(btn("ebtn out mv-st-addl",mvT("addLink"),linkForm));
 }
 function picker(acc,label,fn){
  var lab=document.createElement("label");lab.className="ebtn out mv-up-btn";lab.textContent=label;
  var fi=document.createElement("input");fi.type="file";fi.accept=acc;fi.className="mv-up-in";
  fi.onchange=function(){var f=fi.files&&fi.files[0];fi.value="";if(f&&!busy)fn(f);};
  lab.appendChild(fi);return lab;
 }
 function push(x){var b=cur();if(b.length>=MV_STMAX)return false;b.push(x);commit(b);return true;}
 function linkForm(){
  if(busy)return;zone.innerHTML="";msg.textContent="";
  var inp=document.createElement("input");inp.type="url";inp.inputMode="url";inp.autocomplete="off";inp.spellcheck=false;
  inp.className="mv-ed-in";inp.placeholder=mvT("ph");inp.setAttribute("aria-label",mvT("label"));
  var err=div("mv-ed-err");err.setAttribute("role","alert");
  var ok=btn("ebtn mv-st-lok",mvT("linkAdd"),function(){var v=inp.value.trim();if(!mvParse(v)){err.textContent=mvT("bad");return;}
   push({k:"l",u:v});zone.innerHTML="";paint();});
  inp.addEventListener("input",function(){err.textContent="";});
  zone.appendChild(inp);zone.appendChild(err);zone.appendChild(ok);
  zone.appendChild(btn("ebtn out mv-up-no",mvT("upCancel"),function(){zone.innerHTML="";}));
  zone.appendChild(div("mv-ed-hint",mvT("hint")));
  inp.focus();
 }
 function pickImg(f){
  if(typeof acctHas==="function"&&!acctHas()){msg.textContent=mvT("imgAcct");return;}
  busy=true;zone.innerHTML="";msg.textContent=mvT("imgPrep");
  mvImgMake(f).then(function(d){msg.textContent=mvT("imgSend");return menuPhotoUpload(d);})
   .then(function(id){busy=false;if(!id){msg.textContent=mvT("imgErr");return;}
    if(!push({k:"i",ph:id})){if(typeof menuPhotoDelete==="function")menuPhotoDelete(id);}msg.textContent=mvT("imgOk");paint();})
   .catch(function(e){busy=false;msg.textContent=mvT(e&&e.message==="BAD"?"imgBad":"imgErr");});
 }
 function pickVid(f){
  if(typeof acctHas==="function"&&!acctHas()){msg.textContent=mvT("upAcct");return;}
  zone.innerHTML="";msg.textContent="";
  var url=URL.createObjectURL(f),pv=document.createElement("video");pv.className="mv-up-pv";pv.src=url;pv.muted=true;pv.playsInline=true;pv.setAttribute("playsinline","");pv.controls=true;
  zone.appendChild(pv);zone.appendChild(div("mv-ed-hint",mvT("vidHint")));
  // il tocco su «Carica» serve a iPhone per lasciar suonare il video mentre lo prepara
  zone.appendChild(btn("ebtn mv-up-go",mvT("upGo"),function(){
   pv.pause();var u2=URL.createObjectURL(f),v=mvPrepVideo(u2),ac=null;
   try{var AC=window.AudioContext||window.webkitAudioContext;ac=new AC();if(ac.resume)ac.resume();}catch(e){ac=null;}
   var q=v.play();if(q&&q.catch)q.catch(function(){});
   URL.revokeObjectURL(url);startVid(f,{v:v,ac:ac,url:u2});}));
  zone.appendChild(btn("ebtn out mv-up-no",mvT("upCancel"),function(){pv.pause();URL.revokeObjectURL(url);zone.innerHTML="";}));
 }
 function startVid(f,pre){
  busy=true;zone.innerHTML="";msg.textContent=mvT("upPrep",{p:0});
  mvTranscode(f,function(p){msg.textContent=mvT("upPrep",{p:p});},pre)
   .catch(function(e){
    // telefono che non sa rifare il video: carico l'originale se è leggero
    if(e.message==="NOREC"&&f.size<=MV_MAXB&&/^video\/(mp4|quicktime|webm)$/.test(f.type))return f;
    throw e;})
   .then(function(b){if(b.size>MV_MAXB)throw new Error("BIG");msg.textContent=mvT("upSend",{p:0});return mvUploadBlob(b,function(p){msg.textContent=mvT("upSend",{p:p});});})
   .then(function(fid){busy=false;if(!push({k:"v",f:fid}))mvFileDelete(fid);msg.textContent=mvT("upOk");paint();})
   .catch(function(e){busy=false;var c=e&&e.message;
    msg.textContent=mvT(c==="OFF"?"upOff":c==="BIG"?"upBig":c==="BAD"?"upBad":c==="NOREC"?"upNoRec":(c==="RELOGIN"||c==="ACCT"||c==="DENIED")?"upAcct":"upErr");});
 }
 paint();
 return w;
}

// Storie in alto nel Menu: un cerchio per ogni prodotto (drink e food) con almeno una storia
function mvList(menu){var list=[];["drink","food"].forEach(function(t){((menu&&menu[t])||[]).forEach(function(it,i){var a=mvSt(it);if(it&&it.name&&a.length)list.push({it:it,tab:t,col:MC_COL[i%MC_COL.length],st:a});});});return list;}
function mvStories(menu,venue){
 var list=mvList(menu);
 if(!list.length)return null;
 var row=div("mvs-row");row.setAttribute("role","list");
 list.forEach(function(x,k){
  var b=document.createElement("button");b.type="button";b.className="mv-st";b.setAttribute("role","listitem");
  b.setAttribute("aria-label",mvT("open")+": "+x.it.name);
  var ring=div("mv-ring");ring.style.setProperty("--ma",x.col[1]);ring.style.setProperty("--mb",x.col[0]);
  var inner=div("mv-in");
  if(x.it.photo&&/^data:image\//.test(x.it.photo)){var im=document.createElement("img");im.src=x.it.photo;im.alt="";inner.appendChild(im);}
  else inner.appendChild(endPic({},x.tab,"mv-ico"));
  ring.appendChild(inner);b.appendChild(ring);
  b.appendChild(div("mv-nm",x.it.name));
  b.onclick=function(){mvOpen(list,k,venue);};
  row.appendChild(b);
 });
 return row;
}

// Visore a tutto schermo, come le storie: le barrette in alto sono le storie del prodotto aperto.
// Immagine: 5 secondi. Video caricato e YouTube: fino alla fine. Instagram: 15 secondi. TikTok: 5 secondi. Poi parte la storia seguente.
// opt (Menu dalla home, dal 15/12/2026): {host, onEnd, onClose} = le storie stanno dentro la prima schermata del Menu;
// finita l'ultima si chiama onEnd (si scende ai prodotti) invece di chiudere; la X chiama onClose.
function mvOpen(list,k0,venue,opt){
 opt=opt||null;
 var s=0,k=-1,paused=false;
 var ov=div("mv-ov"+(opt?" emb":""));
 if(opt)opt.host.appendChild(ov);else{ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");document.body.appendChild(ov);}
 var prevOverflow=document.body.style.overflow;if(!opt)document.body.style.overflow="hidden";
 var stage=div("mv-stage");ov.appendChild(stage);
 var bars=div("mv-bars");ov.appendChild(bars);
 var x=btn("mv-x","",close);x.setAttribute("aria-label",mvT("close"));x.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';ov.appendChild(x);
 var pv=btn("mv-nav l","‹",function(){go(-1);});pv.setAttribute("aria-label",mvT("prev"));
 var nx=btn("mv-nav r","›",function(){go(1);});nx.setAttribute("aria-label",mvT("next"));
 ov.appendChild(pv);ov.appendChild(nx);
 // zone di tocco ai lati: servono sopra i lettori YouTube e Instagram, che altrimenti si prendono il tocco
 ov.appendChild(div("mv-tap l"));ov.appendChild(div("mv-tap r"));
 var info=div("mv-info");ov.appendChild(info);
 function igFit(){var g=stage.querySelector(".mv-ig");if(!g)return;
  var sw=stage.clientWidth-24,sh=window.innerHeight-176,w=Math.max(220,Math.min(sw,(sh-54-150)/1.25));
  g.style.width=Math.round(w)+"px";g.style.height=Math.round(54+w*1.25+150)+"px";
  var r=g.getBoundingClientRect();info.style.top=Math.round(r.bottom+14)+"px";}
 var wantSound=true,imgT0=0,imgOn=false,tDur=MV_IMGS,yt=null;
 // YouTube: con enablejsapi il lettore manda a Filòs a che punto è e quando finisce
 function ytMsg(ev){if(!yt||ev.source!==yt.f.contentWindow)return;var d;try{d=typeof ev.data==="string"?JSON.parse(ev.data):ev.data;}catch(x){return;}if(!d)return;yt.ok=true;
  var inf=d.info||{};if(d.event==="onStateChange"&&inf===0){go(1);return;}
  if(typeof inf==='object'){if(inf.playerState===0){go(1);return;}if(inf.duration)yt.dur=inf.duration;if(typeof inf.currentTime==="number")yt.t=inf.currentTime;}}
 window.addEventListener("message",ytMsg);
 window.addEventListener("resize",igFit);
 function stopMedia(){[].forEach.call(ov.querySelectorAll("video"),function(v){try{v.pause();v.removeAttribute("src");v.load();}catch(e){}});}
 function close(){stopMedia();yt=null;window.removeEventListener("message",ytMsg);ov.remove();if(!opt)document.body.style.overflow=prevOverflow;document.removeEventListener("keydown",key);window.removeEventListener("resize",igFit);if(opt&&opt.onClose)opt.onClose();}
 function finish(){if(opt&&opt.onEnd){paused=true;stopMedia();imgOn=false;yt=null;opt.onEnd();}else close();}
 function key(e){if(!ov.isConnected){document.removeEventListener("keydown",key);return;}if(paused)return;if(e.key==="Escape")close();else if(e.key==="ArrowRight")go(1);else if(e.key==="ArrowLeft")go(-1);}
 document.addEventListener("keydown",key);
 // avanti/indietro di una storia; finite quelle del prodotto si passa al prodotto vicino; dopo l'ultima si chiude
 function go(d){
  var n=list[k].st.length;
  if(d>0){if(s+1<n)show(k,s+1);else if(k+1<list.length)show(k+1,0);else finish();}
  else{if(s>0)show(k,s-1);else if(k>0)show(k-1,0);}
 }
 function bar(j,wd){var b=bars.children[j];if(b)b.firstChild.style.width=wd;}
 function show(i,j){
  if(i<0||i>=list.length)return;
  var e=list[i];if(j<0||j>=e.st.length)j=0;
  var newGroup=(i!==k)||!bars.children.length;k=i;s=j;
  if(newGroup){bars.innerHTML="";e.st.forEach(function(){var b=div("mv-bar");b.appendChild(document.createElement("i"));bars.appendChild(b);});}
  [].forEach.call(bars.children,function(b,q){b.firstChild.style.width=q<s?"100%":"0%";});
  var first=(k===0&&s===0),last=(k===list.length-1&&s===e.st.length-1);
  pv.style.visibility=first?"hidden":"";nx.style.visibility=last?"hidden":"";
  stopMedia();imgOn=false;yt=null;tDur=MV_IMGS;
  stage.innerHTML="";stage.style.background="";ov.style.background="";stage.style.setProperty("--ma",e.col[1]);ov.classList.remove("ig");ov.classList.remove("im");info.style.top="";
  var x=e.st[s],p=x.k==="l"?mvParse(x.u):null;
  if(x.k==="i"){
   // Immagine del gestore: riempie lo schermo se è verticale, altrimenti si vede intera sul colore del prodotto
   var im=document.createElement("img");im.className="mv-img";im.alt=e.it.name;ov.classList.add("im");
   stage.appendChild(im);
   var started=false;function startT(){if(started)return;started=true;imgOn=true;imgT0=performance.now();}
   // verticale (quasi 9:16): riempie tutto lo schermo. Altre misure: intera, e lo spazio intorno prende il colore dei bordi
   // della locandina stessa (sopra il colore del bordo alto, sotto quello del bordo basso), così sembra un'unica immagine
   im.onload=function(){var r=im.naturalWidth/im.naturalHeight,fit=!(r>.5&&r<.66);im.classList.toggle("fit",fit);
    if(fit){var bg=mvEdgeBg(im,r<stage.clientWidth/stage.clientHeight);if(bg){stage.style.background=bg;ov.style.background=bg;}}
    else{var b2=mvEdgeBg(im,true);if(b2)ov.style.background=b2;}startT();};
   setTimeout(startT,4000);
   menuPhotoBig(venue,x.ph).then(function(d){if(d&&stage.contains(im))im.src=d;else startT();});
  } else if(x.k==="v"){
   // Video caricato dal gestore: a tutto schermo; parte con l'audio (il tocco lo permette), se il telefono non vuole parte muto
   var fb=div("mv-fbox full");
   var vv=document.createElement("video");vv.className="mv-file";vv.src=mvFileUrl(x.f);
   vv.playsInline=true;vv.setAttribute("playsinline","");vv.preload="auto";vv.setAttribute("aria-label",e.it.name);
   vv.muted=!wantSound;if(!wantSound){vv.defaultMuted=true;vv.setAttribute("muted","");}
   if(e.it.photo&&/^data:image\//.test(e.it.photo))vv.poster=e.it.photo;
   vv.addEventListener("ended",function(){if(stage.contains(vv))go(1);});
   fb.appendChild(vv);stage.appendChild(fb);
   var snd=btn("mv-snd","",function(){vv.muted=!vv.muted;wantSound=!vv.muted;if(!vv.muted){var q=vv.play();if(q&&q.catch)q.catch(function(){});}sndIco();});
   function sndIco(){snd.setAttribute("aria-label",mvT("sound"));snd.setAttribute("aria-pressed",vv.muted?"false":"true");
    snd.innerHTML=vv.muted?'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>':'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12"/></svg>';}
   fb.appendChild(snd);sndIco();
   var pp=vv.play();
   if(pp&&pp.catch)pp.catch(function(){if(vv.muted)return;vv.muted=true;sndIco();var p2=vv.play();if(p2&&p2.catch)p2.catch(function(){});});
  } else if(p&&p.src==="yt"){
   // YouTube dentro Filòs (dominio senza cookie di profilazione), parte da solo e senza audio
   var f=document.createElement("iframe");f.className="mv-yt";f.title=e.it.name;
   f.allow="autoplay; encrypted-media; picture-in-picture";f.setAttribute("allowfullscreen","");
   f.referrerPolicy="strict-origin-when-cross-origin";
   f.src="https://www.youtube-nocookie.com/embed/"+p.id+"?autoplay=1&mute=1&playsinline=1&controls=1&rel=0&modestbranding=1&enablejsapi=1&origin="+encodeURIComponent(location.origin);
   stage.appendChild(f);
   var me={f:f,ok:false,dur:0,t:0};yt=me;
   // il lettore risponde solo dopo che Filòs dice «ascolto»: lo ripeto finché non risponde
   (function hello(n){if(yt!==me||me.ok||n>20)return;try{f.contentWindow.postMessage(JSON.stringify({event:"listening",id:1,channel:"widget"}),"https://www.youtube-nocookie.com");}catch(x){}setTimeout(function(){hello(n+1);},500);})(0);
   setTimeout(function(){if(yt===me&&!me.ok)bar(s,"100%");},11000);
  } else if(p&&p.src==="ig"){
   // Instagram: lettore ufficiale incorporato (logo e pulsanti di Instagram restano visibili, come vogliono le loro regole)
   var box=div("mv-igbox"),g=document.createElement("iframe");g.className="mv-ig";g.title=e.it.name;
   g.allow="autoplay; encrypted-media; picture-in-picture; clipboard-write";g.setAttribute("scrolling","no");g.setAttribute("allowfullscreen","");
   g.referrerPolicy="strict-origin-when-cross-origin";
   g.src="https://www.instagram.com/"+p.kind+"/"+p.id+"/embed/";
   box.appendChild(g);stage.appendChild(box);ov.classList.add("ig");igFit();
   // Instagram non dice quando il reel finisce: dopo 15 secondi si passa alla storia seguente
   tDur=15;imgOn=true;imgT0=performance.now();
  } else if(p){
   // TikTok non si può guardare dentro altri siti: foto del prodotto e pulsante per aprire il video
   var cov=div("mv-cover");
   if(e.it.photo&&/^data:image\//.test(e.it.photo)){var ci=document.createElement("img");ci.src=e.it.photo;ci.alt="";cov.appendChild(ci);
    if(e.it.ph&&typeof menuPhotoBig==="function")menuPhotoBig(venue,e.it.ph).then(function(d){if(d)ci.src=d;});}
   stage.appendChild(cov);
   var ga=document.createElement("a");ga.className="ebtn mv-go";ga.href=p.url;ga.target="_blank";ga.rel="noopener noreferrer";
   ga.textContent=mvT("openOn",{s:mvSiteName(p.src)});stage.appendChild(ga);
   tDur=MV_IMGS;imgOn=true;imgT0=performance.now();
  }
  info.innerHTML="";
  // sulle immagini (locandine già disegnate dal gestore) niente nome e prezzo sopra
  info.style.display=x.k==="i"?"none":"";
  info.appendChild(div("mv-i-sub",(e.it.sub&&typeof menuSubName==="function"&&menuSubName(e.tab,e.it.sub))||(e.tab==="food"?T("menuFood"):T("menuDrink"))));
  info.appendChild(div("mv-i-nm",e.it.name));
  if(e.it.price)info.appendChild(div("mv-i-pr","€ "+e.it.price));
  if(newGroup&&typeof logMenuClick==="function")logMenuClick(e.tab,e.it.name);
 }
 show(Math.max(0,Math.min(list.length-1,k0|0)),0);
 // scorrere col dito: prodotto precedente o successivo (come cambiare profilo nelle storie)
 var sx=null,swiped=false;ov.addEventListener("touchstart",function(e){sx=e.touches[0].clientX;swiped=false;},{passive:true});
 ov.addEventListener("touchend",function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;
  if(Math.abs(dx)>60){swiped=true;if(dx<0){if(k+1<list.length)show(k+1,0);else finish();}else if(k>0)show(k-1,0);}});
 // tocco a sinistra (un terzo dello schermo) = storia precedente, altrove = successiva
 ov.addEventListener("click",function(e){
  if(paused)return;
  if(swiped){swiped=false;return;}
  if(e.target.closest("button,a,iframe,input,.mv-info"))return;
  go(e.clientX<window.innerWidth/3?-1:1);});
 // barretta della storia aperta: si riempie col video caricato o con i 5 secondi dell'immagine
 (function tick(){if(!ov.isConnected)return;if(paused){requestAnimationFrame(tick);return;}
  var v=stage.querySelector("video.mv-file");
  if(v&&v.duration&&isFinite(v.duration))bar(s,Math.min(100,100*v.currentTime/v.duration)+"%");
  else if(yt&&yt.dur)bar(s,Math.min(100,100*yt.t/yt.dur)+"%");
  else if(imgOn){var t=(performance.now()-imgT0)/1000;bar(s,Math.min(100,100*t/tDur)+"%");if(t>=tDur){imgOn=false;go(1);}}
  requestAnimationFrame(tick);})();
 if(!opt)x.focus();
 // per il Menu: fermare le storie quando si scende ai prodotti e farle ripartire quando si torna su
 return {pause:function(){if(paused)return;paused=true;stopMedia();imgOn=false;yt=null;stage.innerHTML="";},
  resume:function(){if(!paused)return;paused=false;bars.innerHTML="";show(0,0);},
  stop:function(){stopMedia();yt=null;window.removeEventListener("message",ytMsg);document.removeEventListener("keydown",key);window.removeEventListener("resize",igFit);}};
}

// ══ Video caricato dalla galleria (Cloud Storage di Firebase, piano Blaze) ══
// Il file sta in filos_vid/{uid del gestore}/{id}: le regole di Storage permettono di scrivere solo nella propria cartella.
// Prima di caricarlo il video viene rifatto sul telefono: lato lungo 1280, massimo 30 secondi, H.264 quando il telefono lo sa fare.
var MV_BUCKET="filos-app-aba91.firebasestorage.app",MV_MAXS=30,MV_MAXB=40*1048576;
function mvFileOk(f){return typeof f==="string"&&/^[A-Za-z0-9]{10,40}\/[a-z0-9]{12}$/.test(f);}
function mvFileUrl(f){return "https://firebasestorage.googleapis.com/v0/b/"+MV_BUCKET+"/o/"+encodeURIComponent("filos_vid/"+f)+"?alt=media";}
function mvFileDelete(f){
 if(!mvFileOk(f)||typeof acctToken!=="function")return;
 acctToken().then(function(s){return fetch("https://firebasestorage.googleapis.com/v0/b/"+MV_BUCKET+"/o/"+encodeURIComponent("filos_vid/"+f),{method:"DELETE",headers:{"Authorization":"Firebase "+s.idToken}});}).catch(function(){});
}
// Rifà il video: canvas + MediaRecorder, con l'audio originale (si sente solo nel file, non dal telefono)
function mvTranscode(file,onP,pre){
 return new Promise(function(ok,ko){
  function early(){if(pre){try{pre.v.pause();}catch(e){}pre.v.removeAttribute("src");URL.revokeObjectURL(pre.url);if(pre.ac)try{pre.ac.close();}catch(e){}}ko(new Error("NOREC"));}
  if(typeof MediaRecorder==="undefined"||!HTMLCanvasElement.prototype.captureStream){early();return;}
  var types=["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];
  var mt=null;for(var i=0;i<types.length;i++)if(MediaRecorder.isTypeSupported(types[i])){mt=types[i];break;}
  if(!mt){early();return;}
  // pre: video e AudioContext creati durante il tocco su «Carica» (iPhone li lascia suonare solo così)
  var url=pre?pre.url:URL.createObjectURL(file),v=pre?pre.v:mvPrepVideo(url);
  var done=false;function fail(c){if(done)return;done=true;cleanup();ko(new Error(c));}
  var ac=pre?pre.ac:null,rec=null,raf=0;
  function cleanup(){cancelAnimationFrame(raf);try{v.pause();}catch(e){}v.removeAttribute("src");try{v.load();}catch(e){}URL.revokeObjectURL(url);if(ac)try{ac.close();}catch(e){}}
  v.onerror=function(){fail("BAD");};
  var to=setTimeout(function(){fail("BAD");},20000);
  function ready(){
   clearTimeout(to);try{v.pause();}catch(e){}
   var vw=v.videoWidth,vh=v.videoHeight;if(!vw||!vh){fail("BAD");return;}
   var k=Math.min(1,1280/Math.max(vw,vh)),W=Math.round(vw*k/2)*2,H=Math.round(vh*k/2)*2;
   var cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d");
   var dur=Math.min(MV_MAXS,isFinite(v.duration)?v.duration:MV_MAXS);
   var st=cv.captureStream(30);
   try{if(!ac){var AC=window.AudioContext||window.webkitAudioContext;ac=new AC();}var src=ac.createMediaElementSource(v),dst=ac.createMediaStreamDestination();src.connect(dst);
    dst.stream.getAudioTracks().forEach(function(t){st.addTrack(t);});if(ac.resume)ac.resume();}catch(e){ac=null;v.muted=true;}
   var ch=[];rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:2500000,audioBitsPerSecond:128000});
   rec.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data);};
   rec.onstop=function(){if(done)return;done=true;cleanup();var b=new Blob(ch,{type:mt.split(";")[0]});b.size?ok(b):ko(new Error("NOREC"));};
   function stop(){if(rec&&rec.state!=="inactive")rec.stop();}
   v.onended=stop;
   function tick(){x.drawImage(v,0,0,W,H);if(onP)onP(Math.min(99,Math.round(100*v.currentTime/dur)));
    if(v.currentTime>=dur-.03){stop();return;}raf=requestAnimationFrame(tick);}
   x.fillStyle="#000";x.fillRect(0,0,W,H);
   try{v.currentTime=0;}catch(e){}
   var pl=v.play();
   (pl&&pl.then?pl:Promise.resolve()).then(function(){rec.start(500);raf=requestAnimationFrame(tick);})
    .catch(function(){v.muted=true;var p2=v.play();(p2&&p2.then?p2:Promise.resolve()).then(function(){rec.start(500);raf=requestAnimationFrame(tick);}).catch(function(){fail("NOREC");});});
  }
  if(v.readyState>=1)ready();else v.onloadedmetadata=ready;
 });
}
function mvPrepVideo(url){var v=document.createElement("video");v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";v.src=url;return v;}
function mvUploadBlob(blob,onP){
 return acctToken().then(function(s){
  var id="";var a="abcdefghijkmnpqrstuvwxyz23456789";for(var i=0;i<12;i++)id+=a[Math.floor(Math.random()*a.length)];
  var f=s.localId+"/"+id;if(!mvFileOk(f))throw new Error("ACCT");
  return new Promise(function(ok,ko){
   var xh=new XMLHttpRequest();
   xh.open("POST","https://firebasestorage.googleapis.com/v0/b/"+MV_BUCKET+"/o?uploadType=media&name="+encodeURIComponent("filos_vid/"+f));
   xh.setRequestHeader("Authorization","Firebase "+s.idToken);xh.setRequestHeader("Content-Type",blob.type||"video/mp4");
   xh.upload.onprogress=function(e){if(e.lengthComputable&&onP)onP(Math.round(100*e.loaded/e.total));};
   xh.onload=function(){if(xh.status>=200&&xh.status<300)ok(f);else ko(new Error(xh.status===402||xh.status===404||xh.status===412||xh.status===403?"OFF":xh.status===401?"DENIED":"ERR"));};
   xh.onerror=function(){ko(new Error("ERR"));};
   xh.send(blob);
  });
 });
}
