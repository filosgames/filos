/*!
 * Filòs — © 2026 i titolari del progetto Filòs. Tutti i diritti riservati.
 * Codice e contenuti sono opere protette dalla legge sul diritto d'autore (L. 633/1941).
 * È vietata qualsiasi copia, riproduzione, modifica o ridistribuzione senza autorizzazione scritta.
 */
// ══════════════════════════════════════════
// AREA DEL LOCALE CON EMAIL E PASSWORD (dicembre 2026)
// - Locale nuovo: email, password e codice di attivazione dato da Filòs.
// - Dagli altri telefoni si entra con email e password; su ogni telefono il PIN resta come blocco veloce.
// - PIN dimenticato: si rientra con email e password e si sceglie un PIN nuovo.
// - Locali già registrati (solo PIN): la prima volta il telefono del gestore chiede di aggiungere email e password.
// Funziona con gli account di Firebase (email/password) tramite i loro indirizzi web: niente librerie in più.
// Su Firebase:  filos_act/{CODICE} = {c:true, u:uid}   codici di attivazione (u = chi l'ha usato)
//               filos_actu/{uid}   = CODICE             codice usato da quell'account
//               filos_acct/{uid}   = {v:locale, k:chiave del gestore, e:email, n:nome}
// La chiave del gestore è la stessa di prima (nfc_owner/{locale}/{chiave}): profilo, tag e menu funzionano come prima.
// ══════════════════════════════════════════
var ACCT_CFG={key:"AIzaSyCOvPyLIaj5hLwuxSnZiHRdXmku6iQB0c4",db:"https://filos-app-aba91-default-rtdb.europe-west1.firebasedatabase.app"};
var ACCT_TXT={
 it:{startTitle:"Area del locale",startSub:"Entra con l'email e la password del locale, oppure crea un locale nuovo.",
  login:"Accedi",create:"Crea un locale",email:"Email",password:"Password",password2:"Ripeti la password",
  pwHint:"Almeno 8 caratteri",code:"Codice di attivazione",codeHint:"Lo dà Filòs. Vale per un solo locale.",
  venueName:"Nome del locale",venueNamePH:"Es. Bar Centrale",venueCode:"Codice del locale",venueCodePH:"Es. barcentrale",
  venueCodeHint:"Solo lettere minuscole e numeri. Identifica il locale e non si cambia più.",
  loginBtn:"Accedi",createBtn:"Crea il locale",forgotPw:"Password dimenticata?",resetSent:"Ti abbiamo mandato un'email per scegliere una password nuova. Controlla anche lo spam.",
  resetNeedEmail:"Scrivi la tua email qui sopra, poi tocca «Password dimenticata?».",
  toCreate:"Non hai un account? Crea un locale",toLogin:"Hai già un account? Accedi",
  pinTitle:"Scegli il PIN di questo telefono",pinSub:"Dopo il primo accesso, su questo telefono basta il PIN per entrare nell'area del locale.",
  pinBtn:"Salva il PIN",forgotPin:"Ho dimenticato il PIN",
  migTitle:"Proteggi il tuo locale",migSub:"D'ora in poi si entra con email e password: così puoi usare l'area del locale anche da un altro telefono e recuperare l'accesso se dimentichi il PIN.",
  migBtn:"Aggiungi email e password",migLater:"Più tardi",
  legTitle:"PIN dimenticato",legSub:"Questo telefono non ha ancora email e password. Inserisci un codice dato da Filòs e scegli email e password: poi potrai scegliere un PIN nuovo.",
  legBtn:"Continua",back:"Indietro",
  account:"Accesso",logout:"Esci da questo telefono",logoutQ:"Uscire? Su questo telefono servirà di nuovo email e password.",
  busy:"Un momento…",
  eEmail:"Scrivi un'email valida",ePw:"La password deve avere almeno 8 caratteri",ePw2:"Le due password non sono uguali",
  eCode:"Scrivi il codice di attivazione",eCodeBad:"Codice di attivazione non valido o già usato",
  eVenueName:"Scrivi il nome del locale",eVenueCode:"Il codice del locale deve avere almeno 3 caratteri",eVenueTaken:"Questo codice del locale è già usato: scegline un altro",
  eExists:"Esiste già un account con questa email: accedi, oppure usa la password giusta",eLogin:"Email o password non corrette",
  eNoVenue:"Questo account non è collegato a nessun locale",eMany:"Troppi tentativi: riprova tra qualche minuto",
  eOff:"L'accesso con email non è ancora attivo. Avvisa Filòs.",eNet:"Connessione assente: riprova",eGen:"Qualcosa non ha funzionato: riprova",
  eNeedCode:"Per collegare questo locale serve un codice di attivazione di Filòs"},
 en:{startTitle:"Venue area",startSub:"Sign in with the venue's email and password, or create a new venue.",
  login:"Sign in",create:"Create a venue",email:"Email",password:"Password",password2:"Repeat the password",
  pwHint:"At least 8 characters",code:"Activation code",codeHint:"Filòs gives it to you. It works for one venue only.",
  venueName:"Venue name",venueNamePH:"E.g. Central Bar",venueCode:"Venue code",venueCodePH:"E.g. centralbar",
  venueCodeHint:"Lowercase letters and numbers only. It identifies the venue and can't be changed later.",
  loginBtn:"Sign in",createBtn:"Create the venue",forgotPw:"Forgot your password?",resetSent:"We've sent you an email to choose a new password. Check your spam folder too.",
  resetNeedEmail:"Type your email above, then tap \"Forgot your password?\".",
  toCreate:"No account? Create a venue",toLogin:"Already have an account? Sign in",
  pinTitle:"Choose this phone's PIN",pinSub:"After the first sign-in, the PIN is enough to open the venue area on this phone.",
  pinBtn:"Save the PIN",forgotPin:"I forgot the PIN",
  migTitle:"Protect your venue",migSub:"From now on you sign in with email and password: you can use the venue area from another phone too, and get back in if you forget the PIN.",
  migBtn:"Add email and password",migLater:"Later",
  legTitle:"Forgot the PIN",legSub:"This phone doesn't have an email and password yet. Enter a code from Filòs and choose an email and password: then you can choose a new PIN.",
  legBtn:"Continue",back:"Back",
  account:"Signed in",logout:"Sign out on this phone",logoutQ:"Sign out? This phone will need the email and password again.",
  busy:"Just a moment…",
  eEmail:"Type a valid email",ePw:"The password must be at least 8 characters",ePw2:"The two passwords don't match",
  eCode:"Type the activation code",eCodeBad:"Activation code not valid or already used",
  eVenueName:"Type the venue name",eVenueCode:"The venue code must be at least 3 characters",eVenueTaken:"This venue code is already taken: choose another one",
  eExists:"An account with this email already exists: sign in, or use the right password",eLogin:"Wrong email or password",
  eNoVenue:"This account isn't linked to any venue",eMany:"Too many attempts: try again in a few minutes",
  eOff:"Email sign-in isn't active yet. Let Filòs know.",eNet:"No connection: try again",eGen:"Something went wrong: try again",
  eNeedCode:"To link this venue you need an activation code from Filòs"},
 es:{startTitle:"Área del local",startSub:"Entra con el email y la contraseña del local, o crea un local nuevo.",
  login:"Entrar",create:"Crear un local",email:"Email",password:"Contraseña",password2:"Repite la contraseña",
  pwHint:"Al menos 8 caracteres",code:"Código de activación",codeHint:"Te lo da Filòs. Vale para un solo local.",
  venueName:"Nombre del local",venueNamePH:"Ej. Bar Central",venueCode:"Código del local",venueCodePH:"Ej. barcentral",
  venueCodeHint:"Solo letras minúsculas y números. Identifica el local y ya no se puede cambiar.",
  loginBtn:"Entrar",createBtn:"Crear el local",forgotPw:"¿Has olvidado la contraseña?",resetSent:"Te hemos enviado un email para elegir una contraseña nueva. Mira también en spam.",
  resetNeedEmail:"Escribe tu email arriba y luego toca «¿Has olvidado la contraseña?».",
  toCreate:"¿No tienes cuenta? Crea un local",toLogin:"¿Ya tienes cuenta? Entra",
  pinTitle:"Elige el PIN de este móvil",pinSub:"Después del primer acceso, en este móvil basta el PIN para entrar en el área del local.",
  pinBtn:"Guardar el PIN",forgotPin:"He olvidado el PIN",
  migTitle:"Protege tu local",migSub:"A partir de ahora se entra con email y contraseña: así puedes usar el área del local también desde otro móvil y recuperar el acceso si olvidas el PIN.",
  migBtn:"Añadir email y contraseña",migLater:"Más tarde",
  legTitle:"PIN olvidado",legSub:"Este móvil todavía no tiene email y contraseña. Escribe un código de Filòs y elige email y contraseña: luego podrás elegir un PIN nuevo.",
  legBtn:"Continuar",back:"Atrás",
  account:"Acceso",logout:"Salir en este móvil",logoutQ:"¿Salir? En este móvil harán falta otra vez el email y la contraseña.",
  busy:"Un momento…",
  eEmail:"Escribe un email válido",ePw:"La contraseña debe tener al menos 8 caracteres",ePw2:"Las dos contraseñas no coinciden",
  eCode:"Escribe el código de activación",eCodeBad:"Código de activación no válido o ya usado",
  eVenueName:"Escribe el nombre del local",eVenueCode:"El código del local debe tener al menos 3 caracteres",eVenueTaken:"Este código de local ya está en uso: elige otro",
  eExists:"Ya existe una cuenta con este email: entra, o usa la contraseña correcta",eLogin:"Email o contraseña incorrectos",
  eNoVenue:"Esta cuenta no está vinculada a ningún local",eMany:"Demasiados intentos: inténtalo dentro de unos minutos",
  eOff:"El acceso con email todavía no está activo. Avisa a Filòs.",eNet:"Sin conexión: inténtalo de nuevo",eGen:"Algo no ha funcionado: inténtalo de nuevo",
  eNeedCode:"Para vincular este local hace falta un código de activación de Filòs"}
};
function acT(k){var L=(typeof LANG!=="undefined"&&(LANG==="en"||LANG==="es"))?LANG:"it";return (ACCT_TXT[L]&&ACCT_TXT[L][k])||ACCT_TXT.it[k]||k;}
function acLS(k,v){try{if(v===undefined)return localStorage.getItem(k)||"";if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}return "";}
function acctHas(){return !!acLS("filos_acct_uid");}
function acctEmailOk(e){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e||"").trim());}

// ── Chiamate a Firebase (account e database) ──
function acctErr(code){var e=new Error(code);e.code=code;return e;}
function acctFetch(url,opt){
 if(typeof fetch!=="function")return Promise.reject(acctErr("NET"));
 return fetch(url,opt).catch(function(){throw acctErr("NET");}).then(function(r){
  return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null;}catch(e){}
   if(!r.ok){var m=(j&&j.error&&(j.error.message||j.error))||("HTTP"+r.status);if(r.status===401||r.status===403)m=(typeof m==="string"&&m.indexOf("ermission")>=0)?"DENIED":m;throw acctErr(String(m));}
   return j;});
 });
}
function acctAuth(op,body){
 var L=(typeof LANG!=="undefined"&&LANG)||"it";
 return acctFetch("https://identitytoolkit.googleapis.com/v1/accounts:"+op+"?key="+ACCT_CFG.key,{method:"POST",headers:{"Content-Type":"application/json","X-Firebase-Locale":L},body:JSON.stringify(body)});
}
function acctSignUp(email,pw){return acctAuth("signUp",{email:email,password:pw,returnSecureToken:true});}
function acctSignIn(email,pw){return acctAuth("signInWithPassword",{email:email,password:pw,returnSecureToken:true});}
function acctReset(email){return acctAuth("sendOobCode",{requestType:"PASSWORD_RESET",email:email});}
function acctDb(method,path,tok,val){
 var o={method:method,headers:{"Content-Type":"application/json"}};if(val!==undefined)o.body=JSON.stringify(val);
 return acctFetch(ACCT_CFG.db+"/"+path+".json?auth="+encodeURIComponent(tok),o);
}
// Crea l'account; se esiste già con la stessa password, entra (così si può riprovare dopo un errore)
function acctSignUpOrIn(email,pw){
 return acctSignUp(email,pw).catch(function(e){
  if(String(e.code).indexOf("EMAIL_EXISTS")===0)return acctSignIn(email,pw).catch(function(){throw acctErr("EXISTS");});
  throw e;
 });
}
// Usa un codice di attivazione (una volta sola; ripetere con lo stesso account va bene)
function acctClaimCode(code,s){
 return acctDb("PUT","filos_act/"+code+"/u",s.idToken,s.localId).then(function(){
  return acctDb("PUT","filos_actu/"+s.localId,s.idToken,code);
 }).catch(function(e){if(e.code==="NET")throw e;throw acctErr("CODE");});
}
// Gettone valido per le operazioni dell'account (si rinnova da solo; se manca serve di nuovo email e password)
function acctToken(){
 var rt=acLS("filos_acct_rt");if(!rt||!acctHas())return Promise.reject(acctErr("RELOGIN"));
 return acctFetch("https://securetoken.googleapis.com/v1/token?key="+ACCT_CFG.key,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=refresh_token&refresh_token="+encodeURIComponent(rt)})
  .then(function(j){if(!j||!j.id_token)throw acctErr("RELOGIN");if(j.refresh_token)acLS("filos_acct_rt",j.refresh_token);return {idToken:j.id_token,localId:j.user_id||acLS("filos_acct_uid")};})
  .catch(function(e){if(e.code==="NET")throw e;throw acctErr("RELOGIN");});
}
// Messaggio per l'utente
function acctMsg(e){
 var c=String((e&&e.code)||e||"");
 if(c==="NET")return acT("eNet");
 if(c==="EXISTS"||c.indexOf("EMAIL_EXISTS")===0)return acT("eExists");
 if(c==="CODE")return acT("eCodeBad");
 if(c==="TAKEN")return acT("eVenueTaken");
 if(c==="NOVENUE")return acT("eNoVenue");
 if(c==="NEEDCODE")return acT("eNeedCode");
 if(c.indexOf("INVALID_LOGIN_CREDENTIALS")===0||c.indexOf("INVALID_PASSWORD")===0||c.indexOf("EMAIL_NOT_FOUND")===0||c.indexOf("USER_DISABLED")===0)return acT("eLogin");
 if(c.indexOf("INVALID_EMAIL")===0||c.indexOf("MISSING_EMAIL")===0)return acT("eEmail");
 if(c.indexOf("WEAK_PASSWORD")===0)return acT("ePw");
 if(c.indexOf("TOO_MANY_ATTEMPTS")===0)return acT("eMany");
 if(c.indexOf("OPERATION_NOT_ALLOWED")===0||c.indexOf("CONFIGURATION_NOT_FOUND")===0||c.indexOf("PASSWORD_LOGIN_DISABLED")===0)return acT("eOff");
 return acT("eGen");
}
function acctIsOff(e){var c=String((e&&e.code)||"");return c.indexOf("OPERATION_NOT_ALLOWED")===0||c.indexOf("CONFIGURATION_NOT_FOUND")===0||c.indexOf("PASSWORD_LOGIN_DISABLED")===0;}

// Salva sul telefono il locale dell'account (da qui in poi il telefono è del gestore)
function acctKeep(s,email,rec){
 acLS("filos_acct_uid",s.localId);acLS("filos_acct_email",email);if(s.refreshToken)acLS("filos_acct_rt",s.refreshToken);
 acLS("filos_nfc_owner_key",rec.k);acLS("filos_pub_code",rec.v);
 if(rec.n)acLS("filos_pub_name",rec.n);
 try{FILOS_PUB_CODE=rec.v;}catch(e){}
}
function acctKey(){var k=acLS("filos_nfc_owner_key");if(!k){k=(typeof nfcRandom==="function")?nfcRandom(24):String(Date.now())+Math.random().toString(36).slice(2,12);acLS("filos_nfc_owner_key",k);}return k;}

// ── Le tre operazioni ──
// Locale nuovo: account + codice di attivazione + locale libero
function acctCreate(o){
 var s=null,key=acctKey();
 return acctSignUpOrIn(o.email,o.pw).then(function(r){s=r;
  return acctDb("GET","filos_acct/"+s.localId,s.idToken);
 }).then(function(old){
  if(old&&old.v){var e=acctErr("EXISTS");throw e;} // questo account ha già un locale: si entra con «Accedi»
  return acctClaimCode(o.code,s);
 }).then(function(){
  return acctDb("PUT","nfc_owner/"+o.venue+"/"+key,s.idToken,true).catch(function(e){if(e.code==="NET")throw e;throw acctErr("TAKEN");});
 }).then(function(){
  var rec={v:o.venue,k:key,e:o.email,n:o.name};
  return acctDb("PUT","filos_acct/"+s.localId,s.idToken,rec).then(function(){acctKeep(s,o.email,rec);return rec;});
 });
}
// Accesso da qualsiasi telefono
function acctLogin(email,pw){
 var s=null;
 return acctSignIn(email,pw).then(function(r){s=r;return acctDb("GET","filos_acct/"+s.localId,s.idToken);}).then(function(rec){
  if(!rec||!rec.v||!rec.k)throw acctErr("NOVENUE");
  acctKeep(s,email,rec);return rec;
 });
}
// Locale già registrato (telefono del gestore): aggiunge email e password; il codice serve solo se Firebase lo chiede
function acctLink(o){
 var s=null,v=getPubCode(),key=acctKey();
 return acctSignUpOrIn(o.email,o.pw).then(function(r){s=r;
  return o.code?acctClaimCode(o.code,s):null;
 }).then(function(){
  return acctDb("PUT","nfc_owner/"+v+"/"+key,s.idToken,true).catch(function(e){if(e.code==="NET")throw e;throw acctErr(o.code?"TAKEN":"NEEDCODE");});
 }).then(function(){
  var rec={v:v,k:key,e:o.email,n:acLS("filos_pub_name")||v};
  return acctDb("PUT","filos_acct/"+s.localId,s.idToken,rec).then(function(){acctKeep(s,o.email,rec);return rec;});
 });
}

// ── Schermate ──
function acctField(label,type,ph,val,hint){
 var w=div("ac-field");w.appendChild(el("label","ac-lbl",label));
 var i=document.createElement("input");i.type=type||"text";i.className="ac-in";i.placeholder=ph||"";i.value=val||"";
 if(type==="email"){i.autocomplete="email";i.setAttribute("autocapitalize","off");i.inputMode="email";}
 if(type==="password"){i.autocomplete="current-password";}
 i.setAttribute("autocorrect","off");i.setAttribute("spellcheck","false");
 w.appendChild(i);if(hint)w.appendChild(div("ac-hint",hint));
 w.input=i;return w;
}
function acctShell(title,sub){
 clr();addBackArrow(goHome);
 var wrap=div("ac-wrap");
 var ic=div("ac-ic");ic.innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>';
 wrap.appendChild(ic);wrap.appendChild(div("ac-title",title));if(sub)wrap.appendChild(div("ac-sub",sub));
 document.getElementById("root").appendChild(wrap);return wrap;
}
function acctForm(wrap,fields,btnTxt,onGo){
 var card=div("ac-card");fields.forEach(function(f){card.appendChild(f);});wrap.appendChild(card);
 var msg=div("ac-msg");msg.setAttribute("role","alert");wrap.appendChild(msg);
 var b=document.createElement("button");b.type="button";b.className="ebtn ac-go";b.textContent=btnTxt;wrap.appendChild(b);
 var busy=false;
 var set=function(t,ok){msg.textContent=t||"";msg.className="ac-msg"+(ok?" ok":"");};
 b.onclick=function(){if(busy)return;set("");var r=onGo(set);if(r&&r.then){busy=true;b.disabled=true;var old=b.textContent;b.textContent=acT("busy");
  r.then(function(){busy=false;},function(e){busy=false;b.disabled=false;b.textContent=old;set(acctMsg(e));});}};
 fields.forEach(function(f){if(f.input)f.input.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();b.click();}});});
 return {msg:msg,btn:b,set:set};
}
function acctLinkBtn(wrap,txt,fn){var a=document.createElement("button");a.type="button";a.className="ac-link";a.textContent=txt;a.onclick=fn;wrap.appendChild(a);return a;}
function acctGo(screen){S.acctScreen=screen;renderAnalytics();window.scrollTo(0,0);}
function acctDone(){S.acctScreen=null;S.pinOK=true;S.pinErr=false;renderAnalytics();window.scrollTo(0,0);}

function acctScreenLogin(){
 var w=acctShell(acT("startTitle"),acT("startSub"));
 var fe=acctField(acT("email"),"email","",S.acctEmail||acLS("filos_acct_email")),fp=acctField(acT("password"),"password","");
 var f=acctForm(w,[fe,fp],acT("loginBtn"),function(set){
  var e=fe.input.value.trim(),p=fp.input.value;
  if(!acctEmailOk(e)){set(acT("eEmail"));return;}
  if(!p){set(acT("eLogin"));return;}
  S.acctEmail=e;
  return acctLogin(e,p).then(function(){acctGo("setpin");});
 });
 acctLinkBtn(w,acT("forgotPw"),function(){
  var e=fe.input.value.trim();if(!acctEmailOk(e)){f.set(acT("resetNeedEmail"));return;}
  acctReset(e).then(function(){f.set(acT("resetSent"),true);},function(err){
   // per non far capire quali email esistono, anche «email non trovata» dà lo stesso messaggio
   if(String(err.code).indexOf("EMAIL_NOT_FOUND")===0)f.set(acT("resetSent"),true);else f.set(acctMsg(err));});
 });
 if(!getPubCode())acctLinkBtn(w,acT("toCreate"),function(){acctGo("create");});
}
function acctScreenCreate(){
 var w=acctShell(acT("create"),acT("codeHint"));
 var fc=acctField(acT("code"),"text","",""),fn=acctField(acT("venueName"),"text",acT("venueNamePH"),""),
  fv=acctField(acT("venueCode"),"text",acT("venueCodePH"),"",acT("venueCodeHint")),
  fe=acctField(acT("email"),"email","",""),fp=acctField(acT("password"),"password","","",acT("pwHint")),fp2=acctField(acT("password2"),"password","");
 fc.input.setAttribute("autocapitalize","characters");fn.input.maxLength=40;fv.input.maxLength=30;
 fp.input.autocomplete="new-password";fp2.input.autocomplete="new-password";
 fv.input.addEventListener("input",function(){var c=this.selectionStart;this.value=this.value.toLowerCase().replace(/[^a-z0-9_]/g,"");try{this.selectionStart=this.selectionEnd=c;}catch(e){}});
 acctForm(w,[fc,fn,fv,fe,fp,fp2],acT("createBtn"),function(set){
  var code=fc.input.value.trim().toUpperCase().replace(/\s+/g,""),name=fn.input.value.trim(),venue=fv.input.value.trim(),
   e=fe.input.value.trim(),p=fp.input.value,p2=fp2.input.value;
  if(!code){set(acT("eCode"));return;}
  if(!/^[A-Z0-9-]{4,40}$/.test(code)){set(acT("eCodeBad"));return;}
  if(!name){set(acT("eVenueName"));return;}
  if(venue.length<3){set(acT("eVenueCode"));return;}
  if(!acctEmailOk(e)){set(acT("eEmail"));return;}
  if(p.length<8){set(acT("ePw"));return;}
  if(p!==p2){set(acT("ePw2"));return;}
  S.acctEmail=e;
  return acctCreate({code:code,name:name,venue:venue,email:e,pw:p}).then(function(){
   try{ANALYTICS={plays:[],ratings:{},menuClicks:{}};saveA();}catch(x){}
   acctGo("setpin");
  });
 });
 acctLinkBtn(w,acT("toLogin"),function(){acctGo("login");});
}
function acctScreenSetPin(){
 var w=acctShell(acT("pinTitle"),acT("pinSub"));
 var f1=acctField(T("pinNewLabel"),"password","• • • •",""),f2=acctField(T("pinRepeatLabel"),"password","• • • •","");
 [f1,f2].forEach(function(f){f.input.inputMode="numeric";f.input.maxLength=4;f.input.autocomplete="new-password";f.input.addEventListener("input",function(){this.value=this.value.replace(/[^0-9]/g,"").slice(0,4);});});
 acctForm(w,[f1,f2],acT("pinBtn"),function(set){
  var a=f1.input.value,b=f2.input.value,er=pinValidNew(a,b);if(er){set(T(er));return;}
  if(!pinSet(a)){set(T("pinErrStore"));return;}
  try{localStorage.removeItem("filos_pin_fail");localStorage.removeItem("filos_pin_lv");localStorage.removeItem("filos_pin_until");}catch(e){}
  acctDone();
 });
}
function acctScreenMigrate(legacyForgot){
 var w=acctShell(legacyForgot?acT("legTitle"):acT("migTitle"),legacyForgot?acT("legSub"):acT("migSub"));
 var fields=[];var fc=null;
 if(legacyForgot||S.acctNeedCode){fc=acctField(acT("code"),"text","","",acT("codeHint"));fc.input.setAttribute("autocapitalize","characters");fields.push(fc);}
 var fe=acctField(acT("email"),"email","",S.acctEmail||""),fp=acctField(acT("password"),"password","","",acT("pwHint")),fp2=acctField(acT("password2"),"password","");
 fp.input.autocomplete="new-password";fp2.input.autocomplete="new-password";
 fields.push(fe,fp,fp2);
 acctForm(w,fields,legacyForgot?acT("legBtn"):acT("migBtn"),function(set){
  var code=fc?fc.input.value.trim().toUpperCase().replace(/\s+/g,""):"",e=fe.input.value.trim(),p=fp.input.value,p2=fp2.input.value;
  if(fc&&!code){set(acT("eCode"));return;}
  if(!acctEmailOk(e)){set(acT("eEmail"));return;}
  if(p.length<8){set(acT("ePw"));return;}
  if(p!==p2){set(acT("ePw2"));return;}
  S.acctEmail=e;
  return acctLink({email:e,pw:p,code:code}).then(function(){S.acctNeedCode=false;if(legacyForgot)acctGo("setpin");else acctDone();},function(err){
   if(err&&err.code==="NEEDCODE"&&!fc){S.acctNeedCode=true;acctScreenMigrate(false);var m=document.querySelector(".ac-msg");if(m)m.textContent=acT("eNeedCode");return;}
   // Accesso con email non ancora attivo in Firebase: il gestore può continuare come prima
   if(acctIsOff(err)&&!legacyForgot){S.acctSkip=true;}
   throw err;
  });
 });
 if(!legacyForgot)acctLinkBtn(w,acT("migLater"),function(){S.acctSkip=true;acctDone();});
 else acctLinkBtn(w,acT("back"),function(){S.acctScreen=null;S.pinOK=false;renderAnalytics();});
}

// Decide cosa mostrare quando si apre l'area del locale (5 tocchi sul logo)
function acctGate(){
 var sc=S.acctScreen;
 if(sc==="login"){acctScreenLogin();return true;}
 if(sc==="create"){acctScreenCreate();return true;}
 if(sc==="setpin"){acctScreenSetPin();return true;}
 if(sc==="migrate"){acctScreenMigrate(false);return true;}
 if(sc==="legacy"){acctScreenMigrate(true);return true;}
 var v=getPubCode();
 if(!v){acctScreenLogin();return true;}                       // telefono senza locale: accedi o crea
 if(acctHas()){if(!pinCustom()){acctScreenSetPin();return true;}return false;} // PIN come blocco veloce
 if(S.pinOK&&!S.acctSkip){acctScreenMigrate(false);return true;}   // locale di prima: aggiungi email e password
 return false;
}
// Sotto il PIN: «Ho dimenticato il PIN»; nel pannello: chi è entrato ed «Esci da questo telefono»
function acctDecorate(){
 if(S.screen!=="analytics")return;
 if(!S.pinOK){
  var inp=document.querySelector("#root input[type=password]");if(!inp||!inp.parentNode)return;
  var a=document.createElement("button");a.type="button";a.className="ac-link";a.textContent=acT("forgotPin");
  a.onclick=function(){if(acctHas()){S.acctEmail=acLS("filos_acct_email");acctGo("login");}else acctGo("legacy");};
  inp.parentNode.appendChild(a);return;
 }
 if(acctHas()){
  var root=document.getElementById("root");if(!root||root.querySelector(".ac-bar"))return;
  var bar=div("ac-bar");bar.appendChild(el("span","ac-bar-t",acT("account")+": "+acLS("filos_acct_email")));
  var lo=document.createElement("button");lo.type="button";lo.className="ac-bar-b";lo.textContent=acT("logout");
  lo.onclick=function(){if(!confirmSafe(acT("logoutQ")))return;
   ["filos_acct_uid","filos_acct_email","filos_acct_rt","filos_nfc_owner_key","filos_pub_code","filos_pub_name","filos_pin_h","filos_nfc_master_token","filos_nfc_master_venue"].forEach(function(k){acLS(k,null);});
   try{FILOS_PUB_CODE="";}catch(e){}
   S.pinOK=false;S.acctScreen=null;goHome();};
  bar.appendChild(lo);root.insertBefore(bar,root.firstChild);
 }
}
// conferma senza finestre del browser quando non servono (nei test si può sostituire)
function confirmSafe(q){try{return window.confirm(q);}catch(e){return true;}}

(function(){
 if(typeof renderAnalytics!=="function")return;
 var orig=renderAnalytics;
 renderAnalytics=function(){
  if(acctGate())return;
  orig.apply(this,arguments);
  acctDecorate();
 };
})();
