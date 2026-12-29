/*!
 * Filòs — © 2026 i titolari del progetto Filòs. Tutti i diritti riservati.
 * Tema «pastello vivace»: colori delle categorie, forme in home e animazioni dei punteggi.
 * Caricato dopo tutti i dati: cambia solo l'aspetto, mai le regole o la logica dei giochi.
 */
(function(){
// ── Colori delle categorie (testata dei giochi e fondo pagina) ──
// stessi colori dei riquadri in home (tema.css, --cb) e della loro freccia (--ca)
// palette del 29/12/2026: Lemons, Passata, Minty, Fresh Leaf, Basil, scelti per far risaltare ogni illustrazione (vicini mai uguali); pulsanti tutti in giallo Lemons
var FL_COL={amici:"#BEE0C7",coppia:"#E1DC53",bambini:"#E1DC53",indovinelli:"#F16838",azione:"#266533",creativi:"#339551",cultura:"#339551",adulti:"#BEE0C7",relax:"#E1DC53",solitario:"#F16838"};
window.FL_ACC={amici:"#E1DC53",coppia:"#E1DC53",bambini:"#E1DC53",indovinelli:"#E1DC53",azione:"#E1DC53",creativi:"#E1DC53",cultura:"#E1DC53",adulti:"#E1DC53",relax:"#E1DC53",solitario:"#E1DC53",stagione:"#E4685F"};
// scritta sulla testata del gioco: crema sui colori scuri, verde Basil sui chiari
window.FL_INK={amici:"#266533",coppia:"#266533",bambini:"#266533",indovinelli:"#F6F4DC",azione:"#F6F4DC",creativi:"#F6F4DC",cultura:"#F6F4DC",adulti:"#266533",relax:"#266533",solitario:"#F6F4DC"};
try{if(typeof CAT_PASTEL!=="undefined"){for(var k in FL_COL)CAT_PASTEL[k]=FL_COL[k];}else{window.CAT_PASTEL=FL_COL;}}catch(e){}
window.FL_COL=FL_COL;

// ── Forme organiche per le categorie in home ──
function polar(f,n){var p=[];n=n||180;for(var i=0;i<n;i++){var t=i/n*Math.PI*2,r=f(t);p.push((50+r*Math.cos(t)).toFixed(2)+","+(50+r*Math.sin(t)).toFixed(2));}return "M"+p.join("L")+"Z";}
function starPts(n,ro,ri,rot){var p=[];for(var i=0;i<n*2;i++){var t=i/(n*2)*Math.PI*2+(rot||0),r=i%2?ri:ro;p.push((50+r*Math.cos(t)).toFixed(2)+","+(50+r*Math.sin(t)).toFixed(2));}return "M"+p.join("L")+"Z";}
var SHAPES={
 flower:{d:polar(function(t){return 40+6*Math.cos(8*t);})},
 heart:{d:"M50 86C47 83 14 62 12 39 10 23 22 13 34 13c8 0 13 5 16 10 3-5 8-10 16-10 12 0 24 10 22 26-2 23-35 44-38 47z"},
 drop:{d:"M50 10C50 10 20 44 20 62a30 30 0 0 0 60 0C80 44 50 10 50 10z"},
 burst:{d:starPts(10,44,32,-Math.PI/2),round:7},
 tri:{d:"M50 18 L86 80 L14 80 Z",round:16},
 plus:{d:"M38 12h24v26h26v24H62v26H38V62H12V38h26z",round:10},
 blob:{d:polar(function(t){return 38+5*Math.cos(3*t+1)+4*Math.sin(5*t);})},
 spark:{d:polar(function(t){var c=Math.abs(Math.cos(2*t));return 16+28*Math.pow(c,2.2);})},
 pill:{d:"M28 78a16 16 0 0 1-11-27l34-34a16 16 0 0 1 22 22L39 73a16 16 0 0 1-11 5z"},
 moon:{d:"M62 12a40 40 0 1 0 26 58A32 32 0 1 1 62 12z"}
};
var CAT_SHAPE={amici:"flower",coppia:"heart",bambini:"drop",indovinelli:"burst",azione:"tri",creativi:"plus",cultura:"blob",adulti:"spark",relax:"pill",solitario:"moon"};
function shapeSvg(id){
 var s=SHAPES[CAT_SHAPE[id]]||SHAPES.blob,c=FL_COL[id]||"#F7D867";
 var st=s.round?' stroke="'+c+'" stroke-width="'+s.round+'" stroke-linejoin="round"':'';
 return '<svg class="fl-shape" viewBox="0 0 100 100" aria-hidden="true"><path d="'+s.d+'" fill="'+c+'"'+st+'/>'+
  '<path class="fl-shine" d="'+s.d+'" fill="url(#fl-g)" opacity=".5"/></svg>';
}
try{
 // Le illustrazioni del cliente (CAT_ICONS) restano: le forme servono solo se manca un'illustrazione
 var sv={};for(var id in CAT_SHAPE)sv[id]=shapeSvg(id);
 if(typeof CAT_SVGS==="undefined"||!CAT_SVGS)window.CAT_SVGS={};
 for(var id2 in sv){if(!(typeof CAT_ICONS!=="undefined"&&CAT_ICONS&&CAT_ICONS[id2]))CAT_SVGS[id2]=sv[id2];}
 // gradiente di luce condiviso (alto a sinistra)
 var defs=document.createElementNS("http://www.w3.org/2000/svg","svg");defs.setAttribute("width","0");defs.setAttribute("height","0");defs.setAttribute("aria-hidden","true");defs.style.position="absolute";
 defs.innerHTML='<defs><linearGradient id="fl-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>';
 (document.body||document.documentElement).appendChild(defs);
}catch(e){}

// ── Nomi propri che non vanno in minuscolo nei titoli ──
var KEEP=[[/^MR\. WHITE$/,"Mr. White"]];

// ── Numeri dei punteggi: contano fino al nuovo valore e fanno un piccolo salto ──
var SCORE_SEL=".dado-player-score,.intesa-score-num,.qv-score-chip,.quiz-score-num,.qv-answer-val,.sc-val,.t10-team b,.alfa-score-chip,.nc-score-chip,.ag-end .end-title,.qv-wrap>.end-title";
var RESULT_SEL=".quiz-score-num,.qv-answer-val,.sc-val,.qv-wrap>.end-title";
var prev={},lastCtx="";
var reduce=false;try{reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
function numIn(t){var m=/(-?\d+(?:[.,]\d+)?)(?!.*\d)/.exec(t);if(!m)return null;var v=parseFloat(m[1].replace(",","."));return isNaN(v)?null:{v:v,i:m.index,len:m[1].length};}
function firstNum(t){var m=/-?\d+/.exec(t);return m?{v:parseInt(m[0],10),i:m.index,len:m[0].length}:null;}
function countTo(el,from,to,info,txt){
 if(reduce||from===to){return;}
 var start=null,dur=Math.min(900,260+Math.abs(to-from)*60);
 var pre=txt.slice(0,info.i),post=txt.slice(info.i+info.len);
 function step(ts){if(!el.isConnected)return;if(start===null)start=ts;var k=Math.min(1,(ts-start)/dur);k=1-Math.pow(1-k,3);
  el.textContent=pre+Math.round(from+(to-from)*k)+post;if(k<1)requestAnimationFrame(step);else el.textContent=txt;}
 el.textContent=pre+from+post;requestAnimationFrame(step);
}
function bump(el){if(reduce)return;el.classList.remove("fl-pop");void el.offsetWidth;el.classList.add("fl-pop");}
function keyFor(el,i){var row=el.closest(".dado-player-row,.qv-player-answer,.sc-row,.t10-team");var name=row?(row.textContent||"").replace(/[-\d\/.,:]+|pt|punt[io]/g,"").trim():"";var lab=(el.textContent||"").replace(/[-\d.,]+/g,"#");return (el.className||el.tagName)+"|"+name+"|"+lab+"|"+(name?"":i);}
function scores(){
 try{
  var ctx=(S.cat||"")+"|"+(S.game==null?"":S.game);
  if(ctx!==lastCtx){prev={};lastCtx=ctx;}
  var els=document.querySelectorAll("#root "+SCORE_SEL.split(",").join(",#root "));
  [].forEach.call(els,function(el,i){
   if(el._flDone)return;el._flDone=true;
   var txt=el.textContent||"";el._flTxt=txt;
   var info=el.matches(".quiz-score-num,.qv-wrap>.end-title,.dado-player-score")?firstNum(txt):numIn(txt);if(!info)return;
   var k=keyFor(el,i),old=prev[k];prev[k]=info.v;
   if(old===undefined){if(el.matches(RESULT_SEL)&&info.v!==0){countTo(el,0,info.v,info,txt);bump(el);}return;}
   if(old!==info.v){countTo(el,old,info.v,info,txt);bump(el);}
  });
  // Barre di avanzamento sotto i punteggi del dado (x/15)
  [].forEach.call(document.querySelectorAll("#root .dado-player-row"),function(r){
   var sc=r.querySelector(".dado-player-score");if(!sc)return;var m=/(\d+)\s*\/\s*(\d+)/.exec(sc.textContent)||[0,0,15];
   var p=Math.max(0,Math.min(1,(+m[1])/(+m[2]||15)));if(r.querySelector(".dado-player-score").textContent.trim()==="15")p=1;
   var bar=r.querySelector(".fl-bar");if(!bar){bar=document.createElement("i");bar.className="fl-bar";r.appendChild(bar);bar.style.width="0%";void bar.offsetWidth;}
   var k="bar|"+(r.textContent||"").replace(/[\d\/]+/g,"").trim(),o=prev[k];prev[k]=p;
   if(o!==undefined){bar.style.transition="none";bar.style.width=(o*100)+"%";void bar.offsetWidth;bar.style.transition="";}
   bar.style.width=(p*100)+"%";
  });
  // Anello attorno al risultato finale dei quiz (es. 7/10)
  [].forEach.call(document.querySelectorAll("#root .quiz-score-num,#root .qv-wrap>.end-title"),function(el){
   if(el._flRing)return;var m=/(\d+)\s*\/\s*(\d+)/.exec(el._flTxt||el.textContent);if(!m)return;el._flRing=true;
   var p=Math.max(0,Math.min(1,(+m[1])/(+m[2]||1)));
   var w=document.createElement("div");w.className="fl-ring";
   w.innerHTML='<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="fl-ring-bg"/><circle cx="60" cy="60" r="52" class="fl-ring-fg" stroke-dasharray="326.7" stroke-dashoffset="326.7"/></svg>';
   el.parentNode.insertBefore(w,el);w.appendChild(el);
   var fg=w.querySelector(".fl-ring-fg");requestAnimationFrame(function(){requestAnimationFrame(function(){fg.style.strokeDashoffset=String(326.7*(1-p));});});
  });
 }catch(e){}
}
function titles(){
 try{
  [].forEach.call(document.querySelectorAll("#root .dtitle,#root .gn,#root .cn,#root .sec-title,#root .quiz-title,#root .home-title"),function(el){
   if(el._flT)return;el._flT=true;
   var t=(el.firstChild&&el.firstChild.nodeType===3)?el.firstChild.nodeValue.trim():"";
   var K=KEEP.concat(window.FL_KEEP||[]); // FL_KEEP: nomi aggiunti da altri file (es. giochi di stagione)
   for(var i=0;i<K.length;i++){if(K[i][0].test(t)){el.firstChild.nodeValue=K[i][1];el.classList.add("fl-keep");}}
  });
 }catch(e){}
}
function icons(){
 try{
  [].forEach.call(document.querySelectorAll("#root .cb .ci img"),function(im){
   if(im._flIc)return;im._flIc=true;
   function test(){
    try{var c=document.createElement("canvas");c.width=c.height=8;var x=c.getContext("2d");x.drawImage(im,0,0,8,8);
     var d=x.getImageData(0,0,1,1).data,e=x.getImageData(7,0,1,1).data;
     if(d[3]>245&&e[3]>245&&Math.abs(d[0]-e[0])+Math.abs(d[1]-e[1])+Math.abs(d[2]-e[2])<24){var cb=im.closest(".cb");if(cb){cb.style.setProperty("background","rgb("+d[0]+","+d[1]+","+d[2]+")","important");cb.classList.add("fl-solid");}}
    }catch(err){}
   }
   if(im.complete&&im.naturalWidth)test();else im.addEventListener("load",test);
  });
 }catch(e){}
}
function screenTag(){try{document.documentElement.setAttribute("data-fl-screen",S.screen||"");document.documentElement.setAttribute("data-fl-cat",S.cat||"");}catch(e){}}
function tick(){screenTag();titles();scores();icons();}
// L'app definisce render() dopo questo file: ci si aggancia quando la pagina è pronta
var hooked=false;
function hook(){
 if(hooked)return;var root=document.getElementById("root");if(!root||typeof render!=="function")return;
 hooked=true;
 try{var _r=render;render=function(){var x=_r.apply(this,arguments);tick();return x;};}catch(e){}
 try{if(window.MutationObserver)new MutationObserver(function(){tick();}).observe(root,{childList:true,subtree:true,characterData:true});}catch(e){}
 tick();
}
if(document.readyState!=="loading")setTimeout(hook,0);else document.addEventListener("DOMContentLoaded",hook);
window.addEventListener("load",hook);
document.documentElement.classList.add("fl-theme");
// ── Tutto schermo: al primo tocco l'app nasconde le barre del browser (Android e tablet).
// Su iPhone il browser non lo permette: lì si usa «Aggiungi a schermata Home», che apre l'app già a tutto schermo.
(function(){
 var asked=false;
 function standalone(){try{return window.matchMedia("(display-mode: fullscreen)").matches||window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;}catch(e){return false;}}
 function go(e){
  if(asked||standalone())return;
  var d=document.documentElement,req=d.requestFullscreen||d.webkitRequestFullscreen;
  if(!req||!(document.fullscreenEnabled||document.webkitFullscreenEnabled))return;
  if(document.fullscreenElement||document.webkitFullscreenElement)return;
  if(!(e.target&&e.target.closest&&e.target.closest("button,.cb,.grow,[role=button]")))return;
  asked=true;
  try{var r=req.call(d,{navigationUI:"hide"});if(r&&r.catch)r.catch(function(){});}catch(err){}
 }
 document.addEventListener("click",go,true);
})();
// Stelle del voto: piccolo salto quando si accendono
document.addEventListener("click",function(e){var s=e.target&&e.target.closest&&e.target.closest(".star");if(!s)return;setTimeout(function(){[].forEach.call(document.querySelectorAll(".star.lit"),function(x,i){x.style.animationDelay=(i*40)+"ms";bump(x);});},0);},true);
})();
