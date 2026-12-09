// ══ Menu da PDF ══
// Il gestore carica il PDF del suo menu: si legge il testo sul telefono (PDF.js, già usato per le locandine),
// si trovano i prodotti (nome, prezzo, descrizione) e i titoli delle sezioni (Cocktail, Birre, Dolci…),
// poi si mostra una schermata di controllo dove il gestore corregge prima di salvare. Le foto si aggiungono a mano.

var MPDF_TX={
 it:{btn:"Carica il menu da PDF",hint:"Leggo nomi, prezzi e descrizioni. Le foto le aggiungi tu dopo.",reading:"Leggo il PDF…",
  scan:"In questo PDF non trovo testo: probabilmente è una foto o una scansione del menu. Serve il PDF originale (quello fatto al computer).",
  none:"Non ho trovato prodotti con un prezzo in questo PDF. Controlla che sia il menu e che i prezzi siano scritti accanto ai nomi.",
  err:"Non riesco ad aprire questo file. Prova con un altro PDF.",title:"Controlla il menu",
  sub:"Ho trovato {n} prodotti. Correggi quello che serve, togli la spunta a quelli da non salvare e conferma.",
  name:"Nome",price:"Prezzo",desc:"Descrizione",group:"Gruppo",type:"Tipo",noType:"Nessun tipo",
  add:"Aggiungi ai prodotti attuali",replace:"Sostituisci tutto il menu",save:"Salva nel menu",cancel:"Annulla",
  over:"Nel menu ci stanno al massimo {m} prodotti per gruppo: i prodotti in più non verranno salvati ({g}: {k} di troppo).",
  done:"Fatto: {n} prodotti salvati nel menu.",sel:"{n} selezionati",confirmReplace:"Sostituire tutto il menu attuale con i prodotti trovati?"},
 en:{btn:"Upload menu from PDF",hint:"I read names, prices and descriptions. You add the photos afterwards.",reading:"Reading the PDF…",
  scan:"I can't find any text in this PDF: it's probably a photo or a scan of the menu. Please use the original PDF (the one made on a computer).",
  none:"I couldn't find any items with a price in this PDF. Check that it's the menu and that prices are written next to the names.",
  err:"I can't open this file. Try another PDF.",title:"Check the menu",
  sub:"I found {n} items. Fix what's needed, untick those you don't want to save and confirm.",
  name:"Name",price:"Price",desc:"Description",group:"Group",type:"Type",noType:"No type",
  add:"Add to current items",replace:"Replace the whole menu",save:"Save to menu",cancel:"Cancel",
  over:"The menu holds at most {m} items per group: extra items won't be saved ({g}: {k} too many).",
  done:"Done: {n} items saved to the menu.",sel:"{n} selected",confirmReplace:"Replace the whole current menu with the items found?"},
 es:{btn:"Subir la carta en PDF",hint:"Leo nombres, precios y descripciones. Las fotos las añades tú después.",reading:"Leyendo el PDF…",
  scan:"No encuentro texto en este PDF: probablemente es una foto o un escaneo de la carta. Usa el PDF original (el hecho en el ordenador).",
  none:"No he encontrado productos con precio en este PDF. Comprueba que sea la carta y que los precios estén junto a los nombres.",
  err:"No puedo abrir este archivo. Prueba con otro PDF.",title:"Revisa la carta",
  sub:"He encontrado {n} productos. Corrige lo necesario, desmarca los que no quieras guardar y confirma.",
  name:"Nombre",price:"Precio",desc:"Descripción",group:"Grupo",type:"Tipo",noType:"Sin tipo",
  add:"Añadir a los productos actuales",replace:"Sustituir toda la carta",save:"Guardar en la carta",cancel:"Cancelar",
  over:"La carta admite como máximo {m} productos por grupo: los que sobran no se guardarán ({g}: {k} de más).",
  done:"Hecho: {n} productos guardados en la carta.",sel:"{n} seleccionados",confirmReplace:"¿Sustituir toda la carta actual por los productos encontrados?"}
};
function mpT(k,v){var s=(MPDF_TX[LANG]||MPDF_TX.it)[k]||MPDF_TX.it[k]||k;if(v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s;}

// Titoli di sezione → gruppo e tipo (parole in italiano, inglese e spagnolo)
var MPDF_HEADS=[
 [/\b(cocktails?|c[oó]cteles|aperitiv[oi]s?|spritz|mixology|long ?drinks?)\b/i,"drink","cocktail"],
 [/\b(birr[ae]|beers?|cervezas?|alla spina|on tap|bottled beers?)\b/i,"drink","birre"],
 [/\b(vin[oi]|wines?|vinos?|bollicine|prosecc?o|champagne|spumanti|calici|cantina)\b/i,"drink","vini"],
 [/\b(superalcolici|distillati|amari|grappe?|whiske?y|rum|liquori|spirits?|licores|destilados|cognac|brandy|gin ?list|gin|vodka)\b/i,"drink","super"],
 [/\b(analcolici|bibite|soft ?drinks?|succhi|juices?|zumos?|refrescos?|sin alcohol|non[- ]alcoholic|caffetteria|caff[eè]|coffee|bevande calde|tisane|t[eè]s?)\b/i,"drink","analc"],
 [/\b(dolci|desserts?|postres|gelat[oi]|ice ?cream|torte|pasticceria)\b/i,"food","dolci"],
 [/\b(antipasti|starters?|appetizers?|entrantes|taglieri|stuzzichini|bruschett[ae]|tapas)\b/i,"food","antipasti"],
 [/\b(primi|primi piatti|first courses?|primeros|pasta|risotti|zuppe)\b/i,"food","primi"],
 [/\b(secondi|secondi piatti|main courses?|mains?|segundos|carne|pesce|grigliat[ae])\b/i,"food","secondi"],
 [/\b(panini|pizz[ae]|piatti|cucina|burgers?|hamburger|insalat[ae]|contorni|piadin[ae]|toast|sandwich(es)?|bocadillos?|platos|food|da mangiare|snacks?|fritti)\b/i,"food",""],
 [/^(drinks?|bevande|bebidas|da bere|to drink)$/i,"drink",""],
 [/^(cibo|food|comida|da mangiare|menu cucina)$/i,"food",""]
];
// Prezzo in fondo alla riga: "5", "5,00", "€ 5.50", "5€", "5 euro"; i puntini di riempimento prima vengono tolti
var MPDF_PRICE=/(?:^|[\s.·…_\-–—|])(?:€|eur|euro)?\s*(\d{1,3}(?:[.,]\d{1,2})?)\s*(?:€|eur|euro)?\s*$/i;
function mpPriceOf(t){
 var m=t.match(MPDF_PRICE);if(!m)return null;
 var before=t.slice(0,m.index).replace(/[\s.·…_\-–—|:]+$/,"").trim();
 var v=m[1].replace(",",".");if(isNaN(+v)||+v<=0||+v>500)return null;
 var p=(+v).toFixed(2);
 return {price:p,before:before};
}
function mpIsHead(t){
 // le descrizioni hanno virgole o sono lunghe; i titoli sono brevi (o tutti maiuscoli)
 if(/[,;:(]/.test(t))return null;
 var c=t.replace(/[^\p{L}\s&'’\/-]/gu," ").replace(/\s+/g," ").trim();
 var nw=c.split(" ").length,up=c===c.toUpperCase();
 if(!c||nw>5||c.length>40||(nw>3&&!up))return null;
 // un titolo comincia con la parola chiave ("Cocktail", "Birre alla spina"), non la contiene a metà ("con gin e tonica")
 for(var i=0;i<MPDF_HEADS.length;i++){var mm=c.match(MPDF_HEADS[i][0]);if(mm&&mm.index===0)return {tab:MPDF_HEADS[i][1],sub:MPDF_HEADS[i][2]};}
 return null;
}
// Un nome: comincia con la maiuscola, breve, senza virgole
function mpLooksName(t){return /^[A-ZÀ-Ý0-9]/.test(t)&&!/,\s|;/.test(t)&&t.split(/\s+/).length<=6&&t.length<=48;}
// Una descrizione: ha virgole tra parole (non «0,4»), oppure è lunga, oppure comincia in minuscolo
function mpLooksDesc(t){if(!t)return false;return /,\s/.test(t)||t.split(/\s+/).length>=4||/^[a-zà-ÿ]/.test(t);}
function mpClean(s){return String(s||"").replace(/[.·…_]{2,}/g," ").replace(/\s+/g," ").replace(/^[\s\-–—•*·]+|[\s\-–—•*·|]+$/g,"").trim();}
// Righe di testo (già in ordine di lettura) → prodotti
function menuPdfParse(lines){
 var out=[],tab="drink",sub="",last=null,pendName=null;
 for(var i=0;i<lines.length;i++){
  var t=mpClean(lines[i]);if(!t)continue;
  var pr=mpPriceOf(t);
  var nextPr=i+1<lines.length?mpPriceOf(mpClean(lines[i+1])):null;
  // nome su una riga e prezzo da solo sulla riga dopo
  if(!pr&&nextPr&&!mpClean(nextPr.before)){pendName=t;continue;}
  // nome su una riga e sotto «descrizione … prezzo» (es. «Negroni» / «Gin, bitter e vermouth € 8,00»)
  var nb=nextPr?mpClean(nextPr.before):"";
  // se la riga è anche un titolo di sezione («Birre»), vale come nome solo se sotto c'è chiaramente una descrizione (virgole o minuscola)
  if(!pr&&nextPr&&mpLooksName(t)&&mpLooksDesc(nb)&&(!mpIsHead(t)||/,\s/.test(nb)||/^[a-zà-ÿ]/.test(nb))){
   last={on:true,tab:tab,sub:sub,name:t.slice(0,60),price:nextPr.price,desc:mpClean(nextPr.before).slice(0,160)};out.push(last);pendName=null;i++;continue;
  }
  var h=mpIsHead(t);
  if(h&&!pr){tab=h.tab;sub=h.sub;last=null;pendName=null;continue;}
  if(pr){
   var name=mpClean(pr.before);
   if(!name&&pendName){name=pendName;pendName=null;} // prezzo da solo su una riga: il nome era la riga prima
   if(!name){continue;}
   last={on:true,tab:tab,sub:sub,name:name.slice(0,60),price:pr.price,desc:""};out.push(last);pendName=null;continue;
  }
  // riga senza prezzo: descrizione del prodotto sopra, oppure nome di un prodotto col prezzo nella riga dopo
  if(last&&last.desc.length<160&&!/^[A-ZÀ-Ý0-9 '&]{3,}$/.test(t)){last.desc=(last.desc?last.desc+" ":"")+t;last.desc=last.desc.slice(0,160);continue;}
  pendName=null;
 }
 return out;
}

// Testo del PDF in righe, nell'ordine di lettura (anche menu su due colonne)
function menuPdfLines(pdf){
 var pages=[];for(var n=1;n<=Math.min(pdf.numPages,12);n++)pages.push(n);
 return pages.reduce(function(pr,n){return pr.then(function(acc){
  return pdf.getPage(n).then(function(pg){var vp=pg.getViewport({scale:1});return pg.getTextContent().then(function(tc){
   var W=vp.width,items=tc.items.filter(function(it){return it.str&&it.str.trim();}).map(function(it){return {s:it.str,x:it.transform[4],y:it.transform[5],w:it.width||0,h:Math.abs(it.transform[3])||10};});
   // righe: stessa altezza (tolleranza metà carattere)
   items.sort(function(a,b){return b.y-a.y||a.x-b.x;});
   var rows=[];items.forEach(function(it){var r=rows.length?rows[rows.length-1]:null;if(r&&Math.abs(r.y-it.y)<=Math.max(2,it.h*.45))r.it.push(it);else rows.push({y:it.y,it:[it]});});
   // pezzi di riga separati da uno spazio vuoto largo (più di due caratteri); un prezzo da solo si unisce al pezzo alla sua sinistra
   var segs=[];rows.forEach(function(r){r.it.sort(function(a,b){return a.x-b.x;});var cur=null;
    r.it.forEach(function(it){if(cur&&it.x-(cur.x2)>Math.max(18,it.h*2)){segs.push(cur);cur=null;}
     if(!cur)cur={y:r.y,x:it.x,x2:it.x+it.w,s:it.s};else{cur.s+=(it.x-cur.x2>1.5?" ":"")+it.s;cur.x2=it.x+it.w;}});
    if(cur)segs.push(cur);});
   var merged=[];segs.forEach(function(sg){var prev=merged.length?merged[merged.length-1]:null;
    if(prev&&Math.abs(prev.y-sg.y)<1&&/^\s*(€\s*)?\d{1,3}([.,]\d{1,2})?\s*(€|euro)?\s*$/i.test(sg.s)){prev.s+=" "+sg.s;prev.x2=sg.x2;}else merged.push(sg);});
   // due colonne: se molti pezzi iniziano oltre metà pagina, prima la colonna sinistra poi la destra
   var right=merged.filter(function(sg){return sg.x>W*.45;}).length;
   var cols=right>=4&&right>=merged.length*.25?[merged.filter(function(sg){return sg.x<=W*.45;}),merged.filter(function(sg){return sg.x>W*.45;})]:[merged];
   cols.forEach(function(c){c.forEach(function(sg){acc.push(sg.s);});});
   return acc;
  });});
 });},Promise.resolve([]));
}

// Pulsante vero e proprio: un'etichetta con dentro il campo file (funziona su tutti i telefoni)
function menuPdfButton(onDone){
 var lb=document.createElement("label");lb.className="ebtn mp-btn";lb.tabIndex=0;lb.setAttribute("role","button");
 lb.appendChild(document.createTextNode(mpT("btn")));
 var fi=document.createElement("input");fi.type="file";fi.accept="application/pdf,.pdf";fi.className="mp-file";
 fi.onchange=function(){var f=fi.files&&fi.files[0];fi.value="";if(f)menuPdfRead(f,onDone);};
 lb.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();fi.click();}});
 lb.appendChild(fi);return lb;
}
function menuPdfPick(onDone){
 var fi=document.createElement("input");fi.type="file";fi.accept="application/pdf,.pdf";fi.style.display="none";document.body.appendChild(fi);
 fi.onchange=function(){var f=fi.files&&fi.files[0];fi.remove();if(!f)return;menuPdfRead(f,onDone);};
 fi.click();
}
function menuPdfRead(file,onDone){
 var busy=div("mp-busy",mpT("reading"));document.body.appendChild(busy);
 function stop(msg){busy.remove();if(msg)alert(msg);}
 if(typeof evPdfLib!=="function"){stop(mpT("err"));return;}
 var rd=new FileReader();
 rd.onload=function(){
  evPdfLib().then(function(L){return L.getDocument({data:new Uint8Array(rd.result)}).promise;})
  .then(function(pdf){return menuPdfLines(pdf);})
  .then(function(lines){
   var txt=lines.join(" ").replace(/\s+/g,"");
   if(txt.length<20){stop(mpT("scan"));return;}
   var items=menuPdfParse(lines);
   if(!items.length){stop(mpT("none"));return;}
   stop();menuPdfReview(items,onDone);
  }).catch(function(){stop(mpT("err"));});
 };
 rd.onerror=function(){stop(mpT("err"));};
 rd.readAsArrayBuffer(file);
}

// Schermata di controllo: tutto modificabile prima di salvare
function menuPdfReview(items,onDone){
 var ov=div("mp-ov");var box=div("mp-box");ov.appendChild(box);document.body.appendChild(ov);
 var prevOverflow=document.body.style.overflow;document.body.style.overflow="hidden";
 function close(){ov.remove();document.body.style.overflow=prevOverflow;}
 box.appendChild(el("h3","mp-title",mpT("title")));
 box.appendChild(div("mp-sub",mpT("sub",{n:items.length})));
 var mode="add";
 var modes=div("mp-modes");box.appendChild(modes);
 [["add",mpT("add")],["replace",mpT("replace")]].forEach(function(mo){
  var b=btn("mp-mode"+(mo[0]===mode?" on":""),mo[1],function(){mode=mo[0];[].forEach.call(modes.children,function(x){x.classList.toggle("on",x._m===mode);});check();});b._m=mo[0];modes.appendChild(b);
 });
 var list=div("mp-list");box.appendChild(list);
 function subOpts(sel,tab,val){sel.innerHTML="";var o0=document.createElement("option");o0.value="";o0.textContent=mpT("noType");sel.appendChild(o0);
  (MENU_SUBS[tab]||[]).forEach(function(sx){var o=document.createElement("option");o.value=sx[0];o.textContent=sx[1][LANG]||sx[1].it;sel.appendChild(o);});sel.value=val||"";}
 items.forEach(function(it){
  var row=div("mp-row");list.appendChild(row);
  var ck=document.createElement("input");ck.type="checkbox";ck.checked=true;ck.className="mp-ck";ck.setAttribute("aria-label",it.name);
  ck.onchange=function(){it.on=ck.checked;row.classList.toggle("off",!it.on);check();};row.appendChild(ck);
  var f=div("mp-f");row.appendChild(f);
  var r1=div("mp-r1");f.appendChild(r1);
  var nm=document.createElement("input");nm.type="text";nm.className="mp-in mp-name";nm.value=it.name;nm.maxLength=60;nm.setAttribute("aria-label",mpT("name"));nm.oninput=function(){it.name=nm.value;};r1.appendChild(nm);
  var pz=document.createElement("input");pz.type="text";pz.inputMode="decimal";pz.className="mp-in mp-price";pz.value=it.price;pz.maxLength=12;pz.setAttribute("aria-label",mpT("price"));pz.oninput=function(){it.price=pz.value;};r1.appendChild(pz);
  var ds=document.createElement("input");ds.type="text";ds.className="mp-in mp-desc";ds.value=it.desc;ds.maxLength=160;ds.placeholder=mpT("desc");ds.setAttribute("aria-label",mpT("desc"));ds.oninput=function(){it.desc=ds.value;};f.appendChild(ds);
  var r2=div("mp-r2");f.appendChild(r2);
  var tb=document.createElement("select");tb.className="mp-sel";tb.setAttribute("aria-label",mpT("group"));
  [["drink",T("menuDrink")],["food",T("menuFood")]].forEach(function(o){var op=document.createElement("option");op.value=o[0];op.textContent=o[1];tb.appendChild(op);});tb.value=it.tab;r2.appendChild(tb);
  var sb=document.createElement("select");sb.className="mp-sel";sb.setAttribute("aria-label",mpT("type"));subOpts(sb,it.tab,it.sub);r2.appendChild(sb);
  tb.onchange=function(){it.tab=tb.value;it.sub="";subOpts(sb,it.tab,"");check();};
  sb.onchange=function(){it.sub=sb.value;};
 });
 var warn=div("mp-warn");box.appendChild(warn);
 var ft=div("mp-ft");box.appendChild(ft);
 var saveB=btn("ebtn mp-save",mpT("save"),function(){
  if(mode==="replace"&&!confirm(mpT("confirmReplace")))return;
  var keep=items.filter(function(x){return x.on&&String(x.name||"").trim();});
  var M={drink:mode==="replace"?[]:(MENU.drink||[]).slice(),food:mode==="replace"?[]:(MENU.food||[]).slice()};
  var saved=0;
  keep.forEach(function(x){if(M[x.tab].length>=MENU_MAX)return;
   var o={name:String(x.name).trim().toUpperCase().slice(0,60),desc:String(x.desc||"").trim().slice(0,160),price:String(x.price||"").trim().replace(",",".").slice(0,12),photo:null,allergeni:[]};
   if(x.sub)o.sub=x.sub;M[x.tab].push(o);saved++;});
  MENU.drink=M.drink;MENU.food=M.food;saveMenu();close();
  alert(mpT("done",{n:saved}));if(onDone)onDone();
 });
 ft.appendChild(btn("ebtn out mp-cancel",mpT("cancel"),close));ft.appendChild(saveB);
 function check(){
  var cnt={drink:mode==="replace"?0:(MENU.drink||[]).length,food:mode==="replace"?0:(MENU.food||[]).length},sel=0;
  items.forEach(function(x){if(x.on){cnt[x.tab]++;sel++;}});
  var msg=[];["drink","food"].forEach(function(t){if(cnt[t]>MENU_MAX)msg.push(mpT("over",{m:MENU_MAX,g:t==="food"?T("menuFood"):T("menuDrink"),k:cnt[t]-MENU_MAX}));});
  warn.textContent=msg.join(" ");warn.style.display=msg.length?"":"none";
  saveB.textContent=mpT("save")+" ("+sel+")";saveB.disabled=!sel;
 }
 check();
 ov.addEventListener("click",function(e){if(e.target===ov)close();});
}
