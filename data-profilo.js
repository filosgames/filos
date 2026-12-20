// ── PROFILO DELLA SERATA ─────────────────────────
// Nome, foto e partite restano SOLO su questo telefono (sessionStorage):
// chiudendo l'app si cancella tutto. Niente viene inviato al server.
var PF_K="filos_sera";
var PF_TX={
 it:{photoAdd:"Aggiungi una foto",photoOpt:"facoltativa",photoChange:"Cambia foto",photoDel:"Togli foto",
  night:"La tua serata",plays:"partite",plays1:"partita",mins:"minuti di gioco",mins1:"minuto di gioco",games:"giochi diversi",games1:"gioco",
  note:"Nome, foto e partite restano solo su questo telefono e si cancellano quando chiudi l'app.",
  obNote:"Nome e foto restano solo su questo telefono e si cancellano quando chiudi l'app.",
  open:"Il tuo profilo",close:"Chiudi",photoErr:"Questa foto non si riesce a usare, provane un'altra."},
 en:{photoAdd:"Add a photo",photoOpt:"optional",photoChange:"Change photo",photoDel:"Remove photo",
  night:"Your night",plays:"games played",plays1:"game played",mins:"minutes of play",mins1:"minute of play",games:"different games",games1:"game",
  note:"Your name, photo and games stay only on this phone and are erased when you close the app.",
  obNote:"Your name and photo stay only on this phone and are erased when you close the app.",
  open:"Your profile",close:"Close",photoErr:"This photo can't be used, please try another one."},
 es:{photoAdd:"Añade una foto",photoOpt:"opcional",photoChange:"Cambiar foto",photoDel:"Quitar foto",
  night:"Tu noche",plays:"partidas",plays1:"partida",mins:"minutos de juego",mins1:"minuto de juego",games:"juegos distintos",games1:"juego",
  note:"Tu nombre, tu foto y tus partidas se quedan solo en este móvil y se borran al cerrar la app.",
  obNote:"Tu nombre y tu foto se quedan solo en este móvil y se borran al cerrar la app.",
  open:"Tu perfil",close:"Cerrar",photoErr:"Esta foto no se puede usar, prueba con otra."}
};
function pfT(k){var t=PF_TX[LANG]||PF_TX.it;return t[k]!=null?t[k]:(PF_TX.it[k]||"");}

function pfGet(){try{var o=JSON.parse(sessionStorage.getItem(PF_K)||"null");return o&&typeof o==="object"&&!Array.isArray(o)?o:{};}catch(e){return {};}}
function pfSet(o){try{sessionStorage.setItem(PF_K,JSON.stringify(o));return true;}catch(e){return false;}}
function pfName(){var n=pfGet().n;return typeof n==="string"?n:"";}
function pfSetName(n){var o=pfGet();o.n=String(n||"").slice(0,24);pfSet(o);}
function pfPhoto(){var p=pfGet().ph;return (typeof p==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(p)&&p.length<200000)?p:"";}
function pfSetPhoto(d){var o=pfGet();if(d)o.ph=d;else delete o.ph;return pfSet(o);}

// Partite della serata (chiamate da logPlay / logPlayEnd)
function pfAddPlay(cat,game){
 var o=pfGet();var g=Array.isArray(o.g)?o.g:[];
 g.push({c:String(cat||"").slice(0,40),n:String(game||"").slice(0,60),t:Date.now(),d:0});
 o.g=g.slice(-300);pfSet(o);pfRefresh();
}
function pfEndPlay(dur){
 var o=pfGet();var g=o.g;if(!Array.isArray(g)||!g.length)return;
 var l=g[g.length-1];if(!l.d)l.d=Math.max(0,Math.min(7200,+dur||0));pfSet(o);pfRefresh();
}
function pfTotals(){
 var g=pfGet().g;if(!Array.isArray(g))g=[];
 var sec=0,kinds={};
 g.forEach(function(x){sec+=(+x.d||0);kinds[(x.c||"")+"|"+(x.n||"")]=1;});
 // Partita in corso: conta già i minuti passati
 var l=g[g.length-1];
 if(l&&!l.d&&typeof S!=="undefined"&&S._playStart)sec+=Math.max(0,Math.min(7200,Math.round((Date.now()-S._playStart)/1000)));
 return {p:g.length,m:Math.floor(sec/60),k:Object.keys(kinds).length};
}

// Foto: ritaglio quadrato al centro, 320 px, JPEG (circa 20-30 KB)
function pfMakePhoto(file,cb){
 if(!file||!/^image\//.test(file.type||"")){cb("");return;}
 var url="";try{url=URL.createObjectURL(file);}catch(e){cb("");return;}
 var im=new Image();
 im.onload=function(){
  var w=im.naturalWidth,h=im.naturalHeight,s=Math.min(w,h);
  if(!s){URL.revokeObjectURL(url);cb("");return;}
  var Z=320,c=document.createElement("canvas");c.width=c.height=Z;
  var x=c.getContext("2d");x.fillStyle="#ECE5D6";x.fillRect(0,0,Z,Z);
  x.drawImage(im,(w-s)/2,(h-s)/2,s,s,0,0,Z,Z);
  URL.revokeObjectURL(url);
  var d="";try{d=c.toDataURL("image/jpeg",0.82);}catch(e){}
  cb(/^data:image\/jpeg;base64,/.test(d)?d:"");
 };
 im.onerror=function(){URL.revokeObjectURL(url);cb("");};
 im.src=url;
}
function pfPickPhoto(done){
 var inp=document.createElement("input");inp.type="file";inp.accept="image/*";
 inp.style.cssText="position:fixed;left:-9999px;top:0;opacity:0;";
 document.body.appendChild(inp);
 inp.onchange=function(){
  var f=inp.files&&inp.files[0];inp.remove();if(!f)return;
  pfMakePhoto(f,function(d){
   if(!d||!pfSetPhoto(d)){alert(pfT("photoErr"));return;}
   pfRefresh();if(done)done(d);
  });
 };
 inp.click();
}

// Tondo con foto o iniziale
function pfFace(cls){
 var f=document.createElement("span");f.className="pf-face "+(cls||"");
 var ph=pfPhoto();
 if(ph){var im=document.createElement("img");im.src=ph;im.alt="";im.draggable=false;f.appendChild(im);}
 else{var n=(typeof FILOS_NAME!=="undefined"&&FILOS_NAME)||pfName();f.textContent=(Array.from(String(n).trim())[0]||"?").toUpperCase();}
 return f;
}

// Foto nella schermata del nome
function pfObPhoto(){
 var w=document.createElement("button");w.type="button";w.className="pf-ob";
 function fill(){
  w.innerHTML="";var ph=pfPhoto();
  var c=document.createElement("span");c.className="pf-ob-c";
  if(ph){var im=document.createElement("img");im.src=ph;im.alt="";im.draggable=false;c.appendChild(im);}
  else c.innerHTML='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg>';
  w.appendChild(c);
  var t=document.createElement("span");t.className="pf-ob-t";
  t.textContent=ph?pfT("photoChange"):pfT("photoAdd")+" · "+pfT("photoOpt");
  w.appendChild(t);
 }
 fill();
 w.onclick=function(){pfPickPhoto(fill);};
 return w;
}

// Tondo in alto (prova: PF_POS "l" = a sinistra, "r" = a destra)
var PF_POS="l";
function pfMount(){
 var old=document.querySelectorAll(".pf-av");for(var i=0;i<old.length;i++)old[i].remove();
 if(typeof S==="undefined"||S.screen!=="home")return;
 var b=document.createElement("button");b.type="button";b.className="pf-av pf-av-"+PF_POS;
 b.setAttribute("aria-label",pfT("open"));
 b.appendChild(pfFace(""));
 b.onclick=pfOpen;
 if(PF_POS==="r"){var lg=document.getElementById("hdrLang");if(lg)lg.insertBefore(b,lg.firstChild);}
 else{var lf=document.getElementById("hdrLeft");if(lf)lf.appendChild(b);}
}

// Pagina del profilo (si aggiorna da sola mentre è aperta)
var PF_TIMER=null;
function pfClose(){clearInterval(PF_TIMER);PF_TIMER=null;var o=document.getElementById("pf-ov");if(o)o.remove();document.body.style.overflow="";}
function pfOpen(){
 pfClose();
 var ov=document.createElement("div");ov.id="pf-ov";ov.className="pf-ov";
 ov.onclick=function(e){if(e.target===ov)pfClose();};
 var sh=document.createElement("div");sh.className="pf-sh";sh.setAttribute("role","dialog");sh.setAttribute("aria-modal","true");
 var x=document.createElement("button");x.type="button";x.className="pf-x";x.setAttribute("aria-label",pfT("close"));
 x.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
 x.onclick=pfClose;sh.appendChild(x);
 var top=document.createElement("div");top.className="pf-top";sh.appendChild(top);
 var nm=document.createElement("div");nm.className="pf-name";sh.appendChild(nm);
 var lb=document.createElement("div");lb.className="pf-lbl";lb.textContent=pfT("night");sh.appendChild(lb);
 var st=document.createElement("div");st.className="pf-stats";sh.appendChild(st);
 var acts=document.createElement("div");acts.className="pf-acts";sh.appendChild(acts);
 var note=document.createElement("p");note.className="pf-note";note.textContent=pfT("note");sh.appendChild(note);
 function stat(n,one,many){var c=document.createElement("div");c.className="pf-st";var v=document.createElement("b");v.textContent=String(n);var s=document.createElement("span");s.textContent=n===1?one:many;c.appendChild(v);c.appendChild(s);return c;}
 function fill(){
  top.innerHTML="";var f=pfFace("big");f.setAttribute("role","button");f.tabIndex=0;f.onclick=function(){pfPickPhoto(fill);};top.appendChild(f);
  nm.textContent=(typeof FILOS_NAME!=="undefined"&&FILOS_NAME)||pfName();
  var t=pfTotals();st.innerHTML="";
  st.appendChild(stat(t.p,pfT("plays1"),pfT("plays")));
  st.appendChild(stat(t.m,pfT("mins1"),pfT("mins")));
  st.appendChild(stat(t.k,pfT("games1"),pfT("games")));
  acts.innerHTML="";
  var ph=pfPhoto();
  var a=document.createElement("button");a.type="button";a.className="pf-a";a.textContent=ph?pfT("photoChange"):pfT("photoAdd");a.onclick=function(){pfPickPhoto(fill);};acts.appendChild(a);
  if(ph){var d=document.createElement("button");d.type="button";d.className="pf-a";d.textContent=pfT("photoDel");d.onclick=function(){pfSetPhoto("");pfRefresh();fill();};acts.appendChild(d);}
 }
 fill();
 ov.appendChild(sh);document.body.appendChild(ov);document.body.style.overflow="hidden";
 PF_TIMER=setInterval(function(){if(!document.getElementById("pf-ov")){clearInterval(PF_TIMER);return;}fill();},20000);
}
// Ridisegna il tondo in alto quando cambiano foto o partite
function pfRefresh(){if(document.querySelector(".pf-av"))pfMount();}
