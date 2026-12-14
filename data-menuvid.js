// ══ Video dei prodotti di punta (storie in alto nel Menu) ══
// Il gestore incolla il link del reel nella scheda del prodotto: quel prodotto diventa «di punta» e compare
// tra i cerchi in alto nel Menu. YouTube (anche Shorts) e Instagram (lettore ufficiale, con la sua musica) si guardano
// dentro Filòs; TikTok apre la sua app.
var MV_TX={
 it:{label:"Video del prodotto di punta (link)",ph:"Link di YouTube Shorts, Instagram o TikTok",bad:"Questo link non va bene: usa un link di YouTube, Instagram o TikTok (inizia con https://).",
  hint:"Con il video il prodotto compare tra le storie in alto nel Menu. YouTube e Instagram si guardano dentro l'app; TikTok si apre nella sua app.",
  open:"Guarda il video",openOn:"Guarda su {s}",close:"Chiudi",prev:"Video precedente",next:"Video successivo",sound:"Attiva l'audio"},
 en:{label:"Featured item video (link)",ph:"YouTube Shorts, Instagram or TikTok link",bad:"This link won't work: use a YouTube, Instagram or TikTok link (starting with https://).",
  hint:"With a video the item appears among the stories at the top of the Menu. YouTube and Instagram play inside the app; TikTok opens in its own app.",
  open:"Watch the video",openOn:"Watch on {s}",close:"Close",prev:"Previous video",next:"Next video",sound:"Turn on sound"},
 es:{label:"Vídeo del producto destacado (enlace)",ph:"Enlace de YouTube Shorts, Instagram o TikTok",bad:"Este enlace no sirve: usa un enlace de YouTube, Instagram o TikTok (que empiece por https://).",
  hint:"Con el vídeo el producto aparece entre las historias arriba en la Carta. YouTube e Instagram se ven dentro de la app; TikTok se abre en su app.",
  open:"Ver el vídeo",openOn:"Ver en {s}",close:"Cerrar",prev:"Vídeo anterior",next:"Vídeo siguiente",sound:"Activar sonido"}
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
 return w;
}

// Storie in alto nel Menu: tutti i prodotti (drink e food) con un video valido
function mvStories(menu,venue){
 var list=[];["drink","food"].forEach(function(t){(menu[t]||[]).forEach(function(it,i){if(it&&it.name&&mvParse(it.vid))list.push({it:it,tab:t,col:MC_COL[i%MC_COL.length]});});});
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
 list.forEach(function(){bars.appendChild(div("mv-bar"));});
 var x=btn("mv-x","",close);x.setAttribute("aria-label",mvT("close"));x.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';ov.appendChild(x);
 var pv=btn("mv-nav l","‹",function(){show(k-1);});pv.setAttribute("aria-label",mvT("prev"));
 var nx=btn("mv-nav r","›",function(){show(k+1);});nx.setAttribute("aria-label",mvT("next"));
 ov.appendChild(pv);ov.appendChild(nx);
 var info=div("mv-info");ov.appendChild(info);
 function igFit(){var g=stage.querySelector(".mv-ig");if(!g)return;
  var sw=stage.clientWidth-24,sh=window.innerHeight-176,w=Math.max(220,Math.min(sw,(sh-54-128)/1.25));
  g.style.width=Math.round(w)+"px";g.style.height=Math.round(54+w*1.25+128)+"px";
  var r=g.getBoundingClientRect();info.style.top=Math.round(r.bottom+14)+"px";}
 window.addEventListener("resize",igFit);
 function close(){ov.remove();document.body.style.overflow=prevOverflow;document.removeEventListener("keydown",key);window.removeEventListener("resize",igFit);}
 function key(e){if(e.key==="Escape")close();else if(e.key==="ArrowRight")show(k+1);else if(e.key==="ArrowLeft")show(k-1);}
 document.addEventListener("keydown",key);
 function show(i){
  if(i<0||i>=list.length)return;k=i;var e=list[k],p=mvParse(e.it.vid);
  [].forEach.call(bars.children,function(b,j){b.classList.toggle("on",j<=k);});
  pv.style.visibility=k>0?"":"hidden";nx.style.visibility=k<list.length-1?"":"hidden";
  stage.innerHTML="";stage.style.setProperty("--ma",e.col[1]);ov.classList.remove("ig");info.style.top="";
  if(p&&p.src==="yt"){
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
 var sx=null;ov.addEventListener("touchstart",function(e){sx=e.touches[0].clientX;},{passive:true});
 ov.addEventListener("touchend",function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>60)show(k+(dx<0?1:-1));});
 x.focus();
}
