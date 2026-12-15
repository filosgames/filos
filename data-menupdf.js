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
  done:"Fatto: {n} prodotti salvati nel menu.",wipe:"Elimina tutto il menu",wipeQ:"Eliminare tutto il menu attuale ({n} prodotti, con le loro foto e storie)? Non si può annullare.",wiped:"Menu eliminato. Ora puoi caricare quello nuovo.",empty:"Il menu è già vuoto.",sel:"{n} selezionati",confirmReplace:"Sostituire tutto il menu attuale con i prodotti trovati?"},
 en:{btn:"Upload menu from PDF",hint:"I read names, prices and descriptions. You add the photos afterwards.",reading:"Reading the PDF…",
  scan:"I can't find any text in this PDF: it's probably a photo or a scan of the menu. Please use the original PDF (the one made on a computer).",
  none:"I couldn't find any items with a price in this PDF. Check that it's the menu and that prices are written next to the names.",
  err:"I can't open this file. Try another PDF.",title:"Check the menu",
  sub:"I found {n} items. Fix what's needed, untick those you don't want to save and confirm.",
  name:"Name",price:"Price",desc:"Description",group:"Group",type:"Type",noType:"No type",
  add:"Add to current items",replace:"Replace the whole menu",save:"Save to menu",cancel:"Cancel",
  over:"The menu holds at most {m} items per group: extra items won't be saved ({g}: {k} too many).",
  done:"Done: {n} items saved to the menu.",wipe:"Delete the whole menu",wipeQ:"Delete the whole current menu ({n} items, with their photos and stories)? This can't be undone.",wiped:"Menu deleted. You can now upload the new one.",empty:"The menu is already empty.",sel:"{n} selected",confirmReplace:"Replace the whole current menu with the items found?"},
 es:{btn:"Subir la carta en PDF",hint:"Leo nombres, precios y descripciones. Las fotos las añades tú después.",reading:"Leyendo el PDF…",
  scan:"No encuentro texto en este PDF: probablemente es una foto o un escaneo de la carta. Usa el PDF original (el hecho en el ordenador).",
  none:"No he encontrado productos con precio en este PDF. Comprueba que sea la carta y que los precios estén junto a los nombres.",
  err:"No puedo abrir este archivo. Prueba con otro PDF.",title:"Revisa la carta",
  sub:"He encontrado {n} productos. Corrige lo necesario, desmarca los que no quieras guardar y confirma.",
  name:"Nombre",price:"Precio",desc:"Descripción",group:"Grupo",type:"Tipo",noType:"Sin tipo",
  add:"Añadir a los productos actuales",replace:"Sustituir toda la carta",save:"Guardar en la carta",cancel:"Cancelar",
  over:"La carta admite como máximo {m} productos por grupo: los que sobran no se guardarán ({g}: {k} de más).",
  done:"Hecho: {n} productos guardados en la carta.",wipe:"Eliminar toda la carta",wipeQ:"¿Eliminar toda la carta actual ({n} productos, con sus fotos e historias)? No se puede deshacer.",wiped:"Carta eliminada. Ahora puedes subir la nueva.",empty:"La carta ya está vacía.",sel:"{n} seleccionados",confirmReplace:"¿Sustituir toda la carta actual por los productos encontrados?"}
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

// ══ Foto del menu tutte insieme ══
// Il gestore sceglie tante foto dalla galleria: ognuna viene abbinata al prodotto giusto leggendo
// il nome del file e la descrizione salvata dentro la foto (titolo/descrizione EXIF, XMP o PNG).
// Poi una schermata di controllo per correggere gli abbinamenti prima di salvare.
var MFOTO_TX={
 it:{btn:"Carica le foto insieme",hint:"Foto o un file ZIP con le foto chiamate come i prodotti (es. «negroni.jpg»): le abbino e le ritaglio da solo.",reading:"Preparo le foto…",
  title:"Abbina le foto",sub:"{a} foto su {n} abbinate da sole. Controlla e scegli il prodotto per quelle che mancano.",none:"Nessun prodotto",
  auto:"abbinata",manual:"da scegliere",save:"Salva le foto",cancel:"Annulla",noItems:"Prima aggiungi i prodotti al menu (anche dal PDF), poi carica le foto.",
  zipEmpty:"Nello ZIP non ho trovato foto (jpg o png).",zipErr:"Non riesco ad aprire lo ZIP. Prova a crearlo di nuovo.",done:"Fatto: {n} foto salvate.",full:"Lo spazio del telefono per il menu è pieno: alcune foto potrebbero non essere state salvate. Prova con meno foto.",dup:"già scelto per un'altra foto",small:"foto piccola ({px} px): si vedrà poco nitida",smallAll:"{n} foto sono piccole (meno di 700 px) e si vedranno poco nitide: per una qualità migliore usa le foto originali, grandi almeno 1000 px.",replace:"sostituisce la foto attuale"},
 en:{btn:"Upload all photos",hint:"Photos or a ZIP file with photos named like the items (e.g. “negroni.jpg”): I match and crop them automatically.",reading:"Preparing photos…",
  title:"Match the photos",sub:"{a} of {n} photos matched automatically. Check them and choose the item for the missing ones.",none:"No item",
  auto:"matched",manual:"to choose",save:"Save photos",cancel:"Cancel",noItems:"First add the items to the menu (also from PDF), then upload the photos.",
  zipEmpty:"I found no photos (jpg or png) in the ZIP.",zipErr:"I can't open the ZIP. Try creating it again.",done:"Done: {n} photos saved.",full:"The phone's space for the menu is full: some photos may not have been saved. Try with fewer photos.",dup:"already chosen for another photo",small:"small photo ({px} px): it will look soft",smallAll:"{n} photos are small (under 700 px) and will look soft: for better quality use the original photos, at least 1000 px.",replace:"replaces the current photo"},
 es:{btn:"Subir todas las fotos",hint:"Fotos o un ZIP con las fotos llamadas como los productos (p. ej. «negroni.jpg»): las asocio y las recorto solo.",reading:"Preparando las fotos…",
  title:"Asocia las fotos",sub:"{a} de {n} fotos asociadas automáticamente. Revísalas y elige el producto para las que faltan.",none:"Ningún producto",
  auto:"asociada",manual:"por elegir",save:"Guardar fotos",cancel:"Cancelar",noItems:"Primero añade los productos a la carta (también desde PDF) y luego sube las fotos.",
  zipEmpty:"No he encontrado fotos (jpg o png) en el ZIP.",zipErr:"No puedo abrir el ZIP. Prueba a crearlo de nuevo.",done:"Hecho: {n} fotos guardadas.",full:"El espacio del teléfono para la carta está lleno: puede que algunas fotos no se hayan guardado. Prueba con menos fotos.",dup:"ya elegido para otra foto",small:"foto pequeña ({px} px): se verá poco nítida",smallAll:"{n} fotos son pequeñas (menos de 700 px) y se verán poco nítidas: para mejor calidad usa las fotos originales, de al menos 1000 px.",replace:"sustituye la foto actual"}
};
function mfT(k,v){var s=(MFOTO_TX[LANG]||MFOTO_TX.it)[k]||MFOTO_TX.it[k]||k;if(v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s;}

// Testo per l'abbinamento: minuscolo, senza accenti, solo lettere e numeri
function mfNorm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();}
var MF_STOP={"di":1,"al":1,"alla":1,"alle":1,"ai":1,"agli":1,"allo":1,"e":1,"con":1,"il":1,"la":1,"lo":1,"le":1,"i":1,"gli":1,"del":1,"della":1,"dei":1,"in":1,"the":1,"of":1,"and":1,"with":1,"de":1,"y":1,"con":1,"el":1,"img":1,"dsc":1,"photo":1,"foto":1,"image":1,"jpg":1,"jpeg":1,"png":1,"heic":1,"copy":1,"copia":1,"final":1,"web":1};
function mfTokens(s){return mfNorm(s).split(" ").filter(function(w){return w&&!MF_STOP[w]&&!/^\d+$/.test(w)&&w.length>1;});}
// Somiglianza fra il testo della foto e il nome del prodotto (0..1)
function mfScore(text,name){
 var a=mfTokens(text),b=mfTokens(name);if(!a.length||!b.length)return 0;
 var na=mfNorm(text).replace(/ /g,""),nb=mfNorm(name).replace(/ /g,"");
 if(na&&nb&&(na===nb))return 1;
 var hit=0;b.forEach(function(w){if(a.some(function(x){return x===w||(w.length>=4&&x.length>=4&&(x.indexOf(w)===0||w.indexOf(x)===0));}))hit++;});
 var s=hit/b.length*0.8+hit/Math.max(a.length,b.length)*0.2;
 if(nb.length>=4&&na.indexOf(nb)>=0)s=Math.max(s,0.85);
 return s;
}

// Descrizione salvata dentro la foto: EXIF (ImageDescription, XPTitle, XPSubject, XPComment), XMP (dc:title, dc:description), PNG (tEXt/iTXt)
function mfMeta(buf){
 var out=[];var u=new Uint8Array(buf);var dv=new DataView(buf);
 try{
  if(u[0]===0xFF&&u[1]===0xD8){ // JPEG
   var p=2;while(p+4<u.length){if(u[p]!==0xFF)break;var mk=u[p+1],ln=dv.getUint16(p+2);
    if(mk===0xE1){var st=p+4;
     if(u[st]===0x45&&u[st+1]===0x78&&u[st+2]===0x69&&u[st+3]===0x66){mfExif(dv,u,st+6,out);}
     else{var tx=new TextDecoder("utf-8").decode(u.subarray(st,st+ln-2));mfXmp(tx,out);}}
    if(mk===0xDA)break;p+=2+ln;}
  } else if(u[0]===0x89&&u[1]===0x50){ // PNG
   var q=8;while(q+8<u.length){var L=dv.getUint32(q),ty=String.fromCharCode(u[q+4],u[q+5],u[q+6],u[q+7]);
    if(ty==="tEXt"||ty==="iTXt"){var t2=new TextDecoder(ty==="iTXt"?"utf-8":"latin1").decode(u.subarray(q+8,q+8+L));var k=t2.split("\0")[0];
     if(/title|description|comment|subject/i.test(k))out.push(t2.split("\0").filter(Boolean).pop());if(/XML:com\.adobe\.xmp/.test(k))mfXmp(t2,out);}
    if(ty==="IEND")break;q+=12+L;}
  }
 }catch(e){}
 return out.filter(function(s){return s&&String(s).trim();}).map(function(s){return String(s).trim().slice(0,200);});
}
function mfExif(dv,u,t,out){
 var le=dv.getUint16(t)===0x4949;function g16(o){return dv.getUint16(o,le);}function g32(o){return dv.getUint32(o,le);}
 var ifd=t+g32(t+4);var n=g16(ifd);
 for(var i=0;i<n;i++){var e=ifd+2+i*12,tag=g16(e),type=g16(e+2),cnt=g32(e+4),vo=cnt>4?t+g32(e+8):e+8;
  if(tag===0x010E&&type===2)out.push(new TextDecoder("utf-8").decode(u.subarray(vo,vo+cnt)).replace(/\0+$/,""));
  if((tag===0x9C9B||tag===0x9C9F||tag===0x9C9C)&&type===1)out.push(new TextDecoder("utf-16le").decode(u.subarray(vo,vo+cnt)).replace(/\0+$/,""));
 }
}
function mfXmp(tx,out){
 ["title","description","subject"].forEach(function(k){var m=tx.match(new RegExp("<dc:"+k+">[\\s\\S]*?</dc:"+k+">"));if(m){var li=m[0].match(/<rdf:li[^>]*>([\s\S]*?)<\/rdf:li>/g);if(li)li.forEach(function(x){out.push(x.replace(/<[^>]+>/g,""));});}});
}
// Foto ridotta come quelle caricate una alla volta (leggera per i telefoni dei clienti)
function mfShrink(file){
 return new Promise(function(ok){var url=URL.createObjectURL(file);var img=new Image();
  img.onload=function(){var mW=560,mH=420,w=img.width,h=img.height;if(w>mW){h=Math.round(h*mW/w);w=mW;}if(h>mH){w=Math.round(w*mH/h);h=mH;}
   var c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,0,0,w,h);URL.revokeObjectURL(url);ok(c.toDataURL("image/jpeg",0.7));};
  img.onerror=function(){URL.revokeObjectURL(url);ok(null);};img.src=url;});
}
function menuFotoButton(onDone){
 var lb=document.createElement("label");lb.className="ebtn out mp-btn mf-btn";lb.tabIndex=0;lb.setAttribute("role","button");
 lb.appendChild(document.createTextNode(mfT("btn")));
 var fi=document.createElement("input");fi.type="file";fi.accept="image/*,.zip,application/zip,application/x-zip-compressed";fi.multiple=true;fi.className="mp-file";
 fi.onchange=function(){var fs=[].slice.call(fi.files||[]);fi.value="";if(!fs.length)return;
  // uno o più ZIP: si aprono e si prendono le foto che contengono
  var zips=fs.filter(function(f){return /\.zip$/i.test(f.name)||/zip/.test(f.type);}),imgs=fs.filter(function(f){return zips.indexOf(f)<0;});
  if(!zips.length){menuFotoRead(imgs,onDone);return;}
  var busy=div("mp-busy",mfT("reading"));document.body.appendChild(busy);
  Promise.all(zips.map(mphUnzip)).then(function(arr){busy.remove();var all=imgs.concat([].concat.apply([],arr));if(!all.length){alert(mfT("zipEmpty"));return;}menuFotoRead(all,onDone);})
  .catch(function(){busy.remove();alert(mfT("zipErr"));});};
 lb.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();fi.click();}});
 lb.appendChild(fi);return lb;
}
function menuFotoRead(files,onDone){
 var prods=[];["drink","food"].forEach(function(t){(MENU[t]||[]).forEach(function(it,i){if(it&&it.name)prods.push({tab:t,idx:i,name:it.name,has:!!it.photo});});});
 if(!prods.length){alert(mfT("noItems"));return;}
 var busy=div("mp-busy",mfT("reading"));document.body.appendChild(busy);
 var list=files.slice(0,60);
 Promise.all(list.map(function(f){
  return new Promise(function(ok){var rd=new FileReader();rd.onload=function(){ok({file:f,meta:mfMeta(rd.result)});};rd.onerror=function(){ok({file:f,meta:[]});};rd.readAsArrayBuffer(f.slice(0,262144));});
 })).then(function(ph){
  // testo di ogni foto: nome del file (senza estensione) + descrizioni interne
  ph.forEach(function(x){x.text=[x.file.name.replace(/\.[a-z0-9]+$/i,"").replace(/[_\-.]+/g," ")].concat(x.meta).join(" ");x.pick=-1;x.auto=false;});
  // abbinamento: le coppie più sicure per prime, ogni prodotto una volta sola
  var pairs=[];ph.forEach(function(x,i){prods.forEach(function(p,j){var s=mfScore(x.text,p.name);if(s>=0.6)pairs.push([s,i,j]);});});
  pairs.sort(function(a,b){return b[0]-a[0];});var usedP={};
  pairs.forEach(function(pr){var x=ph[pr[1]];if(x.pick>=0||usedP[pr[2]])return;x.pick=pr[2];x.auto=true;usedP[pr[2]]=1;});
  busy.remove();menuFotoReview(ph,prods,onDone);
 });
}
function menuFotoReview(ph,prods,onDone){
 var ov=div("mp-ov");var box=div("mp-box");ov.appendChild(box);document.body.appendChild(ov);
 var prevOverflow=document.body.style.overflow;document.body.style.overflow="hidden";
 var urls=[];function close(){urls.forEach(function(u){URL.revokeObjectURL(u);});ov.remove();document.body.style.overflow=prevOverflow;}
 box.appendChild(el("h3","mp-title",mfT("title")));
 box.appendChild(div("mp-sub",mfT("sub",{a:ph.filter(function(x){return x.auto;}).length,n:ph.length})));
 var list=div("mp-list");box.appendChild(list);
 var sels=[];
 ph.forEach(function(x,i){
  var row=div("mp-row mf-row");list.appendChild(row);
  var u=URL.createObjectURL(x.file);urls.push(u);
  var th=document.createElement("img");th.className="mf-th";th.alt="";row.appendChild(th);
  // foto troppo piccola: si avvisa che nel menu si vedrà sgranata
  th.onload=function(){x.px=Math.max(th.naturalWidth,th.naturalHeight);x.small=x.px<MPH_SMALL;check();};th.src=u;
  var f=div("mp-f");row.appendChild(f);
  f.appendChild(div("mf-fn",x.file.name));
  var sel=document.createElement("select");sel.className="mp-sel mf-sel";sel.setAttribute("aria-label",x.file.name);
  var o0=document.createElement("option");o0.value="-1";o0.textContent=mfT("none");sel.appendChild(o0);
  prods.forEach(function(p,j){var o=document.createElement("option");o.value=String(j);o.textContent=(p.tab==="food"?T("menuFood"):T("menuDrink"))+" · "+p.name;sel.appendChild(o);});
  sel.value=String(x.pick);f.appendChild(sel);
  var st=div("mf-st");f.appendChild(st);
  sel.onchange=function(){x.pick=+sel.value;x.auto=false;check();};
  sels.push({x:x,st:st,row:row});
 });
 var ft=div("mp-ft");box.appendChild(ft);
 var saveB=btn("ebtn mp-save",mfT("save"),function(){
  var todo=ph.filter(function(x){return x.pick>=0;});saveB.disabled=true;
  var prog=div("mp-busy","0/"+todo.length);document.body.appendChild(prog);
  todo.reduce(function(pr,x){return pr.then(function(n){return menuPhotoMake(x.file).then(function(ph){var p=prods[x.pick];var it=MENU[p.tab][p.idx];
    return menuPhotoUpload(ph.big,it.ph).then(function(id){it.photo=ph.thumb;if(id)it.ph=id;else delete it.ph;if(ph.edge)it.phe=1;else delete it.phe;prog.textContent=(n+1)+"/"+todo.length;return n+1;});
   }).catch(function(){return n;});});},Promise.resolve(0))
  .then(function(n){
   prog.remove();saveMenu();
   var okSaved=true;try{okSaved=localStorage.getItem("filos_menu")===JSON.stringify(MENU);}catch(e){okSaved=false;}
   var nSmall=todo.filter(function(x){return x.small;}).length;
   close();alert((okSaved?mfT("done",{n:n}):mfT("full"))+(nSmall?"\n\n"+mfT("smallAll",{n:nSmall}):""));if(onDone)onDone();
  });
 });
 ft.appendChild(btn("ebtn out mp-cancel",mfT("cancel"),close));ft.appendChild(saveB);
 function check(){
  var cnt={},n=0;ph.forEach(function(x){if(x.pick>=0){cnt[x.pick]=(cnt[x.pick]||0)+1;n++;}});
  sels.forEach(function(s){var x=s.x,t="",cls="";
   if(x.pick<0){t=mfT("manual");cls="todo";}
   else if(cnt[x.pick]>1){t=mfT("dup");cls="warn";}
   else{t=(x.auto?"✓ "+mfT("auto"):"✓")+(prods[x.pick].has?" · "+mfT("replace"):"");cls="ok";}
   if(x.small){t+=(t?" · ":"")+mfT("small",{px:x.px});if(cls==="ok")cls="todo";}
   s.st.textContent=t;s.st.className="mf-st "+cls;});
  var dup=Object.keys(cnt).some(function(k){return cnt[k]>1;});
  saveB.textContent=mfT("save")+" ("+n+")";saveB.disabled=!n||dup;
 }
 check();
 ov.addEventListener("click",function(e){if(e.target===ov)close();});
}

// ══ Foto del menu: ritaglio automatico, alta qualità, ZIP ══
// Ogni foto viene ritagliata da sola in un quadrato centrato sul prodotto (si cerca la parte con più
// dettagli e colori diversi dallo sfondo), poi salvata in due misure:
//  - miniatura 240×240 dentro il menu (leggera: strisce, elenco, primo colpo d'occhio)
//  - foto grande 1000×1000 a parte su Firebase (filos_ph/{locale}/{id}), scaricata solo quando la scheda si guarda.
var MPH_BIG=1000,MPH_THUMB=320,MPH_SMALL=700;
function mphLoadImg(file){
 return new Promise(function(ok,ko){var url=URL.createObjectURL(file);var img=new Image();
  img.onload=function(){ok({img:img,url:url});};img.onerror=function(){URL.revokeObjectURL(url);ko();};img.src=url;});
}
// Quadrato da ritagliare: {x,y,s} in pixel della foto originale
function mphSmartCrop(img){
 var W=img.naturalWidth||img.width,H=img.naturalHeight||img.height;var m=Math.min(W,H);
 var N=72,sc=N/Math.max(W,H),w=Math.max(8,Math.round(W*sc)),h=Math.max(8,Math.round(H*sc));
 var c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d",{willReadFrequently:true});x.drawImage(img,0,0,w,h);
 var d=x.getImageData(0,0,w,h).data;
 // Foto senza sfondo (PNG trasparente): il prodotto è dove la foto non è trasparente
 var tr=0;for(var ai=3;ai<d.length;ai+=4)if(d[ai]<235)tr++;
 if(tr>w*h*.03){
  var ax0=w,ax1=-1,ay0=h,ay1=-1;
  for(var ay=0;ay<h;ay++)for(var ax=0;ax<w;ax++)if(d[(ay*w+ax)*4+3]>40){if(ax<ax0)ax0=ax;if(ax>ax1)ax1=ax;if(ay<ay0)ay0=ay;if(ay>ay1)ay1=ay;}
  if(ax1<0)return {x:(W-m)/2,y:(H-m)/2,s:m,alpha:true};
  var abw=(ax1-ax0+1)/sc,abh=(ay1-ay0+1)/sc,as=Math.max(abw,abh)*1.16;
  var acx=(ax0+ax1+1)/2/sc,acy=(ay0+ay1+1)/2/sc;
  // fuori dalla foto è trasparente: il prodotto resta sempre al centro, con lo stesso spazio intorno
  var ox2=acx-as/2,oy2=acy-as/2;
  // Prodotto già tagliato nella foto originale (tocca un bordo): quel lato si appoggia al bordo del riquadro,
  // così il taglio coincide con il bordo e non resta a metà del colore
  function edgeCount(vert,pos){var n=0,len=vert?h:w;for(var e=0;e<len;e++){var ii=vert?(e*w+pos):(pos*w+e);if(d[ii*4+3]>200)n++;}return n;}
  var tL=edgeCount(true,0)>h*.04,tR=edgeCount(true,w-1)>h*.04,tT=edgeCount(false,0)>w*.04,tB=edgeCount(false,h-1)>w*.04;
  if(tL&&!tR)ox2=0;else if(tR&&!tL)ox2=W-as;else if(tL&&tR){as=Math.max(as,W);ox2=(W-as)/2;}
  if(tT&&!tB)oy2=0;else if(tB&&!tT)oy2=H-as;else if(tT&&tB){as=Math.max(as,H);oy2=(H-as)/2;}
  return {x:ox2,y:oy2,s:as,alpha:true,edge:(tL||tR||tT||tB)};
 }
 // colore dello sfondo: media del bordo
 var br=0,bg=0,bb=0,bn=0;function px(i){return [d[i],d[i+1],d[i+2]];}
 for(var xx=0;xx<w;xx++){[0,h-1].forEach(function(yy){var i=(yy*w+xx)*4;br+=d[i];bg+=d[i+1];bb+=d[i+2];bn++;});}
 for(var yy=0;yy<h;yy++){[0,w-1].forEach(function(xq){var i=(yy*w+xq)*4;br+=d[i];bg+=d[i+1];bb+=d[i+2];bn++;});}
 br/=bn;bg/=bn;bb/=bn;
 // sfondo uniforme (foto su fondo liscio)? allora si può allargare il quadrato oltre la foto riempiendo con lo stesso colore
 var vs=0;function bv(i){vs+=Math.pow(d[i]-br,2)+Math.pow(d[i+1]-bg,2)+Math.pow(d[i+2]-bb,2);}
 for(var xv=0;xv<w;xv++){bv(xv*4);bv(((h-1)*w+xv)*4);}for(var yv=0;yv<h;yv++){bv((yv*w)*4);bv((yv*w+w-1)*4);}
 var flat=Math.sqrt(vs/(bn*3))<16;var bgc="rgb("+Math.round(br)+","+Math.round(bg)+","+Math.round(bb)+")";
 var L=new Float32Array(w*h),I=new Float32Array(w*h);
 for(var k=0;k<w*h;k++){var r=d[k*4],g=d[k*4+1],b=d[k*4+2];L[k]=.299*r+.587*g+.114*b;}
 var mx=0;
 for(var y=1;y<h-1;y++)for(var q=1;q<w-1;q++){var k2=y*w+q;
  var gx=L[k2+1]-L[k2-1],gy=L[k2+w]-L[k2-w];var edge=Math.sqrt(gx*gx+gy*gy);
  var r2=d[k2*4],g2=d[k2*4+1],b2=d[k2*4+2];var diff=Math.sqrt((r2-br)*(r2-br)+(g2-bg)*(g2-bg)+(b2-bb)*(b2-bb));
  var v=edge*1.2+diff*.8;I[k2]=v;if(v>mx)mx=v;}
 if(mx<=0)return {x:(W-m)/2,y:(H-m)/2,s:m,bg:bgc};
 // zona del prodotto: i punti più interessanti (90% del «peso») → rettangolo che li contiene
 var thr=mx*.18,tot=0,sx=0,sy=0,x0=w,x1=0,y0=h,y1=0;
 for(var y3=0;y3<h;y3++)for(var x3=0;x3<w;x3++){var v3=I[y3*w+x3];if(v3<thr)continue;tot+=v3;sx+=v3*x3;sy+=v3*y3;}
 if(!tot)return {x:(W-m)/2,y:(H-m)/2,s:m,bg:bgc};
 var cx=sx/tot,cy=sy/tot;
 // percentili 2–98% lungo x e y
 function pct(axis){var arr=[];for(var y4=0;y4<h;y4++)for(var x4=0;x4<w;x4++){var v4=I[y4*w+x4];if(v4>=thr)arr.push([axis?y4:x4,v4]);}
  arr.sort(function(a,b){return a[0]-b[0];});var acc=0,lo=arr[0][0],hi=arr[arr.length-1][0],a5=tot*.02,a95=tot*.98,got=false;
  arr.forEach(function(p){acc+=p[1];if(!got&&acc>=a5){lo=p[0];got=true;}if(acc<=a95)hi=p[0];});return [lo,hi];}
 var px2=pct(0),py2=pct(1);
 var bw=(px2[1]-px2[0]+1)/sc,bh=(py2[1]-py2[0]+1)/sc;
 // lato del quadrato: il prodotto con un po' d'aria intorno, mai più piccolo del 55% né più grande della foto
 var s=Math.max(bw,bh)*1.4;s=Math.max(m*.55,Math.min(m,s));
 var ccx=((px2[0]+px2[1])/2*.6+cx*.4)/sc,ccy=((py2[0]+py2[1])/2*.6+cy*.4)/sc;
 var ox,oy;
 // il quadrato resta sempre dentro la foto (niente bande di colore aggiunte ai bordi)
 ox=Math.max(0,Math.min(W-s,ccx-s/2));oy=Math.max(0,Math.min(H-s,ccy-s/2));
 return {x:ox,y:oy,s:s};
}
function mphRender(img,cr,size,q){
 var c=document.createElement("canvas");c.width=size;c.height=size;var x=c.getContext("2d");
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
 var W=img.naturalWidth||img.width,H=img.naturalHeight||img.height;
 // ridimensionamento a passi per una foto più nitida: prima si riduce tutta la foto, poi si ritaglia
 var src=img,k=1;
 while(Math.max(W,H)*k/2>size*1.6*Math.max(W,H)/cr.s){var t=document.createElement("canvas");t.width=Math.max(1,Math.round(W*k/2));t.height=Math.max(1,Math.round(H*k/2));var tx=t.getContext("2d");tx.imageSmoothingQuality="high";tx.drawImage(src,0,0,t.width,t.height);src=t;k/=2;}
 if(cr.bg&&!cr.alpha){x.fillStyle=cr.bg;x.fillRect(0,0,size,size);}
 var sc=size/cr.s;x.drawImage(src,0,0,src.width||W,src.height||H,-cr.x*sc,-cr.y*sc,W*sc,H*sc);
 if(cr.alpha){
  // senza sfondo: si tiene la trasparenza (WebP dove il telefono lo sa fare, altrimenti PNG); dietro si vede il colore della scheda
  var wb=c.toDataURL("image/webp",q);if(/^data:image\/webp/.test(wb))return wb;
  return c.toDataURL("image/png");
 }
 return c.toDataURL("image/jpeg",q);
}
// Foto normale (con sfondo): non si taglia niente. Se è quasi quadrata riempie il riquadro;
// altrimenti si vede tutta intera al centro e i lati vuoti si riempiono con la stessa foto sfocata.
function mphFit(img,size,q){
 var W=img.naturalWidth||img.width,H=img.naturalHeight||img.height;
 var c=document.createElement("canvas");c.width=size;c.height=size;var x=c.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
 // sfondo: la foto che copre tutto, rimpicciolita a pochi punti e poi ingrandita = sfocata (funziona su tutti i telefoni)
 var t=document.createElement("canvas");t.width=12;t.height=12;var tx=t.getContext("2d");tx.imageSmoothingEnabled=true;
 var cs=Math.max(12/W,12/H);tx.drawImage(img,(12-W*cs)/2,(12-H*cs)/2,W*cs,H*cs);
 x.drawImage(t,0,0,12,12,-size*.08,-size*.08,size*1.16,size*1.16);
 x.fillStyle="rgba(255,255,255,.18)";x.fillRect(0,0,size,size);
 // la foto intera, il più grande possibile
 var src=img,k=1;while(Math.max(W,H)*k/2>size*1.6){var u=document.createElement("canvas");u.width=Math.max(1,Math.round(W*k/2));u.height=Math.max(1,Math.round(H*k/2));var ux=u.getContext("2d");ux.imageSmoothingQuality="high";ux.drawImage(src,0,0,u.width,u.height);src=u;k/=2;}
 var fs=Math.min(size/W,size/H),dw=W*fs,dh=H*fs;
 x.drawImage(src,0,0,src.width||W,src.height||H,(size-dw)/2,(size-dh)/2,dw,dh);
 return c.toDataURL("image/jpeg",q);
}
// Sfondo liscio (bianco, grigio, colore unico): si toglie e il prodotto resta sul colore della scheda.
// Si parte dai bordi e si «allaga» tutto ciò che ha il colore dello sfondo ed è collegato al bordo;
// i punti al confine diventano semitrasparenti per un contorno morbido. Se lo sfondo non è uniforme → null.
function mphRemoveBg(img){
 var W0=img.naturalWidth||img.width,H0=img.naturalHeight||img.height;
 var k=Math.min(1,1000/Math.max(W0,H0)),W=Math.max(8,Math.round(W0*k)),H=Math.max(8,Math.round(H0*k));
 var c=document.createElement("canvas");c.width=W;c.height=H;var x=c.getContext("2d",{willReadFrequently:true});
 x.imageSmoothingQuality="high";x.drawImage(img,0,0,W,H);
 var id=x.getImageData(0,0,W,H),d=id.data,N=W*H;
 // Sfondo stimato punto per punto a partire dai quattro bordi (così vanno bene anche i fondi bianchi che
 // sfumano nel grigio, con ombre o vignettatura). Lungo i bordi si usa una mediana larga, così un pezzo di
 // prodotto che tocca il bordo non sporca la stima.
 function px3(o){return [d[o],d[o+1],d[o+2]];}
 function line(len,at){var a=[];for(var i=0;i<len;i++)a.push(px3(at(i)));return a;}
 var top=line(W,function(i){return i*4;}),bot=line(W,function(i){return ((H-1)*W+i)*4;}),lef=line(H,function(i){return (i*W)*4;}),rig=line(H,function(i){return (i*W+W-1)*4;});
 function medLine(a,rad){var out=[],n=a.length;for(var i=0;i<n;i++){var lo=Math.max(0,i-rad),hi=Math.min(n-1,i+rad),cc=[[],[],[]];
   for(var k2=lo;k2<=hi;k2+=2){cc[0].push(a[k2][0]);cc[1].push(a[k2][1]);cc[2].push(a[k2][2]);}
   out.push(cc.map(function(v){v.sort(function(p,q){return p-q;});return v[v.length>>1];}));}return out;}
 var rad=Math.max(6,Math.round(Math.max(W,H)*.06));
 var sT=medLine(top,rad),sB=medLine(bot,rad),sL=medLine(lef,rad),sR=medLine(rig,rad);
 // uniforme se quasi tutti i punti del bordo somigliano alla stima liscia e il bordo non ha tanti dettagli
 var near=0,tot2=0;
 [[top,sT],[bot,sB],[lef,sL],[rig,sR]].forEach(function(pr){for(var i=0;i<pr[0].length;i+=2){tot2++;var A=pr[0][i],Bc=pr[1][i];if(Math.abs(A[0]-Bc[0])+Math.abs(A[1]-Bc[1])+Math.abs(A[2]-Bc[2])<30)near++;}});
 // anche il colore unico (mediana di tutto il bordo): va bene se il prodotto tocca i bordi
 var allB=top.concat(bot,lef,rig);function medc(q){var v=allB.map(function(c5){return c5[q];}).sort(function(p,q2){return p-q2;});return v[v.length>>1];}
 var gR=medc(0),gG=medc(1),gB=medc(2),nearG=0;allB.forEach(function(c6){if(Math.abs(c6[0]-gR)+Math.abs(c6[1]-gG)+Math.abs(c6[2]-gB)<36)nearG++;});
 if(near<tot2*.75&&nearG<allB.length*.75)return null;
 // la stima non deve cambiare troppo lungo il bordo (un fondo «a fantasia» liscio a tratti non è uno sfondo liscio)
 function spread(a){var mn=[255,255,255],mx=[0,0,0];a.forEach(function(c3){for(var q=0;q<3;q++){if(c3[q]<mn[q])mn[q]=c3[q];if(c3[q]>mx[q])mx[q]=c3[q];}});return Math.max(mx[0]-mn[0],mx[1]-mn[1],mx[2]-mn[2]);}
 if(spread(sT.concat(sB,sL,sR))>90)return null;
 var TL=sT[0],TR=sT[W-1],BL=sB[0],BR=sB[W-1];
 var bgE=new Float32Array(N*3);
 for(var yb=0;yb<H;yb++){var v=yb/(H-1);for(var xb=0;xb<W;xb++){var u=xb/(W-1),ob=(yb*W+xb)*3;
  for(var ch0=0;ch0<3;ch0++){bgE[ob+ch0]=(1-v)*sT[xb][ch0]+v*sB[xb][ch0]+(1-u)*sL[yb][ch0]+u*sR[yb][ch0]-((1-u)*(1-v)*TL[ch0]+u*(1-v)*TR[ch0]+(1-u)*v*BL[ch0]+u*v*BR[ch0]);}}}
 var R=0,G=0,B=0;[TL,TR,BL,BR].forEach(function(c4){R+=c4[0]/4;G+=c4[1]/4;B+=c4[2]/4;});
 var T1=22,T2=58;
 // distanza dallo sfondo: la più piccola fra quella dalla stima punto per punto e quella dal colore unico
 function dist(j){var o=j*4,e=j*3;var dr=d[o]-bgE[e],dg=d[o+1]-bgE[e+1],db=d[o+2]-bgE[e+2];var l1=Math.sqrt(dr*dr*.9+dg*dg*1.2+db*db*.9);
  var er=d[o]-gR,eg=d[o+1]-gG,eb=d[o+2]-gB;var l2=Math.sqrt(er*er*.9+eg*eg*1.2+eb*eb*.9);return Math.min(l1,l2);}
 var dv=new Float32Array(N);for(var j=0;j<N;j++)dv[j]=dist(j);
 // contorni: lo sfondo è liscio, il prodotto ha bordi (anche il vetro ha linee chiare e scure);
 // l'allagamento si ferma dove c'è un bordo, così non «mangia» il bicchiere anche se ha il colore dello sfondo
 var lum=new Float32Array(N);for(var jl=0;jl<N;jl++){var ol=jl*4;lum[jl]=.299*d[ol]+.587*d[ol+1]+.114*d[ol+2];}
 var gr=new Float32Array(N);
 for(var yg=1;yg<H-1;yg++)for(var xg=1;xg<W-1;xg++){var og=yg*W+xg;
  var gx=(lum[og-W+1]+2*lum[og+1]+lum[og+W+1])-(lum[og-W-1]+2*lum[og-1]+lum[og+W-1]);
  var gy=(lum[og+W-1]+2*lum[og+W]+lum[og+W+1])-(lum[og-W-1]+2*lum[og-W]+lum[og-W+1]);
  gr[og]=Math.sqrt(gx*gx+gy*gy)/4;}
 var GT=9;
 // allagamento dai bordi
 var bgm=new Uint8Array(N),st=new Int32Array(N),sp=0;
 function push(j){if(!bgm[j]&&dv[j]<T2&&(gr[j]<GT||dv[j]<T1*.6)){bgm[j]=1;st[sp++]=j;}}
 for(var a=0;a<W;a++){push(a);push((H-1)*W+a);}for(var b2=0;b2<H;b2++){push(b2*W);push(b2*W+W-1);}
 while(sp){var q=st[--sp],qx=q%W;if(qx>0)push(q-1);if(qx<W-1)push(q+1);if(q>=W)push(q-W);if(q<N-W)push(q+W);}
 var cnt=0;for(var j2=0;j2<N;j2++)if(bgm[j2])cnt++;
 // poco sfondo o quasi tutto sfondo: meglio non toccare la foto
 if(cnt<N*.12||cnt>N*.93)return null;
 var al=new Float32Array(N);
 for(var j3=0;j3<N;j3++)al[j3]=bgm[j3]?Math.max(0,Math.min(1,(dv[j3]-T1)/(T2-T1))):1;
 // Alone chiaro intorno al prodotto: i punti del prodotto attaccati allo sfondo e ancora simili allo sfondo
 // diventano in parte trasparenti (due giri, cioè fino a 2 punti di spessore)
 var T3=95;
 for(var pass=0;pass<2;pass++){
  var add=[];
  for(var y0=1;y0<H-1;y0++)for(var x0=1;x0<W-1;x0++){var o0=y0*W+x0;if(bgm[o0]||dv[o0]>=T3||gr[o0]>GT*2.2)continue;
   if(bgm[o0-1]||bgm[o0+1]||bgm[o0-W]||bgm[o0+W])add.push(o0);}
  add.forEach(function(o1){bgm[o1]=2;al[o1]=Math.min(al[o1],Math.max(0,Math.min(1,(dv[o1]-T1)/(T3-T1))));});
 }
 // Contorno liscio: due passate di media 3×3 solo sulla fascia di confine (niente scalini)
 var out=al;
 for(var it2=0;it2<2;it2++){
  var nx=new Float32Array(N);
  for(var y=0;y<H;y++)for(var xq=0;xq<W;xq++){var o2=y*W+xq;
   if(xq===0||y===0||xq===W-1||y===H-1){nx[o2]=out[o2];continue;}
   var mn=1,mxa=0,s9=0;for(var oy=-1;oy<=1;oy++)for(var ox=-1;ox<=1;ox++){var v9=out[o2+oy*W+ox];s9+=v9;if(v9<mn)mn=v9;if(v9>mxa)mxa=v9;}
   nx[o2]=(mxa-mn>.02)?s9/9:out[o2];}
  out=nx;
 }
 for(var j4=0;j4<N;j4++){d[j4*4+3]=Math.round(out[j4]*255);
  // tolgo il riflesso del colore dello sfondo sui bordi semitrasparenti
  var a4=out[j4];if(a4>0&&a4<1){var o4=j4*4;for(var ch=0;ch<3;ch++){var bgv=bgE[j4*3+ch];d[o4+ch]=Math.max(0,Math.min(255,Math.round((d[o4+ch]-bgv*(1-a4))/a4)));}}}
 x.putImageData(id,0,0);
 return c;
}
// File → {thumb, big}
function menuPhotoMake(file){
 return mphLoadImg(file).then(function(o){
  var cr=mphSmartCrop(o.img);
  // sfondo liscio: si toglie, e da qui si procede come con le foto senza sfondo
  if(!cr.alpha){var nb=null;try{nb=mphRemoveBg(o.img);}catch(e){nb=null;}if(nb){var cr2=mphSmartCrop(nb);if(cr2.alpha){o={img:nb,url:o.url};cr=cr2;}}}
  if(!cr.alpha){
   var W=o.img.naturalWidth||o.img.width,H=o.img.naturalHeight||o.img.height,ar=W/H;
   var out0;
   if(ar>=.87&&ar<=1.15){
    // quasi quadrata: riempie il riquadro tagliando solo una striscia sottilissima
    var m=Math.min(W,H),sq={x:(W-m)/2,y:(H-m)/2,s:m};var bs=Math.max(MPH_THUMB,Math.min(MPH_BIG,Math.round(m)));
    out0={thumb:mphRender(o.img,sq,MPH_THUMB,.78),big:mphRender(o.img,sq,bs,.86),src:Math.round(m),alpha:false,edge:false};
   } else {
    var bs2=Math.max(MPH_THUMB,Math.min(MPH_BIG,Math.round(Math.max(W,H))));
    out0={thumb:mphFit(o.img,MPH_THUMB,.78),big:mphFit(o.img,bs2,.86),src:Math.round(Math.max(W,H)),alpha:false,edge:false};
   }
   URL.revokeObjectURL(o.url);return out0;
  }
  // la foto grande non si ingrandisce oltre la foto originale (sarebbe solo più pesante, non più nitida)
  var bigSize=Math.max(MPH_THUMB,Math.min(MPH_BIG,Math.round(cr.s)));
  var big=mphRender(o.img,cr,bigSize,.86);
  // foto trasparenti in PNG sono pesanti: si rimpicciolisce finché sta sotto il limite di Firebase
  while(big.length>560000&&bigSize>420){bigSize=Math.round(bigSize*.82);big=mphRender(o.img,cr,bigSize,.82);}
  // miniatura: con la trasparenza più piccola (il PNG pesa di più); la foto grande arriva subito dopo
  var out={thumb:mphRender(o.img,cr,cr.alpha?140:MPH_THUMB,.78),big:big,src:Math.round(cr.s),alpha:!!cr.alpha,edge:!!cr.edge};
  URL.revokeObjectURL(o.url);return out;
 });
}
function mphId(){var a="abcdefghijkmnpqrstuvwxyz23456789",s="";for(var i=0;i<12;i++)s+=a[Math.floor(Math.random()*a.length)];return s;}
// Foto grande su Firebase (serve l'account del gestore). Ritorna l'id, oppure null se non si può (resta la miniatura)
function menuPhotoUpload(big,oldId){
 var v=(typeof nfcCleanVenue==="function"&&typeof getPubCode==="function")?nfcCleanVenue(getPubCode()):"";
 if(!v||typeof acctToken!=="function"||typeof acctDb!=="function")return Promise.resolve(null);
 var id=mphId();
 return acctToken().then(function(s){
  return acctDb("PUT","filos_ph/"+v+"/"+id,s.idToken,big).then(function(){
   MPH_CACHE[v+"/"+id]=big;
   if(oldId)acctDb("DELETE","filos_ph/"+v+"/"+oldId,s.idToken).catch(function(){});
   return id;});
 }).catch(function(){return null;});
}
function menuPhotoDelete(id){
 var v=(typeof nfcCleanVenue==="function")?nfcCleanVenue(getPubCode()):"";if(!v||!id||typeof acctToken!=="function")return;
 acctToken().then(function(s){return acctDb("DELETE","filos_ph/"+v+"/"+id,s.idToken);}).catch(function(){});
}
// Foto grande per i clienti (lettura pubblica), con memoria
var MPH_CACHE={},MPH_WAIT={};
function menuPhotoBig(v,id){
 var k=v+"/"+id;if(MPH_CACHE[k])return Promise.resolve(MPH_CACHE[k]);if(MPH_WAIT[k])return MPH_WAIT[k];
 if(!v||!id||!/^[a-z0-9]{6,24}$/.test(id)||typeof ACCT_CFG==="undefined")return Promise.resolve(null);
 MPH_WAIT[k]=fetch(ACCT_CFG.db+"/filos_ph/"+encodeURIComponent(v)+"/"+id+".json").then(function(r){return r.ok?r.json():null;})
  .then(function(d){delete MPH_WAIT[k];if(typeof d==="string"&&/^data:image\//.test(d)){MPH_CACHE[k]=d;return d;}return null;})
  .catch(function(){delete MPH_WAIT[k];return null;});
 return MPH_WAIT[k];
}
// Foto messe in uno ZIP: si estraggono con il loro nome (così l'abbinamento ai prodotti funziona)
var MPH_ZIP=null;
function mphZipLib(){
 if(MPH_ZIP)return MPH_ZIP;
 MPH_ZIP=new Promise(function(ok,ko){if(window.fflate){ok(window.fflate);return;}
  var sc=document.createElement("script");sc.src="lib/fflate/fflate.min.js?v=0.8.2";sc.onload=function(){window.fflate?ok(window.fflate):ko();};sc.onerror=function(){MPH_ZIP=null;ko();};document.head.appendChild(sc);});
 return MPH_ZIP;
}
function mphUnzip(file){
 return Promise.all([mphZipLib(),file.arrayBuffer()]).then(function(r){
  var fl=r[0],files=fl.unzipSync(new Uint8Array(r[1]),{filter:function(f){return /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)&&!/(^|\/)(__MACOSX|\.)/.test(f.name);}});
  return Object.keys(files).map(function(n){var ext=n.split(".").pop().toLowerCase();var ty=ext==="png"?"image/png":ext==="webp"?"image/webp":/hei[cf]/.test(ext)?"image/heic":"image/jpeg";
   return new File([files[n]],n.split("/").pop(),{type:ty});});
 });
}

// Elimina tutto il menu: prodotti, foto grandi su Firebase e proposta del momento (che puntava a un prodotto vecchio)
function menuWipe(onDone){
 var all=(MENU.drink||[]).concat(MENU.food||[]).filter(function(x){return x&&x.name;});
 if(!all.length){alert(mpT("empty"));return;}
 if(!confirm(mpT("wipeQ",{n:all.length})))return;
 all.forEach(function(x){if(x.ph&&typeof menuPhotoDelete==="function")menuPhotoDelete(x.ph);if(typeof mvStDeleteAll==="function")mvStDeleteAll(x);});
 MENU.drink=[];MENU.food=[];
 if(typeof offerLocal==="function"&&typeof offerSaveLocal==="function"){var of=offerLocal();if(of){of.on=false;offerSaveLocal(of);}}
 saveMenu();
 if(typeof MENU_HOME!=="undefined")MENU_HOME.asked=false;
 alert(mpT("wiped"));if(onDone)onDone();
}
