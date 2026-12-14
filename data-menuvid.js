// ══ Video dei prodotti di punta (storie in alto nel Menu) ══
// Il gestore incolla il link del reel nella scheda del prodotto: quel prodotto diventa «di punta» e compare
// tra i cerchi in alto nel Menu. YouTube (anche Shorts) e Instagram (lettore ufficiale, con la sua musica) si guardano
// dentro Filòs; TikTok apre la sua app.
var MV_TX={
 it:{label:"Video del prodotto di punta (link)",ph:"Link di YouTube Shorts, Instagram o TikTok",bad:"Questo link non va bene: usa un link di YouTube, Instagram o TikTok (inizia con https://).",
  hint:"Con il video il prodotto compare tra le storie in alto nel Menu. YouTube e Instagram si guardano dentro l'app; TikTok si apre nella sua app.",
  open:"Guarda il video",openOn:"Guarda su {s}",close:"Chiudi",prev:"Video precedente",next:"Video successivo",sound:"Attiva l'audio",
  up:"Carica un video dalla galleria",upHint:"Video fino a 30 secondi: se è più lungo uso i primi 30. Il video caricato ha la precedenza sul link.",upPrep:"Preparo il video… {p}%",upSend:"Carico il video… {p}%",upOk:"Video caricato.",upDel:"Togli il video caricato",upHas:"Video caricato",upGo:"Carica questo video",upCancel:"Annulla",
  upOff:"Il caricamento dei video non è ancora attivo. Per ora usa un link.",upAcct:"Per caricare un video entra con l'account del locale.",upBig:"Questo video è troppo pesante. Prova con un video più corto.",upErr:"Il video non si è caricato. Riprova.",upBad:"Questo video non si apre su questo telefono.",upNoRec:"Questo telefono non riesce a preparare il video. Prova con un video più corto."},
 en:{label:"Featured item video (link)",ph:"YouTube Shorts, Instagram or TikTok link",bad:"This link won't work: use a YouTube, Instagram or TikTok link (starting with https://).",
  hint:"With a video the item appears among the stories at the top of the Menu. YouTube and Instagram play inside the app; TikTok opens in its own app.",
  open:"Watch the video",openOn:"Watch on {s}",close:"Close",prev:"Previous video",next:"Next video",sound:"Turn on sound",
  up:"Upload a video from your gallery",upHint:"Videos up to 30 seconds: if longer, the first 30 are used. An uploaded video takes priority over the link.",upPrep:"Preparing the video… {p}%",upSend:"Uploading the video… {p}%",upOk:"Video uploaded.",upDel:"Remove the uploaded video",upHas:"Video uploaded",upGo:"Upload this video",upCancel:"Cancel",
  upOff:"Video uploads aren't active yet. Use a link for now.",upAcct:"To upload a video, sign in with the venue account.",upBig:"This video is too large. Try a shorter one.",upErr:"The video didn't upload. Try again.",upBad:"This video can't be opened on this phone.",upNoRec:"This phone can't prepare the video. Try a shorter one."},
 es:{label:"Vídeo del producto destacado (enlace)",ph:"Enlace de YouTube Shorts, Instagram o TikTok",bad:"Este enlace no sirve: usa un enlace de YouTube, Instagram o TikTok (que empiece por https://).",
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

// Campo nell'editor del prodotto (area privata)
function mvEditorField(it,onSave){
 var w=div("mv-ed");
 var inp=document.createElement("input");inp.type="url";inp.inputMode="url";inp.autocomplete="off";inp.spellcheck=false;
 inp.className="mv-ed-in";inp.placeholder=mvT("ph");inp.value=it.vid||"";inp.setAttribute("aria-label",mvT("label"));
 var err=div("mv-ed-err");err.setAttribute("role","alert");
 function save(){var v=inp.value.trim();
  if(!v){delete it.vid;err.textContent="";onSave();return;}
  if(!mvParse(v)){err.textContent=mvT("bad");return;}
  err.textContent="";it.vid=v;onSave();}
 inp.addEventListener("blur",save);inp.addEventListener("input",function(){err.textContent="";});
 w.appendChild(inp);w.appendChild(err);w.appendChild(div("mv-ed-hint",mvT("hint")));
 w.appendChild(mvUploadBox(it,onSave));
 return w;
}

// Storie in alto nel Menu: tutti i prodotti (drink e food) con un video valido
function mvStories(menu,venue){
 var list=[];["drink","food"].forEach(function(t){(menu[t]||[]).forEach(function(it,i){if(it&&it.name&&(mvFileOk(it.vfile)||mvParse(it.vid)))list.push({it:it,tab:t,col:MC_COL[i%MC_COL.length]});});});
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

// Visore a tutto schermo, verticale
function mvOpen(list,k,venue){
 var ov=div("mv-ov");ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");document.body.appendChild(ov);
 var prevOverflow=document.body.style.overflow;document.body.style.overflow="hidden";
 var stage=div("mv-stage");ov.appendChild(stage);
 var bars=div("mv-bars");ov.appendChild(bars);
 list.forEach(function(){var b=div("mv-bar");b.appendChild(document.createElement("i"));bars.appendChild(b);});
 var x=btn("mv-x","",close);x.setAttribute("aria-label",mvT("close"));x.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';ov.appendChild(x);
 var pv=btn("mv-nav l","‹",function(){show(k-1);});pv.setAttribute("aria-label",mvT("prev"));
 var nx=btn("mv-nav r","›",function(){show(k+1);});nx.setAttribute("aria-label",mvT("next"));
 ov.appendChild(pv);ov.appendChild(nx);
 // zone di tocco ai lati: servono sopra i lettori YouTube e Instagram, che altrimenti si prendono il tocco
 ov.appendChild(div("mv-tap l"));ov.appendChild(div("mv-tap r"));
 var info=div("mv-info");ov.appendChild(info);
 function igFit(){var g=stage.querySelector(".mv-ig");if(!g)return;
  var sw=stage.clientWidth-24,sh=window.innerHeight-176,w=Math.max(220,Math.min(sw,(sh-54-150)/1.25));
  g.style.width=Math.round(w)+"px";g.style.height=Math.round(54+w*1.25+150)+"px";
  var r=g.getBoundingClientRect();info.style.top=Math.round(r.bottom+14)+"px";}
 // Video caricato: 9:16, un po' più piccolo dello schermo
 function boxFit(){var fb=stage.querySelector(".mv-fbox");if(!fb)return;
  var sw=stage.clientWidth-40,sh=window.innerHeight-76-120,w=Math.max(200,Math.min(sw,sh*9/16));
  fb.style.width=Math.round(w)+"px";fb.style.height=Math.round(w*16/9)+"px";
  var r=fb.getBoundingClientRect();info.style.top=Math.round(r.bottom+14)+"px";}
 var wantSound=true;
 function fits(){igFit();boxFit();}
 window.addEventListener("resize",fits);
 function close(){[].forEach.call(ov.querySelectorAll("video"),function(v){try{v.pause();v.removeAttribute("src");v.load();}catch(e){}});ov.remove();document.body.style.overflow=prevOverflow;document.removeEventListener("keydown",key);window.removeEventListener("resize",fits);}
 function key(e){if(e.key==="Escape")close();else if(e.key==="ArrowRight")show(k+1);else if(e.key==="ArrowLeft")show(k-1);}
 document.addEventListener("keydown",key);
 function show(i){
  if(i<0||i>=list.length)return;k=i;var e=list[k],p=mvParse(e.it.vid);
  [].forEach.call(bars.children,function(b,j){b.classList.toggle("on",j<k);b.firstChild.style.width=j<k?"100%":"0%";});
  pv.style.visibility=k>0?"":"hidden";nx.style.visibility=k<list.length-1?"":"hidden";
  [].forEach.call(stage.querySelectorAll("video"),function(v){try{v.pause();v.removeAttribute("src");v.load();}catch(e){}});
  stage.innerHTML="";stage.style.setProperty("--ma",e.col[1]);ov.classList.remove("ig");ov.classList.remove("fv");info.style.top="";
  if(mvFileOk(e.it.vfile)){
   // Video caricato dal gestore: a tutto schermo, nome e prezzo sopra il video in basso.
   // Parte con l'audio (il tocco sul cerchio lo permette); se il telefono non vuole, parte muto e resta il pulsante.
   var fb=div("mv-fbox full");
   var vv=document.createElement("video");vv.className="mv-file";vv.src=mvFileUrl(e.it.vfile);
   vv.playsInline=true;vv.setAttribute("playsinline","");vv.loop=true;vv.preload="auto";vv.setAttribute("aria-label",e.it.name);
   vv.muted=!wantSound;if(!wantSound){vv.defaultMuted=true;vv.setAttribute("muted","");}
   if(e.it.photo&&/^data:image\//.test(e.it.photo))vv.poster=e.it.photo;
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
   f.src="https://www.youtube-nocookie.com/embed/"+p.id+"?autoplay=1&mute=1&playsinline=1&loop=1&playlist="+p.id+"&controls=1&rel=0&modestbranding=1";
   stage.appendChild(f);
  } else if(p&&p.src==="ig"){
   // Instagram: lettore ufficiale incorporato (logo e pulsanti di Instagram restano visibili, come vogliono le loro regole).
   // Il riquadro ha intestazione 54 px, video 4:5 e pulsanti sotto: la misura si adatta allo schermo.
   var box=div("mv-igbox"),g=document.createElement("iframe");g.className="mv-ig";g.title=e.it.name;
   g.allow="autoplay; encrypted-media; picture-in-picture; clipboard-write";g.setAttribute("scrolling","no");g.setAttribute("allowfullscreen","");
   g.referrerPolicy="strict-origin-when-cross-origin";
   g.src="https://www.instagram.com/"+p.kind+"/"+p.id+"/embed/";
   box.appendChild(g);stage.appendChild(box);ov.classList.add("ig");igFit();
  } else if(p){
   // TikTok non si può guardare dentro altri siti: foto del prodotto e pulsante per aprire il video
   var cov=div("mv-cover");
   if(e.it.photo&&/^data:image\//.test(e.it.photo)){var im=document.createElement("img");im.src=e.it.photo;im.alt="";cov.appendChild(im);
    if(e.it.ph&&typeof menuPhotoBig==="function")menuPhotoBig(venue,e.it.ph).then(function(d){if(d)im.src=d;});}
   stage.appendChild(cov);
   var go=document.createElement("a");go.className="ebtn mv-go";go.href=p.url;go.target="_blank";go.rel="noopener noreferrer";
   go.textContent=mvT("openOn",{s:mvSiteName(p.src)});stage.appendChild(go);
  }
  info.innerHTML="";
  info.appendChild(div("mv-i-sub",(e.it.sub&&typeof menuSubName==="function"&&menuSubName(e.tab,e.it.sub))||(e.tab==="food"?T("menuFood"):T("menuDrink"))));
  info.appendChild(div("mv-i-nm",e.it.name));
  if(e.it.price)info.appendChild(div("mv-i-pr","€ "+e.it.price));
  if(typeof logMenuClick==="function")logMenuClick(e.tab,e.it.name);
 }
 show(k);
 // scorrere col dito a destra/sinistra sui bordi per cambiare video
 var sx=null,swiped=false;ov.addEventListener("touchstart",function(e){sx=e.touches[0].clientX;swiped=false;},{passive:true});
 ov.addEventListener("touchend",function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>60){swiped=true;go(dx<0?1:-1);}});
 // come su Instagram: tocco a sinistra (un terzo dello schermo) = storia precedente, altrove = successiva; dopo l'ultima si chiude
 function go(d){if(k+d>=list.length){close();return;}if(k+d>=0)show(k+d);}
 ov.addEventListener("click",function(e){
  if(swiped){swiped=false;return;}
  if(e.target.closest("button,a,iframe,input,.mv-info"))return;
  go(e.clientX<window.innerWidth/3?-1:1);});
 // barra in alto: si riempie mentre scorre il video caricato; per YouTube e Instagram resta piena
 var raf=0;(function tick(){if(!ov.isConnected)return;var b=bars.children[k];if(b){var v=stage.querySelector("video.mv-file"),w=100;
   if(v&&v.duration&&isFinite(v.duration))w=Math.min(100,100*v.currentTime/v.duration);b.firstChild.style.width=w+"%";}
  raf=requestAnimationFrame(tick);})();
 x.focus();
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
function mvUploadBox(it,onSave){
 var w=div("mv-up"),msg=div("mv-up-msg");msg.setAttribute("role","status");
 var row=div("mv-up-row");
 function paint(){
  row.innerHTML="";
  if(mvFileOk(it.vfile)){
   var pv=document.createElement("video");pv.className="mv-up-pv";pv.src=mvFileUrl(it.vfile);pv.muted=true;pv.playsInline=true;pv.setAttribute("playsinline","");pv.preload="metadata";pv.controls=true;
   row.appendChild(pv);
   var rm=btn("ebtn out mv-up-rm",mvT("upDel"),function(){var old=it.vfile;delete it.vfile;onSave();mvFileDelete(old);msg.textContent="";paint();});
   row.appendChild(rm);
  }
  var lab=document.createElement("label");lab.className="ebtn mv-up-btn";lab.textContent=mvT("up");
  var fi=document.createElement("input");fi.type="file";fi.accept="video/*";fi.className="mv-up-in";
  fi.onchange=function(){var f=fi.files&&fi.files[0];fi.value="";if(f)chosen(f);};
  lab.appendChild(fi);row.appendChild(lab);
 }
 var busy=false;
 function chosen(f){
  if(busy)return;
  if(typeof acctHas==="function"&&!acctHas()){msg.textContent=mvT("upAcct");return;}
  row.innerHTML="";msg.textContent="";
  var url=URL.createObjectURL(f),pv=document.createElement("video");pv.className="mv-up-pv";pv.src=url;pv.muted=true;pv.playsInline=true;pv.setAttribute("playsinline","");pv.controls=true;row.appendChild(pv);
  // il tocco su «Carica» serve a iPhone per lasciar suonare il video mentre lo prepara
  var go=btn("ebtn mv-up-go",mvT("upGo"),function(){
   pv.pause();var u2=URL.createObjectURL(f),v=mvPrepVideo(u2),ac=null;
   try{var AC=window.AudioContext||window.webkitAudioContext;ac=new AC();if(ac.resume)ac.resume();}catch(e){ac=null;}
   var q=v.play();if(q&&q.catch)q.catch(function(){});
   URL.revokeObjectURL(url);start(f,{v:v,ac:ac,url:u2});});
  var no=btn("ebtn out mv-up-no",mvT("upCancel"),function(){pv.pause();URL.revokeObjectURL(url);paint();});
  row.appendChild(go);row.appendChild(no);
 }
 function start(f,pre){
  busy=true;row.innerHTML="";msg.textContent=mvT("upPrep",{p:0});
  mvTranscode(f,function(p){msg.textContent=mvT("upPrep",{p:p});},pre)
   .catch(function(e){
    // telefono che non sa rifare il video: carico l'originale se è leggero
    if(e.message==="NOREC"&&f.size<=MV_MAXB&&/^video\/(mp4|quicktime|webm)$/.test(f.type))return f;
    throw e;})
   .then(function(b){if(b.size>MV_MAXB)throw new Error("BIG");msg.textContent=mvT("upSend",{p:0});return mvUploadBlob(b,function(p){msg.textContent=mvT("upSend",{p:p});});})
   .then(function(fid){var old=it.vfile;it.vfile=fid;onSave();if(old&&old!==fid)mvFileDelete(old);busy=false;msg.textContent=mvT("upOk");paint();})
   .catch(function(e){busy=false;var c=e&&e.message;
    msg.textContent=mvT(c==="OFF"?"upOff":c==="BIG"?"upBig":c==="BAD"?"upBad":c==="NOREC"?"upNoRec":(c==="RELOGIN"||c==="ACCT"||c==="DENIED")?"upAcct":"upErr");paint();});
 }
 paint();
 w.appendChild(div("mv-ed-hint",mvT("upHint")));w.appendChild(row);w.appendChild(msg);
 return w;
}
