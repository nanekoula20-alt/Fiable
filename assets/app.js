
(function(){
var SB_URL="https://wgwehuerzmoarsmddfrj.supabase.co",SB_KEY="sb_publishable_nuo94sDWBNxzu3rzxYsiZg_xpxfd0tZ";
var sb=supabase.createClient(SB_URL,SB_KEY),IDM={},IDN=0;
function lid(u){return IDM[u]||(IDM[u]=++IDN)}
D.length=0;var listInit=$("list");if(listInit)listInit.innerHTML='<p class="m">Chargement…</p>';

var CL="id,public_id,name,sector,city,verified,plan,owner_id,created_at,rccm,verification_status,identity_status,avatar_url,cover_url,description,review_count,rating_sum",RV="id,author_id,author_name,rating,body,status,created_at,review_replies(body,created_at,kind)",RV0="id,author_id,author_name,rating,body,status,created_at,review_replies(body,created_at)",SEQ=0;
function mkR(x){var rr=Array.isArray(x.review_replies)?x.review_replies[0]:x.review_replies;return[x.author_name,x.rating,x.body,rr?rr.body:"",(ME&&x.author_id===ME.aid)?ME.uid:x.author_id,x.id,x.created_at,rr?rr.created_at:"",rr?(rr.kind==="public"?"public":"direct"):""]}
function upsert(c){var k=D.filter(function(x){return x.uuid===c.id})[0];if(!k){k={id:lid(c.id),uuid:c.id,r:[],rp:0,off:0,full:0,got:0};D.push(k)}
return Object.assign(k,{rc:c.rccm||"",cr:c.created_at,vs:c.verification_status||"none",is:c.identity_status||"none",av:c.avatar_url||"",cv:c.cover_url||"",ds:c.description||"",n:c.name,s:c.sector,v:c.city,ok:c.verified?1:0,pid:c.public_id,pl:c.plan.charAt(0).toUpperCase()+c.plan.slice(1),owner:c.owner_id,nb:c.review_count,rs:c.rating_sum})}
function addR(k,rows){var have={};k.r.forEach(function(x){have[x[5]]=1});(rows||[]).forEach(function(x){if(x.status==="published"&&!have[x.id])k.r.push(mkR(x))});k.r.sort(function(a,b){return a[6]<b[6]?1:-1})}
async function fetchList(append){var seq=++SEQ,from=append?LIST.length:0,to=append?from+9:Math.max(PG,10)-1,q=($("q")&&$("q").value||"").replace(/[,()%*\\"]/g," ").trim(),r=sb.from("companies").select(CL,{count:"exact"});
if(cur!=="Tous")r=r.eq("sector",cur);if(q)r=r.or("name.ilike.%"+q+"%,city.ilike.%"+q+"%");
r=await r.order("verified",{ascending:false}).order("rank",{ascending:false}).order("review_count",{ascending:false}).order("id").range(from,to);
if(seq!==SEQ)return false;if(r.error){toast("Chargement impossible : "+r.error.message);return false}
var L=r.data.map(upsert);LIST=append?LIST.concat(L):L;TOTAL=r.count;return true}
async function loadData(){D.length=0;LIST=[];
var s=await sb.rpc("used_sectors");SECTS=SECT.filter(function(x){return(s.data||[]).indexOf(x)>=0});
if(!await fetchList(false))return;
if(ME){var o=await sb.from("companies").select(CL+",reviews("+RV+")").eq("owner_id",ME.aid).order("created_at").limit(1);
if(o.error&&/kind/i.test(o.error.message||""))o=await sb.from("companies").select(CL+",reviews("+RV0+")").eq("owner_id",ME.aid).order("created_at").limit(1);
if(o.data&&o.data[0]){var k=upsert(o.data[0]),m0=new Date();m0.setDate(1);m0.setHours(0,0,0,0);k.r=[];addR(k,o.data[0].reviews);k.full=1;k.rp=k.r.filter(function(x){return x[7]&&new Date(x[7])>=m0}).length;ME.t="ent";ME.cid=k.id}
else{ME.t="par";ME.cid=0;var m=await sb.from("companies").select(CL+",reviews!inner("+RV+")").eq("reviews.author_id",ME.aid);
if(m.error&&/kind/i.test(m.error.message||""))m=await sb.from("companies").select(CL+",reviews!inner("+RV0+")").eq("reviews.author_id",ME.aid);(m.data||[]).forEach(function(c){addR(upsert(c),c.reviews)})}}
list()}
async function getRev(k){var r=await sb.from("reviews").select(RV).eq("company_id",k.uuid).eq("status","published").order("created_at",{ascending:false}).order("id").range(k.off,k.off+19);
if(r.error&&/kind/i.test(r.error.message||""))r=await sb.from("reviews").select(RV0).eq("company_id",k.uuid).eq("status","published").order("created_at",{ascending:false}).order("id").range(k.off,k.off+19);
if(r.error){toast("Avis indisponibles pour le moment.");return}k.off+=r.data.length;k.got=1;addR(k,r.data)}
function openDraft(c){try{var d=JSON.parse(sessionStorage.getItem("fiable_review_draft")||"null");if(!d||!c||d.uuid!==c.uuid||Date.now()-d.t>1800000)return;sessionStorage.removeItem("fiable_review_draft");var a4=$("a4");if(a4&&d.body)a4.value=d.body;if(d.rating){var sb0=document.querySelector('#sh .sb[data-v="'+d.rating+'"]');if(sb0)setStar(sb0)}if(d.name&&$("a1"))$("a1").value=d.name;toast("Reprenez votre avis ci-dessous.")}catch(e){}}
var op0=open;open=async function(id){var k=D.filter(function(x){return x.id===id})[0];if(!k)return;if(!k.full&&!k.got&&k.nb)await getRev(k);op0(id);openDraft(k);
if(!k.full&&k.off<k.nb){var h=$("rf")&&$("rf").previousElementSibling;if(h){h.insertAdjacentHTML("beforebegin",'<button class="o" id="mrv" style="width:100%;margin-top:12px">Voir plus d’avis</button>');$("mrv").onclick=async function(e){e.stopPropagation();this.disabled=true;var y=$("mo").scrollTop;await getRev(k);await open(id);$("mo").scrollTop=y}}}};
var qt;if($("q"))$("q").oninput=function(){clearTimeout(qt);qt=setTimeout(async function(){PG=10;if(await fetchList(false))list()},300)};
if($("chips"))$("chips").onclick=async function(e){var b=e.target.closest(".chip");if(!b)return;cur=b.dataset.s;PG=10;chips();if(await fetchList(false))list()};
if($("list"))$("list").addEventListener("click",async function(e){var t=e.target.closest("#more");if(!t)return;t.disabled=true;var n=LIST.length;if(await fetchList(true)){PG=LIST.length;list();var row=$("list").querySelectorAll(".row")[n];if(row)row.focus({preventScroll:true})}else t.disabled=false});

/* ===================== Authentification : e-mail + mot de passe =====================
   Principes : aucun message ne révèle l’existence d’un compte, mots de passe
   jamais journalisés ni envoyés par e-mail, limitation des tentatives, lien de
   réinitialisation à usage unique (1 h), changement de mot de passe avec
   vérification du mot de passe actuel et déconnexion des autres appareils. */
var AUTH_GUARD_KEY="fiable_auth_guard",AUTH_COOL_KEY="fiable_mail_cool",AUTH_COOL_MS=60000,AUTH_BUSY=false;

function authBaseURL(){return location.origin+location.pathname.replace(/[^/]*$/,"")}
function authRecoveryURL(){return authBaseURL()+"connexion.html?mode=recovery"}
function authConfirmURL(){return authBaseURL()+"connexion.html"}
function authEmailOk(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||""))}
function authNormEmail(v){return String(v||"").trim().toLowerCase()}

function pwdCheck(pw,email){
  pw=String(pw||"");
  var low=pw.toLowerCase(),local=String(email||"").split("@")[0].toLowerCase();
  var common=!pw||/^(password|motdepasse|passw0rd|fiable|azerty|qwerty|123456|admin|bienvenue|welcome|soleil|gabon|libreville)/i.test(low)
    ||/(012345|123456|abcdef|azerty|qwerty|password|motdepasse)/i.test(pw)
    ||/^(.)\1+$/.test(pw)
    ||(local.length>=4&&low.indexOf(local)>=0);
  var rules=[
    {k:"len",ok:pw.length>=12&&pw.length<=128,t:"12 caractères minimum"},
    {k:"upper",ok:/[A-Z]/.test(pw),t:"Une majuscule"},
    {k:"lower",ok:/[a-z]/.test(pw),t:"Une minuscule"},
    {k:"digit",ok:/[0-9]/.test(pw),t:"Un chiffre"},
    {k:"special",ok:/[^A-Za-z0-9\s]/.test(pw),t:"Un caractère spécial (!, #, @…)"},
    {k:"common",ok:!!pw&&!common,t:"Ni mot de passe courant, ni votre e-mail"}
  ];
  return {ok:rules.every(function(x){return x.ok}),rules:rules};
}
function pwdRuleFirst(pw,email){var r=pwdCheck(pw,email),f=r.rules.filter(function(x){return !x.ok})[0];return f?f.t:""}
function pwdMeterHTML(){
  return '<ul class="pwchk" id="pwChk" aria-label="Exigences du mot de passe">'+pwdCheck("","").rules.map(function(r){
    return '<li data-rule="'+r.k+'" class="off"><span class="pwmk" aria-hidden="true">○</span>'+r.t+'</li>';
  }).join("")+'</ul>';
}
function authPwdEmail(){
  if($("curpw"))return (ME&&ME.em)||AU.em||"";
  if(AU.step==="recovery")return AU.recEm||AU.p||"";
  var e=$("au2");return (e&&e.value)||AU.p||"";
}
function authPwdRefresh(){
  var box=$("pwChk"),inp=$("npw");if(!box||!inp)return;
  var c=pwdCheck(inp.value,authPwdEmail());
  c.rules.forEach(function(r){
    var li=box.querySelector('[data-rule="'+r.k+'"]');if(!li)return;
    li.classList.toggle("ok",r.ok);li.classList.toggle("off",!r.ok);
    var mk=li.querySelector(".pwmk");if(mk)mk.textContent=r.ok?"✓":"○";
  });
  var st=$("pwState");if(st)st.textContent=c.ok?"Mot de passe conforme à la politique de sécurité.":(inp.value?"Le mot de passe ne respecte pas encore toutes les règles.":"");
}
function pwField(id,label,ac,extra){
  return '<div><label for="'+id+'">'+label+'</label><div class="pwf"><input id="'+id+'" name="'+id+'" type="password" autocomplete="'+ac+'" autocapitalize="none" spellcheck="false" maxlength="128" '+(extra||"")+'><button type="button" class="pw-eye" data-eye="'+id+'" aria-label="Afficher le mot de passe" aria-pressed="false">Afficher</button></div></div>';
}
function bindPwdEyes(root){
  (root||document).querySelectorAll("[data-eye]").forEach(function(b){
    b.onclick=function(){
      var i=$(b.dataset.eye);if(!i)return;
      var show=i.type==="password";i.type=show?"text":"password";
      b.textContent=show?"Masquer":"Afficher";b.setAttribute("aria-pressed",show?"true":"false");i.focus();
    };
  });
}
function setBusy(btn,on){if(!btn)return;btn.disabled=!!on;btn.setAttribute("aria-busy",on?"true":"false")}

/* --- Nettoyage d’URL : aucun jeton ni paramètre d’auth ne reste visible --- */
function cleanAuthURL(){
  try{
    var hs=location.hash||"";
    if(/(access_token|refresh_token|error_code|error_description|type=)/.test(hs))history.replaceState(null,"",location.pathname+location.search);
  }catch(e){}
}
function stripMode(){
  try{
    var sp=new URLSearchParams(location.search);if(!sp.has("mode"))return;
    sp.delete("mode");var s=sp.toString();
    history.replaceState(null,"",location.pathname+(s?"?"+s:"")+(location.hash||""));
  }catch(e){}
}
function authShow(label){
  if(PAGE==="connexion"){
    AU.step=label;AU.pw="";stripMode();auth();
  }else{AU.step=label;AU.pw="";auth()}
}

/* --- Limitation des tentatives (locale, en complément des limites serveur) --- */
function guardRead(){try{var g=JSON.parse(localStorage.getItem(AUTH_GUARD_KEY)||"{}");return g&&typeof g==="object"?g:{}}catch(e){return{}}}
function guardWrite(g){try{localStorage.setItem(AUTH_GUARD_KEY,JSON.stringify(g))}catch(e){}}
function guardLeft(scope,key){
  var g=guardRead(),now=Date.now(),e=g[scope+":"+key],l=g._global,left=0;
  if(e&&e.until>now)left=Math.max(left,Math.ceil((e.until-now)/1000));
  if(l&&l.until>now)left=Math.max(left,Math.ceil((l.until-now)/1000));
  return left;
}
function guardFail(scope,key){
  var g=guardRead(),now=Date.now(),id=scope+":"+key,win=15*60000;
  var e=g[id];if(!e||!e.n||now-(e.t||0)>win)e={n:0,t:now};
  e.n++;if(e.n>=5)e.until=now+Math.min(15*60000,60000*Math.pow(2,Math.floor((e.n-5)/2)));
  g[id]=e;
  var l=g._global;if(!l||!l.n||now-(l.t||0)>10*60000)l={n:0,t:now};
  l.n++;if(l.n>=15)l.until=now+5*60000;
  g._global=l;guardWrite(g);
  return Math.max(0,Math.ceil(((e.until||now)-now)/1000));
}
function guardOk(scope,key){var g=guardRead();delete g[scope+":"+key];delete g._global;guardWrite(g)}
function coolLeft(key){try{var g=JSON.parse(localStorage.getItem(AUTH_COOL_KEY)||"{}");return Math.max(0,Math.ceil((((g[key]||0)+AUTH_COOL_MS)-Date.now())/1000))}catch(e){return 0}}
function coolSet(key){try{var g={};g[key]=Date.now();localStorage.setItem(AUTH_COOL_KEY,JSON.stringify(g))}catch(e){}}

function authErrText(e){
  var code=(e&&(e.code||e.error_code))||"",msg=(e&&e.message)||"",st=(e&&e.status)||0;
  if(st===429||/rate limit|too many/i.test(msg)||code==="over_request_rate_limit"||code==="over_email_send_rate_limit")return "Trop de tentatives. Patientez quelques minutes avant de réessayer.";
  if(code==="email_not_confirmed"||/not confirmed|not verified/i.test(msg))return "Adresse e-mail non confirmée. Vérifiez votre boîte de réception (et les courriers indésirables).";
  if(code==="weak_password"||/weak.?password|password should/i.test(msg))return "Mot de passe refusé : choisissez un mot de passe plus long et moins courant.";
  if(code==="same_password"||/same.*password/i.test(msg))return "Le nouveau mot de passe doit être différent de l’ancien.";
  if(/failed to fetch|networkerror|load failed|network request failed/i.test(msg))return "Connexion impossible pour le moment. Vérifiez votre connexion puis réessayez.";
  return "Opération impossible pour le moment. Réessayez dans un instant.";
}
function authIsNetwork(e){return /failed to fetch|networkerror|load failed|network request failed/i.test((e&&e.message)||"")}
function authIsRate(e){return !!e&&(e.status===429||/rate limit|too many/i.test(e.message||"")||e.code==="over_request_rate_limit"||e.code==="over_email_send_rate_limit")}

async function loadMe(user){
  if(!user){ME=null;ACC();return}
  var r=await sb.from("profiles").select("public_id,avatar_url").eq("id",user.id).single();if(r.error)r=await sb.from("profiles").select("public_id").eq("id",user.id).single();
  if(!r.data){ME=null;ACC();toast("Profil introuvable. Réessayez.");return}
  ME={t:"par",uid:r.data.public_id,aid:user.id,cid:0,av:r.data.avatar_url||"",em:(user&&user.email)||""};
  await loadData();ACC();
}

function trOn(t){var e=$("tr");if(!e||!$("trt"))return;$("trt").textContent=t;e.classList.remove("out");e.classList.add("on")}
function trOff(){var e=$("tr");if(!e)return;e.classList.add("out");setTimeout(function(){e.classList.remove("on","out")},260)}
async function afterLogin(user){var t0=Date.now();trOn(AU.tab==="up"?"Compte créé":"Connexion réussie");
try{await afterLogin0(user)}finally{
if(ME){var w=1000-(Date.now()-t0);if(w>0)await new Promise(function(r){setTimeout(r,w)});
var p=$("pg");if(p&&p.classList.contains("on")){p.classList.remove("on");void p.offsetWidth;p.classList.add("on","wl");setTimeout(function(){p.classList.remove("wl")},1000)}}
trOff()}}
function takePendingCompany(user){
  try{
    var p=JSON.parse(localStorage.getItem("fiable_pending_company")||"null");
    if(!p||Date.now()-(p.t||0)>86400000)return null;
    if(String(p.em||"")!==authNormEmail(user&&user.email))return null;
    localStorage.removeItem("fiable_pending_company");return p;
  }catch(e){return null}
}
async function afterLogin0(user){
  var pend=takePendingCompany(user);
  var wantCo=!!pend||(AU.tab==="up"&&AU.type==="ent");
  var co=pend||{n:AU.n,s:AU.s,v:AU.v,d:AU.d};
  await loadMe(user);
  if(ME&&wantCo&&ME.t!=="ent"&&co&&co.n){
    var slug=String(co.n).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"-"+Math.floor(1000+Math.random()*9000);
    var r=await sb.from("companies").insert({owner_id:user.id,name:co.n,slug:slug,sector:co.s,city:co.v});if(!r.error&&co.d)await sb.rpc("set_company_profile",{p_avatar:null,p_cover:null,p_desc:co.d});
    if(r.error)toast("Entreprise non créée : "+r.error.message);else await loadData();
  }
  AU.step=1;AU.tab="in";AU.pw="";AU.n="";AU.v="";AU.d="";AU.rec=false;AU.recEm="";
  if($("mo"))$("mo").classList.remove("on");ACC();
  if(PAGE==="connexion"){goNext();return}
  if(ME&&ME.t==="ent")dash(1);else if(ME)myspace(1);
}

function authBackLink(label){return '<button type="button" class="linkbtn auth-back" id="afBack" aria-label="'+label+'" title="'+label+'"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button>'}

auth=function(){
  var s=AU,up=s.tab==="up",en=s.type==="ent";
  if(typeof s.step==="number")s.step=1;
  var title="Se connecter",body="",tabs="",tyseg="";
  if(s.step==="recovery"){
    title="Nouveau mot de passe";
    body='<p class="m auth-lead">Choisissez un nouveau mot de passe pour <b>'+esc(s.recEm||"votre compte")+'</b>. Ce lien est à usage unique : il ne fonctionnera plus après l’enregistrement.</p>'
      +'<form id="af" data-mode="recovery" novalidate>'+pwField("npw","Nouveau mot de passe","new-password",'required minlength="12"')+pwdMeterHTML()+'<p class="m auth-fine" id="pwState" role="status" aria-live="polite"></p>'
      +pwField("npw2","Confirmer le nouveau mot de passe","new-password",'required minlength="12"')
      +'<button type="submit" id="afb">Enregistrer le mot de passe</button>'
      +'<p class="m auth-fine">Après l’enregistrement, vos autres appareils sont déconnectés. Fiable ne vous demandera jamais ce mot de passe. <a href="docs.html#securite" target="_blank" rel="noopener">Politique de sécurité</a></p></form>';
  }else if(s.step==="recErr"){
    title="Lien invalide ou expiré";
    body='<div class="auth-msg bad" role="alert"><b>Ce lien n’est plus valable.</b><br>Les liens envoyés par e-mail sont valables 1 heure et ne peuvent servir qu’une seule fois.</div>'
      +'<button type="button" id="afForgot" class="auth-block">Demander un nouveau lien</button>'
      +'<button type="button" class="o ibtn auth-backbtn" id="afBack" aria-label="Retour à la connexion" title="Retour à la connexion"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button>';
  }else if(s.step==="forgot"){
    title="Mot de passe oublié";
    body='<p class="m auth-lead">Indiquez l’adresse e-mail de votre compte. Si elle correspond à un compte Fiable, un lien de réinitialisation y sera envoyé.</p>'
      +'<ul class="auth-points auth-list"><li>Lien valable 1 heure, à usage unique</li><li>Envoyé uniquement à l’adresse du compte</li><li>Aucune information sur l’existence du compte</li></ul>'
      +'<form id="af" data-mode="forgot" novalidate><div><label for="au2">Votre adresse e-mail</label><input id="au2" name="email" type="email" required autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="254" placeholder="nom@exemple.com" value="'+esc(s.p)+'"></div>'
      +'<button type="submit" id="afb">Envoyer le lien de réinitialisation</button>'
      +authBackLink("Retour à la connexion")
      +'<p class="m auth-fine">Seul le titulaire de la boîte e-mail peut définir un nouveau mot de passe. <a href="docs.html#securite" target="_blank" rel="noopener">Politique de sécurité</a></p></form>';
  }else if(s.step==="sent"){
    title="Vérifiez votre e-mail";
    body='<div class="auth-msg ok" role="status"><b>Demande enregistrée.</b><br>Si un compte Fiable est associé à <b>'+esc(s.p)+'</b>, un e-mail de réinitialisation vient d’être envoyé. Pensez à regarder dans les courriers indésirables.</div>'
      +'<ul class="auth-points auth-list"><li>Le lien est valable 1 heure.</li><li>Il ne peut servir qu’une seule fois.</li><li>Fiable ne vous demandera jamais votre mot de passe.</li></ul>'
      +'<button type="button" class="o ibtn auth-backbtn" id="afBack" aria-label="Retour à la connexion" title="Retour à la connexion"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button>';
  }else if(s.step==="otp"){
    title="Code à usage unique";
    body='<p class="m auth-lead">Si un compte Fiable existe avec l’adresse <b>'+esc(s.p)+'</b>, un code à usage unique vient d’y être envoyé. Pensez à regarder dans les courriers indésirables.</p>'
      +'<form id="af" data-mode="otp" novalidate><div><label for="au3">Code reçu par e-mail</label><input id="au3" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" minlength="4" required></div>'
      +'<button type="submit" id="afb">Me connecter</button>'
      +'<button type="button" class="o auth-block" id="afResend">Renvoyer un code</button>'
      +authBackLink("Revenir au mot de passe")
      +'<p class="m auth-fine">Le code est personnel et à usage unique. Ne le communiquez à personne, même à l’équipe Fiable.</p></form>';
  }else if(s.step==="confirm"){
    title="Confirmez votre e-mail";
    body='<div class="auth-msg ok" role="status"><b>Compte enregistré.</b><br>Si cette adresse n’était pas déjà inscrite, un e-mail de confirmation vient d’être envoyé à <b>'+esc(s.p)+'</b>. Cliquez sur le lien qu’il contient pour activer votre compte, puis connectez-vous avec votre mot de passe.</div>'
      +'<p class="m auth-lead">Si vous avez déjà un compte, aucun nouveau compte n’a été créé : connectez-vous ou réinitialisez votre mot de passe.</p>'
      +'<form id="af" data-mode="confirm" novalidate><div><label for="au3b">Code de confirmation (si l’e-mail en contient un)</label><input id="au3b" name="confirmcode" inputmode="numeric" autocomplete="one-time-code" maxlength="10" minlength="4"></div>'
      +'<button type="submit" id="afb">Valider le code</button></form>'
      +'<div class="auth-actions"><button type="button" class="o" id="afResend">Renvoyer l’e-mail</button><button type="button" class="o" id="afBack">Aller à la connexion</button></div>'
      +'<p class="m auth-fine">L’e-mail peut arriver avec quelques minutes de retard. <a href="docs.html#securite" target="_blank" rel="noopener">Politique de sécurité</a></p>';
  }else if(up){
    title="Créer un compte";
    tyseg='<div class="seg" style="margin-bottom:14px" role="group" aria-label="Type de compte">'+[["par","Particulier"],["ent","Entreprise"]].map(function(t){return '<button type="button" class="o" data-ty="'+t[0]+'" aria-pressed="'+(s.type===t[0])+'">'+t[1]+'</button>'}).join("")+'</div>';
    var mailF='<div><label for="au2">Votre adresse e-mail</label><input id="au2" name="email" type="email" required autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="254" placeholder="nom@exemple.com" value="'+esc(s.p)+'"></div>';
    var coF='<div class="auth-row"><div><label for="au1">Nom de l’entreprise</label><input id="au1" name="company" required maxlength="60" autocomplete="organization" value="'+esc(s.n)+'"></div><div><label for="au4">Secteur</label><select id="au4">'+SECT.map(function(x){return '<option'+(x===s.s?' selected':'')+'>'+x+'</option>'}).join("")+'</select></div></div>'
      +'<div class="auth-row"><div><label for="au5">Ville</label><input id="au5" name="city" required maxlength="30" autocomplete="address-level2" value="'+esc(s.v)+'"></div>'+mailF+'</div>'
      +'<div><label for="au7">Décrivez clairement votre service</label><textarea id="au7" rows="3" required minlength="30" maxlength="600" placeholder="Que vendez-vous ou faites-vous, et pour qui ?">'+esc(s.d||"")+'</textarea></div>';
    body=tyseg+'<form id="af" data-mode="signup" novalidate>'
      +(en?coF:mailF)
      +pwField("npw","Mot de passe","new-password",'required minlength="12"')+pwdMeterHTML()+'<p class="m auth-fine" id="pwState" role="status" aria-live="polite"></p>'
      +pwField("npw2","Confirmer le mot de passe","new-password",'required minlength="12"')
      +'<label class="ck"><input type="checkbox" id="au6" required'+(s.ok?' checked':'')+'><span>J’ai 18 ans ou plus et j’accepte les <a href="docs.html#cgu" target="_blank" rel="noopener">conditions d’utilisation</a>, la <a href="docs.html#charte" target="_blank" rel="noopener">charte des avis</a> et la <a href="docs.html#confid" target="_blank" rel="noopener">politique de confidentialité</a>.</span></label>'
      +'<button type="submit" id="afb">Créer mon compte</button>'
      +'<p class="m auth-fine">Un e-mail de confirmation vous sera envoyé. Fiable ne vous demandera jamais votre mot de passe par téléphone, WhatsApp ou e-mail. <a href="docs.html#securite" target="_blank" rel="noopener">Politique de sécurité</a></p></form>';
  }else{
    title="Se connecter";
    body='<form id="af" data-mode="login" novalidate>'
      +'<div><label for="au2">Votre adresse e-mail</label><input id="au2" name="email" type="email" required autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="254" placeholder="nom@exemple.com" value="'+esc(s.p)+'"></div>'
      +pwField("apw","Mot de passe","current-password",'required minlength="1"')
      +'<button type="submit" id="afb">Se connecter</button>'
      +'<div class="auth-links"><button type="button" class="linkbtn" id="afForgot">Mot de passe oublié ?</button></div>'
      +'<div class="auth-or"><span>ou</span></div>'
      +'<button type="button" class="o auth-block" id="afOtp">Recevoir un code à usage unique</button>'
      +'<div class="auth-links"><button type="button" class="linkbtn" id="afConfirm">E-mail de confirmation non reçu ?</button></div>'
      +'<p class="m auth-fine center"><a href="docs.html#securite" target="_blank" rel="noopener">Politique de sécurité</a></p></form>';
  }
  tabs=(s.step===1)?'<div class="seg auth-tabs" style="margin:14px 0" role="group" aria-label="Connexion ou création de compte">'+[["in","Connexion"],["up","Créer un compte"]].map(function(t){return '<button type="button" class="o" data-tab="'+t[0]+'" aria-pressed="'+(s.tab===t[0])+'">'+t[1]+'</button>'}).join("")+'</div>':'';
  $("sh").innerHTML='<div class="auth-head"><h2>'+title+'</h2><button class="o ibtn" type="button" id="x4" aria-label="'+(PAGE==="connexion"?"Retour":"Fermer")+'" title="'+(PAGE==="connexion"?"Retour":"Fermer")+'">'+(PAGE==="connexion"?'<svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>':'<svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>')+'</button></div>'+tabs+body;
  $("sh").scrollTop=0;
  $("mo").classList.add("on");
  $("x4").onclick=function(){if(PAGE==="connexion"){location.href="index.html"+location.search}else{$("mo").classList.remove("on")}};
  $("sh").querySelectorAll("[data-tab]").forEach(function(b){b.onclick=function(){AU.tab=b.dataset.tab;AU.step=1;AU.pw="";auth()}});
  $("sh").querySelectorAll("[data-ty]").forEach(function(b){b.onclick=function(){AU.type=b.dataset.ty;AU.step=1;auth()}});
  bindPwdEyes($("sh"));
  if($("npw")){$("npw").oninput=authPwdRefresh;if($("au2"))$("au2").addEventListener("input",authPwdRefresh);authPwdRefresh()}
  var ab=$("afBack");if(ab)ab.onclick=function(){AU.step=1;AU.tab="in";AU.pw="";if(PAGE==="connexion")stripMode();auth()};
  var afg=$("afForgot");if(afg)afg.onclick=function(){AU.step="forgot";AU.tab="in";if(PAGE==="connexion")stripMode();auth()};
  var afo=$("afOtp");if(afo)afo.onclick=async function(){
    var email=authNormEmail($("au2")?$("au2").value:AU.p);
    if(!authEmailOk(email)){toast("Saisissez d’abord une adresse e-mail valide.");if($("au2"))$("au2").focus();return}
    var left=guardLeft("otp",email);if(left>0){toast("Trop de tentatives. Réessayez dans "+left+" s.");return}
    var c=coolLeft("o:"+email);if(c>0){toast("Un code a déjà été demandé récemment. Patientez "+c+" s.");return}
    setBusy(afo,true);
    var r=await sb.auth.signInWithOtp({email:email,options:{shouldCreateUser:false}});
    setBusy(afo,false);
    if(r&&r.error&&(authIsRate(r.error)||authIsNetwork(r.error))){toast(authErrText(r.error));return}
    if(r&&r.error&&r.error.status&&r.error.status>=500){toast(authErrText(r.error));return}
    coolSet("o:"+email);AU.p=email;AU.tab="in";AU.step="otp";auth();
  };
  var afc=$("afConfirm");if(afc)afc.onclick=async function(){
    var email=authNormEmail($("au2")?$("au2").value:AU.p);
    if(!authEmailOk(email)){toast("Saisissez d’abord votre adresse e-mail ci-dessus.");if($("au2"))$("au2").focus();return}
    var cc0=coolLeft("c:"+email);if(cc0>0){toast("Un e-mail a déjà été envoyé récemment. Patientez "+cc0+" s.");return}
    setBusy(afc,true);
    var rr=await sb.auth.resend({type:"signup",email:email,options:{emailRedirectTo:authConfirmURL()}});
    setBusy(afc,false);
    if(rr&&rr.error&&(authIsRate(rr.error)||authIsNetwork(rr.error))){toast(authErrText(rr.error));return}
    coolSet("c:"+email);AU.p=email;AU.tab="in";AU.step="confirm";auth();
  };
  var afr=$("afResend");if(afr)afr.onclick=async function(){
    var email=AU.p;if(!email)return;
    if(AU.step==="confirm"){
      var cc=coolLeft("c:"+email);if(cc>0){toast("Un e-mail a déjà été envoyé récemment. Patientez "+cc+" s.");return}
      setBusy(afr,true);var rr=await sb.auth.resend({type:"signup",email:email,options:{emailRedirectTo:authConfirmURL()}});setBusy(afr,false);
      if(rr&&rr.error&&(authIsRate(rr.error)||authIsNetwork(rr.error))){toast(authErrText(rr.error));return}
      coolSet("c:"+email);toast("Si un compte non confirmé existe pour cette adresse, un nouvel e-mail vient d’être envoyé.");
    }else{
      var co=coolLeft("o:"+email);if(co>0){toast("Un code a déjà été demandé récemment. Patientez "+co+" s.");return}
      setBusy(afr,true);var ro=await sb.auth.signInWithOtp({email:email,options:{shouldCreateUser:false}});setBusy(afr,false);
      if(ro&&ro.error&&(authIsRate(ro.error)||authIsNetwork(ro.error))){toast(authErrText(ro.error));return}
      coolSet("o:"+email);toast("Si un compte existe pour cette adresse, un nouveau code vient d’être envoyé.");
    }
  };
  var aff=$("af");if(aff)aff.onsubmit=async function(e){
    e.preventDefault();e.stopPropagation();
    if(AUTH_BUSY)return;
    var m=this.dataset.mode,btn=$("afb")||this.querySelector('button[type="submit"]');
    if(m==="login"){
      var email=authNormEmail($("au2").value),pw=$("apw").value||"";
      if(!authEmailOk(email)){toast("Saisissez une adresse e-mail valide.");$("au2").focus();return}
      if(!pw){toast("Saisissez votre mot de passe.");$("apw").focus();return}
      var left=guardLeft("in",email);if(left>0){toast("Trop de tentatives. Réessayez dans "+left+" s.");return}
      AUTH_BUSY=true;setBusy(btn,true);
      var r=await sb.auth.signInWithPassword({email:email,password:pw});
      if(r.error||!r.data||!r.data.session||!r.data.user){
        var er=r.error||{};
        AUTH_BUSY=false;setBusy(btn,false);
        if(authIsRate(er)||authIsNetwork(er)){toast(authErrText(er));return}
        var sec=guardFail("in",email);
        if($("apw"))$("apw").value="";
        toast("E-mail ou mot de passe incorrect."+(sec>0?" Réessayez dans "+sec+" s.":""));
        return;
      }
      guardOk("in",email);AU.p=email;AU.pw="";AUTH_BUSY=false;await afterLogin(r.data.user);return;
    }
    if(m==="signup"){
      var em=authNormEmail($("au2").value),npw=$("npw").value||"",npw2=$("npw2").value||"";
      if(up&&en){
        AU.n=$("au1").value.trim();AU.s=$("au4").value;AU.v=$("au5").value.trim();AU.d=$("au7").value.trim();
        if(AU.n.length<2||AU.n.length>60){toast("Le nom de l’entreprise doit contenir entre 2 et 60 caractères.");$("au1").focus();return}
        if(AU.v.length<2||AU.v.length>30){toast("La ville doit contenir entre 2 et 30 caractères.");$("au5").focus();return}
        if(AU.d.length<30||AU.d.length>600){toast("Décrivez votre service en 30 à 600 caractères.");$("au7").focus();return}
      }
      if(!authEmailOk(em)){toast("Saisissez une adresse e-mail valide.");$("au2").focus();return}
      var rule=pwdRuleFirst(npw,em);if(rule){toast("Mot de passe : "+rule.charAt(0).toLowerCase()+rule.slice(1)+".");$("npw").focus();return}
      if(npw!==npw2){toast("Les deux mots de passe ne correspondent pas.");$("npw2").focus();return}
      if(!$("au6").checked){toast("Confirmez votre âge et l’acceptation des conditions.");$("au6").focus();return}
      var l2=guardLeft("up",em);if(l2>0){toast("Trop de tentatives. Réessayez dans "+l2+" s.");return}
      AUTH_BUSY=true;setBusy(btn,true);
      if(up&&en&&AU.n)try{localStorage.setItem("fiable_pending_company",JSON.stringify({em:em,t:Date.now(),n:AU.n,s:AU.s,v:AU.v,d:AU.d}))}catch(_){}
      var rs=await sb.auth.signUp({email:em,password:npw,options:{data:Object.assign({account_type:en?"entreprise":"particulier"},{terms_accepted_at:new Date().toISOString(),terms_version:"2026-12-23"}),emailRedirectTo:authConfirmURL()}});
      if(rs.error){
        AUTH_BUSY=false;setBusy(btn,false);
        if(authIsRate(rs.error)||authIsNetwork(rs.error)||rs.error.code==="weak_password"||/weak.?password|password should/i.test(rs.error.message||"")){toast(authErrText(rs.error));return}
        AU.p=em;AU.tab="up";AU.step="confirm";auth();return;
      }
      if(rs.data&&rs.data.session&&rs.data.user){guardOk("up",em);AU.p=em;AU.pw="";AUTH_BUSY=false;await afterLogin(rs.data.user);return}
      AUTH_BUSY=false;AU.p=em;AU.tab="up";AU.step="confirm";auth();
      toast("Vérifiez votre boîte e-mail pour confirmer votre compte.");
      return;
    }
    if(m==="otp"){
      var code=($("au3").value||"").trim();
      if(code.length<4){toast("Saisissez le code reçu par e-mail.");return}
      AUTH_BUSY=true;setBusy(btn,true);
      var v=await sb.auth.verifyOtp({email:AU.p,token:code,type:"email"});
      AUTH_BUSY=false;setBusy(btn,false);
      if(v.error||!v.data||!v.data.user){toast(authIsRate(v.error)?authErrText(v.error):"Code incorrect ou expiré.");return}
      guardOk("otp",AU.p);await afterLogin(v.data.user);return;
    }
    if(m==="confirm"){
      var cc2=($("au3b").value||"").trim();
      if(!/^\d{4,10}$/.test(cc2)){toast("Saisissez le code de confirmation reçu par e-mail.");$("au3b").focus();return}
      AUTH_BUSY=true;setBusy(btn,true);
      var vc=await sb.auth.verifyOtp({email:AU.p,token:cc2,type:"signup"});
      AUTH_BUSY=false;setBusy(btn,false);
      if(vc.error||!vc.data||!vc.data.user){toast(authIsRate(vc.error)?authErrText(vc.error):"Code incorrect ou expiré.");return}
      guardOk("up",AU.p);await afterLogin(vc.data.user);return;
    }
    if(m==="forgot"){
      var fe=authNormEmail($("au2").value);
      if(!authEmailOk(fe)){toast("Saisissez une adresse e-mail valide.");$("au2").focus();return}
      var cl=coolLeft("r:"+fe);if(cl>0){toast("Un lien a déjà été demandé récemment. Patientez "+cl+" s.");return}
      AUTH_BUSY=true;setBusy(btn,true);
      var rf=await sb.auth.resetPasswordForEmail(fe,{redirectTo:authRecoveryURL()});
      AUTH_BUSY=false;setBusy(btn,false);
      if(rf&&rf.error&&(authIsNetwork(rf.error)||authIsRate(rf.error))){toast(authErrText(rf.error));return}
      coolSet("r:"+fe);AU.p=fe;AU.tab="in";AU.step="sent";auth();return;
    }
    if(m==="recovery"){
      var pw1=$("npw").value||"",pw2=$("npw2").value||"",emR=AU.recEm||AU.p||"";
      var ruleR=pwdRuleFirst(pw1,emR);if(ruleR){toast("Mot de passe : "+ruleR.charAt(0).toLowerCase()+ruleR.slice(1)+".");$("npw").focus();return}
      if(pw1!==pw2){toast("Les deux mots de passe ne correspondent pas.");$("npw2").focus();return}
      AUTH_BUSY=true;setBusy(btn,true);
      var ru=await sb.auth.updateUser({password:pw1});
      if(ru.error){AUTH_BUSY=false;setBusy(btn,false);toast(authErrText(ru.error));return}
      try{await sb.auth.signOut({scope:"others"})}catch(_){}
      AUTH_BUSY=false;guardOk("in",emR);AU.rec=false;AU.step=1;AU.tab="in";AU.pw="";AU.recEm="";
      toast("Mot de passe modifié. Vous êtes connecté.");
      var uR=(ru.data&&ru.data.user)||null;
      if(!uR){try{var gs=await sb.auth.getSession();uR=gs&&gs.data&&gs.data.session&&gs.data.session.user}catch(_){}}
      if(uR)await afterLogin(uR);else location.href="espace.html";
      return;
    }
  };
};

/* --- Modification du mot de passe depuis Mon espace (entreprise ou particulier) --- */
function pwdAsk(){
  if(!ME)return;
  var em=ME.em||"";
  $("sh").innerHTML='<div class="auth-head"><h2>Mot de passe et sécurité</h2><button class="o ibtn" type="button" id="x6" aria-label="Fermer" title="Fermer"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>'
    +'<p class="m auth-lead">Connecté en tant que <b>'+esc(em||"compte Fiable")+'</b>. Pour changer votre mot de passe, confirmez d’abord votre mot de passe actuel : une personne qui accéderait à votre écran sans le connaître ne peut pas le modifier.</p>'
    +'<form id="pwdf" novalidate>'
    +pwField("curpw","Mot de passe actuel","current-password",'required minlength="1"')
    +pwField("npw","Nouveau mot de passe","new-password",'required minlength="12"')+pwdMeterHTML()+'<p class="m auth-fine" id="pwState" role="status" aria-live="polite"></p>'
    +pwField("npw2","Confirmer le nouveau mot de passe","new-password",'required minlength="12"')
    +'<button type="submit" id="pwdb">Modifier mon mot de passe</button>'
    +'<p class="m auth-fine">Votre nouveau mot de passe doit être différent de l’actuel. Après le changement, vos autres appareils sont déconnectés.</p>'
    +'<div class="auth-or"><span>ou</span></div>'
    +'<button type="button" class="o auth-block" id="pwReset">Recevoir un lien de réinitialisation par e-mail</button>'
    +'<p class="m auth-fine">Jamais défini de mot de passe (compte créé par code) ou mot de passe oublié : utilisez le lien de réinitialisation. Il part uniquement vers <b>'+esc(em||"l’adresse du compte")+'</b>, vaut 1 heure et ne sert qu’une fois. <a href="docs.html#securite" target="_blank" rel="noopener">Politique de sécurité</a></p></form>';
  $("mo").classList.add("on");
  $("x6").onclick=function(){$("mo").classList.remove("on")};
  bindPwdEyes($("sh"));
  if($("npw")){$("npw").oninput=authPwdRefresh;authPwdRefresh()}
  $("pwdf").onsubmit=async function(e){
    e.preventDefault();e.stopPropagation();
    if(AUTH_BUSY)return;
    var b=$("pwdb"),cur=$("curpw").value||"",nw=$("npw").value||"",nw2=$("npw2").value||"",mail=ME.em||"";
    if(!cur){toast("Saisissez votre mot de passe actuel.");$("curpw").focus();return}
    if(nw===cur){toast("Le nouveau mot de passe doit être différent de l’actuel.");$("npw").focus();return}
    var rule=pwdRuleFirst(nw,mail);if(rule){toast("Mot de passe : "+rule.charAt(0).toLowerCase()+rule.slice(1)+".");$("npw").focus();return}
    if(nw!==nw2){toast("Les deux mots de passe ne correspondent pas.");$("npw2").focus();return}
    if(!mail){toast("Adresse e-mail du compte indisponible : reconnectez-vous puis réessayez.");return}
    var key=ME.aid||mail,left=guardLeft("chg",key);if(left>0){toast("Trop de tentatives. Réessayez dans "+left+" s.");return}
    AUTH_BUSY=true;setBusy(b,true);
    var re=await sb.auth.signInWithPassword({email:mail,password:cur});
    if(re.error||!re.data||!re.data.session){
      var sec=guardFail("chg",key);AUTH_BUSY=false;setBusy(b,false);if($("curpw"))$("curpw").value="";
      toast(authIsNetwork(re.error)?authErrText(re.error):("Mot de passe actuel incorrect."+(sec>0?" Réessayez dans "+sec+" s.":"")));
      return;
    }
    guardOk("chg",key);
    var r=await sb.auth.updateUser({password:nw});
    AUTH_BUSY=false;setBusy(b,false);
    if(r.error){toast(authErrText(r.error));return}
    try{await sb.auth.signOut({scope:"others"})}catch(_){}
    $("mo").classList.remove("on");
    toast("Mot de passe modifié. Vos autres appareils ont été déconnectés.");
  };
  $("pwReset").onclick=async function(){
    var b=this;if(b.disabled)return;var mail=ME.em||"";
    if(!mail){toast("Adresse e-mail du compte indisponible : reconnectez-vous puis réessayez.");return}
    var key="r:"+mail.toLowerCase(),cl=coolLeft(key);
    if(cl>0){toast("Un lien a déjà été demandé récemment. Patientez "+cl+" s.");return}
    b.disabled=true;
    var r=await sb.auth.resetPasswordForEmail(mail,{redirectTo:authRecoveryURL()});
    b.disabled=false;
    if(r&&r.error&&(authIsNetwork(r.error)||authIsRate(r.error))){toast(authErrText(r.error));return}
    coolSet(key);toast("Si un compte existe pour cette adresse, un lien de réinitialisation a été envoyé. Valable 1 heure.");
  };
}

function initAuthPage(forced){
  var q=new URLSearchParams(location.search);
  AU.tab=q.get("tab")==="up"?"up":"in";
  AU.type=q.get("type")==="ent"?"ent":"par";
  try{var pre=JSON.parse(sessionStorage.getItem("fiable_auth_prefill")||"null");if(pre){AU.n=pre.n||"";AU.s=pre.s||SECT[0];AU.v=pre.v||"";AU.d=pre.d||"";AU.p=pre.p||"";sessionStorage.removeItem("fiable_auth_prefill")}}catch(e){}
  AU.step=forced||1;AU.pw="";AU.rec=false;AU.em="";
  if(forced!=="recovery"&&forced!=="recErr")stripMode();
  auth();
}

$("sh").onsubmit=async function(e){e.preventDefault();var f=e.target,c=D.filter(function(x){return x.id===+f.dataset.id})[0];if(!c)return;
if(!ME){try{sessionStorage.setItem("fiable_review_draft",JSON.stringify({uuid:c.uuid,name:$("a1").value.trim(),rating:+$("a3").value,body:$("a4").value.trim(),t:Date.now()}))}catch(e){}location.href=connexionURL("index.html#fiche-"+pid(c));return}
var r=await sb.from("reviews").insert({company_id:c.uuid,author_id:ME.aid,author_name:$("a1").value.trim(),rating:+$("a3").value,body:$("a4").value.trim()});
if(r.error){toast(r.error.code==="23505"?"Vous avez déjà donné votre avis sur cette entreprise.":r.error.code==="42501"?"Vous ne pouvez pas noter votre propre entreprise.":"Avis non publié : "+r.error.message);return}
var u=c.uuid;await loadData();var n=D.filter(function(x){return x.uuid===u})[0];if(n){await open(n.id);thanks()}toast("Avis publié. Merci !")};

$("pc").onsubmit=async function(e){e.preventDefault();var f=e.target;if(f.id==="pf"){saveDesc(f);return}if(f.id==="rqf"){reqVer(f);return}var c=mc(),x=c.r[+f.dataset.i];
var r=await sb.from("review_replies").insert({review_id:x[5],company_id:c.uuid,body:f.querySelector("textarea").value.trim()});
if(r.error){toast(r.error.message.indexOf("Limite")>-1?"Limite de 3 réponses par mois atteinte (offre Gratuit).":"Réponse non publiée : "+r.error.message);return}
await loadData();dash();toast("Réponse publiée.")};

var oc0=$("pc").onclick;
$("pc").onclick=async function(e){var t=e.target.closest("button");
if(t&&t.hasAttribute("data-del")){var p=t.dataset.del.split(":"),cc=D.filter(function(x){return x.id===+p[0]})[0],x=cc&&cc.r[+p[1]];
if(x){var r=await sb.from("reviews").delete().eq("id",x[5]);if(r.error)toast("Suppression impossible : "+r.error.message);else{await loadData();myspace();toast("Avis supprimé.")}}return}
if(t&&t.hasAttribute("data-rp")){rpt(mc(),+t.dataset.rp,function(){$("mo").classList.remove("on")});return}
if(t&&t.hasAttribute("data-ver")){toast("Cette option est disponible avec l’offre Pro.");return}
return oc0.call(this,e)};

var od=dash;dash=function(f){var n=f?newRev():0;od(f);var b=$("pc").querySelector("[data-demo]");if(b)b.remove();var c=mc();if(c&&(c.is==="pending"||c.is==="rejected"))idFill();
if(f){NEWN=n;seen();ACC();setH("espace")}
if(NEWN)$("pc").insertAdjacentHTML("afterbegin",'<p class="np2">'+NEWN+' nouveau'+(NEWN>1?'x avis':' avis')+' depuis votre dernière visite</p>')};

if($("reg"))$("reg").onsubmit=function(e){e.preventDefault();
if(ME&&ME.t==="ent"){toast("Votre entreprise est déjà inscrite : ouvrez Mon espace.");return}
var pre={n:$("rn").value.trim(),s:$("rs").value,v:$("rc").value.trim(),d:$("rd").value.trim()};
toLogin("tab=up&type=ent&next="+encodeURIComponent("espace.html")+(ME?"&switch=1":""),pre);};

if($("vf"))$("vf").onsubmit=async function(e){e.preventDefault();var v=$("vi").value.trim().toUpperCase(),o,t0=Date.now();
$("vr").innerHTML='<div class="rv fres" style="border:1px solid var(--line);border-radius:14px;padding:14px"><span class="spn" aria-hidden="true"></span><span class="m">Vérification…</span></div>';
var r=await sb.rpc("verify_public_id",{p_id:v}),d=r.data;await new Promise(function(z){setTimeout(z,Math.max(0,600-(Date.now()-t0)))});
if(r.error)o='<b>Vérification impossible</b><br><span class="m">Réessayez dans un instant.</span>';
else if(d&&d.found&&d.kind==="entreprise")o='<b>Identifiant valide : entreprise</b><br>'+esc(d.name)+' – '+esc(d.city)+' '+(d.verified?'<span class="vb vc">Certifié</span>':d.identity?'<span class="vb vv">Vérifié</span>':'<span class="vb nv">Non vérifié</span>')+(d.status==="suspended"?'<br><b style="color:var(--bad)">Compte suspendu</b>':'')+'<br><span class="m">Inscrite sur Fiable depuis '+esc(d.since)+'.</span>';
else if(d&&d.found)o='<b>Identifiant valide : membre</b><br><span class="m">Compte particulier vérifié, membre depuis '+esc(d.since)+(d.status==="suspended"?". Compte suspendu.":".")+' Aucune information personnelle n’est affichée.</span>';
else o='<b style="color:var(--bad)">Identifiant introuvable</b><br><span class="m">Aucun compte Fiable ne porte ce numéro. Prudence : ce n’est peut-être ni une entreprise ni un membre de Fiable.</span>';
$("vr").innerHTML='<div class="rv fres" style="border:1px solid var(--line);border-radius:14px;padding:14px"><div>'+o+'</div></div>'};

var ol=logout;logout=function(){sb.auth.signOut();ol();if(PAGE==="espace"){setTimeout(function(){location.href="index.html"},650)}else loadData()};
function cfOff(){$("cf").classList.remove("on");$("po").focus()}
$("po").onclick=function(){$("cf").classList.add("on");$("cn").focus()};
$("cn").onclick=cfOff;
$("cf").onclick=function(e){if(e.target===this)cfOff()};
$("cy").onclick=function(){$("cf").classList.remove("on");trOn("À bientôt");setTimeout(function(){logout();trOff()},700)};
document.addEventListener("keydown",function(e){if(!$("cf").classList.contains("on"))return;if(e.key==="Escape")cfOff();else if(e.key==="Tab"){var f=[$("cn"),$("cy")],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+2)%2].focus()}});

function cropper(file,W,H,o){return new Promise(function(done){
var u=URL.createObjectURL(file),im=new Image();
im.onerror=function(){URL.revokeObjectURL(u);toast("Image illisible. Essayez un autre fichier.");done(null)};
im.onload=function(){var VW=Math.max(180,Math.min(300,innerWidth-88)),VH=Math.round(VW*H/W),z=1,ox=0,oy=0,s0=Math.max(VW/im.naturalWidth,VH/im.naturalHeight);
$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>'+o.title+'</h2><button class="o" id="cx">Annuler</button></div><p class="m" style="margin:6px 0 12px;font-size:13px">Cadre : '+W+' × '+H+' px'+(o.round?' (carré, affiché en rond)':' (3 pour 1)')+(o.png?', format PNG':'')+'. Faites glisser l’image pour la centrer, puis ajustez le zoom.</p><div id="cv" tabindex="0" aria-label="Zone de recadrage : glissez l’image ou utilisez les flèches" style="width:'+VW+'px;height:'+VH+'px;position:relative;overflow:hidden;margin:0 auto;touch-action:none;cursor:grab;background:#ccc;border-radius:'+(o.round?'50%':'12px')+'"><img id="ci" src="'+u+'" alt="" draggable="false" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0;user-select:none"></div><label for="cz" style="margin-top:14px">Zoom</label><input id="cz" type="range" min="1" max="3" step="0.01" value="1"><button id="cs" style="margin-top:14px">Enregistrer la photo</button>';
$("mo").classList.add("on");
var I=$("ci"),V=$("cv"),dr=null;
function ap(){var s=s0*z,w=im.naturalWidth*s,h=im.naturalHeight*s;ox=Math.min(0,Math.max(VW-w,ox));oy=Math.min(0,Math.max(VH-h,oy));I.style.transform="translate("+ox+"px,"+oy+"px) scale("+s+")"}
ox=(VW-im.naturalWidth*s0)/2;oy=(VH-im.naturalHeight*s0)/2;ap();
V.onpointerdown=function(e){dr=[e.clientX,e.clientY,ox,oy];try{V.setPointerCapture(e.pointerId)}catch(_){}V.style.cursor="grabbing"};
V.onpointermove=function(e){if(!dr)return;ox=dr[2]+e.clientX-dr[0];oy=dr[3]+e.clientY-dr[1];ap()};
V.onpointerup=V.onpointercancel=function(){dr=null;V.style.cursor="grab"};
V.onkeydown=function(e){var d={ArrowLeft:[10,0],ArrowRight:[-10,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[e.key];if(d){e.preventDefault();ox+=d[0];oy+=d[1];ap()}};
$("cz").oninput=function(){var cx=(VW/2-ox)/(s0*z),cy=(VH/2-oy)/(s0*z);z=+this.value;ox=VW/2-cx*s0*z;oy=VH/2-cy*s0*z;ap()};
function end(r){URL.revokeObjectURL(u);$("mo").classList.remove("on");done(r)}
$("cx").onclick=function(){end(null)};
$("cs").onclick=function(){var s=s0*z,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d");if(!o.png){x.fillStyle="#fff";x.fillRect(0,0,W,H)}x.drawImage(im,-ox/s,-oy/s,VW/s,VH/s,0,0,W,H);cv.toBlob(function(b){if(!b){toast("Recadrage impossible.");return}end(b)},o.png?"image/png":"image/jpeg",.88)}};
im.src=u})}
$("pc").addEventListener("change",async function(e){var t=e.target;if(!t.dataset||!t.dataset.up||!ME)return;var f=t.files[0];t.value="";if(!f)return;
var kind=t.dataset.up,cover=kind==="cover",png=ME.t==="ent"&&!cover;
if(!(png?/^image\/png$/:/^image\/(jpeg|png|webp)$/).test(f.type)){toast(png?"Le logo doit être au format PNG.":"Choisissez une image JPG, PNG ou WebP.");return}
if(f.size>10485760){toast("Image trop lourde : 10 Mo maximum.");return}
var b=await cropper(f,cover?1200:400,cover?400:400,{round:!cover,png:png,title:cover?"Photo de couverture":(png?"Logo de l’entreprise":"Photo de profil")});
if(!b)return;toast("Envoi de la photo…");
try{var path=ME.aid+"/"+kind+"."+(png?"png":"jpg"),up=await sb.storage.from("images").upload(path,b,{upsert:true,contentType:png?"image/png":"image/jpeg",cacheControl:"3600"});
if(up.error)throw up.error;
var url=sb.storage.from("images").getPublicUrl(path).data.publicUrl+"?v="+Date.now(),
r=ME.t==="ent"?await sb.rpc("set_company_profile",{p_avatar:cover?null:url,p_cover:cover?url:null,p_desc:null}):await sb.rpc("set_my_avatar",{p_url:url});
if(r.error)throw r.error;
if(!cover){try{await sb.storage.from("images").remove([ME.aid+"/avatar."+(png?"jpg":"png")])}catch(_){}}
if(ME.t!=="ent")ME.av=url;
await loadData();if(ME.t==="ent")dash();else myspace();toast("Photo enregistrée.")}catch(err){toast("Photo non enregistrée : "+((err&&err.message)||"réessayez"))}});
async function delPhoto(t){if(!t.dataset.arm){t.dataset.arm=1;var l=t.textContent;t.textContent="Confirmer la suppression";setTimeout(function(){if(t.isConnected){delete t.dataset.arm;t.textContent=l}},4000);return}
t.disabled=true;var k=t.dataset.rm;
try{await sb.storage.from("images").remove(k==="cover"?[ME.aid+"/cover.jpg"]:[ME.aid+"/avatar.jpg",ME.aid+"/avatar.png"])}catch(_){}
var r=ME.t==="ent"?await sb.rpc("remove_company_photo",{p_kind:k}):await sb.rpc("remove_my_avatar");
if(r.error){t.disabled=false;toast(r.error.message);return}
if(ME.t!=="ent")ME.av="";
await loadData();if(ME.t==="ent")dash();else myspace();toast("Photo supprimée.")}
function dtf(x){return new Date(x).toLocaleString("fr-FR",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}
function msgs(t){return'<div class="th">'+t.messages.map(function(m){return'<div class="mg'+(m.from_company===(t.role==="company")?" me":"")+'">'+esc(m.body)+'<small>'+dtf(m.created_at)+'</small></div>'}).join("")+'</div>'}
async function loadThreads(){var r=await sb.rpc("my_threads");TH=r.error?[]:(r.data||[]);ACC()}
function pmOpen(i){var c=mc(),x=c.r[i],t=TH.filter(function(z){return z.review_id===x[5]})[0];
$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>Message privé</h2><button class="o ibtn" id="x9" aria-label="Fermer" title="Fermer"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><p class="m" style="margin:6px 0 10px">À <b>'+esc(x[0])+'</b> · « '+esc(x[2].slice(0,100))+(x[2].length>100?"…":"")+' »</p>'+(t?msgs(t):'')+(t&&t.blocked?'<p class="m">Cet utilisateur ne souhaite pas être contacté.</p>':'<form id="pmf"><div><label for="pmt">Votre message</label><textarea id="pmt" rows="3" required minlength="5" maxlength="500" placeholder="Bonjour, nous voulons vous aider à régler ce problème…"></textarea></div><p class="m" style="margin:0;font-size:13px">Seul l’auteur de l’avis verra ce message. N’écrivez pas pour demander de retirer ou modifier son avis : c’est interdit et il peut vous signaler.</p><button>Envoyer</button></form>');
$("mo").classList.add("on");$("x9").onclick=function(){$("mo").classList.remove("on")};
if(t&&t.unread)sb.rpc("read_thread",{p_thread:t.id}).then(function(){t.unread=0;ACC()});
var f=$("pmf");if(f)f.onsubmit=async function(e){e.preventDefault();e.stopPropagation();var b=this.querySelector("button");b.disabled=true;var r=await sb.rpc("send_company_message",{p_review:x[5],p_body:$("pmt").value});if(r.error){b.disabled=false;toast(r.error.message);return}toast("Message envoyé.");await loadThreads();pmOpen(i)}}
function thOpen(id){var t=TH.filter(function(z){return z.id===id})[0];if(!t)return;
$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>'+esc(t.company_name)+'</h2><button class="o ibtn" id="x9" aria-label="Fermer" title="Fermer"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><p class="m" style="margin:6px 0 10px">À propos de votre avis : « '+esc(t.review_snippet)+' »</p>'+msgs(t)+(t.blocked?'<p class="m">Vous avez bloqué cette entreprise.</p><button class="o" id="tbk" data-b="0">Débloquer</button>':'<form id="trf"><div><label for="trt">Votre réponse</label><textarea id="trt" rows="2" required minlength="2" maxlength="500"></textarea></div><button>Répondre</button></form><div class="ba" style="margin-top:12px"><button class="o" id="tbk" data-b="1" style="font-size:13px;padding:6px 12px">Bloquer cette entreprise</button><button class="rb" id="trp" style="margin:0">Signaler ce message</button></div>');
$("mo").classList.add("on");$("x9").onclick=function(){$("mo").classList.remove("on")};
if(t.unread)sb.rpc("read_thread",{p_thread:id}).then(function(){t.unread=0;ACC()});
$("tbk").onclick=async function(){var bl=this.dataset.b==="1",r=await sb.rpc("block_thread",{p_thread:id,p_blocked:bl});if(r.error){toast(r.error.message);return}toast(bl?"Entreprise bloquée.":"Entreprise débloquée.");await loadThreads();thOpen(id)};
var rf=$("trf");if(rf)rf.onsubmit=async function(e){e.preventDefault();e.stopPropagation();var b=this.querySelector("button");b.disabled=true;var r=await sb.rpc("send_reviewer_message",{p_thread:id,p_body:$("trt").value});if(r.error){b.disabled=false;toast(r.error.message);return}await loadThreads();thOpen(id)};
var tr=$("trp");if(tr)tr.onclick=async function(){var r=await sb.from("reports").insert({review_id:t.review_id,reporter_id:ME.aid,reason:("Message privé abusif de l’entreprise "+t.company_name).slice(0,500)});toast(r.error?(r.error.code==="23505"?"Vous avez déjà signalé cette conversation.":r.error.message):"Signalement envoyé. Notre équipe l’examine.")}}
async function saveDesc(f){var d=$("pds").value.trim();if(d.length<30){toast("Décrivez votre service en au moins 30 caractères.");return}
var b=f.querySelector("button");b.disabled=true;
var r=await sb.rpc("set_company_profile",{p_avatar:null,p_cover:null,p_desc:d});
if(r.error){b.disabled=false;toast("Description non enregistrée : "+r.error.message);return}
await loadData();dash();toast("Description enregistrée.")}
$("pc").addEventListener("click",async function(e){var t=e.target.closest("button");if(!t||!ME)return;
if(t.id==="dl"){t.disabled=true;var r=await sb.rpc("export_my_data");t.disabled=false;if(r.error||!r.data){toast("Téléchargement impossible : "+((r.error&&r.error.message)||"réessayez"));return}
var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(r.data,null,2)],{type:"application/json"}));a.download="mes-donnees-fiable.json";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},2000);toast("Vos données sont téléchargées.");return}
if(t.id==="dd")delAsk();if(t.hasAttribute("data-idn"))idAsk();if(t.hasAttribute("data-rm"))delPhoto(t);if(t.hasAttribute("data-pm"))pmOpen(+t.dataset.pm);if(t.hasAttribute("data-pml"))toast("Les messages privés sont réservés à l’offre Business.");if(t.dataset.th)thOpen(t.dataset.th)});
function delAsk(){$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>Supprimer mon compte</h2><button class="o" id="x6">Annuler</button></div><p style="margin:10px 0">Cette action est définitive : '+(ME.t==="ent"?'votre compte, votre fiche et tous ses avis seront supprimés.':'votre compte et vos avis seront supprimés.')+' Pensez à télécharger vos données avant.</p><form id="df"><div><label for="dc">Tapez SUPPRIMER pour confirmer</label><input id="dc" autocomplete="off"></div><button id="dy" disabled style="background:var(--bad);color:var(--gt)">Supprimer définitivement</button></form>';
$("mo").classList.add("on");$("x6").onclick=function(){$("mo").classList.remove("on")};
$("dc").oninput=function(){$("dy").disabled=this.value.trim().toUpperCase()!=="SUPPRIMER"};
$("df").onsubmit=async function(e){e.preventDefault();e.stopPropagation();var b=$("dy");b.disabled=true;
try{await sb.storage.from("images").remove([ME.aid+"/avatar.jpg",ME.aid+"/avatar.png",ME.aid+"/cover.jpg"])}catch(_){}
var r=await sb.rpc("delete_my_account");
if(r.error){b.disabled=false;toast(r.error.message);return}
try{await sb.auth.signOut()}catch(_){}
$("mo").classList.remove("on");logout();toast("Votre compte a été supprimé.")}}
async function reqVer(f){var n=$("rqn").value.trim(),c=mc(),b=f.querySelector("button");if(n.length<5){toast("Saisissez votre numéro RCCM ou NIF.");return}b.disabled=true;
var r=await sb.rpc("request_verification",{p_company:c.uuid,p_rccm:n});
if(r.error){b.disabled=false;toast(r.error.message);return}
toast("Demande envoyée. Nous contrôlons votre RCCM ou NIF.");await loadData();dash()}
async function idFill(){var r=await sb.rpc("my_identity"),d=r.data,e=$("idp");if(!e||!d)return;
if(d.status==="pending")e.innerHTML='<p style="margin:0;color:var(--fg)">Demande envoyée. Notre équipe vérifie vos liens et le nombre d’abonnés. Pour prouver que la page est bien la vôtre, publiez ce code sur votre page (bio ou publication) : <b class="cd">'+esc(d.code)+'</b><br>Nous vous écrirons ensuite sur WhatsApp.</p>';
else if(d.status==="rejected")e.innerHTML='Votre demande de badge « Vérifié » a été refusée'+(d.admin_note?' : '+esc(d.admin_note):'.')+'<br><button class="o" data-idn style="margin-top:8px;font-size:14px">Refaire une demande</button>'}
function idAsk(){$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>Demander le badge « Vérifié »</h2><button class="o" id="x7">Annuler</button></div><p class="m" style="margin:8px 0 12px">Pour les entreprises sans RCCM ni NIF. Il faut au moins <b>10 000 abonnés cumulés</b> sur vos pages Facebook et/ou TikTok. Fournissez les liens exacts de vos pages : notre équipe vérifie les comptes et le nombre d’abonnés, puis décide d’attribuer ou non le badge « Vérifié ».</p><form id="idf"><div><label for="iw">Numéro WhatsApp (pour vous joindre)</label><input id="iw" type="tel" required placeholder="+241 …" autocomplete="tel"></div><fieldset class="idnet"><legend>Page Facebook <span class="m">(facultatif)</span></legend><div><label for="ifb">Lien de la page</label><input id="ifb" type="url" maxlength="120" placeholder="https://www.facebook.com/…" inputmode="url"></div><div><label for="ifn">Abonnés</label><input id="ifn" type="number" min="1" max="99999999" step="1" inputmode="numeric" placeholder="Ex. 6500"></div></fieldset><fieldset class="idnet"><legend>Page TikTok <span class="m">(facultatif)</span></legend><div><label for="itt">Lien de la page</label><input id="itt" type="url" maxlength="120" placeholder="https://www.tiktok.com/@…" inputmode="url"></div><div><label for="itn">Abonnés</label><input id="itn" type="number" min="1" max="99999999" step="1" inputmode="numeric" placeholder="Ex. 4500"></div></fieldset><p id="idsum" class="m" role="status" aria-live="polite" style="margin:0">Total : 0 abonné — minimum 10 000.</p><button id="idb" disabled>Envoyer ma demande</button></form>';
$("mo").classList.add("on");$("x7").onclick=function(){$("mo").classList.remove("on")};
function fmtN(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ")}
function idParse(){var nets=[{n:"Facebook",u:$("ifb").value.trim(),c:$("ifn").value.trim(),dom:["facebook.com","fb.com"]},{n:"TikTok",u:$("itt").value.trim(),c:$("itn").value.trim(),dom:["tiktok.com"]}],on=[],total=0,msg="",ok=true;
nets.forEach(function(x){
 if(!x.u&&!x.c)return;
 if(!x.u||!x.c){ok=false;msg="Pour "+x.n+", indiquez le lien de la page et le nombre d’abonnés.";return}
 if(!/^\d+$/.test(x.c)||+x.c<1){ok=false;msg="Nombre d’abonnés "+x.n+" invalide.";return}
 var u;try{u=new URL(x.u)}catch(_){u=null}
 if(!u||u.protocol!=="https:"||!x.dom.some(function(d){return u.hostname===d||u.hostname.slice(-(d.length+1))==="."+d})){ok=false;msg="Lien "+x.n+" invalide : il doit commencer par https:// et pointer vers "+x.n+".";return}
 x.count=+x.c;total+=x.count;on.push(x)});
if(ok&&!on.length){ok=false;msg="Renseignez au moins une page Facebook ou TikTok."}
if(ok&&total<10000){ok=false;msg="Il manque "+fmtN(10000-total)+" abonnés pour atteindre 10 000 (total actuel : "+fmtN(total)+")."}
return{ok:ok,msg:msg,on:on,total:total}}
function idUpd(){var p=idParse();$("idsum").textContent=p.ok?"Total : "+fmtN(p.total)+" abonnés — seuil de 10 000 atteint.":"Total : "+fmtN(p.total)+" abonné"+(p.total>1?"s":"")+(p.msg?" · "+p.msg:".");$("idsum").style.color=p.ok?"var(--g)":"var(--mut)";$("idb").disabled=!p.ok}
$("idf").oninput=idUpd;idUpd();
$("idf").onsubmit=async function(e){e.preventDefault();e.stopPropagation();var p=idParse();if(!p.ok){toast(p.msg||"Vérifiez les informations saisies.");return}
var b=$("idb");b.disabled=true;
var extra="Abonnés : "+p.on.map(function(x){return x.n+" "+x.count}).join(", ")+" — total "+p.total+"."+(p.on[1]?" Autre lien : "+p.on[1].u:"");
var r=await sb.rpc("request_identity",{p_whatsapp:$("iw").value.trim(),p_page:p.on[0].u,p_extra:extra});
if(r.error){b.disabled=false;toast(r.error.message);return}
$("sh").innerHTML='<div class="fres"><div><b>Demande envoyée</b><br>Publiez ce code sur la page fournie (bio ou publication) : <b class="cd">'+esc(r.data.code)+'</b><div class="m" style="margin-top:6px">Notre équipe vérifie vos liens et le nombre d’abonnés, puis décide d’attribuer ou non le badge « Vérifié ». Nous vous écrirons sur WhatsApp si besoin.</div></div></div><button id="x8" style="margin-top:14px">Terminer</button>';
$("x8").onclick=async function(){$("mo").classList.remove("on");await loadData();dash()}}
}
function thanks(){$("sh").insertAdjacentHTML("afterbegin",'<div class="thx" role="status"><b>Merci pour votre avis !</b></div>');var t=$("sh").querySelector(".thx");setTimeout(function(){t.classList.add("out");setTimeout(function(){t.remove()},400)},2600)}
function setStar(b){var v=+b.dataset.v;$("a3").value=v;b.parentNode.querySelectorAll(".sb").forEach(function(x,i){x.classList.toggle("on",i<v);x.setAttribute("aria-checked",i+1===v);if(i<v){x.classList.remove("pop");void x.offsetWidth;x.style.animationDelay=(i*40)+"ms";x.classList.add("pop")}});$("stl").textContent=["","1 – À éviter","2 – Mauvais","3 – Moyen","4 – Bien","5 – Excellent"][v]}
var ld0=loadData;loadData=async function(){await ld0.apply(this,arguments);if(ME)await loadThreads();else{TH=[];ACC()}};
var om=myspace;myspace=function(f){om(f);if(f)setH("espace")};

setTimeout(function(){var l=$("list");if(l&&l.querySelector(".sk"))l.innerHTML='<p class="m">Chargement impossible pour le moment. Vérifiez votre connexion puis rechargez la page.</p>'},10000);
function impAsk(c){$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>Signaler une usurpation</h2><button class="o ibtn" id="xi" aria-label="Retour" title="Retour"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button></div><p class="m" style="margin:6px 0 12px">Fiche : <b>'+esc(c.n)+'</b> ('+esc(pid(c))+')</p><form id="impf"><div><label for="imm">Que s’est-il passé ?</label><textarea id="imm" rows="4" required minlength="20" maxlength="800" placeholder="Ex. : cette fiche utilise le nom et le numéro de mon entreprise, mais je ne l’ai pas créée."></textarea></div><div><label for="imc">Comment vous joindre (facultatif)</label><input id="imc" maxlength="120" placeholder="WhatsApp ou e-mail"></div><button>Envoyer le signalement</button></form>';
$("xi").onclick=function(){open(c.id)};
$("impf").onsubmit=async function(e){e.preventDefault();e.stopPropagation();var b=this.querySelector("button");b.disabled=true;var r=await sb.rpc("report_impersonation",{p_company:c.uuid,p_message:$("imm").value,p_contact:$("imc").value.trim()||null});if(r.error){b.disabled=false;toast(r.error.message);return}toast("Signalement envoyé. Nous examinons cette fiche.");open(c.id)}}
function rpt(c,i,ret){var x=c.r[i],own=ME&&x[4]===ME.uid,R=own?[["pression","Une entreprise me menace ou me demande de retirer mon avis"]]:[["insulte","Insultes ou menaces"],["donnees","Informations privées"],["faux","Avis faux ou accusation sans preuve"],["concurrent","Avis d’un concurrent ou rémunéré"],["autre","Autre motif"]];ret=ret||function(){open(c.id)};
$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>Signaler</h2><button class="o ibtn" id="x5" aria-label="Retour" title="Retour"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button></div><p class="m">Avis de '+esc(x[0])+' : « '+esc(x[2].slice(0,120))+(x[2].length>120?"…":"")+' »</p><form id="rpf"><div><label for="rpr">Motif</label><select id="rpr">'+R.map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>'}).join("")+'</select></div><div><label for="rpd">Précisions (facultatif)</label><textarea id="rpd" rows="3" maxlength="500"></textarea></div><p class="m" style="margin:0">'+(own?"Nous prenons très au sérieux toute pression exercée sur l’auteur d’un avis.":"Un avis négatif honnête n’est pas un motif de retrait. Un signalement abusif peut être sanctionné.")+'</p><button>Envoyer le signalement</button></form>';
$("mo").classList.add("on");$("x5").onclick=ret;
$("rpf").onsubmit=async function(e){e.preventDefault();e.stopPropagation();var b=this.querySelector("button");b.disabled=true;
var rs=($("rpr").selectedOptions[0].textContent+($("rpd").value.trim()?" — "+$("rpd").value.trim():"")).slice(0,500),r=await sb.from("reports").insert({review_id:x[5],reporter_id:ME.aid,reason:rs});
if(r.error){b.disabled=false;toast(r.error.code==="23505"?"Vous avez déjà signalé cet avis.":(r.error.code==="42P01"||r.error.code==="PGRST205")?"Signalement indisponible pour le moment.":"Signalement non envoyé : "+r.error.message);return}
toast("Signalement envoyé. Notre équipe l’examine.");ret()}}
$("sh").addEventListener("click",function(e){var f=$("rf"),c=f&&D.filter(function(x){return x.id===+f.dataset.id})[0],t=e.target;var sbn=t.closest(".sb");if(sbn){setStar(sbn);return}
if(t.id==="imp"&&c){if(!ME){AU.step=1;AU.tab="in";AU.type="par";auth();toast("Connectez-vous pour signaler une usurpation.");return}impAsk(c);return}
if(t.id==="cp"&&c){var u=location.origin+location.pathname+"#fiche-"+pid(c);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(function(){toast("Lien copié.")},function(){toast(u)});else toast(u);return}
var b=t.closest("[data-rp]");if(b&&c){if(!ME){AU.step=1;AU.tab="in";AU.type="par";auth();toast("Connectez-vous pour signaler un avis.");return}rpt(c,+b.dataset.rp)}});
async function openHash(){var m=/^#fiche-(.+)$/.exec(location.hash);if(!m)return;var p=decodeURIComponent(m[1]),c=D.filter(function(x){return x.pid===p})[0];if(!c){var r=await sb.from("companies").select(CL).eq("public_id",p).limit(1);if(r.data&&r.data[0])c=upsert(r.data[0])}if(c)open(c.id)}
if(PAGE!=="connexion")window.addEventListener("hashchange",openHash);

/* ===================== Intégration espace entreprise v1 ===================== */
/* ===================== Espace entreprise v1 ===================== */
var ENTP={editing:false,draft:null,filter:"todo",sheet:false,busy:false};
var ENTLIM={pfp:{max:1048576,mo:"1 Mo"},cover:{max:3145728,mo:"3 Mo"}};
var EPFP_SVG='<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="pfA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f7a55"/><stop offset="1" stop-color="#063528"/></linearGradient></defs><rect width="200" height="200" fill="url(#pfA)"/><path d="M40 104 100 54l60 50" fill="none" stroke="#f2c230" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><rect x="60" y="104" width="80" height="58" rx="6" fill="#fff"/><rect x="90" y="126" width="20" height="36" rx="3" fill="#0b6b3f"/><rect x="70" y="118" width="14" height="14" rx="3" fill="#0b6b3f" opacity=".82"/><rect x="116" y="118" width="14" height="14" rx="3" fill="#0b6b3f" opacity=".82"/></svg>';
var ECOVER_SVG='<svg viewBox="0 0 1280 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="cvA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#07382b"/><stop offset=".55" stop-color="#0b5c45"/><stop offset="1" stop-color="#147a63"/></linearGradient><radialGradient id="cvSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe7a3" stop-opacity=".95"/><stop offset=".35" stop-color="#f2c230" stop-opacity=".55"/><stop offset="1" stop-color="#f2c230" stop-opacity="0"/></radialGradient><linearGradient id="cvHaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd76a" stop-opacity=".18"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></linearGradient><linearGradient id="cvCity1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d6a55"/><stop offset="1" stop-color="#0a4f40"/></linearGradient><linearGradient id="cvCity2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#052b21"/><stop offset="1" stop-color="#073a2c"/></linearGradient></defs><rect width="1280" height="360" fill="url(#cvA)"/><circle cx="1005" cy="112" r="210" fill="url(#cvSun)"/><circle cx="1005" cy="112" r="46" fill="#ffe9ad" opacity=".92"/><rect y="170" width="1280" height="120" fill="url(#cvHaze)"/><path d="M0 250 C180 205 320 225 500 240 C690 256 860 212 1040 224 C1140 231 1220 246 1280 238 V360 H0Z" fill="#0a4638" opacity=".85"/><g fill="url(#cvCity1)" opacity=".8"><rect x="70" y="196" width="52" height="164" rx="4"/><rect x="132" y="228" width="38" height="132" rx="3"/><rect x="190" y="180" width="44" height="180" rx="4"/><rect x="252" y="242" width="64" height="118" rx="3"/><rect x="336" y="210" width="34" height="150" rx="3"/><rect x="590" y="220" width="46" height="140" rx="3"/><rect x="646" y="192" width="36" height="168" rx="3"/><rect x="700" y="236" width="58" height="124" rx="3"/><rect x="1120" y="206" width="40" height="154" rx="3"/><rect x="1170" y="236" width="52" height="124" rx="3"/></g><g fill="url(#cvCity2)"><rect x="0" y="286" width="1280" height="74"/><rect x="112" y="232" width="86" height="128" rx="5"/><rect x="142" y="214" width="26" height="22" rx="4"/><rect x="236" y="252" width="118" height="108" rx="5"/><rect x="386" y="218" width="72" height="142" rx="5"/><rect x="404" y="200" width="36" height="22" rx="4"/><rect x="486" y="264" width="150" height="96" rx="5"/><rect x="690" y="246" width="96" height="114" rx="5"/><rect x="760" y="230" width="22" height="20" rx="4"/><rect x="828" y="272" width="170" height="88" rx="5"/><rect x="1042" y="242" width="74" height="118" rx="5"/><rect x="1066" y="226" width="26" height="20" rx="4"/><rect x="1154" y="266" width="126" height="94" rx="5"/></g><g fill="#f2c230" opacity=".78"><rect x="128" y="250" width="9" height="12" rx="2"/><rect x="146" y="250" width="9" height="12" rx="2"/><rect x="164" y="250" width="9" height="12" rx="2"/><rect x="146" y="274" width="9" height="12" rx="2"/><rect x="128" y="298" width="9" height="12" rx="2" opacity=".6"/><rect x="256" y="270" width="10" height="12" rx="2"/><rect x="278" y="270" width="10" height="12" rx="2"/><rect x="300" y="270" width="10" height="12" rx="2" opacity=".55"/><rect x="278" y="296" width="10" height="12" rx="2"/><rect x="322" y="296" width="10" height="12" rx="2" opacity=".6"/><rect x="400" y="238" width="9" height="12" rx="2"/><rect x="418" y="238" width="9" height="12" rx="2" opacity=".6"/><rect x="436" y="238" width="9" height="12" rx="2"/><rect x="418" y="262" width="9" height="12" rx="2"/><rect x="400" y="286" width="9" height="12" rx="2" opacity=".55"/><rect x="506" y="282" width="12" height="13" rx="2"/><rect x="532" y="282" width="12" height="13" rx="2" opacity=".65"/><rect x="558" y="282" width="12" height="13" rx="2"/><rect x="584" y="282" width="12" height="13" rx="2" opacity=".5"/><rect x="532" y="310" width="12" height="13" rx="2" opacity=".7"/><rect x="584" y="310" width="12" height="13" rx="2" opacity=".55"/><rect x="706" y="262" width="10" height="12" rx="2"/><rect x="726" y="262" width="10" height="12" rx="2" opacity=".55"/><rect x="746" y="262" width="10" height="12" rx="2"/><rect x="726" y="288" width="10" height="12" rx="2" opacity=".6"/><rect x="850" y="288" width="12" height="12" rx="2"/><rect x="878" y="288" width="12" height="12" rx="2" opacity=".55"/><rect x="906" y="288" width="12" height="12" rx="2"/><rect x="934" y="288" width="12" height="12" rx="2" opacity=".6"/><rect x="962" y="288" width="12" height="12" rx="2" opacity=".45"/><rect x="1056" y="258" width="9" height="12" rx="2"/><rect x="1078" y="258" width="9" height="12" rx="2" opacity=".6"/><rect x="1078" y="284" width="9" height="12" rx="2"/><rect x="1172" y="282" width="11" height="12" rx="2"/><rect x="1196" y="282" width="11" height="12" rx="2" opacity=".55"/><rect x="1220" y="282" width="11" height="12" rx="2"/></g></svg>';
var ENT_LOGO='<svg width="30" height="30" viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="enk" x1="26" y1="58" x2="84" y2="32" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#D9991C"/><stop offset=".4" stop-color="#FFE082"/><stop offset=".6" stop-color="#F2BE3A"/><stop offset="1" stop-color="#D18F14"/></linearGradient><mask id="enm"><rect width="96" height="96" fill="#fff"/><path d="M30.54 50.04 L45.5 65 L82 21.5" fill="none" stroke="#000" stroke-width="19" stroke-linecap="round" stroke-linejoin="miter"/></mask></defs><rect x="5" y="5" width="86" height="86" rx="25" fill="#0b6b3f"/><rect x="8.8" y="8.8" width="78.4" height="78.4" rx="21.4" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="1.5"/><g transform="translate(3.270 7.680) scale(0.84)"><g fill="#FFFFFF" mask="url(#enm)"><rect x="18" y="12" width="16" height="72" rx="1.5"/><rect x="18" y="12" width="44" height="16" rx="1.5"/></g><path d="M30.54 50.04 L45.5 65 L82 21.5" fill="none" stroke="url(#enk)" stroke-width="13" stroke-linecap="round" stroke-linejoin="miter"/></g></svg>';
var ENT_PUB_EMPTY='<div class="pub-empty"><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg><p><b>Aucune réponse publique pour l’instant.</b>Choisissez « Réponse publique » en répondant à un avis : l’avis du client et votre réponse s’afficheront ici et en tête de votre profil public.</p></div>';

function entC(){return ME&&ME.t==="ent"?mc():null}
function entView(){var c=entC(),d=ENTP.editing&&ENTP.draft?ENTP.draft:null;return {n:d?d.name:c.n,s:d?d.sector:c.s,v:d?d.city:c.v,ds:d?d.desc:(c.ds||""),av:d?d.pfpSrc:(c.av||""),cv:d?d.coverSrc:(c.cv||""),vs:c.vs,is:c.is,rc:c.rc,pl:c.pl||"Gratuit"}}
function entFmt(n){return Number(n).toFixed(1).replace(".",",")}
function entAgo(x){if(!x)return "";var t=new Date(x).getTime();if(isNaN(t))return "";var s=Math.max(0,(Date.now()-t)/1000);if(s<45)return "À l’instant";if(s<3600)return "Il y a "+Math.max(1,Math.round(s/60))+" min";if(s<86400)return "Il y a "+Math.round(s/3600)+" h";if(s<172800)return "Hier";var d=Math.round(s/86400);if(d<30)return "Il y a "+d+" jours";return new Date(t).toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"})}
function entInitials(n){var p=String(n||"?").trim().split(/\s+/);return (p[0].charAt(0)+(p[1]?p[1].charAt(0):"")).toUpperCase()||"?"}
function entStars(n){n=Math.max(0,Math.min(5,Number(n)||0));return '<span class="stars" role="img" aria-label="Note : '+String(n).replace(".",",")+' sur 5"><span class="stars-bg" aria-hidden="true">★★★★★</span><span class="stars-fg" aria-hidden="true" style="width:'+(n*20)+'%">★★★★★</span></span>'}
function entBadge(c,lg){var kind=c.vs==="approved"?"cert":(c.is==="confirmed"?"ver":"none"),m={cert:["vc","Certifié"],ver:["vv","Vérifié"],none:["vn","Non vérifié"]}[kind];return '<span class="vb '+m[0]+(lg?" lg":"")+'">'+(kind==="none"?"":'<svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>')+m[1]+'</span>'}
function entMonthStart(){var m=new Date();m.setDate(1);m.setHours(0,0,0,0);return m}
function entUsed(c){var m0=entMonthStart();return (c.r||[]).filter(function(x){return x[7]&&new Date(x[7])>=m0}).length}
function entSlug(n){return String(n||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}

function entPub(k){
  var out=[],seen={};
  function add(id,name,rating,text,body,created,rwhen){
    if(!body||id==null||seen["r"+id])return;seen["r"+id]=1;
    out.push({id:id,name:name||"Client",rating:+rating||0,text:text||"",body:body||"",created:created||"",rwhen:rwhen||created||""});
  }
  (k.pub||[]).forEach(function(p){add(p.reviewId,p.name,p.rating,p.text,p.body,p.created,p.rwhen)});
  (k.r||[]).forEach(function(x){if(x[3]&&x[8]==="public")add(x[5],x[0],x[1],x[2],x[3],x[7]||x[6],x[6])});
  out.sort(function(a,b){return (a.created||"")<(b.created||"")?1:-1});
  return out;
}
function entTweet(v,p){
  var a=v.av?'<span class="tweet-av" style="background-image:url(&quot;'+esc(v.av)+'&quot;)"></span>':'<span class="tweet-av" aria-hidden="true">'+esc(entInitials(v.n))+'</span>';
  return '<article class="tweet"><div class="tweet-head">'+a+'<div class="tweet-who"><b>'+esc(v.n||"Votre entreprise")+'</b>'+entBadge(v)+'<span class="tweet-handle">· '+esc(entAgo(p.created)||"Récemment")+'</span></div><span class="tweet-pin"><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg>Profil public</span></div><p class="tweet-txt">'+esc(p.body)+'</p><blockquote class="tweet-quote"><div class="tq-head"><b>'+esc(p.name)+'</b>'+entStars(p.rating)+'<span>· '+esc(entAgo(p.rwhen||p.created))+'</span></div><p>'+esc(p.text)+'</p></blockquote></article>';
}
function entTopPub(k){
  var list=entPub(k);
  if(!list.length)return "";
  var v={n:k.n,av:k.av,vs:k.vs,is:k.is};
  return '<div class="eapp ep"><div class="top-pub"><div class="top-pub-head"><h3>Réponses publiques</h3><span>En tête du profil · visibles par tous</span></div>'+list.map(function(p){return entTweet(v,p)}).join("")+'</div></div>';
}

function entRevoke(){
  var d=ENTP.draft;if(!d)return;
  if(d.pfpObj){try{URL.revokeObjectURL(d.pfpObj)}catch(_){}}
  if(d.coverObj){try{URL.revokeObjectURL(d.coverObj)}catch(_){}}
}
function entPaintMedia(){
  var v=entView(),p=$("pfp"),ca=$("coverArt");
  if(p){
    if(v.av){p.classList.add("has-img");p.innerHTML="";p.style.backgroundImage='url("'+v.av.replace(/"/g,"%22")+'")'}
    else{p.classList.remove("has-img");p.innerHTML=EPFP_SVG;p.style.backgroundImage=""}
  }
  if(ca){
    if(v.cv){ca.classList.add("has-img");ca.innerHTML="";ca.style.backgroundImage='url("'+v.cv.replace(/"/g,"%22")+'")'}
    else{ca.classList.remove("has-img");ca.innerHTML=ECOVER_SVG;ca.style.backgroundImage=""}
  }
}
function entHandlePhoto(kind,file){
  if(!file||!ENTP.editing||!ENTP.draft)return;
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){toast("Format non accepté : choisissez un JPG, PNG ou WebP.");return}
  var lim=ENTLIM[kind];
  if(file.size>lim.max){toast("Fichier trop lourd ("+(file.size/1048576).toFixed(1).replace(".",",")+" Mo) : "+lim.mo+" maximum pour "+(kind==="pfp"?"la photo de profil.":"la couverture."));return}
  var url=URL.createObjectURL(file),im=new Image();
  im.onload=function(){
    var w=im.naturalWidth,h=im.naturalHeight,r=w/h,msg="";
    if(kind==="pfp"){
      if(w<400||h<400)msg="Photo de profil trop petite ("+w+"×"+h+" px) : 400×400 px minimum.";
      else if(Math.abs(r-1)>0.08)msg="La photo de profil doit être carrée (1:1).";
    }else{
      if(w<1200||h<675)msg="Couverture trop petite ("+w+"×"+h+" px) : 1600×900 px conseillé, 1200×675 px minimum.";
      else if(Math.abs(r-16/9)>0.12)msg="La couverture doit être au format 16:9 (ex. 1600×900 px).";
    }
    if(msg){URL.revokeObjectURL(url);toast(msg);return}
    if(!ENTP.draft){URL.revokeObjectURL(url);return}
    var d=ENTP.draft;
    if(kind==="pfp"){if(d.pfpObj)URL.revokeObjectURL(d.pfpObj);d.pfpObj=url;d.pfpSrc=url;d.pfpFile=file}
    else{if(d.coverObj)URL.revokeObjectURL(d.coverObj);d.coverObj=url;d.coverSrc=url;d.coverFile=file}
    entPaintMedia();
    toast(kind==="pfp"?"Photo de profil mise à jour : pensez à enregistrer.":"Photo de couverture mise à jour : pensez à enregistrer.");
  };
  im.onerror=function(){URL.revokeObjectURL(url);toast("Image illisible : choisissez un autre fichier.")};
  im.src=url;
}
function entLoadImg(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){URL.revokeObjectURL(u);res(im)};im.onerror=function(){URL.revokeObjectURL(u);rej(new Error("Image illisible."))};im.src=u})}
function entCanvasBlob(file,kind){
  return entLoadImg(file).then(function(im){
    var W=kind==="pfp"?512:1600,H=kind==="pfp"?512:900,cv=document.createElement("canvas");cv.width=W;cv.height=H;
    var g=cv.getContext("2d"),sw=im.naturalWidth,sh=im.naturalHeight,sa=sw/sh,ta=W/H,cw,ch,sx,sy;
    if(sa>ta){ch=sh;cw=sh*ta;sx=(sw-cw)/2;sy=0}else{cw=sw;ch=sw/ta;sx=0;sy=(sh-ch)/2}
    g.fillStyle="#fff";g.fillRect(0,0,W,H);g.drawImage(im,sx,sy,cw,ch,0,0,W,H);
    return new Promise(function(res,rej){cv.toBlob(function(b){b?res(b):rej(new Error("Recadrage impossible."))},"image/jpeg",0.88)});
  });
}
function entOpenSheet(){
  if(!ME||!entC())return;
  var sh=$("pubSheet"),b=$("pubBody");
  if(!sh||!b)return;
  ENTP.sheet=true;b.innerHTML=entPublicHTML();sh.hidden=false;sh.scrollTop=0;
  try{$("pubClose").focus({preventScroll:true})}catch(_){}
}
function entCloseSheet(){
  if(!ENTP.sheet)return;
  ENTP.sheet=false;
  var sh=$("pubSheet");if(sh)sh.hidden=true;
  try{var t=$("pubPreviewBtn");if(t)t.focus({preventScroll:true})}catch(_){}
}
function entPublicHTML(){
  var v=entView(),c=entC(),list=entPub(c);
  var meta=[v.s,v.v].filter(Boolean).map(esc).join(" · ");
  var feed=list.length?'<p class="pub-note"><svg class="ic" aria-hidden="true"><use href="#i-info"></use></svg><span>En haut du profil : tout visiteur voit l’avis du client et la réponse de l’entreprise.</span></p>'+list.map(function(p){return entTweet(v,p)}).join(""):ENT_PUB_EMPTY;
  var pfp=v.av?'<div class="pub-pfp has-img" style="background-image:url(&quot;'+esc(v.av)+'&quot;)"></div>':'<div class="pub-pfp">'+EPFP_SVG+'</div>';
  var cover=v.cv?'<div class="cover-art has-img" style="background-image:url(&quot;'+esc(v.cv)+'&quot;)"></div>':'<div class="cover-art">'+ECOVER_SVG+'</div>';
  var m=avg(c),n=c.r.length;
  var foot=m?'<b>'+entFmt(m)+'/5</b> · '+n+' avis client'+(n>1?'s':''):'<b>Pas encore d’avis</b>';
  return '<div class="pub-cover">'+cover+'</div><div class="pub-info">'+pfp+'<div class="pub-name"><h3>'+esc(v.n||"Votre entreprise")+'</h3>'+entBadge(v)+'</div>'+(meta?'<div class="pub-meta">'+meta+'</div>':'')+(v.ds?'<p class="pub-desc">'+esc(v.ds)+'</p>':'')+'</div><div class="pub-feed"><div class="pub-feed-head"><h4>Réponses publiques</h4><span>Visibles par tous</span></div>'+feed+'<div class="pub-foot"><span>'+foot+'</span><span>Profil public Fiable</span></div></div>';
}

/* ===================== Rendu de l’espace entreprise v1 ===================== */
function entTone(n){var s=String(n||"?"),h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return ["green","blue","gold","neutral"][h%4]}
function entReplyKind(x){return x[3]?(x[8]==="public"?"public":"direct"):""}
function entIsPro(c){return c.pl==="Pro"||c.pl==="Business"}

function entPublicFeedHTML(k){
  var list=entPub(k);
  if(!list.length)return ENT_PUB_EMPTY;
  var v={n:k.n,av:k.av,vs:k.vs,is:k.is};
  return list.map(function(p){return entTweet(v,p)}).join("");
}

function entTrustHTML(c){
  var RULES='<a class="linkbtn" href="docs.html#charte" target="_blank" rel="noopener"><span>Règles des badges</span><svg class="ic" aria-hidden="true"><use href="#i-arrow"></use></svg></a>';
  if(c.vs==="approved"){
    return '<div class="trust-panel cert"><div class="trust-main"><span class="trust-mark" aria-hidden="true"><svg class="ic"><use href="#i-badge"></use></svg></span><div class="trust-copy"><div class="trust-badges">'+entBadge(c,true)+'<span class="chip green">Attribué</span></div><div class="trust-title">RCCM/NIF contrôlé par l’équipe Fiable</div><p>'+(c.rc?'Numéro vérifié : <b>'+esc(c.rc)+'</b>. ':'')+'Votre fiche porte le badge « Certifié ».</p></div></div><div class="trust-foot"><span class="note"><svg class="ic" aria-hidden="true"><use href="#i-info"></use></svg><span>Le badge « Vérifié » n’est pas cumulable : « Certifié » reste prioritaire.</span></span>'+RULES+'</div></div>';
  }
  if(c.is==="confirmed"){
    return '<div class="trust-panel ver"><div class="trust-main"><span class="trust-mark" aria-hidden="true"><svg class="ic"><use href="#i-badge"></use></svg></span><div class="trust-copy"><div class="trust-badges">'+entBadge(c,true)+'<span class="chip green">Attribué</span></div><div class="trust-title">10 000 abonnés ou plus sur Facebook et/ou TikTok</div><p>Pages contrôlées par l’équipe Fiable. Votre fiche porte le badge « Vérifié ».</p></div></div><div class="trust-foot"><span class="note"><svg class="ic" aria-hidden="true"><use href="#i-info"></use></svg><span>Le badge « Certifié » reste prioritaire si vous fournissez un RCCM ou un NIF.</span></span>'+RULES+'</div></div>';
  }
  var cert='<div class="trust-opt"><div class="to-top"><span class="to-ico blue" aria-hidden="true"><svg class="ic"><use href="#i-badge"></use></svg></span><div><b>Badge « Certifié »</b><small>Avec RCCM ou NIF</small></div></div><p>Gratuit. Fournissez votre numéro RCCM ou NIF : notre équipe contrôle le numéro et l’existence de l’entreprise.</p>';
  if(c.vs==="pending")cert+='<p class="tmsg">Demande en cours : nous contrôlons votre RCCM ou NIF.</p>';
  else{
    if(c.vs==="rejected")cert+='<p class="tmsg bad">Votre dernière demande de badge « Certifié » a été refusée. Vérifiez le numéro et réessayez.</p>';
    cert+='<form id="rqf" class="sr tform"><label for="rqn">Numéro RCCM ou NIF</label><input id="rqn" placeholder="Ex. RG LBR 2023 B 1234" required minlength="5" maxlength="40" autocomplete="off"><button class="btn primary sm" type="submit">Demander le badge « Certifié »</button></form>';
  }
  cert+='</div>';
  var ver='<div class="trust-opt"><div class="to-top"><span class="to-ico gold" aria-hidden="true"><svg class="ic"><use href="#i-badge"></use></svg></span><div><b>Badge « Vérifié »</b><small>Sans RCCM ni NIF</small></div></div><p>Réservé aux entreprises sans RCCM ni NIF qui totalisent au moins 10 000 abonnés sur leurs pages Facebook et/ou TikTok.</p>';
  if(c.is==="pending"||c.is==="rejected")ver+='<div id="idp" class="m"></div>';
  else ver+='<button class="btn outline sm" type="button" data-eidn>Demander le badge « Vérifié »</button>';
  ver+='</div>';
  return '<div class="trust-options">'+cert+ver+'</div><div class="trust-foot trust-rule"><span class="note"><svg class="ic" aria-hidden="true"><use href="#i-info"></use></svg><span>Les deux badges ne se cumulent pas : « Certifié » est prioritaire. Chaque badge est attribué à la main par l’équipe Fiable.</span></span>'+RULES+'</div>';
}

function entReviewHTML(c,x,idx){
  var rk=entReplyKind(x),un=!rk,chip,action;
  if(un)chip='<span class="chip warn">À répondre</span>';
  else if(rk==="public")chip='<span class="chip gold"><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg>Réponse publique</span>';
  else chip='<span class="chip green">Répondu</span>';
  if(rk){
    if(rk==="public")action='<div class="reply public"><b><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg>Réponse publique</b><p>'+esc(x[3])+'</p><span class="rnote">Affichée aussi en tête de votre profil public, visible par tous.</span></div>';
    else action='<div class="reply"><b>Réponse à l’avis</b><p>'+esc(x[3])+'</p><span class="rnote">Affichée sous l’avis de l’utilisateur.</span></div>';
  }else{
    action='<form class="rform" data-id="'+esc(x[5])+'" data-idx="'+idx+'"><div class="rtype" role="group" aria-label="Choisir la façon de répondre à '+esc(x[0])+'"><button class="rt on" type="button" data-rtype="direct" aria-pressed="true"><svg class="ic" aria-hidden="true"><use href="#i-chat"></use></svg><span><b>Répondre à l’avis</b><small>S’affiche sous l’avis de l’utilisateur</small></span></button><button class="rt" type="button" data-rtype="public" aria-pressed="false"><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg><span><b>Réponse publique</b><small>L’avis et votre réponse en tête de votre profil, visibles par tous</small></span></button></div><div class="rfield"><textarea rows="2" maxlength="600" required minlength="2" placeholder="Écrire une réponse…" aria-label="Votre réponse à '+esc(x[0])+'"></textarea><button class="btn primary sm" type="submit">Publier</button></div></form>';
  }
  var acts='';
  if(x[5]){
    acts+='<button class="rb" type="button" data-rp="'+idx+'">Signaler cet avis</button>';
    if(c.pl==="Business")acts+='<button class="rb" type="button" data-epm="'+idx+'">Écrire en privé</button>';
    else acts+='<button class="rb" type="button" data-epml>Écrire en privé · offre Business</button>';
  }
  return '<article class="rev" data-id="'+esc(x[5])+'"><div class="rev-head"><span class="av '+entTone(x[0])+'" aria-hidden="true">'+esc(entInitials(x[0]))+'</span><div class="rev-who"><b>'+esc(x[0])+'</b><span class="rev-meta">'+entStars(x[1])+'<span class="dot" aria-hidden="true">·</span>'+esc(entAgo(x[6])||"Date inconnue")+'</span></div>'+chip+'</div><p class="rev-txt">'+esc(x[2])+'</p>'+action+(acts?'<div class="rev-actions">'+acts+'</div>':'')+'</article>';
}

function entListHTML(c){
  var n=c.r.length,un=c.r.filter(function(x){return !x[3]}).length,list;
  if(ENTP.filter==="todo"){
    list=c.r.filter(function(x){return !x[3]});
    if(!list.length){
      if(!n)return '<div class="empty"><span class="ok" aria-hidden="true"><svg class="ic"><use href="#i-chat"></use></svg></span><b>Aucun avis pour l’instant.</b><p>Invitez vos premiers clients à donner leur avis sur Fiable : ils apparaîtront ici.</p></div>';
      return '<div class="empty"><span class="ok" aria-hidden="true"><svg class="ic"><use href="#i-check"></use></svg></span><b>Vous avez répondu à tous les avis à traiter.</b><p>Les nouveaux avis à traiter apparaîtront ici.</p><button class="btn outline sm" type="button" data-act="filter-all">Voir tous les avis</button></div>';
    }
  }else list=c.r;
  if(!list.length)return '<div class="empty"><span class="ok" aria-hidden="true"><svg class="ic"><use href="#i-chat"></use></svg></span><b>Aucun avis pour l’instant.</b><p>Invitez vos premiers clients à donner leur avis sur Fiable : ils apparaîtront ici.</p></div>';
  return list.map(function(x){return entReviewHTML(c,x,c.r.indexOf(x))}).join("");
}
function entFootHTML(c){
  var n=c.r.length,un=c.r.filter(function(x){return !x[3]}).length;
  if(!n)return '';
  var btn=ENTP.filter==="todo"?'<button class="linkbtn" type="button" data-act="filter-all"><span>Afficher tous les avis ('+n+')</span><svg class="ic" aria-hidden="true"><use href="#i-arrow"></use></svg></button>':(un?'<button class="linkbtn" type="button" data-act="filter-todo"><span>Revenir aux avis à répondre ('+un+')</span><svg class="ic" aria-hidden="true"><use href="#i-arrow"></use></svg></button>':'<span class="sub">Tous les avis sont répondus.</span>');
  return btn+'<span class="sub">'+n+' avis publié'+(n>1?'s':'')+'</span>';
}
function entUpdateList(){
  var c=entC();if(!c||!$("reviewList"))return;
  var n=c.r.length,un=c.r.filter(function(x){return !x[3]}).length;
  $("reviewList").innerHTML=entListHTML(c);
  $("reviewFoot").innerHTML=entFootHTML(c);
  var t=$("cTodo"),a=$("cAll");if(t)t.textContent=un;if(a)a.textContent=n;
  document.querySelectorAll(".filters [data-filter]").forEach(function(b){
    var on=b.dataset.filter===ENTP.filter;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");
  });
}

function entStats(c){
  var n=c.r.length,un=0,sum=0,m0=entMonthStart(),month=0,dist={5:0,4:0,3:0,2:0,1:0};
  c.r.forEach(function(x){
    var r=Math.max(1,Math.min(5,Math.round(+x[1]||0)));sum+=+x[1]||0;dist[r]++;
    if(!x[3])un++;
    if(x[6]&&new Date(x[6])>=m0)month++;
  });
  return {n:n,un:un,sum:sum,m:n?sum/n:0,rate:n?Math.round((n-un)/n*100):0,month:month,dist:dist};
}
function entBarsHTML(c){
  var st=entStats(c),n=st.n;
  return [5,4,3,2,1].map(function(k){
    var cnt=st.dist[k],w=n?Math.round(cnt/n*100):0;
    return '<div class="bar"><span class="bnum">'+k+'</span><svg class="ic star" aria-hidden="true"><use href="#i-star"></use></svg><div class="track"><i style="width:'+w+'%"></i></div><span class="bcount">'+cnt+'</span></div>';
  }).join("");
}
function entLimitHTML(c){
  if(entIsPro(c))return '';
  var left=Math.max(0,3-entUsed(c));
  if(left>0)return '<div class="limit" style="margin:12px 0 0"><div><b>Offre Gratuit : il vous reste '+left+' réponse'+(left>1?'s':'')+' ce mois-ci.</b><span>Les réponses directes et publiques sont comptées ensemble.</span></div><button class="btn outline sm" type="button" data-act="up">Passer à Pro</button></div>';
  return '<div class="limit" style="margin:12px 0 0"><div><b>Limite de 3 réponses par mois atteinte.</b><span>Passez à Pro pour répondre sans limite à tous vos avis.</span></div><button class="btn primary sm" type="button" data-act="up">Passer à Pro</button></div>';
}
function entToolsHTML(c){
  var pro=entIsPro(c),inv=entSlug(c.n),tools=[["i-bell","Alertes WhatsApp","À chaque nouvel avis"],["i-send","Invitations d’avis","Envoyées à vos clients"],["i-chart","Statistiques détaillées","Évolution de votre note"]];
  var h='<div class="tool-list">'+tools.map(function(t){
    return '<div class="tool"><span class="tool-ico" aria-hidden="true"><svg class="ic"><use href="#'+t[0]+'"></use></svg></span><span class="tool-txt"><b>'+t[1]+'</b><small>'+t[2]+'</small></span>'+(pro?'<span class="chip green">Actif</span>':'<button class="linkbtn" type="button" data-act="up"><span>Passer à Pro</span></button>')+'</div>';
  }).join("")+'</div>';
  if(pro)h+='<div class="invite"><div class="invite-label">Lien d’invitation</div><div class="invite-row"><code id="inviteLink">/avis/'+esc(inv)+'</code><button class="icon-sq" type="button" data-act="copy-invite" aria-label="Copier le lien d’invitation" title="Copier le lien"><svg class="ic" aria-hidden="true"><use href="#i-copy"></use></svg></button></div></div>';
  else h+='<button class="btn primary sm" type="button" data-act="up" style="width:100%;margin-top:12px">Découvrir l’offre Pro</button>';
  return h;
}

function entDashHTML(c){
  var v=entView(),st=entStats(c),m=st.n?st.m:0,pro=entIsPro(c),plan=esc(c.pl||"Gratuit");
  var chipPlan='<span class="plan-chip"><i aria-hidden="true"></i>Offre '+plan+'</span>';
  var heroChips=entBadge(c)+chipPlan;
  var noteFoot=st.n?entStars(m)+'<span>'+st.n+' avis</span>':'<span class="chip neutral">Pas encore d’avis</span>';
  var kpis='<section class="kpis reveal" aria-label="Indicateurs clés">'
    +'<article class="kpi kpi-note"><div class="kpi-head"><span>Note moyenne</span><span class="kpi-ico gold" aria-hidden="true">★</span></div><div class="kpi-val">'+(st.n?entFmt(m)+'<span>/5</span>':'–')+'</div><div class="kpi-foot">'+noteFoot+'</div></article>'
    +'<article class="kpi"><div class="kpi-head"><span>Avis reçus</span><span class="kpi-ico green" aria-hidden="true"><svg class="ic"><use href="#i-chat"></use></svg></span></div><div class="kpi-val">'+st.n+'</div><div class="kpi-foot"><span class="chip '+(st.month?'green':'neutral')+'">'+(st.month?'+'+st.month+' ce mois-ci':'Aucun ce mois-ci')+'</span></div></article>'
    +'<article class="kpi"><div class="kpi-head"><span>Sans réponse</span><span class="kpi-ico warn" aria-hidden="true"><svg class="ic"><use href="#i-clock"></use></svg></span></div><div class="kpi-val" id="kpiUn">'+st.un+'</div><div class="kpi-foot"><span class="chip '+(st.un?'warn':'green')+'" id="kpiUnChip">'+(st.un?'À traiter':'Tout est répondu')+'</span></div></article>'
    +'<article class="kpi"><div class="kpi-head"><span>Taux de réponse</span><span class="kpi-ico blue" aria-hidden="true"><svg class="ic"><use href="#i-trend"></use></svg></span></div><div class="kpi-val"><span id="kpiRate">'+st.rate+'</span><span>%</span></div><div class="kpi-prog" aria-hidden="true"><i id="kpiBar" style="width:'+st.rate+'%"></i></div><div class="kpi-foot"><span id="kpiRateSub">'+(st.n?(st.n-st.un)+' avis sur '+st.n:'Aucun avis pour l’instant')+'</span></div></article>'
    +'</section>';
  var toolsSub=pro?(c.pl==="Business"?"Inclus avec l’offre Business":"Inclus avec l’offre Pro"):"Disponibles avec l’offre Pro";
  var h='<div class="eapp'+(ENTP.editing?' editing':'')+'" id="entApp">'
    +'<header class="topbar"><div class="topbar-in"><a class="brand" href="#" data-act="home" aria-label="Fiable, espace entreprise">'+ENT_LOGO+'<span class="brand-txt">Fiable</span><span class="brand-pill">Entreprise</span></a><div class="top-actions"><button class="tlink tedit" type="button" id="editToggle" aria-pressed="'+(ENTP.editing?'true':'false')+'" title="Activer le mode éditeur"><svg class="ic" aria-hidden="true"><use href="#i-edit"></use></svg><span>Mode éditeur</span></button><button class="tlink" type="button" data-act="fiche" title="Voir ma fiche publique" aria-label="Voir ma fiche publique"><svg class="ic" aria-hidden="true"><use href="#i-ext"></use></svg><span>Voir ma fiche</span></button><span class="tsep" aria-hidden="true"></span><button class="tlink" type="button" data-act="logout" title="Se déconnecter" aria-label="Se déconnecter"><svg class="ic" aria-hidden="true"><use href="#i-out"></use></svg><span>Se déconnecter</span></button></div></div></header>'
    +'<div class="wrap"><div id="entNew"></div>'
    +'<div class="editbar" id="editbar"'+(ENTP.editing?'':' hidden')+'><div class="editbar-info"><span class="editbar-ico" aria-hidden="true"><svg class="ic"><use href="#i-edit"></use></svg></span><div><b>Mode éditeur</b><span>Modifiez la description, le nom, le secteur, la ville et les photos. L’aperçu se met à jour en direct.</span></div></div><div class="editbar-actions"><button class="btn outline sm" type="button" id="editCancel">Annuler</button><button class="btn primary sm" type="button" id="editSave"><svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>Enregistrer</button></div></div>'
    +'<section class="hero reveal" id="hero" aria-labelledby="companyName"><div class="cover" id="cover"><div class="cover-art" id="coverArt"></div><button class="media-btn" type="button" id="coverBtn" data-editor-only><svg class="ic" aria-hidden="true"><use href="#i-camera"></use></svg><span>Changer la couverture</span></button></div>'
    +'<div class="hero-body"><div class="pfp-wrap"><div class="pfp" id="pfp" role="img" aria-label="Photo de profil de l’entreprise"></div><button class="pfp-edit" type="button" id="pfpBtn" data-editor-only aria-label="Changer la photo de profil" title="Changer la photo de profil (1:1, 400×400 px min, 1 Mo max)"><svg class="ic" aria-hidden="true"><use href="#i-camera"></use></svg></button></div>'
    +'<div class="hero-main"><div class="hero-top"><div class="hero-id"><h1 id="companyName">'+esc(v.n)+'</h1><div class="hero-meta" id="heroMeta">'+esc(v.s)+' <span aria-hidden="true">·</span> '+esc(v.v)+'</div><div class="hero-edit"><label class="fld"><span>Nom de l’entreprise</span><input id="edName" type="text" maxlength="60" autocomplete="organization" value="'+esc(v.n)+'"></label><div class="fld-row"><label class="fld"><span>Secteur</span><input id="edSector" type="text" maxlength="30" value="'+esc(v.s)+'"></label><label class="fld"><span>Ville</span><input id="edCity" type="text" maxlength="30" value="'+esc(v.v)+'"></label></div></div></div><div class="hero-chips" id="heroChips">'+heroChips+'</div></div>'
    +'<p class="hero-desc" id="heroDesc"'+(v.ds?'':' hidden')+'>'+esc(v.ds)+'</p>'
    +'<div class="hero-desc-edit"><label class="fld" for="edDesc"><span>Description de l’entreprise <em id="descCount">'+v.ds.length+'/280</em></span></label><textarea id="edDesc" rows="3" maxlength="280" placeholder="Présentez votre entreprise, vos services et ce qui vous distingue…">'+esc(v.ds)+'</textarea></div>'
    +'<ul class="media-specs" data-editor-only aria-label="Normes des photos"><li><b>Photo de profil</b><span>JPG, PNG ou WebP · carré 1:1 · 400 × 400 px min · 1 Mo max</span></li><li><b>Photo de couverture</b><span>JPG, PNG ou WebP · 16:9 · 1600 × 900 px conseillé · 3 Mo max</span></li></ul></div>'
    +'<div class="idcard"><div class="idlabel">Identifiant Fiable</div><div class="idrow"><code id="fid">'+esc(c.pid||"")+'</code><button class="idcopy" type="button" data-act="copy-id" aria-label="Copier l’identifiant Fiable" title="Copier l’identifiant"><svg class="ic" aria-hidden="true"><use href="#i-copy"></use></svg></button></div><p>À afficher sur votre site et vos documents : vos clients peuvent le vérifier sur Fiable.</p></div></div>'
    +'<input type="file" id="pfpInput" accept="image/jpeg,image/png,image/webp" hidden><input type="file" id="coverInput" accept="image/jpeg,image/png,image/webp" hidden></section>'
    +kpis
    +'<div class="grid"><div class="col-main">'
    +'<section class="card pubfeed reveal" aria-labelledby="pubfeedTitle"><div class="card-head"><div><h2 class="h-sm" id="pubfeedTitle">En tête de votre profil public</h2><p class="sub">Les réponses publiques affichent l’avis du client et votre réponse, visibles par tous sur votre fiche.</p></div><button class="linkbtn" type="button" id="pubPreviewBtn" data-act="preview"><span>Aperçu public</span><svg class="ic" aria-hidden="true"><use href="#i-ext"></use></svg></button></div><div id="pubFeed">'+entPublicFeedHTML(c)+'</div></section>'
    +'<section class="card reviews reveal" aria-labelledby="reviewsTitle"><div class="card-head"><div><h2 id="reviewsTitle">Avis des clients</h2><p class="sub">Répondez sous l’avis de l’utilisateur, ou publiquement en tête de votre profil.</p></div><div class="filters" role="group" aria-label="Filtrer les avis"><button class="fbtn on" type="button" data-filter="todo" aria-pressed="true">À répondre <span class="n" id="cTodo">'+st.un+'</span></button><button class="fbtn" type="button" data-filter="all" aria-pressed="false">Tous les avis <span class="n" id="cAll">'+st.n+'</span></button></div></div>'+entLimitHTML(c)+'<div class="rlist" id="reviewList"></div><div class="rfoot" id="reviewFoot"></div></section>'
    +'<section class="card trust reveal" aria-labelledby="trustTitle"><div class="card-head"><div><h2 id="trustTitle">Badges de confiance</h2><p class="sub">Gratuits, attribués à la main par l’équipe Fiable après contrôle.</p></div></div><div id="trustBody">'+entTrustHTML(c)+'</div></section>'
    +'</div><aside class="col-side" aria-label="Synthèse et outils">'
    +'<section class="card dist reveal" aria-labelledby="distTitle"><div class="card-head"><div><h2 class="h-sm" id="distTitle">Répartition des notes</h2><p class="sub">Sur '+st.n+' avis publié'+(st.n>1?'s':'')+'</p></div><div class="score">'+(st.n?entFmt(m):'–')+(st.n?'<span>/5</span>':'')+'</div></div><div class="bars" id="bars" role="img" aria-label="Répartition des notes">'+entBarsHTML(c)+'</div></section>'
    +'<section class="card tools reveal" aria-labelledby="toolsTitle"><div class="card-head"><div><h2 class="h-sm" id="toolsTitle">Vos outils</h2><p class="sub">'+toolsSub+'</p></div><span class="chip '+(pro?'gold':'neutral')+'">'+esc(c.pl||"Gratuit")+'</span></div>'+entToolsHTML(c)+'</section>'
    +'<section class="card account reveal" aria-labelledby="accountTitle"><h2 class="h-sm" id="accountTitle">Mon compte</h2><div class="acct-list"><button class="acct" type="button" data-act="password"><span><svg class="ic" aria-hidden="true"><use href="#i-badge"></use></svg>Mot de passe et sécurité</span><svg class="ic chev" aria-hidden="true"><use href="#i-chev"></use></svg></button><button class="acct" type="button" data-act="data"><span><svg class="ic" aria-hidden="true"><use href="#i-download"></use></svg>Télécharger mes données</span><svg class="ic chev" aria-hidden="true"><use href="#i-chev"></use></svg></button><button class="acct danger" type="button" data-act="delete"><span><svg class="ic" aria-hidden="true"><use href="#i-trash"></use></svg>Supprimer mon compte</span><svg class="ic chev" aria-hidden="true"><use href="#i-chev"></use></svg></button></div></section>'
    +'</aside></div></div>'
    +'<div class="sheet" id="pubSheet" hidden role="dialog" aria-modal="true" aria-labelledby="pubTitle"><div class="sheet-card"><div class="sheet-head"><div><div class="sheet-kicker">Aperçu · ce que voient les visiteurs</div><h2 id="pubTitle">Profil public</h2></div><button class="icon-sq sheet-close" type="button" id="pubClose" aria-label="Fermer l’aperçu"><svg class="ic" aria-hidden="true"><use href="#i-x"></use></svg></button></div><div class="sheet-body" id="pubBody"></div></div></div>'
    +'</div>';
  return h;
}

/* ===================== Logique de l’espace entreprise v1 ===================== */
function entCopy(txt,btn,msg){
  function legacy(){
    try{var ta=document.createElement("textarea");ta.value=txt;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:-9999px;top:0;opacity:0";document.body.appendChild(ta);ta.select();var ok=document.execCommand("copy");ta.remove();return ok}catch(_){return false}
  }
  function done(ok){
    if(btn){btn.classList.add("copied");setTimeout(function(){btn.classList.remove("copied")},1400)}
    toast(ok?msg:"Copie impossible ici : sélectionnez le texte manuellement.");
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(function(){done(true)},function(){done(legacy())});
  }else done(legacy());
}

function entCloseApp(){
  entRevoke();
  ENTP.editing=false;ENTP.draft=null;ENTP.sheet=false;ENTP.busy=false;
  var sh=$("pubSheet");if(sh)sh.hidden=true;
  var pg=$("pg");if(pg)pg.classList.remove("on","ent");
  document.body.style.overflow="";
  if(PAGE==="espace"){location.href="index.html";return}
  setH("");
}

function entRenderDash(first){
  var c=entC();if(!c)return;
  var nn=first?newRev():0;
  if(ENTP.sheet){ENTP.sheet=false;}
  var pg=$("pg");
  pg.classList.add("on","ent");
  document.body.style.overflow="hidden";
  $("pc").innerHTML=entDashHTML(c);
  entPaintMedia();
  entUpdateList();
  if(nn&&$("entNew"))$("entNew").innerHTML='<p class="np2" style="margin:0 0 2px" role="status">'+nn+' nouveau'+(nn>1?'x avis':' avis')+' depuis votre dernière visite</p>';
  if(c.is==="pending"||c.is==="rejected")idFill();
  if(first){seen();ACC();setH("espace");pg.scrollTop=0;}
}

/* ---------- Mode éditeur ---------- */
function entEnterEdit(){
  var c=entC();if(!c||ENTP.busy)return;
  if(ENTP.sheet)entCloseSheet();
  var ds=String(c.ds||"").slice(0,280);
  ENTP.draft={name:c.n||"",sector:c.s||"",city:c.v||"",desc:ds,pfpSrc:c.av||"",coverSrc:c.cv||"",pfpFile:null,coverFile:null,pfpObj:null,coverObj:null};
  ENTP.editing=true;
  var app=$("entApp");if(app)app.classList.add("editing");
  var eb=$("editbar");if(eb)eb.hidden=false;
  var tg=$("editToggle");if(tg){tg.classList.add("on");tg.setAttribute("aria-pressed","true")}
  if($("edName"))$("edName").value=ENTP.draft.name;
  if($("edSector"))$("edSector").value=ENTP.draft.sector;
  if($("edCity"))$("edCity").value=ENTP.draft.city;
  if($("edDesc"))$("edDesc").value=ENTP.draft.desc;
  if($("descCount"))$("descCount").textContent=ENTP.draft.desc.length+"/280";
  entPaintMedia();
  try{$("edName").focus({preventScroll:true})}catch(_){}
  toast("Mode éditeur activé : modifiez la fiche puis enregistrez.");
}
function entCancelEdit(silent){
  if(!ENTP.editing)return;
  ENTP.editing=false;entRevoke();ENTP.draft=null;
  var app=$("entApp");if(app)app.classList.remove("editing");
  var eb=$("editbar");if(eb)eb.hidden=true;
  var tg=$("editToggle");if(tg){tg.classList.remove("on");tg.setAttribute("aria-pressed","false")}
  entPaintMedia();
  if(!silent)toast("Modifications annulées.");
}
async function entSaveEditor(){
  if(!ENTP.editing||!ENTP.draft||ENTP.busy)return;
  var c=entC(),d=ENTP.draft;if(!c||!d)return;
  var gv=function(id,fb){var e=$(id);return e?e.value:fb};
  d.name=gv("edName",d.name);d.sector=gv("edSector",d.sector);d.city=gv("edCity",d.city);d.desc=gv("edDesc",d.desc);
  var name=d.name.trim(),sector=d.sector.trim(),city=d.city.trim(),desc=d.desc.trim();
  if(name.length<2){toast("Le nom de l’entreprise doit contenir au moins 2 caractères.");$("edName").focus();return}
  if(name.length>60){toast("Le nom de l’entreprise ne doit pas dépasser 60 caractères.");$("edName").focus();return}
  if(sector.length<2){toast("Indiquez le secteur d’activité (2 caractères minimum).");$("edSector").focus();return}
  if(sector.length>30){toast("Le secteur ne doit pas dépasser 30 caractères.");$("edSector").focus();return}
  if(city.length<2){toast("Indiquez la ville (2 caractères minimum).");$("edCity").focus();return}
  if(city.length>30){toast("La ville ne doit pas dépasser 30 caractères.");$("edCity").focus();return}
  if(desc.length>280){toast("La description ne doit pas dépasser 280 caractères.");$("edDesc").focus();return}
  ENTP.busy=true;
  var btn=$("editSave"),cancel=$("editCancel");
  if(btn)btn.disabled=true;if(cancel)cancel.disabled=true;
  try{
    var avatar=null,cover=null;
    if(d.pfpFile){
      toast("Enregistrement de la photo de profil…");
      var pb=await entCanvasBlob(d.pfpFile,"pfp");
      var pu=await sb.storage.from("images").upload(ME.aid+"/avatar.jpg",pb,{upsert:true,contentType:"image/jpeg",cacheControl:"3600"});
      if(pu.error)throw new Error("photo de profil : "+pu.error.message);
      avatar=sb.storage.from("images").getPublicUrl(ME.aid+"/avatar.jpg").data.publicUrl+"?v="+Date.now();
    }
    if(d.coverFile){
      toast("Enregistrement de la photo de couverture…");
      var cb=await entCanvasBlob(d.coverFile,"cover");
      var cu=await sb.storage.from("images").upload(ME.aid+"/cover.jpg",cb,{upsert:true,contentType:"image/jpeg",cacheControl:"3600"});
      if(cu.error)throw new Error("photo de couverture : "+cu.error.message);
      cover=sb.storage.from("images").getPublicUrl(ME.aid+"/cover.jpg").data.publicUrl+"?v="+Date.now();
    }
    if(d.pfpFile||d.coverFile)toast("Enregistrement des modifications…");
    var r=await sb.rpc("set_company_editor",{p_company:c.uuid,p_name:name,p_sector:sector,p_city:city,p_desc:desc,p_avatar:avatar,p_cover:cover});
    if(r.error)throw r.error;
    c.n=name;c.s=sector;c.v=city;c.ds=desc;if(avatar)c.av=avatar;if(cover)c.cv=cover;
    ENTP.editing=false;ENTP.busy=false;entRevoke();ENTP.draft=null;
    entRenderDash();
    try{$("editToggle").focus({preventScroll:true})}catch(_){}
    toast("Modifications enregistrées.");
  }catch(err){
    ENTP.busy=false;if(btn)btn.disabled=false;if(cancel)cancel.disabled=false;
    var msg=(err&&err.message)||"réessayez";
    if(/set_company_editor|schema cache|function/i.test(msg))msg="service d’édition indisponible (script Supabase à exécuter).";
    toast("Modifications non enregistrées : "+msg);
  }
}

/* ---------- Réponses aux avis ---------- */
async function entReplySubmit(form){
  if(ENTP.busy)return;
  if(ENTP.editing){toast("Enregistrez ou annulez le mode éditeur avant de répondre.");return}
  var c=entC();if(!c)return;
  var x=null,idx=-1;
  c.r.forEach(function(v,i){if(String(v[5])===String(form.dataset.id)){x=v;idx=i}});
  if(!x)return;
  if(x[3]){entUpdateList();return}
  var ta=form.querySelector("textarea"),val=ta?ta.value.trim():"";
  if(val.length<2){if(ta)ta.focus();toast("Écrivez une réponse avant de publier.");return}
  if(val.length>600){toast("La réponse ne doit pas dépasser 600 caractères.");if(ta)ta.focus();return}
  if(!entIsPro(c)&&entUsed(c)>=3){toast("Limite de 3 réponses par mois atteinte (offre Gratuit). Passez à Pro pour répondre sans limite.");return}
  var picked=form.querySelector(".rt.on"),kind=picked&&picked.dataset.rtype==="public"?"public":"direct";
  ENTP.busy=true;
  var b=form.querySelector('button[type="submit"]');if(b)b.disabled=true;if(ta)ta.readOnly=true;
  var r=await sb.from("review_replies").insert({review_id:x[5],company_id:c.uuid,body:val,kind:kind});
  if(r.error){
    ENTP.busy=false;if(b)b.disabled=false;if(ta)ta.readOnly=false;
    var em=r.error.message||"";
    if(/Limite/i.test(em))toast("Limite de 3 réponses par mois atteinte (offre Gratuit). Passez à Pro pour répondre sans limite.");
    else if(r.error.code==="42703"||r.error.code==="PGRST204")toast("Réponse non publiée : mise à jour Supabase requise (type de réponse).");
    else toast("Réponse non publiée : "+em);
    return;
  }
  ENTP.busy=false;
  await loadData();
  entRenderDash();
  toast(kind==="public"?"Réponse publique publiée : elle apparaît en tête de votre profil public.":"Réponse publiée sous l’avis de l’utilisateur.");
}

async function entExportData(btn){
  if(btn)btn.disabled=true;
  var r=await sb.rpc("export_my_data");
  if(btn)btn.disabled=false;
  if(r.error||!r.data){toast("Téléchargement impossible : "+((r.error&&r.error.message)||"réessayez"));return}
  var a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(r.data,null,2)],{type:"application/json"}));
  a.download="mes-donnees-fiable.json";document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
  toast("Vos données sont téléchargées.");
}

/* ---------- Événements de l’espace entreprise ---------- */
function entPcClick(e){
  if(e.target===$("pubSheet")){entCloseSheet();return}
  var t=e.target.closest("button,a");
  if(!t)return;
  if(t.id==="pubClose"){e.preventDefault();entCloseSheet();return}
  if(t.id==="editToggle"){e.preventDefault();if(ENTP.editing)entCancelEdit();else entEnterEdit();return}
  if(t.id==="editCancel"){e.preventDefault();entCancelEdit();return}
  if(t.id==="editSave"){e.preventDefault();entSaveEditor();return}
  if(t.id==="coverBtn"){e.preventDefault();if(ENTP.editing&&$("coverInput"))$("coverInput").click();return}
  if(t.id==="pfpBtn"){e.preventDefault();if(ENTP.editing&&$("pfpInput"))$("pfpInput").click();return}
  var rt=t.closest(".rt");
  if(rt){
    e.preventDefault();
    var box=rt.closest(".rtype");
    if(box)box.querySelectorAll(".rt").forEach(function(b){var on=b===rt;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
    return;
  }
  var fb=t.closest(".fbtn[data-filter]");
  if(fb){
    e.preventDefault();ENTP.filter=fb.dataset.filter==="all"?"all":"todo";entUpdateList();return;
  }
  if(t.hasAttribute("data-eidn")){e.preventDefault();idAsk();return}
  if(t.hasAttribute("data-epm")){e.preventDefault();pmOpen(+t.dataset.epm);return}
  if(t.hasAttribute("data-epml")){e.preventDefault();toast("Les messages privés sont réservés à l’offre Business.");return}
  if(t.hasAttribute("data-rp")){
    e.preventDefault();var c=entC();if(!c)return;
    rpt(c,+t.dataset.rp,function(){$("mo").classList.remove("on")});
    return;
  }
  if(t.hasAttribute("data-act")){
    e.preventDefault();
    var act=t.dataset.act,c2=entC();
    if(act==="home"){entCloseApp();return}
    if(act==="fiche"){if(c2)open(c2.id);return}
    if(act==="preview"){entOpenSheet();return}
    if(act==="logout"){var po=$("po");if(po)po.click();else logout();return}
    if(act==="up"){more("Pro");return}
    if(act==="password"){pwdAsk();return}
    if(act==="data"){entExportData(t);return}
    if(act==="delete"){delAsk();return}
    if(act==="copy-id"){if(c2)entCopy(c2.pid||"",t,"Identifiant Fiable copié.");return}
    if(act==="copy-invite"){var il=$("inviteLink");if(il)entCopy(il.textContent.trim(),t,"Lien d’invitation copié.");return}
    if(act==="filter-all"){ENTP.filter="all";entUpdateList();return}
    if(act==="filter-todo"){ENTP.filter="todo";entUpdateList();return}
  }
}
function entPcSubmit(e){
  var f=e.target;
  if(!f)return;
  if(f.id==="rqf"){e.preventDefault();e.stopPropagation();if(ME&&ME.t==="ent")reqVer(f);return}
  if(f.classList&&f.classList.contains("rform")){e.preventDefault();e.stopPropagation();entReplySubmit(f);return}
}
function entPcChange(e){
  var t=e.target;if(!t)return;
  if(t.id==="pfpInput"){entHandlePhoto("pfp",t.files&&t.files[0]);t.value="";return}
  if(t.id==="coverInput"){entHandlePhoto("cover",t.files&&t.files[0]);t.value="";return}
}
function entPcInput(e){
  var t=e.target;if(!t||!ENTP.draft)return;
  var map={edName:"name",edSector:"sector",edCity:"city",edDesc:"desc"},k=map[t.id];
  if(!k)return;
  var max=k==="desc"?280:60;
  if(t.value.length>max)t.value=t.value.slice(0,max);
  ENTP.draft[k]=t.value;
  if(k==="desc"&&$("descCount"))$("descCount").textContent=t.value.length+"/280";
}

/* ---------- Branchement production ---------- */
dash=entRenderDash;

var entPrevClick=$("pc").onclick;
$("pc").onclick=function(e){
  if(ME&&ME.t==="ent"&&$("entApp"))return entPcClick(e);
  return entPrevClick?entPrevClick.call(this,e):undefined;
};
var entPrevSubmit=$("pc").onsubmit;
$("pc").onsubmit=function(e){
  if(ME&&ME.t==="ent"&&$("entApp"))return entPcSubmit(e);
  return entPrevSubmit?entPrevSubmit.call(this,e):undefined;
};
$("pc").onchange=function(e){
  if(ME&&ME.t==="ent"&&$("entApp"))return entPcChange(e);
};
$("pc").addEventListener("input",function(e){
  if(ME&&ME.t==="ent"&&$("entApp"))entPcInput(e);
});

var entPrevMyspace=myspace;
myspace=function(f){
  entRevoke();ENTP.editing=false;ENTP.draft=null;ENTP.sheet=false;ENTP.busy=false;
  var sh=$("pubSheet");if(sh)sh.hidden=true;
  var pg=$("pg");if(pg)pg.classList.remove("ent");
  return entPrevMyspace(f);
};
var entPrevLogout=logout;
logout=function(){
  entRevoke();ENTP.editing=false;ENTP.draft=null;ENTP.sheet=false;ENTP.busy=false;ENTP.filter="todo";
  var sh=$("pubSheet");if(sh)sh.hidden=true;
  var pg=$("pg");if(pg)pg.classList.remove("ent");
  return entPrevLogout.apply(this,arguments);
};
var entPrevOpen=open;
open=async function(id){
  await entPrevOpen(id);
  var c=D.filter(function(x){return x.id===id})[0],host=$("pubTop");
  if(c&&host)host.innerHTML=entTopPub(c);
};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ENTP.sheet)entCloseSheet()});



/* ===================== Intégration espace particulier v1 ===================== */
/* ===================== Espace particulier v1 ===================== */
var PARP={filter:"all",busy:false};
var PAR_PFP_SVG='<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="paA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f7a55"/><stop offset="1" stop-color="#063528"/></linearGradient></defs><rect width="200" height="200" fill="url(#paA)"/><circle cx="160" cy="38" r="44" fill="#f2c230" opacity=".2"/><circle cx="34" cy="172" r="56" fill="#ffffff" opacity=".08"/><circle cx="100" cy="78" r="30" fill="#ffffff" opacity=".96"/><path d="M44 200c0-32 25-56 56-56s56 24 56 56z" fill="#ffffff" opacity=".96"/><path d="M68 84a32 32 0 0 1 64 0" fill="none" stroke="#f2c230" stroke-width="8" stroke-linecap="round"/></svg>';
var PAR_DAYS30=30*86400000;

function parPlural(n,one,many){return n>1?(many||one+"s"):one}

function parMine(){
  var out=[];
  if(!ME)return out;
  D.forEach(function(c){(c.r||[]).forEach(function(x,i){if(x[4]===ME.uid)out.push({c:c,i:i,x:x})})});
  out.sort(function(a,b){return (a.x[6]||"")<(b.x[6]||"")?1:-1});
  return out;
}
function parThreads(){
  return (TH||[]).filter(function(t){return t.role==="reviewer"});
}
function parStats(all,th){
  var st={n:0,sum:0,avg:0,replied:0,dire:0,pub:0,unread:0,recent:0,dist:{5:0,4:0,3:0,2:0,1:0},thCount:th.length,thUnread:0};
  var now=Date.now();
  all.forEach(function(m){
    var x=m.x,r=Math.max(1,Math.min(5,Math.round(+x[1]||0)));
    st.n++;st.sum+=(+x[1]||0);st.dist[r]++;
    if(x[3]){st.replied++;if(x[8]==="public")st.pub++;else st.dire++}
    if(x[6]){var t=new Date(x[6]).getTime();if(!isNaN(t)&&now-t<=PAR_DAYS30&&now-t>=0)st.recent++}
  });
  st.avg=st.n?st.sum/st.n:0;
  st.unread=th.reduce(function(a,t){return a+(+t.unread||0)},0);
  return st;
}

/* ---------- Rendu : indicateurs, notes, avis, messages ---------- */
function parKpiAvgFoot(st){
  return st.n?entStars(st.avg)+'<span>'+st.n+' '+parPlural(st.n,"avis publié")+'</span>':'<span class="chip neutral">Aucun avis</span>';
}
function parKpiCountFoot(st){
  if(!st.n)return '<span class="chip neutral">Aucun pour l’instant</span>';
  return st.recent?'<span class="chip green">+'+st.recent+' ces 30 jours</span>':'<span class="chip neutral">Aucun ces 30 jours</span>';
}
function parKpiRepliesFoot(st){
  if(!st.replied)return '<span class="chip neutral">Aucune pour l’instant</span>';
  if(st.pub&&!st.dire)return '<span class="chip gold"><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg>'+st.pub+' '+parPlural(st.pub,"publique")+'</span><span>visible'+(st.pub>1?"s":"")+' par tous</span>';
  if(st.pub)return '<span class="chip gold"><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg>'+st.pub+' '+parPlural(st.pub,"publique")+'</span><span>+ '+st.dire+' sous vos avis</span>';
  return '<span class="chip green">'+st.dire+' sous vos avis</span>';
}
function parKpiUnreadFoot(st){
  if(st.unread)return '<span class="chip warn">À lire</span><span>dans vos messages</span>';
  return st.thCount?'<span class="chip green">Tout est lu</span>':'<span class="chip neutral">Aucun message</span>';
}
function parBarsHTML(st){
  return [5,4,3,2,1].map(function(k){
    var cnt=st.dist[k],w=st.n?Math.round(cnt/st.n*100):0;
    return '<div class="bar"><span class="bnum">'+k+'</span><svg class="ic star" aria-hidden="true"><use href="#i-star"></use></svg><div class="track"><i style="width:'+w+'%"></i></div><span class="bcount">'+cnt+'</span></div>';
  }).join("");
}
function parBarsLabel(st){
  if(!st.n)return "Aucune note attribuée";
  return "Vos notes : "+[5,4,3,2,1].map(function(k){return st.dist[k]+" avis "+k+" étoile"+(k>1?"s":"")}).join(", ");
}

function parReplyHTML(x){
  if(!x[3])return "";
  if(x[8]==="public"){
    return '<div class="reply public"><b><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg>Réponse publique de l’entreprise</b><p>'+esc(x[3])+'</p><span class="rnote">Affichée sous votre avis et en tête du profil public de l’entreprise, visible par tous.</span></div>';
  }
  return '<div class="reply"><b><svg class="ic" aria-hidden="true"><use href="#i-reply"></use></svg>Réponse de l’entreprise</b><p>'+esc(x[3])+'</p><span class="rnote">Affichée publiquement sous votre avis.</span></div>';
}
function parReplyChip(x){
  if(!x[3])return '<span class="chip neutral">Sans réponse</span>';
  if(x[8]==="public")return '<span class="chip gold"><svg class="ic" aria-hidden="true"><use href="#i-pin"></use></svg>Réponse publique</span>';
  return '<span class="chip green"><svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>Réponse reçue</span>';
}
function parReviewHTML(m){
  var c=m.c,x=m.x,tone=entTone(c.n);
  var av=c.av?'<span class="av '+tone+'" style="background-image:url(&quot;'+esc(c.av)+'&quot;);background-size:cover;background-position:center" aria-hidden="true"></span>':'<span class="av '+tone+'" aria-hidden="true">'+esc(entInitials(c.n))+'</span>';
  var meta=[c.s,c.v].filter(Boolean).map(esc).join(" – ");
  return '<article class="rev" data-rid="'+esc(x[5]||"")+'">'+
    '<div class="rev-head">'+av+
      '<div class="rev-who"><b>'+esc(c.n)+'</b><span class="rev-meta">'+entStars(x[1])+'<span class="dot" aria-hidden="true">·</span>'+esc(entAgo(x[6])||"Date inconnue")+(meta?'<span class="dot" aria-hidden="true">·</span>'+meta:'')+'</span></div>'+parReplyChip(x)+
    '</div>'+
    '<p class="rev-txt">'+esc(x[2])+'</p>'+
    parReplyHTML(x)+
    '<div class="rev-actions">'+
      '<button class="act" type="button" data-act="company" data-cid="'+esc(c.id)+'"><svg class="ic" aria-hidden="true"><use href="#i-ext"></use></svg><span>Voir l’entreprise</span></button>'+
      '<button class="act del" type="button" data-del="'+esc(c.id+":"+m.i)+'"><svg class="ic" aria-hidden="true"><use href="#i-trash"></use></svg><span>Supprimer mon avis</span></button>'+
    '</div>'+
  '</article>';
}
function parListEmptyHTML(all,replied){
  if(!all.length){
    return '<div class="empty">'+
      '<span class="ok" aria-hidden="true"><svg class="ic"><use href="#i-star"></use></svg></span>'+
      '<b>Vous n’avez pas encore publié d’avis.</b>'+
      '<p>Trouvez une entreprise dans l’annuaire et partagez votre expérience : vos avis aideront d’autres personnes à choisir.</p>'+
      '<button class="btn primary sm" type="button" data-act="directory"><svg class="ic" aria-hidden="true"><use href="#i-arrow"></use></svg>Trouver une entreprise à noter</button>'+
    '</div>';
  }
  return '<div class="empty">'+
    '<span class="ok" aria-hidden="true"><svg class="ic"><use href="#i-clock"></use></svg></span>'+
    '<b>Aucune réponse pour l’instant.</b>'+
    '<p>Quand une entreprise répondra à un de vos avis, sa réponse apparaîtra ici.</p>'+
    '<button class="btn outline sm" type="button" data-showall>Voir tous mes avis</button>'+
  '</div>';
}
function parFootHTML(all,replied,shown){
  if(!all.length||!shown)return '<div class="rfoot" id="reviewFoot" hidden></div>';
  var txt=PARP.filter==="replied"?shown+" "+parPlural(shown,"avis avec réponse")+" sur "+all.length:all.length+" "+parPlural(all.length,"avis publié");
  return '<div class="rfoot" id="reviewFoot"><span class="sub" id="reviewFootTxt">'+txt+'</span><button class="linkbtn" type="button" data-act="directory"><span>Trouver une entreprise à noter</span><svg class="ic" aria-hidden="true"><use href="#i-arrow"></use></svg></button></div>';
}
function parUpdateList(){
  var box=$("reviewList");if(!box)return;
  var all=parMine(),replied=all.filter(function(m){return !!m.x[3]});
  var shown=PARP.filter==="replied"?replied:all;
  if($("cAll"))$("cAll").textContent=all.length;
  if($("cReplied"))$("cReplied").textContent=replied.length;
  box.innerHTML=shown.length?shown.map(parReviewHTML).join(""):parListEmptyHTML(all,replied);
  var f=$("reviewFoot");if(f)f.outerHTML=parFootHTML(all,replied,shown.length);
  document.querySelectorAll(".filters [data-filter]").forEach(function(b){
    var on=b.dataset.filter===PARP.filter;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false");
  });
}

function parMsgChip(st){
  if(st.unread)return '<span class="chip warn" id="msgChip">'+st.unread+' non lu'+(st.unread>1?'s':'')+'</span>';
  if(st.thCount)return '<span class="chip green" id="msgChip">À jour</span>';
  return '<span class="chip neutral" id="msgChip">Aucun message</span>';
}
function parMsgRowHTML(t){
  var ms=t.messages||[],last=ms[ms.length-1]||{},name=t.company_name||"Entreprise";
  var on=t.review_snippet?'<span class="msg-on">À propos de votre avis : « '+esc(t.review_snippet)+' »</span>':'';
  return '<button class="msgrow'+(t.unread?' unread':'')+'" type="button" data-th="'+esc(t.id)+'">'+
    '<span class="av '+entTone(name)+' msg-av" aria-hidden="true">'+esc(entInitials(name))+'</span>'+
    '<span class="msg-main">'+
      '<span class="msg-top"><span class="msg-who">'+esc(name)+'</span><span class="msg-time">'+esc(entAgo(last.created_at)||"")+'</span></span>'+on+
      '<span class="msg-last">'+esc(last.body||"")+'</span>'+
    '</span>'+
    '<span class="msg-tail">'+(t.unread?'<span class="msg-np" aria-hidden="true">'+t.unread+'</span>':'<svg class="ic msg-go" aria-hidden="true"><use href="#i-chev"></use></svg>')+'</span>'+
  '</button>';
}
function parMsgListHTML(th){
  if(!th.length){
    return '<div class="empty">'+
      '<span class="ok" aria-hidden="true"><svg class="ic"><use href="#i-chat"></use></svg></span>'+
      '<b>Aucun message pour l’instant.</b>'+
      '<p>Si une entreprise souhaite vous répondre en privé au sujet d’un de vos avis, la conversation apparaîtra ici.</p>'+
    '</div>';
  }
  return th.map(parMsgRowHTML).join("");
}

/* ---------- Rendu : l’espace complet ---------- */
function parDashHTML(){
  var all=parMine(),th=parThreads(),st=parStats(all,th),replied=all.filter(function(m){return !!m.x[3]}),shown=PARP.filter==="replied"?replied:all;
  var score=st.n?entFmt(st.avg)+'<span>/5</span>':'–';
  var notesSub=st.n?'Sur '+st.n+' '+parPlural(st.n,"avis publié"):'Aucun avis publié';

  var topbar='<header class="topbar"><div class="topbar-in">'
    +'<a class="brand" href="#" data-act="home" aria-label="Fiable, mon espace particulier">'+ENT_LOGO+'<span class="brand-txt">Fiable</span><span class="brand-pill">Particulier</span></a>'
    +'<div class="top-actions"><button class="tlink" type="button" data-act="site" title="Retour au site" aria-label="Retour au site"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg></button><span class="tsep" aria-hidden="true"></span><button class="tlink" type="button" data-act="logout" title="Se déconnecter" aria-label="Se déconnecter"><svg class="ic" aria-hidden="true"><use href="#i-out"></use></svg><span>Se déconnecter</span></button></div>'
    +'</div></header>';

  var hero='<section class="hero reveal" id="hero" aria-labelledby="spaceName">'
    +'<div class="cover" aria-hidden="true"><div class="cover-art">'+ECOVER_SVG+'</div></div>'
    +'<div class="hero-body">'
    +'<div class="pfp-wrap"><div class="pfp" id="pfp" role="img" aria-label="Votre photo de profil"></div><button class="pfp-edit" type="button" id="pfpBtn" data-act="photo" aria-label="Changer ma photo de profil" title="Changer ma photo (carrée 400 × 400 px, JPG/PNG/WebP, 10 Mo max)"><svg class="ic" aria-hidden="true"><use href="#i-camera"></use></svg></button></div>'
    +'<div class="hero-main"><div class="hero-top"><div class="hero-id"><h1 id="spaceName">Mon espace</h1><div class="hero-meta" id="heroMeta">Compte particulier vérifié par e-mail ou WhatsApp.</div></div><div class="hero-chips" id="heroChips"><span class="vb vn"><svg class="ic" aria-hidden="true"><use href="#i-check"></use></svg>Membre Fiable</span></div></div>'
    +'<p class="hero-desc">Retrouvez vos avis, les réponses des entreprises et vos messages. Votre photo et votre identifiant Fiable ne révèlent ni votre nom ni vos coordonnées.</p>'
    +'<ul class="par-specs" aria-label="Normes de la photo de profil"><li><b>Photo de profil</b><span>JPG, PNG ou WebP · carrée 400 × 400 px · 10 Mo maximum · visible uniquement dans votre espace.</span></li></ul>'
    +'<div class="par-photo-row" id="photoRow"'+(ME.av?'':' hidden')+'><button class="par-rm" type="button" id="rmPhoto" data-rm="avatar"><svg class="ic" aria-hidden="true"><use href="#i-trash"></use></svg><span>Supprimer la photo</span></button></div>'
    +'</div>'
    +'<div class="idcard"><div class="idlabel">Mon identifiant Fiable</div><div class="idrow"><code id="fid">'+esc(ME.uid||"")+'</code><button class="idcopy" type="button" data-act="copy-id" aria-label="Copier mon identifiant Fiable" title="Copier l’identifiant Fiable"><svg class="ic" aria-hidden="true"><use href="#i-copy"></use></svg></button></div><p>Il prouve que votre compte existe. Il ne montre ni votre nom ni vos coordonnées.</p></div>'
    +'</div>'
    +'<input type="file" id="pfpInput" accept="image/jpeg,image/png,image/webp" data-up="avatar" hidden></section>';

  var kpis='<section class="kpis reveal" aria-label="Indicateurs de votre compte">'
    +'<article class="kpi kpi-note"><div class="kpi-head"><span>Note moyenne donnée</span><span class="kpi-ico gold" aria-hidden="true">★</span></div><div class="kpi-val" id="kpiAvg">'+(st.n?entFmt(st.avg)+'<span>/5</span>':'–')+'</div><div class="kpi-foot" id="kpiAvgFoot">'+parKpiAvgFoot(st)+'</div></article>'
    +'<article class="kpi"><div class="kpi-head"><span>Avis publiés</span><span class="kpi-ico green" aria-hidden="true"><svg class="ic"><use href="#i-chat"></use></svg></span></div><div class="kpi-val" id="kpiCount">'+st.n+'</div><div class="kpi-foot" id="kpiCountFoot">'+parKpiCountFoot(st)+'</div></article>'
    +'<article class="kpi"><div class="kpi-head"><span>Réponses reçues</span><span class="kpi-ico blue" aria-hidden="true"><svg class="ic"><use href="#i-reply"></use></svg></span></div><div class="kpi-val" id="kpiReplies">'+st.replied+'</div><div class="kpi-foot" id="kpiRepliesFoot">'+parKpiRepliesFoot(st)+'</div></article>'
    +'<article class="kpi"><div class="kpi-head"><span>Messages non lus</span><span class="kpi-ico warn" aria-hidden="true"><svg class="ic"><use href="#i-bell"></use></svg></span></div><div class="kpi-val" id="kpiUnread">'+st.unread+'</div><div class="kpi-foot" id="kpiUnreadFoot">'+parKpiUnreadFoot(st)+'</div></article>'
    +'</section>';

  var reviews='<section class="card reviews reveal" aria-labelledby="reviewsTitle"><div class="card-head"><div><h2 id="reviewsTitle">Mes avis</h2><p class="sub">Les avis que vous avez publiés et les réponses des entreprises.</p></div>'
    +'<div class="filters" role="group" aria-label="Filtrer mes avis"><button class="fbtn'+(PARP.filter==="all"?" on":"")+'" type="button" data-filter="all" aria-pressed="'+(PARP.filter==="all"?"true":"false")+'">Tous <span class="n" id="cAll">'+all.length+'</span></button><button class="fbtn'+(PARP.filter==="replied"?" on":"")+'" type="button" data-filter="replied" aria-pressed="'+(PARP.filter==="replied"?"true":"false")+'">Avec réponse <span class="n" id="cReplied">'+replied.length+'</span></button></div></div>'
    +'<div class="rlist" id="reviewList">'+(shown.length?shown.map(parReviewHTML).join(""):parListEmptyHTML(all,replied))+'</div>'
    +parFootHTML(all,replied,shown.length)+'</section>';

  var messages='<section class="card messages reveal" aria-labelledby="messagesTitle"><div class="card-head"><div><h2 id="messagesTitle">Messages</h2><p class="sub">Échanges privés avec les entreprises, au sujet de vos avis.</p></div>'+parMsgChip(st)+'</div><div class="msglist" id="msgList">'+parMsgListHTML(th)+'</div></section>';

  var perks='<section class="card perks reveal" aria-labelledby="perksTitle"><div class="card-head"><div><h2 id="perksTitle">Ce que vous pouvez faire</h2><p class="sub">Avec votre compte particulier, contribuez à la confiance sur Fiable.</p></div></div>'
    +'<div class="tool-list">'
    +'<div class="tool"><span class="tool-ico" aria-hidden="true"><svg class="ic"><use href="#i-star"></use></svg></span><span class="tool-txt"><b>Noter une entreprise et commenter</b><small>Partagez une expérience réelle, utile aux autres.</small></span><span class="chip green">Inclus</span></div>'
    +'<div class="tool"><span class="tool-ico" aria-hidden="true"><svg class="ic"><use href="#i-edit"></use></svg></span><span class="tool-txt"><b>Modifier ou supprimer vos propres avis</b><small>Vous gardez la main sur ce que vous publiez.</small></span><span class="chip green">Inclus</span></div>'
    +'<div class="tool"><span class="tool-ico" aria-hidden="true"><svg class="ic"><use href="#i-flag"></use></svg></span><span class="tool-txt"><b>Signaler un avis ou une entreprise suspecte</b><small>Notre équipe examine chaque signalement.</small></span><span class="chip green">Inclus</span></div>'
    +'<div class="tool"><span class="tool-ico neutral" aria-hidden="true"><svg class="ic"><use href="#i-chart"></use></svg></span><span class="tool-txt"><b>Répondre aux avis et voir des statistiques</b><small>Avec une fiche entreprise inscrite sur Fiable.</small></span><span class="chip gold">Réservé aux entreprises</span></div>'
    +'</div>'
    +'<div class="par-cta"><div><b>Vous gérez aussi une entreprise ?</b><span class="par-cta-txt">Créez votre fiche pour répondre aux avis de vos clients et suivre votre note.</span></div><button class="btn outline sm" type="button" data-act="register"><svg class="ic" aria-hidden="true"><use href="#i-arrow"></use></svg>Inscrire mon entreprise</button></div>'
    +'</section>';

  var dist='<section class="card dist reveal" aria-labelledby="notesTitle"><div class="card-head"><div><h2 class="h-sm" id="notesTitle">Notes que j’ai données</h2><p class="sub" id="notesSub">'+notesSub+'</p></div><div class="score" id="notesScore">'+score+'</div></div><div class="bars" id="bars" role="img" aria-label="'+esc(parBarsLabel(st))+'">'+parBarsHTML(st)+'</div></section>';

  var account='<section class="card account reveal" aria-labelledby="accountTitle"><h2 class="h-sm" id="accountTitle">Mon compte</h2><p class="sub">Vos données vous appartiennent.</p><div class="acct-list">'
    +'<button class="acct" type="button" data-act="password"><span><svg class="ic" aria-hidden="true"><use href="#i-badge"></use></svg>Mot de passe et sécurité</span><svg class="ic chev" aria-hidden="true"><use href="#i-chev"></use></svg></button>'
    +'<button class="acct" type="button" data-act="data"><span><svg class="ic" aria-hidden="true"><use href="#i-download"></use></svg>Télécharger mes données</span><svg class="ic chev" aria-hidden="true"><use href="#i-chev"></use></svg></button>'
    +'<button class="acct danger" type="button" data-act="delete"><span><svg class="ic" aria-hidden="true"><use href="#i-trash"></use></svg>Supprimer mon compte</span><svg class="ic chev" aria-hidden="true"><use href="#i-chev"></use></svg></button>'
    +'</div><p class="acct-note">La suppression du compte est définitive et efface aussi vos avis.</p></section>';

  return '<div class="papp" id="parApp">'+topbar
    +'<div class="wrap">'+hero+kpis
    +'<div class="grid"><div class="col-main">'+reviews+messages+perks+'</div><aside class="col-side" aria-label="Synthèse et compte">'+dist+account+'</aside></div>'
    +'</div></div>';
}

function parPaintPfp(){
  var p=$("pfp");if(!p)return;
  if(ME&&ME.av){p.classList.add("has-img");p.innerHTML="";p.style.backgroundImage='url("'+String(ME.av).replace(/"/g,"%22")+'")'}
  else{p.classList.remove("has-img");p.innerHTML=PAR_PFP_SVG;p.style.backgroundImage=""}
}

function parRender(first){
  if(!ME||ME.t!=="par")return;
  var pg=$("pg"),pc=$("pc");if(!pg||!pc)return;
  var wasPar=pg.classList.contains("par")&&pg.classList.contains("on");
  var top=wasPar?pg.scrollTop:0;
  var sh=$("pubSheet");if(sh)sh.hidden=true;
  pg.classList.remove("ent");
  pg.classList.add("on","par");
  document.body.style.overflow="hidden";
  pc.innerHTML=parDashHTML();
  parPaintPfp();
  pg.scrollTop=(first||!wasPar)?0:top;
  if(first){ACC();setH("espace")}
}
function parCloseApp(){
  var pg=$("pg");if(pg)pg.classList.remove("on","par");
  document.body.style.overflow="";
  if(PAGE==="espace"){location.href="index.html";return}
  setH("");
}
function parGo(hash){
  if(PAGE==="espace"){location.href="index.html#"+hash;return}
  parCloseApp();
  setH(hash);
  var el=$(hash);
  if(el){try{el.scrollIntoView({behavior:"smooth",block:"start"})}catch(_){el.scrollIntoView()}}
}

/* ---------- Actions : suppression d’avis, messages ---------- */
function parDel(t){
  if(!t.dataset.arm){
    t.dataset.arm="1";
    var sp=t.querySelector("span")||t,lbl=sp.textContent;
    sp.textContent="Confirmer la suppression";
    setTimeout(function(){if(t.isConnected&&t.dataset.arm){delete t.dataset.arm;sp.textContent=lbl}},4000);
    return;
  }
  parDeleteReview(t);
}
async function parDeleteReview(t){
  if(PARP.busy)return;
  var p=t.dataset.del.split(":"),cc=D.filter(function(x){return x.id===+p[0]})[0],x=cc&&cc.r[+p[1]];
  if(!x){parRender();return}
  PARP.busy=true;t.disabled=true;
  var r=await sb.from("reviews").delete().eq("id",x[5]);
  PARP.busy=false;
  if(r.error){t.disabled=false;toast("Suppression impossible : "+r.error.message);return}
  await loadData();myspace();toast("Avis supprimé.");
}
function parWatchThread(id){
  var tries=0,iv=setInterval(function(){
    var th=TH.filter(function(z){return z.id===id})[0];
    if(!th||!th.unread||++tries>16){
      clearInterval(iv);
      if(ME&&ME.t==="par"&&$("parApp"))parRender();
    }
  },250);
}

/* ---------- Événements de l’espace particulier ---------- */
function parPcClick(e){
  var t=e.target.closest("button,a");
  if(!t)return;
  var fb=t.closest(".fbtn[data-filter]");
  if(fb){e.preventDefault();PARP.filter=fb.dataset.filter==="replied"?"replied":"all";parUpdateList();return}
  if(t.hasAttribute("data-showall")){e.preventDefault();PARP.filter="all";parUpdateList();return}
  if(t.hasAttribute("data-del")){e.preventDefault();parDel(t);return}
  if(t.dataset.th){parWatchThread(t.dataset.th);return}
  if(t.hasAttribute("data-act")){
    e.preventDefault();
    var act=t.dataset.act;
    if(act==="home"||act==="site"){parCloseApp();return}
    if(act==="logout"){var po=$("po");if(po)po.click();else logout();return}
    if(act==="copy-id"){entCopy(ME.uid||"",t,"Identifiant Fiable copié.");return}
    if(act==="photo"){var inp=$("pfpInput");if(inp)inp.click();return}
    if(act==="company"){var cid=+t.dataset.cid;if(cid)open(cid);return}
    if(act==="directory"){parGo("annuaire");return}
    if(act==="register"){parGo("inscrire");return}
    if(act==="password"){pwdAsk();return}
    if(act==="data"){entExportData(t);return}
    if(act==="delete"){delAsk();return}
  }
}

/* ---------- Branchement production ---------- */
var parPrevClick=$("pc").onclick;
$("pc").onclick=function(e){
  if(ME&&ME.t==="par"&&$("parApp"))return parPcClick(e);
  return parPrevClick?parPrevClick.call(this,e):undefined;
};
var parPrevMyspace=myspace;
myspace=function(f){
  if(ME&&ME.t==="par")return parRender(f);
  var pg=$("pg");if(pg)pg.classList.remove("par");
  return parPrevMyspace.apply(this,arguments);
};
var parPrevLogout=logout;
logout=function(){
  var pg=$("pg");if(pg)pg.classList.remove("par");
  PARP.filter="all";PARP.busy=false;
  return parPrevLogout.apply(this,arguments);
};

sb.auth.getSession().then(async function(r){
  var u=r.data.session&&r.data.session.user;
  if(PAGE==="espace"){
    var loadEl=$("espLoad");
    if(!u){location.replace(loginURL());return}
    await loadMe(u);
    if(ME){if(ME.t==="ent")dash(1);else myspace(1);if(loadEl)loadEl.hidden=true;openHash()}
    else location.replace(loginURL());
    return;
  }
  if(PAGE==="connexion"){
    var hs="";try{hs=String(window.__fiableHash||"")}catch(e){}
    var qm=qs("mode");
    var hRec=/(?:^#|&)type=recovery(?:&|$)/.test(hs);
    var hErr=/(?:^#|&)error(?:_code|_description)?=/.test(hs)||!!qs("error")||!!qs("error_code")||!!qs("error_description");
    var hTok=/(?:^#|&)access_token=/.test(hs);
    cleanAuthURL();
    if(hRec){
      if(u){AU.recEm=u.email||"";AU.rec=true;initAuthPage("recovery");return}
      initAuthPage("recErr");return;
    }
    if(hErr&&!u){initAuthPage("recErr");return}
    if(hTok&&u&&qs("switch")!=="1"){AU.tab="in";AU.step=1;await afterLogin(u);return}
    if(qm==="recovery"&&!u){initAuthPage("recErr");return}
    if(u&&qs("switch")!=="1"){goNext();return}
    initAuthPage();return;
  }
  if(u)await loadMe(u);else await loadData();
  if(location.hash==="#espace"){location.replace("espace.html"+location.search);return}
  openHash();
});
})();
