/* Fiable — noyau partagé (données, helpers, listes, thème, navigation) */
var PAGE=(document.body&&document.body.getAttribute("data-page"))||"home";
function qs(n){try{return new URLSearchParams(location.search).get(n)||""}catch(e){return""}}
function connexionURL(next){var sp;try{sp=new URLSearchParams(location.search)}catch(e){sp=new URLSearchParams()}["switch","tab","type","mode"].forEach(function(k){sp.delete(k)});if(next)sp.set("next",next);return "connexion.html?"+sp.toString()}
function loginURL(){return connexionURL("espace.html")}
function goNext(){
  var sp=new URLSearchParams(location.search),n=sp.get("next")||"";
  ["next","switch","tab","type","mode"].forEach(function(k){sp.delete(k)});
  var hsh="",m=/^([^#]*)(#.*)?$/.exec(n||"");n=m?m[1]:"";hsh=m&&m[2]?m[2]:"";
  if(/^#[A-Za-z0-9_-]+$/.test(n)){hsh=n;n=""}
  var ok=/^(index\.html|espace\.html)$/.test(n);
  var target=ok?n:"espace.html";
  if(!ok)hsh="";
  var rest=sp.toString();
  if(rest)target+="?"+rest;
  location.href=target+hsh;
}
function toLogin(params,prefill){try{if(prefill)sessionStorage.setItem("fiable_auth_prefill",JSON.stringify(prefill))}catch(e){}var extra="";try{var sp=new URLSearchParams(location.search);sp.delete("next");sp.delete("switch");sp.delete("mode");extra=sp.toString()}catch(e){}location.href="connexion.html?"+(params||"")+(extra?(params?"&":"")+extra:"")}

var SECT=["Immobilier","Voyages","Vente en ligne","BTP","Restauration","Électronique","Banque et finance","Assurance","Transport","Santé","Éducation","Hôtellerie","Beauté","Automobile","Télécoms","Services","Autre"];
var D=[
{id:1,n:"Gabon Immo Plus",s:"Immobilier",v:"Libreville",ok:1,r:[["Aïcha",5,"Visite réelle, contrat clair, aucun frais caché."],["Marc",4,"Sérieux, un peu lent à répondre."]]},
{id:2,n:"Express Voyages Estuaire",s:"Voyages",v:"Libreville",ok:1,r:[["Linda",5,"Billet reçu le jour même, agence présente en vrai."]]},
{id:3,n:"Boutique Mbolo Shop",s:"Vente en ligne",v:"Port-Gentil",ok:0,r:[["Jonas",1,"J’ai payé d’avance et plus aucune réponse."],["Estelle",2,"Livraison en retard de trois semaines."],["Paul",4,"Commande reçue, conforme."]]},
{id:4,n:"BâtiPro Ogooué",s:"BTP",v:"Franceville",ok:1,r:[["Serge",4,"Chantier terminé dans les délais."]]},
{id:5,n:"Resto Le Baobab",s:"Restauration",v:"Libreville",ok:0,r:[["Nadège",5,"Accueil excellent et plats frais."]]},
{id:6,n:"Mobile Zone 241",s:"Électronique",v:"Libreville",ok:0,r:[]}
];
var cur="Tous",nid=7;
var UD={"FIA-U-481203":"mars 2026","FIA-U-705194":"juin 2026"};
function mkid(p){return "FIA-"+p+"-"+String(Math.floor(100000+Math.random()*899999))}
function pid(c){return c.pid||(c.pid=mkid("E"))}
D.forEach(function(c,i){c.pid="FIA-E-"+(248100+i*371)});
function $(i){return document.getElementById(i)}
function acct(){return '<div style="margin-top:32px;padding-top:16px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;gap:8px"><button class="o" id="dl" style="font-size:13px;padding:7px 14px">Télécharger mes données</button><button class="o" id="dd" style="font-size:13px;padding:7px 14px">Supprimer mon compte</button></div>'}
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,NEWN=0,TH=[];
function cu(root){if(RM)return;root.querySelectorAll("[data-cu]").forEach(function(e){var to=parseFloat(e.dataset.cu),t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/700);e.textContent=(to*(1-Math.pow(1-k,3))).toFixed(1);if(k<1)requestAnimationFrame(f)})(t0)})}
function newCount(){var u=TH.reduce(function(a,t){return a+(+t.unread||0)},0);return newRev()+u}
function newRev(){if(!ME||ME.t!=="ent")return 0;var c=D.filter(function(x){return x.id===ME.cid})[0];if(!c)return 0;var s;try{s=localStorage.getItem("fiable_seen_"+ME.aid)}catch(e){}var b=new Date(s||c.cr||0);return c.r.filter(function(x){return x[6]&&new Date(x[6])>b}).length}
function seen(){try{localStorage.setItem("fiable_seen_"+ME.aid,new Date().toISOString())}catch(e){}}
function vbox(c){var h='<h3 style="margin:26px 0 8px">Badges de confiance</h3>';
if(c.vs==="approved")return h+'<p style="margin:0">'+badge(c)+' <span class="m">RCCM/NIF contrôlé par notre équipe'+(c.rc?' : '+esc(c.rc):'')+'.</span></p>';
h+='<div class="vbx"><b>Badge « Certifié » <span class="m">· avec RCCM ou NIF</span></b><p class="m" style="margin:4px 0 8px">Gratuit. Fournissez votre numéro RCCM ou NIF : notre équipe contrôle le numéro et l’existence de l’entreprise.</p>';
if(c.vs==="pending")h+='<p class="m" style="margin:0">Demande en cours : nous contrôlons votre RCCM ou NIF.</p>';
else h+='<form id="rqf" class="sr"><input id="rqn" placeholder="Numéro RCCM ou NIF" required minlength="5" maxlength="40" aria-label="Numéro RCCM ou NIF"><button>Demander</button></form>'+(c.vs==="rejected"?'<p class="m" style="color:var(--bad);margin:8px 0 0">Votre dernière demande de badge « Certifié » a été refusée. Vérifiez le numéro et réessayez.</p>':'');
h+='</div>';
if(c.is==="confirmed")h+='<div class="vbx"><b>Badge « Vérifié »</b><p style="margin:6px 0 0">'+badge(c)+' <span class="m">Pages Facebook/TikTok contrôlées : 10 000 abonnés ou plus.</span></p><p class="m" style="margin:6px 0 0">Le badge « Certifié » reste prioritaire si vous obtenez un RCCM ou NIF.</p></div>';
else{h+='<div class="vbx"><b>Badge « Vérifié » <span class="m">· sans RCCM ni NIF</span></b><p class="m" style="margin:4px 0 8px">Réservé aux entreprises sans RCCM ni NIF qui totalisent au moins 10 000 abonnés sur leurs pages Facebook et/ou TikTok. Vous fournissez les liens : notre équipe contrôle les pages et les abonnés, puis décide d’attribuer ou non le badge.</p>'+(c.is==="pending"||c.is==="rejected"?'<div id="idp" class="m"></div>':'<button class="o" data-idn style="font-size:14px">Demander le badge « Vérifié »</button>')+'</div>'}
return h}
function su(u){return/^(https:\/\/[^\s"'()<>\\]+|cover-[a-z]+\.webp)$/.test(u||"")?u:""}
var COV=["btp","restauration","automobile","sante"];
function dcv(x){var k=String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");return COV.indexOf(k)>=0?"cover-"+k+".webp":""}
function av(u,n,s){u=su(u);var z="width:"+s+"px;height:"+s+"px";return u?'<img class="av" src="'+u+'" alt="" loading="lazy" style="'+z+'">':'<span class="av" aria-hidden="true" style="'+z+';font-size:'+Math.round(s*.45)+'px">'+esc((n||"?").trim().charAt(0).toUpperCase())+'</span>'}
function bg(u){u=su(u);return u?' style="background-image:url(\''+u+'\')"':''}
function pedit(c){return '<div class="pe" style="margin-top:16px"><div class="cvr"'+bg(c.cv||dcv(c.s))+'>'+(!c.cv&&dcv(c.s)?'<span class="ill">Image d’illustration</span>':'')+'</div><div class="apr">'+av(c.av,c.n,72)+'</div><div class="ba" style="margin-top:10px"><label class="up">Logo<input type="file" accept="image/png" data-up="avatar"></label>'+(c.av?'<button class="o" data-rm="avatar" style="font-size:13px;padding:6px 12px">Supprimer le logo</button>':'')+'<label class="up">Photo de couverture<input type="file" accept="image/jpeg,image/png,image/webp" data-up="cover"></label>'+(c.cv?'<button class="o" data-rm="cover" style="font-size:13px;padding:6px 12px">Supprimer la couverture</button>':'')+'</div><p class="m" style="margin:8px 0 0;font-size:13px">Logo : PNG carré, 400 × 400 px. Couverture : 1200 × 400 px (3 pour 1). 10 Mo maximum.</p>'+(c.ds?'':'<p class="m" style="color:var(--bad);margin:12px 0 0"><b>Fiche incomplète :</b> décrivez clairement votre service pour rassurer vos clients.</p>')+'<form id="pf"><label for="pds">Décrivez clairement votre service</label><textarea id="pds" rows="4" required minlength="30" maxlength="600" placeholder="Ex. : Restaurant gabonais. Plats du jour, livraison à domicile et traiteur pour événements.">'+esc(c.ds||"")+'</textarea><button>Enregistrer la description</button></form></div>'}
function uedit(){return '<div class="pe" style="margin-top:16px;display:flex;align-items:center;gap:14px">'+av(ME.av,"Moi",72)+'<div><div class="ba"><label class="up">'+(ME.av?'Changer ma photo':'Ajouter une photo')+'<input type="file" accept="image/jpeg,image/png,image/webp" data-up="avatar"></label>'+(ME.av?'<button class="o" data-rm="avatar" style="font-size:13px;padding:6px 12px">Supprimer</button>':'')+'</div><div class="m" style="margin-top:6px;font-size:13px">Photo carrée, 400 × 400 px, JPG, PNG ou WebP, 10 Mo maximum. Visible uniquement dans votre espace.</div></div></div>'}
function inbox(){var L=TH.filter(function(t){return t.role==="reviewer"});if(!L.length)return'';return'<h3 style="margin:26px 0 8px">Messages</h3>'+L.map(function(t){var m=t.messages[t.messages.length-1];return'<button class="row" data-th="'+esc(t.id)+'" style="grid-template-columns:1fr auto"><div><b>'+esc(t.company_name)+'</b><span class="m ds">'+esc(m?m.body:"")+'</span></div>'+(t.unread?'<span class="np">'+t.unread+'</span>':'')+'</button>'}).join("")}
function setH(h){try{history.replaceState(null,"",h?"#"+h:location.pathname+location.search)}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function avg(c){if(c.nb!=null)return c.nb?c.rs/c.nb:0;return c.r.length?c.r.reduce(function(a,x){return a+x[1]},0)/c.r.length:0}
function stars(n){var k=Math.round(n*2)/2,f=Math.floor(k);return "★★★★★".slice(0,f)+(k>f?'<i class="hs">☆<i>★</i></i>':"")+"☆☆☆☆☆".slice(0,5-Math.ceil(k))}
function toast(m){var t=$("t");t.textContent=m;t.style.display="block";clearTimeout(toast.h);toast.h=setTimeout(function(){t.style.display="none"},2600)}
function badge(c){var ck='<svg class="ckm" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';return c.vs==="approved"?'<span class="vb vc">'+ck+'Certifié</span>':(c.is==="confirmed"?'<span class="vb vv">'+ck+'Vérifié</span>':'<span class="vb nv">Non vérifié</span>')}
var PG=10,CHS,LIST=[],TOTAL=0,SECTS=[];
function usedSect(){return SECTS}
function chips(){var u=usedSect(),el=$("chips");if(!el)return;var x=el.scrollLeft;if(cur!=="Tous"&&u.indexOf(cur)<0)cur="Tous";CHS=u.join("|");el.innerHTML=["Tous"].concat(u).map(function(s){return '<button class="chip" aria-pressed="'+(s===cur)+'" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("");el.scrollLeft=x}
function rank(c){return(c.r.reduce(function(a,x){return a+x[1]},0)+10.5)/(c.r.length+3)}
function list(){
var lEl=$("list");if(!lEl)return;
if(usedSect().join("|")!==CHS)chips();
var a=LIST;
lEl.innerHTML=a.length?a.map(function(c){var m=avg(c);return '<button class="row" data-id="'+c.id+'"><div class="sc">'+(m?m.toFixed(1):"–")+'<small>'+(c.nb!=null?c.nb:c.r.length)+' avis</small></div><div><b style="display:flex;align-items:center;gap:8px">'+av(c.av,c.n,26)+'<span class="rnw"><span class="rnm">'+esc(c.n)+'</span>'+badge(c)+'</span></b><span class="m">'+esc(c.s)+' – '+esc(c.v)+'</span>'+(c.ds?'<div class="m ds">'+esc(c.ds)+'</div>':'')+'<div class="st">'+(m?stars(m):"")+'</div></div></button>'}).join("")+(TOTAL>a.length?'<button class="o" id="more" style="width:100%;margin-top:16px">Voir plus ('+(TOTAL-a.length)+')</button>':""):'<div class="fres"><p class="m">Aucune entreprise trouvée. Inscrivez-la ci-dessous pour recevoir ses premiers avis.</p></div>'}
function open(id){
var c=D.filter(function(x){return x.id===id})[0],m=avg(c);
$("sh").innerHTML='<div style="position:relative"><div class="cvr"'+bg(c.cv||dcv(c.s))+'>'+(!c.cv&&dcv(c.s)?'<span class="ill">Image d’illustration</span>':'')+'</div><button class="o ibtn" id="x" aria-label="Fermer" title="Fermer" style="position:absolute;top:8px;right:8px;background:var(--bg)"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="apr">'+av(c.av,c.n,72)+'</div><h2 style="margin-top:8px">'+esc(c.n)+'</h2><p class="m">'+esc(c.s)+' – '+esc(c.v)+' '+badge(c)+'</p><p><span class="st">'+(m?stars(m):"")+'</span> <b>'+(m?'<span data-cu="'+m.toFixed(1)+'">'+m.toFixed(1)+'</span> sur 5':"Pas encore d’avis")+'</b></p>'
+'<p class="m" style="margin:-6px 0 8px">Identifiant Fiable : <b>'+pid(c)+'</b></p><button class="rb" id="cp" style="margin:-4px 0 10px">Copier le lien de cette fiche</button>'+(c.vs==="approved"?(c.rc?'<p class="m">Badge « Certifié » : RCCM / NIF contrôlé : <b>'+esc(c.rc)+'</b>. Comparez-le aux documents de l’entreprise.</p>':'<p class="m">Badge « Certifié » : entreprise contrôlée par Fiable.</p>'):c.is==="confirmed"?'<p class="m">Badge « Vérifié » : activité réelle confirmée par Fiable, sans RCCM ni NIF, grâce à ses pages Facebook/TikTok totalisant au moins 10 000 abonnés.</p>':'<p class="m">Aucun badge : cette entreprise n’a pas encore fait contrôler son RCCM/NIF ni ses pages. Prudence avant tout paiement d’avance.</p>')+(c.ds?'<h3 style="margin:16px 0 6px">Ce que fait l’entreprise</h3><p style="margin:0 0 10px;white-space:pre-line">'+esc(c.ds)+'</p>':'<p class="m">Cette entreprise n’a pas encore décrit son service.</p>')+'<div id="pubTop"></div>'
+c.r.map(function(x,i){return '<div class="rv"><b>'+esc(x[0])+'</b> <span class="st">'+stars(x[1])+'</span><br>'+esc(x[2])+(x[3]&&x[8]!=="public"?'<div class="m" style="margin-top:6px;padding-left:10px;border-left:3px solid var(--g)"><b>Réponse de l’entreprise :</b> '+esc(x[3])+'</div>':'')+(x[5]?'<button class="rb" data-rp="'+i+'">'+(ME&&x[4]===ME.uid?'Une entreprise me met la pression':'Signaler cet avis')+'</button>':'')+'</div>'}).join("")
+'<h3 style="margin:22px 0 10px">Donner votre avis</h3><form id="rf" data-id="'+id+'"><div><label for="a1">Votre prénom</label><input id="a1" required></div><div><label id="a3l">Note</label><input type="hidden" id="a3" value="5"><div class="stp" role="radiogroup" aria-labelledby="a3l">'+[1,2,3,4,5].map(function(v){return '<button type="button" role="radio" class="sb on" data-v="'+v+'" aria-checked="'+(v===5)+'" aria-label="'+v+' sur 5">★</button>'}).join("")+' <span class="m" id="stl">5 – Excellent</span></div></div><div><label for="a4">Votre expérience</label><textarea id="a4" rows="3" required minlength="10"></textarea></div><p class="m" style="margin:0">Connexion obligatoire : votre avis est lié à votre compte vérifié, seul votre prénom s’affiche. En publiant, vous acceptez la <a href="docs.html#charte" target="_blank" rel="noopener">charte des avis</a>.</p><button>Publier mon avis</button></form><p style="margin:14px 0 0"><button class="rb" id="imp">Cette fiche usurpe votre entreprise ? Signalez-le</button></p>';
$("mo").classList.add("on");
try{history.replaceState(null,"","#fiche-"+pid(c))}catch(_){}cu($("sh"));
$("x").onclick=function(){$("mo").classList.remove("on");setH($("pg").classList.contains("on")?"espace":"")}}
var listEl=$("list");if(listEl)listEl.onclick=function(e){var b=e.target.closest(".row");if(b)open(+b.dataset.id)};
if($("chips"))$("chips").onclick=function(e){var b=e.target.closest(".chip");if(b){cur=b.dataset.s;PG=10;chips();list()}};
if($("q"))$("q").oninput=function(){PG=10;list()};
if($("mo")&&PAGE!=="connexion")$("mo").onclick=function(e){if(e.target===$("mo"))$("mo").classList.remove("on")};
if($("sh"))$("sh").onsubmit=function(e){e.preventDefault();var f=e.target,c=D.filter(function(x){return x.id===+f.dataset.id})[0];
if(!ME){AU.step=1;AU.tab="in";AU.type="par";auth();toast("Connectez-vous pour publier un avis.");return}if(ME.t==="ent"&&ME.cid===c.id){toast("Vous ne pouvez pas noter votre propre entreprise.");return}c.r.push([$("a1").value.trim(),+$("a3").value,$("a4").value.trim(),"",ME.uid]);list();open(c.id);toast("Avis publié. Merci !")};
if($("reg"))$("reg").onsubmit=function(e){e.preventDefault();var rr=$("rr").value.trim();
D.unshift({id:nid++,n:$("rn").value.trim(),s:$("rs").value,v:$("rc").value.trim(),ok:0,r:[]});
e.target.reset();cur="Tous";chips();list();toast("Entreprise inscrite.");location.hash="annuaire"};
document.querySelectorAll("[data-pay]").forEach(function(b){b.onclick=function(){if(b.dataset.pay==="Gratuit"){if(ME){location.href="espace.html";return}if($("inscrire")){goInscrire();toast("C’est gratuit : inscrivez votre entreprise ci-dessous.")}else toast("Offre "+b.dataset.pay+" : le paiement Mobile Money sera branché ici.")}}});
var INFO={Pro:{p:"20 000 FCFA par mois",s:"Pour une entreprise avec un seul lieu : un restaurant, une agence, une boutique.",l:[["Répondre à tous les avis","Sans limite. Vous pouvez remercier ou vous expliquer en public, mais jamais supprimer un avis."],["Être prévenu tout de suite (bientôt)","Une alerte à chaque nouvel avis, pour réagir vite."],["Demander des avis à vos clients (bientôt)","Envoyez un lien par SMS ou affichez un QR code dans votre boutique."],["Suivre votre note (bientôt)","Voir si elle monte ou baisse, et afficher votre note sur votre propre site."]]},Business:{p:"60 000 FCFA par mois",s:"Pour une entreprise avec plusieurs agences ou une équipe. Tout ce qui est dans Pro est inclus.",l:[["Messages privés aux auteurs d’avis","Réglez un litige discrètement : seul l’auteur de l’avis voit votre message. Il peut répondre, bloquer l’entreprise ou signaler la conversation."],["Plusieurs agences (bientôt)","Chaque agence a sa propre note. Le dirigeant voit tout au même endroit."],["Plusieurs personnes sur le compte (bientôt)","Chacun se connecte avec son accès : le directeur voit tout, un responsable répond seulement aux avis de son agence."],["Comparer avec la concurrence (bientôt)","Voir la note des entreprises du même secteur et comment elle évolue."],["Un certificat de fiabilité (bientôt)","Un document PDF à montrer à un client, un partenaire ou une banque."],["Relier Fiable à vos outils (bientôt)","Pour les équipes techniques : vos avis peuvent alimenter vos logiciels (on parle d’API)."],["Un interlocuteur dédié","Une personne chez Fiable pour vous accompagner."]]}};
function more(k){var i=INFO[k];
$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>Offre '+k+'</h2><button class="o ibtn" id="x2" aria-label="Fermer" title="Fermer"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><p class="m">'+i.s+'</p><p><b>'+i.p+'</b></p>'+i.l.map(function(x){return '<div class="rv"><b>'+x[0]+'</b><br>'+x[1]+'</div>'}).join("")+'<p class="m">Aucune offre ne permet d’acheter une note ni de supprimer un avis.</p><button id="ch">Choisir '+k+'</button>';
$("mo").classList.add("on");
$("x2").onclick=function(){$("mo").classList.remove("on")};
$("ch").onclick=function(){$("mo").classList.remove("on");toast("Offre "+k+" : le paiement Mobile Money sera branché ici.")}}
document.querySelectorAll("[data-more]").forEach(function(b){b.onclick=function(){more(b.dataset.more)}});
if($("rs"))$("rs").innerHTML=SECT.map(function(s){return "<option>"+s+"</option>"}).join("");
var TH=["system","light","dark"],TL={system:"Système",light:"Clair",dark:"Sombre"},tm="system";
function effTh(){var a=document.documentElement.getAttribute("data-theme");if(a==="light"||a==="dark")return a;try{return window.matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"}catch(e){return "light"}}
function thPaint(m){var r=document.documentElement;if(m==="system")r.removeAttribute("data-theme");else r.setAttribute("data-theme",m);var e=effTh(),d=e==="dark",al=d?"Passer au thème clair":"Passer au thème sombre",ti=d?"Thème clair":"Thème sombre";document.querySelectorAll(".thb").forEach(function(b){b.setAttribute("aria-pressed",d?"true":"false");b.setAttribute("aria-label",al);b.setAttribute("title",ti)})}
function applyTh(m){thPaint(m)}
function applyThFade(m){var r=document.documentElement;var t=m;if(m==="system"){try{t=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"}catch(e){t="light"}}var ms=1500,dur=ms+"ms";r.style.setProperty("--vt-dur",dur);function clearDur(){r.style.removeProperty("--vt-dur");r.style.removeProperty("--vt-bg");r.removeAttribute("data-vt-dir")}if(document.startViewTransition){try{var db="";try{var pa=r.getAttribute("data-theme");r.setAttribute("data-theme","dark");db=getComputedStyle(r).getPropertyValue("--bg").trim();if(pa===null)r.removeAttribute("data-theme");else r.setAttribute("data-theme",pa)}catch(e){}if(db)r.style.setProperty("--vt-bg",db);if(r._thvt&&r._thvt.skipTransition)try{r._thvt.skipTransition()}catch(e){}r.setAttribute("data-vt-dir",t);var vt=document.startViewTransition(function(){thPaint(m)});r._thvt=vt;if(vt.ready&&vt.ready.catch)vt.ready.catch(function(){});if(vt.updateCallbackDone&&vt.updateCallbackDone.catch)vt.updateCallbackDone.catch(function(){});var done=function(){if(r._thvt===vt){r._thvt=null;clearDur()}};if(vt.finished&&vt.finished.then)vt.finished.then(done,done);return}catch(e){r.style.removeProperty("--vt-bg");r.removeAttribute("data-vt-dir")}}thPaint(m);r.classList.add("th-fade");clearTimeout(window.__thFadeT);window.__thFadeT=setTimeout(function(){r.classList.remove("th-fade");clearDur()},ms+120)}
try{tm=localStorage.getItem("fiable-theme")||"system"}catch(e){}
applyTh(tm);
document.querySelectorAll(".thb").forEach(function(b){b.onclick=function(){var n=effTh()==="dark"?"light":"dark";tm=n;try{localStorage.setItem("fiable-theme",n)}catch(e){}applyThFade(n)}});
try{var mqTh=window.matchMedia&&matchMedia("(prefers-color-scheme:dark)");if(mqTh&&mqTh.addEventListener)mqTh.addEventListener("change",function(){if(tm==="system")applyThFade("system")})}catch(e){}
var dr=$("dr"),dv=$("dv");
function dopen(o){if(!dr)return;dr.classList.toggle("on",o);if(dv)dv.classList.toggle("on",o);var mbEl=$("mb");if(mbEl)mbEl.setAttribute("aria-expanded",o?"true":"false");document.body.style.overflow=o?"hidden":"";var f=o?$("dx"):$("mb");if(f)f.focus()}
if($("mb"))$("mb").onclick=function(){dopen(true)};
if($("dx"))$("dx").onclick=function(){dopen(false)};
if(dv)dv.onclick=function(){dopen(false)};
if(dr)dr.querySelectorAll(".dn a").forEach(function(a){a.addEventListener("click",function(){dopen(false)})});
document.addEventListener("keydown",function(e){
  var on=!!(dr&&dr.classList.contains("on"));
  if(e.key==="Escape"){if(on)dopen(false);if(PAGE!=="connexion"&&$("mo"))$("mo").classList.remove("on");return}
  if(e.key!=="Tab"||!on)return;
  var f=Array.prototype.slice.call(dr.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(function(el){return el.getClientRects().length>0});
  if(!f.length){e.preventDefault();return}
  var first=f[0],last=f[f.length-1],a=document.activeElement;
  if(e.shiftKey){if(a===first||!dr.contains(a)){e.preventDefault();last.focus()}}
  else if(a===last||!dr.contains(a)){e.preventDefault();first.focus()}
});
var ME=null,AU={tab:"in",type:"ent",ch:"mail",step:1,n:"",p:"",s:SECT[0],v:"",cid:0};
function mc(){return D.filter(function(x){return x.id===ME.cid})[0]}
function ACC(){var c=document.querySelector(".cta"),n=document.querySelector('.dn a[href="#inscrire"]'),z=$("inscrire");var k=newCount(),pl=k?' <span class="np" aria-label="'+k+' nouveautés">'+k+'</span>':'';var accEl=$("acc");if(accEl)accEl.innerHTML=ME?"Mon espace"+pl:"Se connecter";var hl=document.querySelector(".hlogin");if(hl){hl.style.display=ME?"none":"";if(!ME)hl.setAttribute("href","connexion.html")}if(c){c.innerHTML=ME?"Mon espace"+pl:"Inscrire mon entreprise";c.setAttribute("href",ME?"espace.html":"#inscrire")}if(n)n.style.display=ME?"none":"";if(z)z.style.display=ME?"none":""}
function myspace(first){var mine=[];D.forEach(function(c){c.r.forEach(function(x,i){if(x[4]===ME.uid)mine.push([c,i,x])})});
var h='<h1 style="font-size:clamp(26px,6vw,36px);margin:22px 0 8px">Mon espace</h1><p class="m" style="margin:0">Compte particulier vérifié par e-mail ou WhatsApp.</p>'+uedit()+inbox()+'<div class="idc"><span class="m">Mon identifiant Fiable</span><b>'+ME.uid+'</b><span class="m">Il prouve que votre compte existe. Il ne montre ni votre nom ni vos coordonnées.</span></div><h3 style="margin:26px 0 4px">Mes avis ('+mine.length+')</h3>'+(mine.length?mine.map(function(t){var c=t[0],x=t[2];return '<div class="rv"><b>'+esc(c.n)+'</b> <span class="st">'+stars(x[1])+'</span><br>'+esc(x[2])+(x[3]?(x[8]==="public"?'<div class="m" style="margin-top:6px;padding-left:10px;border-left:3px solid var(--y)"><b>Réponse publique de l’entreprise :</b> '+esc(x[3])+'</div>':'<div class="m" style="margin-top:6px;padding-left:10px;border-left:3px solid var(--g)"><b>Réponse de l’entreprise :</b> '+esc(x[3])+'</div>'):'')+'<div style="margin-top:8px"><button class="o" data-del="'+c.id+':'+t[1]+'" style="padding:5px 12px;font-size:13px">Supprimer mon avis</button></div></div>'}).join(""):'<p class="m">Vous n’avez pas encore publié d’avis. Trouvez une entreprise dans l’annuaire et partagez votre expérience.</p>')+'<h3 style="margin:26px 0 4px">Ce que vous pouvez faire</h3>'+[["Noter une entreprise et commenter",1],["Modifier ou supprimer vos propres avis",1],["Signaler un avis ou une entreprise suspecte",1],["Répondre aux avis et voir des statistiques",0]].map(function(t){return '<div class="lk"><span>'+t[0]+'</span>'+(t[1]?'<span class="tg" style="background:var(--g);color:var(--gt)">Oui</span>':'<span class="tg">Réservé aux entreprises</span>')+'</div>'}).join("");
$("pc").innerHTML=h+acct();$("pg").classList.add("on");document.body.style.overflow="hidden";if(first)$("pg").scrollTop=0}
if($("vf"))$("vf").onsubmit=function(e){e.preventDefault();var v=$("vi").value.trim().toUpperCase(),o="",c=D.filter(function(x){return pid(x)===v})[0];
if(c)o='<b>Identifiant valide : entreprise</b><br>'+esc(c.n)+' – '+esc(c.v)+' '+badge(c)+'<br><span class="m">Cet identifiant correspond bien à une entreprise inscrite sur Fiable.</span>';
else if(UD[v]||(ME&&ME.uid===v))o='<b>Identifiant valide : membre</b><br><span class="m">Compte particulier vérifié par e-mail ou WhatsApp, membre depuis '+(UD[v]||"aujourd’hui")+'. Aucune information personnelle n’est affichée.</span>';
else o='<b style="color:var(--bad)">Identifiant introuvable</b><br><span class="m">Aucun compte Fiable ne porte ce numéro. Prudence : ce n’est peut-être ni une entreprise ni un membre de Fiable.</span>';
$("vr").innerHTML='<div class="rv" style="border:1px solid var(--line);border-radius:14px;padding:14px">'+o+'</div>'};
function cp(t){try{navigator.clipboard.writeText(t).then(function(){toast("Copié.")},function(){toast("Copie impossible ici : sélectionnez le lien.")})}catch(e){toast("Copie impossible ici : sélectionnez le lien.")}}
function logout(){ME=null;if(PAGE==="home")setH("");var pg=$("pg");if(pg)pg.classList.remove("on");var mo=$("mo");if(mo)mo.classList.remove("on");document.body.style.overflow="";ACC();toast("Vous êtes déconnecté.")}
function auth(){var s=AU,up=s.tab==="up",en=s.type==="ent";
$("sh").innerHTML='<div style="display:flex;justify-content:space-between;gap:10px"><h2>'+(up?"Créer un compte":"Se connecter")+'</h2><button class="o ibtn" id="x4" aria-label="Fermer" title="Fermer"><svg class="bico" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="seg" style="margin:14px 0">'+[["in","Connexion"],["up","Créer un compte"]].map(function(t){return '<button class="o" data-tab="'+t[0]+'" aria-pressed="'+(s.tab===t[0])+'">'+t[1]+'</button>'}).join("")+'</div><div class="seg" style="margin-bottom:14px">'+[["par","Particulier"],["ent","Entreprise"]].map(function(t){return '<button class="o" data-ty="'+t[0]+'" aria-pressed="'+(s.type===t[0])+'">'+t[1]+'</button>'}).join("")+'</div><form id="af">'+(s.step===1?(up&&en?'<div><label for="au1">Nom de l’entreprise</label><input id="au1" required value="'+esc(s.n)+'"></div><div><label for="au4">Secteur</label><select id="au4">'+SECT.map(function(x){return '<option'+(x===s.s?' selected':'')+'>'+x+'</option>'}).join("")+'</select></div><div><label for="au5">Ville</label><input id="au5" required value="'+esc(s.v)+'"></div>':'')+'<div class="seg" style="margin-bottom:12px">'+[["mail","Par e-mail"],["wa","Par WhatsApp"]].map(function(t){return '<button type="button" class="o" data-ch="'+t[0]+'" aria-pressed="'+(s.ch===t[0])+'">'+t[1]+'</button>'}).join("")+'</div><div>'+(s.ch==="wa"?'<label for="au2">Votre numéro WhatsApp</label><input id="au2" type="tel" required placeholder="+241 …" value="'+esc(s.p)+'">':'<label for="au2">Votre adresse e-mail</label><input id="au2" type="email" required placeholder="nom@exemple.com" value="'+esc(s.p)+'">')+'</div><button>Recevoir mon code</button>':'<p class="m" style="margin:0">Un code a été envoyé '+(s.ch==="wa"?"sur WhatsApp au ":"par e-mail à ")+esc(s.p)+' (simulé : tapez n’importe quel code).</p><div><label for="au3">Code reçu par SMS</label><input id="au3" inputmode="numeric" maxlength="6" minlength="4" required></div><button>'+(up?"Créer mon compte":"Me connecter")+'</button>')+'</form>';
$("mo").classList.add("on");
$("x4").onclick=function(){$("mo").classList.remove("on")};
$("sh").querySelectorAll("[data-tab]").forEach(function(b){b.onclick=function(){AU.tab=b.dataset.tab;AU.step=1;auth()}});
$("sh").querySelectorAll("[data-ty]").forEach(function(b){b.onclick=function(){AU.type=b.dataset.ty;AU.step=1;auth()}});
$("sh").querySelectorAll("[data-ch]").forEach(function(b){b.onclick=function(){if($("au1")){AU.n=$("au1").value;AU.s=$("au4").value;AU.v=$("au5").value}AU.ch=b.dataset.ch;AU.p="";auth()}});
$("af").onsubmit=function(e){e.preventDefault();e.stopPropagation();
if(AU.step===1){AU.p=$("au2").value.trim();if(up&&en){AU.n=$("au1").value.trim();AU.s=$("au4").value;AU.v=$("au5").value.trim()}AU.step=2;auth();return}
login()}}
function login(){var s=AU,cid=s.cid||1;
if(s.tab==="up"&&s.type==="ent"){var c={id:nid++,n:s.n,s:s.s,v:s.v,ok:0,r:[]};D.unshift(c);s.cid=c.id;cid=c.id;list()}
ME={t:s.type,cid:cid,uid:s.uid||(s.uid=mkid("U"))};s.step=1;$("mo").classList.remove("on");ACC();
if(ME.t==="ent")dash(1);else myspace(1)}
function dash(first){var c=mc(),pro=(c.pl||"Gratuit")!=="Gratuit",m=avg(c),n=c.r.length,un=c.r.filter(function(x){return!x[3]}).length,left=Math.max(0,3-(c.rp||0));
var h='<h1 style="font-size:clamp(26px,6vw,36px);margin:22px 0 8px">'+esc(c.n)+'</h1><p class="m" style="margin:0">'+esc(c.s)+' – '+esc(c.v)+' '+badge(c)+' <span class="tg">'+(pro?"Offre Pro":"Offre Gratuit")+'</span></p>';
h+=pedit(c);h+='<div class="idc"><span class="m">Identifiant Fiable de l’entreprise</span><b>'+pid(c)+'</b><span class="m">Affichez-le sur votre site et vos documents : vos clients peuvent le vérifier sur Fiable.</span><button class="o" data-cp="'+pid(c)+'" style="padding:5px 12px;font-size:13px;justify-self:start">Copier</button></div>';
h+='<div class="kp"><div><b>'+(m?m.toFixed(1):"–")+'</b><span>Note moyenne</span></div><div><b>'+n+'</b><span>Avis reçus</span></div><div><b>'+un+'</b><span>Sans réponse</span></div></div><h3 style="margin:0 0 8px">Répartition des notes</h3>'+[5,4,3,2,1].map(function(k){var t=c.r.filter(function(x){return x[1]===k}).length;return '<div class="bar"><span>'+k+' ★</span><i><s style="width:'+(n?Math.round(t*100/n):0)+'%"></s></i><span>'+t+'</span></div>'}).join("");
h+='<h3 style="margin:26px 0 4px">Avis des clients</h3><p class="m" style="margin:0 0 6px">'+(pro?"Réponses illimitées.":"Offre Gratuit : il vous reste "+left+" réponse"+(left>1?"s":"")+" ce mois-ci.")+'</p>';
h+=n?c.r.map(function(x,i){return '<div class="rv"><b>'+esc(x[0])+'</b> <span class="st">'+stars(x[1])+'</span><br>'+esc(x[2])+(x[3]?'<div class="m" style="margin-top:6px;padding-left:10px;border-left:3px solid var(--g)"><b>Votre réponse :</b> '+esc(x[3])+'</div>':(pro||left>0?'<form class="rp" data-i="'+i+'"><textarea rows="2" placeholder="Répondre publiquement…" required minlength="3" aria-label="Votre réponse"></textarea><button style="justify-self:start;padding:6px 14px;font-size:13px">Publier la réponse</button></form>':'<div class="m" style="margin-top:6px">Limite atteinte ce mois-ci. Passez à Pro pour répondre sans limite.</div>'))+(x[5]?'<button class="rb" data-rp="'+i+'">Signaler cet avis</button>':'')+(x[5]?(c.pl==="Business"?'<button class="o" data-pm="'+i+'" style="font-size:13px;padding:5px 12px;margin-top:8px">Écrire en privé</button>':'<button class="rb" data-pml>Écrire en privé · offre Business</button>'):'')+'</div>'}).join(""):'<p class="m">Aucun avis pour l’instant. Invitez vos premiers clients à en laisser un.</p>';
var T=[["Alertes WhatsApp à chaque avis","Pro",pro],["Invitations d’avis envoyées à vos clients","Pro",pro],["Statistiques détaillées","Pro",pro]];
h+=vbox(c);h+='<h3 style="margin:26px 0 4px">Vos outils</h3>'+T.map(function(t){return '<div class="lk"><span>'+t[0]+'</span>'+(t[2]?'<span class="tg" style="background:var(--g);color:var(--gt)">Actif</span>':(t[1]==="Pro"?'<span class="tg">Pro</span>':'<button class="o" data-ver style="padding:5px 12px;font-size:13px">Demander</button>'))+'</div>'}).join("");
if(pro){var lk="/avis/"+c.n.toLowerCase().replace(/[^a-z0-9]+/g,"-");h+='<div class="lk"><span class="m">Lien d’invitation : '+esc(lk)+'</span><button class="o" data-cp="'+esc(lk)+'" style="padding:5px 12px;font-size:13px">Copier</button></div>'}
h+='<div style="margin-top:22px;display:flex;gap:8px;flex-wrap:wrap">'+(pro?'':'<button data-up>Passer à Pro</button>')+'<button class="o" data-demo>'+(pro?"Revenir à l’offre Gratuit (démo)":"Essayer Pro en démo")+'</button></div>';
$("pc").innerHTML=h+acct();$("pg").classList.add("on");document.body.style.overflow="hidden";if(first)$("pg").scrollTop=0}
$("pc").onclick=function(e){var t=e.target.closest("button");if(!t||!ME)return;var c=mc();
if(t.hasAttribute("data-up"))more("Pro");
else if(t.hasAttribute("data-demo")){c.pl=c.pl==="Pro"?"Gratuit":"Pro";dash()}
else if(t.hasAttribute("data-ver"))toast("Cette option est disponible avec l’offre Pro.");
else if(t.hasAttribute("data-del")){var p=t.dataset.del.split(":"),cc=D.filter(function(x){return x.id===+p[0]})[0];cc.r.splice(+p[1],1);myspace();list();toast("Avis supprimé.")}
else if(t.hasAttribute("data-cp"))cp(t.dataset.cp)};
$("pc").onsubmit=function(e){e.preventDefault();var f=e.target,c=mc();c.r[+f.dataset.i][3]=f.querySelector("textarea").value.trim();c.rp=(c.rp||0)+1;dash();toast("Réponse publiée.")};
var pbEl=$("pb");if(pbEl)pbEl.onclick=function(){if(PAGE==="espace"){location.href="index.html";return}$("pg").classList.remove("on");document.body.style.overflow="";setH("")};
if($("po"))$("po").onclick=logout;
var ctaEl=document.querySelector(".cta");if(ctaEl)ctaEl.addEventListener("click",function(e){if(ME){e.preventDefault();location.href="espace.html"}});
var accEl=$("acc");if(accEl)accEl.addEventListener("click",function(e){e.preventDefault();if(dr&&dr.classList.contains("on"))dopen(false);location.href=ME?"espace.html":connexionURL("espace.html")});
var secRaf=0,secEnd=null,secH="";
/* Montée unique : 0,9 s, sinus adouci de 0 à +A au-delà de la cible (vitesse nulle au départ et au sommet).
   Retour unique : 0,8 s, demi-cosinus de +A à 0 (vitesse nulle au sommet et à l’arrivée) ; total 1,7 s. */
var SEC_STRETCH=900, SEC_RETURN=800, SEC_DUR=1700;
function secBase(u){return .5*(1-Math.cos(Math.PI*Math.min(1,u)))}
function secR(s){s=Math.max(0,Math.min(1,s));return .5*(1+Math.cos(Math.PI*s))}
function goHash(h,instant){
  if(!/^#[A-Za-z][\w-]*$/.test(h))return false;
  var z=document.getElementById(h.slice(1));if(!z)return false;
  try{if(location.hash!==h)history.pushState(null,"",h)}catch(e){try{location.hash=h}catch(_){return true}}
  var root=document.documentElement;
  var pad=0;try{pad=parseFloat(getComputedStyle(root).scrollPaddingTop)||0}catch(e){}
  if(!pad)pad=60;
  function nowY(){return window.pageYOffset||root.scrollTop||0}
  function targetNow(){
    if(h==="#top")return 0;
    var docH=Math.max(root.scrollHeight,document.body?document.body.scrollHeight:0);
    var mx=Math.max(0,docH-window.innerHeight);
    return Math.max(0,Math.min(mx,Math.round(z.getBoundingClientRect().top+nowY()-pad)));
  }
  var y0=nowY(),target=targetNow(),dist=target-y0;
  if(secRaf){cancelAnimationFrame(secRaf);secRaf=0}
  secEnd=null;secH=h;
  /* Défilement piloté image par image : on neutralise le scroll-behavior:smooth CSS le temps
     de l’animation pour que chaque pas soit appliqué exactement (aucune animation native concurrente). */
  root.style.scrollBehavior="auto";
  function endSb(){root.style.scrollBehavior=""}
  if(instant||Math.abs(dist)<2){window.scrollTo(0,target);endSb();secEnd=target;return true}
  var amp=Math.min(30,Math.abs(dist)*0.09),dir=dist<0?-1:1;
  var t0=0;
  function frame(ts){
    if(!t0)t0=ts;
    var t=ts-t0;
    if(t>=SEC_DUR){target=targetNow();window.scrollTo(0,target);endSb();secEnd=target;secRaf=0;return}
    var tg=targetNow(),y;
    if(t<=SEC_STRETCH){
      var u=t/SEC_STRETCH;
      y=y0+((tg-y0)+dir*amp)*secBase(u);
    }else{
      y=tg+dir*amp*secR((t-SEC_STRETCH)/SEC_RETURN);
    }
    var docH=Math.max(root.scrollHeight,document.body?document.body.scrollHeight:0);
    var mx=Math.max(0,docH-window.innerHeight);
    window.scrollTo(0,Math.max(0,Math.min(mx,Math.round(y))));
    secRaf=requestAnimationFrame(frame);
  }
  secRaf=requestAnimationFrame(frame);
  /* Police chargée pendant/après le défilement : la hauteur du texte peut changer de quelques pixels.
     Si l’utilisateur n’a pas bougé et que la cible reste la même, on réaligne sur la position réelle. */
  if(document.fonts&&document.fonts.ready&&document.fonts.ready.then){
    try{
      var pr=document.fonts.ready.then(function(){
        if(secRaf||secH!==h||location.hash!==h||secEnd===null)return;
        if(Math.abs(nowY()-secEnd)>2)return;
        var tg=targetNow();
        if(Math.abs(tg-secEnd)>1){root.style.scrollBehavior="auto";window.scrollTo(0,tg);root.style.scrollBehavior="";secEnd=tg}
      });
      if(pr&&pr.catch)pr.catch(function(){});
    }catch(e){}
  }
  return true;
}
function goInscrire(){return goHash("#inscrire")}
function stopSec(){if(secRaf){cancelAnimationFrame(secRaf);secRaf=0}secEnd=null;document.documentElement.style.scrollBehavior=""}
document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target&&e.target.closest?e.target.closest('a[href^="#"]'):null;
  if(!a)return;
  var h=a.getAttribute("href");
  if(h==="#inscrire"&&ME)return;
  if(!/^#[A-Za-z][\w-]*$/.test(h)||!document.getElementById(h.slice(1)))return;
  e.preventDefault();
  if(dr&&dr.classList.contains("on"))dopen(false);
  goHash(h);
});
try{window.addEventListener("wheel",stopSec,{passive:true});window.addEventListener("touchstart",stopSec,{passive:true});window.addEventListener("keydown",function(e){if(/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key))stopSec()})}catch(e){}
(function(){
  if(PAGE!=="home")return;
  var hd=document.querySelector("header"),links=[].slice.call(document.querySelectorAll(".hnav a[href^='#']"));
  if(!hd)return;
  var raf=0;
  function paint(){
    raf=0;
    var y=window.pageYOffset||document.documentElement.scrollTop||0;
    hd.classList.toggle("scrolled",y>8);
    if(!links.length)return;
    var cur="",doc=document.documentElement;
    if(y>0&&Math.ceil(y+window.innerHeight)>=doc.scrollHeight-2)cur=links[links.length-1].getAttribute("href")||"";
    else links.forEach(function(a){
      var h=a.getAttribute("href")||"",z=h.charAt(0)==="#"&&document.getElementById(h.slice(1));
      if(z&&z.getBoundingClientRect().top<=140)cur=h;
    });
    links.forEach(function(a){if(a.getAttribute("href")===cur)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")});
  }
  function onScroll(){if(!raf)raf=requestAnimationFrame(paint)}
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll,{passive:true});
  paint();
})();
var hlEl=document.querySelector(".hlogin");if(hlEl)hlEl.addEventListener("click",function(e){e.preventDefault();location.href=ME?"espace.html":connexionURL("espace.html")});
chips();list();

/* ===== FIABLE — mouvement lent (natif) ===== */
/* ==========================================================================
   FIABLE — MOUVEMENT LENT (natif : WAAPI + rAF, aucune dépendance, zéro
   téléchargement). Appliqué à l'accueil uniquement.
   --------------------------------------------------------------------------
   GLOBAL_SLOWMO_SCALE (0,50 à 1,00) : 1,00 = vitesses de référence, déjà
   lentes (intro en-tête 1,4 s ; héros ~2 s ; boutons 1,4 s puis sortie
   0,95 s ; cartes 1,3 s puis sortie 0,9 s). 0,50 = tout est deux fois plus
   lent. Réglable par le panneau discret « Slow-mo » (touche S), mémorisé
   dans localStorage (« fiable-slowmo »).
   Tout est animé en transform / opacity ; will-change n'est posé que pendant
   l'activité ; prefers-reduced-motion coupe entièrement le moteur.
   ========================================================================== */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!document.body || document.body.getAttribute('data-page') !== 'home') return;
  var mqReduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (mqReduce && mqReduce.matches) return;
  if (!window.Element || !Element.prototype || !Element.prototype.animate) return;

  /* ------------------------------------------------------------ constantes */
  var SLOWMO_DEFAULT = 1, SLOWMO_MIN = 0.5, SLOWMO_MAX = 1;
  var slowmo = SLOWMO_DEFAULT;
  try {
    var saved = parseFloat(localStorage.getItem('fiable-slowmo'));
    if (isFinite(saved) && saved >= SLOWMO_MIN && saved <= SLOWMO_MAX) slowmo = Math.round(saved * 100) / 100;
  } catch (e) {}

  var EASE_CURTAIN = 'cubic-bezier(0.16, 1, 0.3, 1)';
  var EASE_STRETCH = 'cubic-bezier(0.22, 1, 0.36, 1)';
  var EASE_OUT = 'cubic-bezier(0.33, 1, 0.68, 1)';

  var off = false;
  var live = [];
  var touchAt = 0;
  try { window.addEventListener('touchstart', function () { touchAt = Date.now(); }, { passive: true }); } catch (e) {}
  function recentTouch() { return Date.now() - touchAt < 700; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function px(n) { return (Math.round(n * 100) / 100) + 'px'; }

  /* --------------------------------------------------- suivi des animations */
  function track(a) {
    if (!a) return a;
    live.push(a);
    var drop = function () { var i = live.indexOf(a); if (i >= 0) live.splice(i, 1); };
    try { a.addEventListener('finish', drop); a.addEventListener('cancel', drop); } catch (e) {}
    try { a.playbackRate = slowmo; } catch (e) {}
    return a;
  }
  function anim(el, kf, opt) {
    if (off || !el || !el.animate) return null;
    opt = opt || {};
    if (!opt.easing) opt.easing = 'linear';
    try { return track(el.animate(kf, opt)); } catch (e) { return null; }
  }
  function stop(a) { if (a) { try { a.cancel(); } catch (e) {} } return null; }
  function computedTransform(el) {
    try {
      var t = getComputedStyle(el).transform;
      return (t && t !== 'none') ? t : '';
    } catch (e) { return ''; }
  }
  function directChild(el, cls) {
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 1 && n.classList && n.classList.contains(cls)) return n;
    }
    return null;
  }

  /* ============================================================ Slow-mo UI */
  var tuner = document.createElement('div');
  tuner.className = 'm-slow';
  tuner.id = 'mSlow';
  tuner.innerHTML =
    '<button type="button" class="m-slow-btn" id="mSlowBtn" aria-expanded="false" aria-controls="mSlowPanel" aria-keyshortcuts="S" title="Mouvement lent (touche S)">' +
      '<span class="m-slow-dot" aria-hidden="true"></span>Slow-mo <b data-slow-val>×1.00</b>' +
    '</button>' +
    '<div class="m-slow-panel" id="mSlowPanel" role="dialog" aria-label="Réglage du mouvement lent" aria-hidden="true" hidden>' +
      '<div class="m-slow-head"><span>Mouvement lent</span><span data-slow-val>×1.00</span></div>' +
      '<p class="m-slow-help">Ralentit les transitions du site. ×0.50 = deux fois plus lent.</p>' +
      '<input type="range" class="m-slow-range" id="mSlowRange" min="0.5" max="1" step="0.05" value="1" aria-label="Échelle du mouvement lent">' +
      '<div class="m-slow-presets">' +
        '<button type="button" data-preset="0.5" aria-pressed="false">×0.50</button>' +
        '<button type="button" data-preset="0.75" aria-pressed="false">×0.75</button>' +
        '<button type="button" data-preset="1" aria-pressed="false">×1.00</button>' +
      '</div>' +
    '</div>';
  try { document.body.appendChild(tuner); } catch (e) {}
  var slowBtn = tuner.querySelector('#mSlowBtn');
  var slowPanel = tuner.querySelector('#mSlowPanel');
  var slowRange = tuner.querySelector('#mSlowRange');
  var slowLabels = Array.prototype.slice.call(tuner.querySelectorAll('[data-slow-val]'));
  var slowPresets = Array.prototype.slice.call(tuner.querySelectorAll('[data-preset]'));
  try { slowPanel.inert = true; } catch (e) {}

  function applySlowmo(value, persist) {
    var v = Math.round(clamp(Number(value), SLOWMO_MIN, SLOWMO_MAX) * 100) / 100;
    if (!isFinite(v)) return;
    slowmo = v;
    for (var i = 0; i < live.length; i++) { try { live[i].playbackRate = v; } catch (e) {} }
    slowLabels.forEach(function (el) { el.textContent = '×' + v.toFixed(2); });
    if (slowRange) {
      slowRange.value = String(v);
      var fill = ((v - SLOWMO_MIN) / (SLOWMO_MAX - SLOWMO_MIN) * 100).toFixed(1) + '%';
      try { slowRange.style.setProperty('--m-fill', fill); } catch (e) {}
    }
    slowPresets.forEach(function (btn) {
      var on = Math.abs(parseFloat(btn.getAttribute('data-preset')) - v) < 0.005;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (persist) { try { localStorage.setItem('fiable-slowmo', String(v)); } catch (e) {} }
  }

  var panelOpen = false, panelAnim = null;
  function setPanel(open) {
    if (panelOpen === open) return;
    panelOpen = open;
    tuner.classList.toggle('is-open', open);
    slowBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      stop(panelAnim); panelAnim = null;
      slowPanel.hidden = false;
      slowPanel.setAttribute('aria-hidden', 'false');
      try { slowPanel.inert = false; } catch (e) {}
      slowPanel.style.willChange = 'transform, opacity';
      var op = anim(slowPanel, [
        { opacity: 0, transform: 'translate3d(0, 10px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' }
      ], { duration: 600, easing: EASE_STRETCH, fill: 'forwards' });
      panelAnim = op;
      if (op) op.addEventListener('finish', function () { if (panelAnim === op) slowPanel.style.willChange = ''; });
      else slowPanel.style.willChange = '';
    } else {
      var fromT = computedTransform(slowPanel) || 'translate3d(0, 0, 0)';
      var fromO = parseFloat(getComputedStyle(slowPanel).opacity);
      if (!isFinite(fromO)) fromO = 1;
      stop(panelAnim); panelAnim = null;
      slowPanel.style.willChange = 'transform, opacity';
      var cl = anim(slowPanel, [
        { opacity: fromO, transform: fromT },
        { opacity: 0, transform: 'translate3d(0, 10px, 0)' }
      ], { duration: 400, easing: EASE_OUT, fill: 'forwards' });
      panelAnim = cl;
      var finishClose = function (ref) {
        if (panelAnim !== ref || panelOpen) return;
        slowPanel.hidden = true;
        slowPanel.setAttribute('aria-hidden', 'true');
        try { slowPanel.inert = true; } catch (e) {}
        slowPanel.style.willChange = '';
        slowPanel.style.opacity = '';
        slowPanel.style.transform = '';
        stop(ref); panelAnim = null;
      };
      if (cl) cl.addEventListener('finish', function () { finishClose(cl); });
      else finishClose(null);
    }
  }

  slowBtn.addEventListener('click', function () { setPanel(!panelOpen); });
  if (slowRange) slowRange.addEventListener('input', function () { applySlowmo(slowRange.value, true); });
  slowPresets.forEach(function (btn) {
    btn.addEventListener('click', function () { applySlowmo(btn.getAttribute('data-preset'), true); });
  });
  document.addEventListener('pointerdown', function (e) {
    if (panelOpen && tuner && !tuner.contains(e.target)) setPanel(false);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (off) return;
    var t = e.target, tag = t && t.tagName ? t.tagName.toLowerCase() : '';
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable);
    if (e.key === 'Escape' && panelOpen) {
      setPanel(false);
      try { slowBtn.focus(); } catch (err) {}
      return;
    }
    if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 's' || e.key === 'S')) {
      if (e.repeat) return;
      e.preventDefault();
      setPanel(!panelOpen);
    }
  });
  applySlowmo(slowmo, false);

  /* ====================================================== En-tête & héros */
  var header = document.querySelector('header');
  var headerW = header ? header.querySelector('.w') : null;
  var glass = null;
  if (header) {
    glass = document.createElement('div');
    glass.className = 'm-hglass';
    glass.setAttribute('aria-hidden', 'true');
    header.insertBefore(glass, header.firstChild);
  }

  /* Intro « rideau » de l'en-tête : ~1,4 s au total, easeCurtain, en décalage. */
  if (headerW) {
    Array.prototype.slice.call(headerW.children).forEach(function (el, i) {
      anim(el, [
        { opacity: 0, transform: 'translate3d(0, -14px, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' }
      ], { duration: 1050, delay: 60 + i * 80, easing: EASE_CURTAIN, fill: 'backwards' });
    });
  }

  var heroCopy = document.querySelector('.hero2 .hg > div:first-child');
  var heroPnl = document.querySelector('.hero2 .pnl');

  /* Intro du héros : décalage doux (la fiche arrive après le titre). */
  (function () {
    var h1 = document.querySelector('.hero2 h1');
    var lead = document.querySelector('.hero2 .lead');
    var sr = document.querySelector('.hero2 .sr');
    var alt = document.querySelector('.hero2 .alt');
    var items = [[h1, 150, 0], [lead, 250, 0], [sr, 340, 0], [alt, 430, 0], [heroPnl, 360, 1]];
    items.forEach(function (it) {
      var el = it[0];
      if (!el) return;
      var soft = it[2];
      anim(el, [
        { opacity: 0, transform: 'translate3d(0, 26px, 0)' + (soft ? ' scale(0.972)' : '') },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' + (soft ? ' scale(1)' : '') }
      ], { duration: soft ? 1500 : 1150, delay: it[1], easing: EASE_CURTAIN, fill: 'backwards' });
    });
  })();

  /* Défilement amorti : compression de l'en-tête (scaleY 0,955) + voile de
     verre + parallaxe retenue du héros. La boucle s'arrête dès que tout est
     posé (aucun rAF permanent) et will-change est libéré. */
  var sc = { p: 0, pt: 0, y: 0, yt: 0, raf: 0, last: 0, wc: false };

  function applyScroll() {
    var p = sc.p, y = sc.y;
    if (headerW) headerW.style.transform = p > 0.0004 ? 'scaleY(' + (1 - 0.045 * p).toFixed(4) + ')' : '';
    if (glass) glass.style.opacity = p > 0.0004 ? (0.62 * p).toFixed(3) : '';
    if (heroPnl) heroPnl.style.transform = y > 0.05 ? 'translate3d(0,' + px(y * 0.055) + ',0) scale(' + (1 + y * 0.000038).toFixed(5) + ')' : '';
    if (heroCopy) heroCopy.style.transform = y > 0.05 ? 'translate3d(0,' + px(-y * 0.02) + ',0)' : '';
  }
  function setScrollWc(on) {
    on = !!on;
    if (sc.wc === on) return;
    sc.wc = on;
    if (headerW) headerW.style.willChange = on ? 'transform' : '';
    if (glass) glass.style.willChange = on ? 'opacity' : '';
    if (heroPnl) heroPnl.style.willChange = on ? 'transform' : '';
    if (heroCopy) heroCopy.style.willChange = on ? 'transform' : '';
  }
  function scrollFrame(ts) {
    sc.raf = 0;
    if (off) return;
    if (!sc.last) sc.last = ts;
    var dt = Math.min(64, Math.max(0, ts - sc.last)) / 1000;
    sc.last = ts;
    var tau = 0.13 / Math.max(0.25, slowmo);
    var k = 1 - Math.exp(-dt / tau);
    sc.p += (sc.pt - sc.p) * k;
    sc.y += (sc.yt - sc.y) * k;
    if (Math.abs(sc.pt - sc.p) < 0.0006) sc.p = sc.pt;
    if (Math.abs(sc.yt - sc.y) < 0.06) sc.y = sc.yt;
    applyScroll();
    if (Math.abs(sc.pt - sc.p) > 0.0001 || Math.abs(sc.yt - sc.y) > 0.02) {
      sc.raf = requestAnimationFrame(scrollFrame);
    } else {
      sc.last = 0;
      setScrollWc(false);
    }
  }
  function readScroll() {
    var y = window.pageYOffset || root.scrollTop || 0;
    sc.yt = clamp(y, 0, 1000);
    sc.pt = clamp((y - 4) / 110, 0, 1);
  }
  function kickScroll(instant) {
    if (off) return;
    readScroll();
    if (instant) {
      sc.p = sc.pt; sc.y = sc.yt;
      setScrollWc(false);
      applyScroll();
      return;
    }
    var busy = sc.raf || Math.abs(sc.pt - sc.p) > 0.0001 || Math.abs(sc.yt - sc.y) > 0.02;
    if (!busy) return;
    setScrollWc(true);
    if (!sc.raf) { sc.last = 0; sc.raf = requestAnimationFrame(scrollFrame); }
  }
  kickScroll(true);
  window.addEventListener('scroll', function () { kickScroll(false); }, { passive: true });
  window.addEventListener('resize', function () { kickScroll(false); }, { passive: true });

  /* ================================================ Indicateur de section */
  var nav = document.querySelector('.hnav');
  var ind = null, indX = 0, indY = 0, indShown = false, indAnim = null, indRaf = 0, indInit = false;

  function indTarget() {
    if (!nav) return null;
    var a = nav.querySelector('a[aria-current]');
    if (!a) return null;
    if (getComputedStyle(nav).display === 'none') return null;
    if (nav.getBoundingClientRect().width < 10) return null;
    /* Coordonnées de mise en page (insensibles à la compression scaleY de l'en-tête). */
    if (!a.offsetWidth) return null;
    return { x: a.offsetLeft + a.offsetWidth / 2 - 2, y: a.offsetTop + a.offsetHeight - 6 };
  }
  function hideInd(instant) {
    if (!ind) return;
    stop(indAnim); indAnim = null;
    ind.style.willChange = '';
    var was = indShown; indShown = false;
    if (!was || instant || off) { ind.style.opacity = '0'; return; }
    var fromO = parseFloat(getComputedStyle(ind).opacity);
    if (!isFinite(fromO)) fromO = 1;
    var fromT = computedTransform(ind) || ('translate3d(' + px(indX) + ',' + px(indY) + ',0)');
    var toT = 'translate3d(' + px(indX) + ',' + px(indY) + ',0)';
    ind.style.opacity = '0';
    ind.style.transform = toT;
    ind.style.willChange = 'opacity, transform';
    var a = anim(ind, [{ opacity: fromO, transform: fromT }, { opacity: 0, transform: toT }], { duration: 380, easing: EASE_OUT });
    indAnim = a;
    if (a) a.addEventListener('finish', function () { if (indAnim === a) { indAnim = null; ind.style.willChange = ''; } });
    else ind.style.willChange = '';
  }
  function syncInd(instant) {
    if (!ind || off) return;
    var t = indTarget();
    if (!t) { hideInd(instant); return; }
    var tx = t.x, ty = t.y;
    if (!indShown) {
      var animateIn = !instant && indInit;
      indShown = true; indX = tx; indY = ty; indInit = true;
      stop(indAnim); indAnim = null;
      ind.style.transform = 'translate3d(' + px(tx) + ',' + px(ty) + ',0)';
      ind.style.opacity = '1';
      ind.style.willChange = '';
      if (!animateIn) return;
      ind.style.willChange = 'transform, opacity';
      var a = anim(ind, [
        { opacity: 0, transform: 'translate3d(' + px(tx) + ',' + px(ty) + ',0) scaleX(0.4)' },
        { opacity: 1, transform: 'translate3d(' + px(tx) + ',' + px(ty) + ',0) scaleX(1)' }
      ], { duration: 720, easing: EASE_STRETCH });
      indAnim = a;
      if (a) a.addEventListener('finish', function () { if (indAnim === a) { indAnim = null; ind.style.willChange = ''; } });
      else ind.style.willChange = '';
      return;
    }
    if (Math.abs(tx - indX) < 0.5 && Math.abs(ty - indY) < 0.5) return;
    var x0 = indX, y0 = indY;
    indX = tx; indY = ty;
    /* Départ depuis la position réellement affichée (utile si un défilement rapide
       retargette l'indicateur en plein glissement : aucun saut, l'étirement continue). */
    var curT = 'translate3d(' + px(x0) + ',' + px(y0) + ',0) scaleX(1)';
    var rawT = computedTransform(ind);
    if (rawT) {
      try {
        var mT = new DOMMatrixReadOnly(rawT);
        if (Math.abs(mT.b) < 1e-6 && Math.abs(mT.c) < 1e-6 && Math.abs(mT.d - 1) < 1e-6) {
          curT = 'translate3d(' + px(mT.e) + ',' + px(mT.f) + ',0) scaleX(' + (Math.round(mT.a * 10000) / 10000) + ')';
        } else {
          curT = rawT;
        }
      } catch (e) { curT = rawT; }
    }
    stop(indAnim); indAnim = null;
    ind.style.transform = 'translate3d(' + px(tx) + ',' + px(ty) + ',0)';
    ind.style.opacity = '1';
    ind.style.willChange = '';
    if (instant || off) return;
    ind.style.willChange = 'transform';
    var mx = (x0 + tx) / 2, my = (y0 + ty) / 2;
    var mv = anim(ind, [
      { transform: curT, offset: 0 },
      { transform: 'translate3d(' + px(mx) + ',' + px(my) + ',0) scaleX(2.1)', offset: 0.48 },
      { transform: 'translate3d(' + px(tx) + ',' + px(ty) + ',0) scaleX(1)', offset: 1 }
    ], { duration: 1050, easing: EASE_STRETCH });
    indAnim = mv;
    if (mv) mv.addEventListener('finish', function () { if (indAnim === mv) { indAnim = null; ind.style.willChange = ''; } });
    else ind.style.willChange = '';
  }
  function scheduleInd() {
    if (indRaf || off) return;
    indRaf = requestAnimationFrame(function () { indRaf = 0; syncInd(false); });
  }
  if (nav) {
    ind = document.createElement('span');
    ind.className = 'm-ind';
    ind.setAttribute('aria-hidden', 'true');
    ind.style.opacity = '0';
    nav.appendChild(ind);
    nav.classList.add('m-has-ind');
    syncInd(true);
    indInit = true;
    try {
      var mo = new MutationObserver(function () { scheduleInd(); });
      mo.observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
    } catch (e) {}
    window.addEventListener('resize', function () { syncInd(true); }, { passive: true });
    window.addEventListener('load', function () { syncInd(true); }, { passive: true });
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { syncInd(true); }); } catch (e) {}
  }

  /* ============================================================== Boutons */
  var BTN_SEL = '.cta, #reg button, #tarifs .pl button, .ba button:not(.o), #more';
  var btnStates = new WeakMap();
  var enhancedBtns = [];

  function wrapButton(el) {
    var inner = document.createElement('span');
    inner.className = 'm-btn-in';
    while (el.firstChild) inner.appendChild(el.firstChild);
    var halo = document.createElement('span');
    halo.className = 'm-halo';
    halo.setAttribute('aria-hidden', 'true');
    el.appendChild(halo);
    el.appendChild(inner);
    el.classList.add('m-fx');
    return { inner: inner, halo: halo };
  }
  function rebuildButton(st) {
    if (off) return;
    var el = st.el;
    stop(st.enterA); stop(st.breathA); stop(st.innerA); stop(st.haloA);
    clearBtnExits(st);
    st.enterA = st.breathA = st.innerA = st.haloA = null;
    st.on = false; st.wc = false;
    el.style.willChange = '';
    var w = wrapButton(el);
    st.inner = w.inner; st.halo = w.halo;
    if (st.hover || st.focus) syncBtn(st);
  }
  function ensureButton(el) {
    var st = btnStates.get(el);
    if (st) {
      if (st.inner && st.inner.parentNode === el) return st;
      rebuildButton(st);
      return st;
    }
    var w = wrapButton(el);
    st = {
      el: el, inner: w.inner, halo: w.halo, lift: (el.closest && el.closest('#tarifs')) ? -2 : 0,
      hover: false, focus: false, on: false, wc: false,
      enterA: null, innerA: null, haloA: null, breathA: null, exitA: null, exitI: null, exitH: null
    };
    btnStates.set(el, st);
    enhancedBtns.push(el);
    bindButton(st);
    /* Certains boutons (ex. .cta via ACC()) sont re-rendus par innerHTML : on ré-enveloppe aussitôt. */
    try {
      var mo = new MutationObserver(function () {
        if (st.inner.parentNode !== el) rebuildButton(st);
      });
      mo.observe(el, { childList: true });
    } catch (e) {}
    return st;
  }
  function setBtnWc(st, on) {
    if (st.wc === on) return;
    st.wc = on;
    st.el.style.willChange = on ? 'transform, opacity' : '';
    st.inner.style.willChange = on ? 'transform' : '';
    st.halo.style.willChange = on ? 'opacity' : '';
  }
  function clearBtnExits(st) {
    stop(st.exitA); stop(st.exitI); stop(st.exitH);
    st.exitA = st.exitI = st.exitH = null;
  }
  function startBtn(st) {
    if (off || st.on) return;
    st.on = true;
    var el = st.el, inner = st.inner, halo = st.halo;
    var curT = computedTransform(el), curI = computedTransform(inner);
    var curH = parseFloat(getComputedStyle(halo).opacity); if (!isFinite(curH)) curH = 0;
    stop(st.enterA); stop(st.breathA); stop(st.innerA); stop(st.haloA);
    clearBtnExits(st);
    st.enterA = st.breathA = st.innerA = st.haloA = null;
    setBtnWc(st, true);
    var base = 'translate3d(0,' + st.lift + 'px,0) ';
    var fromT = curT || (base + 'scale(1,1)');
    var fromI = curI || 'translate3d(0,0,0)';
    st.enterA = anim(el, [
      { transform: fromT, offset: 0, easing: EASE_STRETCH },
      { transform: base + 'scale(1.05,0.97)', offset: 0.46, easing: EASE_STRETCH },
      { transform: base + 'scale(1.02,1.02)', offset: 1 }
    ], { duration: 1400, fill: 'forwards' });
    st.innerA = anim(inner, [
      { transform: fromI },
      { transform: 'translate3d(4px,0,0)' }
    ], { duration: 1000, easing: EASE_STRETCH, fill: 'forwards' });
    st.haloA = anim(halo, [
      { opacity: Math.max(0, Math.min(1, curH)) },
      { opacity: 1 }
    ], { duration: 900, easing: EASE_STRETCH, fill: 'forwards' });
    var ref = st.enterA;
    if (ref) ref.addEventListener('finish', function () {
      if (st.enterA !== ref || !st.on) return;
      stop(ref);
      st.enterA = null;
      /* Maintien : micro-respiration lente (yoyo) autour de 1,02. */
      st.breathA = anim(el, [
        { transform: base + 'scale(1.02,1.02)' },
        { transform: base + 'scale(1.026,1.02)' }
      ], { duration: 3000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    });
  }
  function finishBtnExit(st) {
    clearBtnExits(st);
    setBtnWc(st, false);
  }
  function endBtn(st) {
    if (!st.on) return;
    st.on = false;
    var el = st.el, inner = st.inner, halo = st.halo;
    var curT = computedTransform(el), curI = computedTransform(inner);
    var curH = parseFloat(getComputedStyle(halo).opacity); if (!isFinite(curH)) curH = 0;
    stop(st.enterA); stop(st.breathA); stop(st.innerA); stop(st.haloA);
    st.enterA = st.breathA = st.innerA = st.haloA = null;
    clearBtnExits(st);
    var fromT = curT || ('translate3d(0,' + st.lift + 'px,0) scale(1.02,1.02)');
    var fromI = curI || 'translate3d(4px,0,0)';
    st.exitA = anim(el, [
      { transform: fromT },
      { transform: 'translate3d(0,0,0) scale(1,1)' }
    ], { duration: 950, easing: EASE_OUT, fill: 'forwards' });
    st.exitI = anim(inner, [
      { transform: fromI },
      { transform: 'translate3d(0,0,0)' }
    ], { duration: 950, easing: EASE_OUT, fill: 'forwards' });
    st.exitH = anim(halo, [
      { opacity: Math.max(0, Math.min(1, curH)) },
      { opacity: 0 }
    ], { duration: 800, easing: EASE_OUT, fill: 'forwards' });
    var ref = st.exitA;
    if (ref) ref.addEventListener('finish', function () {
      if (st.exitA !== ref || st.on) return;
      finishBtnExit(st);
    });
    else finishBtnExit(st);
  }
  function syncBtn(st) {
    var want = !off && (st.hover || st.focus);
    if (want && !st.on) startBtn(st);
    else if (!want && st.on) endBtn(st);
  }
  function bindButton(st) {
    var el = st.el;
    el.addEventListener('pointerenter', function (e) {
      if (off || e.pointerType === 'touch' || recentTouch()) return;
      if (!st.hover) { st.hover = true; syncBtn(st); }
    });
    el.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'touch') return;
      if (!st.hover) return;
      st.hover = false; syncBtn(st);
    });
    el.addEventListener('focusin', function () {
      if (off) return;
      var fv = false; try { fv = el.matches(':focus-visible'); } catch (err) {}
      if (fv && !st.focus) { st.focus = true; syncBtn(st); }
    });
    el.addEventListener('focusout', function () {
      if (!st.focus) return;
      st.focus = false; syncBtn(st);
    });
  }
  function enhanceButtons(scope) {
    if (off) return;
    var els = (scope || document).querySelectorAll(BTN_SEL);
    for (var i = 0; i < els.length; i++) ensureButton(els[i]);
  }
  enhanceButtons(document);

  /* ================================================= Cartes de l'annuaire */
  var listEl = document.getElementById('list');
  var rowStates = new WeakMap();
  var enhancedRows = [];

  function ensureRow(row) {
    var st = rowStates.get(row);
    if (st) return st;
    row.classList.add('m-card');
    var sheen = directChild(row, 'm-sheen');
    if (!sheen) {
      sheen = document.createElement('span');
      sheen.className = 'm-sheen';
      sheen.setAttribute('aria-hidden', 'true');
      var i = document.createElement('i');
      i.setAttribute('aria-hidden', 'true');
      sheen.appendChild(i);
      row.appendChild(sheen);
    }
    var bar = sheen.querySelector('i');
    var sc = row.querySelector('.sc') || row.querySelector('.av');
    st = {
      row: row, sc: sc, sheen: sheen, bar: bar,
      hover: false, focus: false, on: false, wc: false,
      liftA: null, scA: null, sheenA: null, exitA: null, exitS: null
    };
    rowStates.set(row, st);
    enhancedRows.push(row);
    return st;
  }
  function setRowWc(st, on) {
    if (st.wc === on) return;
    st.wc = on;
    st.row.style.willChange = on ? 'transform' : '';
    if (st.sc) st.sc.style.willChange = on ? 'transform' : '';
  }
  function clearRowExits(st) {
    stop(st.exitA); stop(st.exitS);
    st.exitA = st.exitS = null;
  }
  function startRow(st) {
    if (off || st.on) return;
    st.on = true;
    var row = st.row, sc = st.sc, bar = st.bar;
    var curT = computedTransform(row), curS = sc ? computedTransform(sc) : '';
    stop(st.liftA); stop(st.scA); stop(st.sheenA);
    st.sheenA = null;
    clearRowExits(st);
    st.liftA = st.scA = null;
    setRowWc(st, true);
    var fromT = curT || 'translate3d(0,0,0)';
    st.liftA = anim(row, [
      { transform: fromT, offset: 0, easing: EASE_STRETCH },
      { transform: 'translate3d(0,-6px,0)', offset: 0.5, easing: EASE_STRETCH },
      { transform: 'translate3d(0,-4px,0)', offset: 1 }
    ], { duration: 1300, fill: 'forwards' });
    if (sc) {
      st.scA = anim(sc, [
        { transform: curS || 'scale(1)' },
        { transform: 'scale(1.06)' }
      ], { duration: 1300, easing: EASE_STRETCH, fill: 'forwards' });
    }
    if (bar) {
      bar.style.willChange = 'transform';
      st.sheenA = anim(bar, [
        { transform: 'translate3d(-160%,0,0) skewX(-12deg)' },
        { transform: 'translate3d(300%,0,0) skewX(-12deg)' }
      ], { duration: 1300, easing: EASE_STRETCH, fill: 'forwards' });
      var shr = st.sheenA;
      if (shr) shr.addEventListener('finish', function () {
        if (st.sheenA === shr && st.bar) st.bar.style.willChange = '';
      });
    }
  }
  function finishRowExit(st) {
    clearRowExits(st);
    stop(st.sheenA); st.sheenA = null;
    if (st.bar) st.bar.style.willChange = '';
    setRowWc(st, false);
  }
  function endRow(st) {
    if (!st.on) return;
    st.on = false;
    var row = st.row, sc = st.sc;
    var curT = computedTransform(row), curS = sc ? computedTransform(sc) : '';
    stop(st.liftA); stop(st.scA);
    st.liftA = st.scA = null;
    clearRowExits(st);
    var fromT = curT || 'translate3d(0,-4px,0)';
    st.exitA = anim(row, [
      { transform: fromT },
      { transform: 'translate3d(0,0,0)' }
    ], { duration: 900, easing: EASE_OUT, fill: 'forwards' });
    if (sc) {
      st.exitS = anim(sc, [
        { transform: curS || 'scale(1.06)' },
        { transform: 'scale(1)' }
      ], { duration: 900, easing: EASE_OUT, fill: 'forwards' });
    }
    var ref = st.exitA;
    if (ref) ref.addEventListener('finish', function () {
      if (st.exitA !== ref || st.on) return;
      finishRowExit(st);
    });
    else finishRowExit(st);
  }
  function syncRow(st) {
    var want = !off && (st.hover || st.focus);
    if (want && !st.on) startRow(st);
    else if (!want && st.on) endRow(st);
  }
  function rowFromEvent(e) {
    var t = e.target;
    while (t && t !== listEl) {
      if (t.nodeType === 1 && t.classList && t.classList.contains('row')) return t;
      t = t.parentNode;
    }
    return null;
  }
  if (listEl) {
    listEl.addEventListener('pointerover', function (e) {
      if (off || e.pointerType === 'touch' || recentTouch()) return;
      var row = rowFromEvent(e); if (!row) return;
      if (e.relatedTarget && row.contains(e.relatedTarget)) return;
      var st = ensureRow(row);
      if (!st.hover) { st.hover = true; syncRow(st); }
    });
    listEl.addEventListener('pointerout', function (e) {
      if (e.pointerType === 'touch') return;
      var row = rowFromEvent(e); if (!row) return;
      if (e.relatedTarget && row.contains(e.relatedTarget)) return;
      var st = rowStates.get(row); if (!st || !st.hover) return;
      st.hover = false; syncRow(st);
    });
    listEl.addEventListener('focusin', function (e) {
      if (off) return;
      var row = rowFromEvent(e); if (!row) return;
      var fv = false; try { fv = row.matches(':focus-visible'); } catch (err) {}
      if (!fv) return;
      var st = ensureRow(row);
      if (!st.focus) { st.focus = true; syncRow(st); }
    });
    listEl.addEventListener('focusout', function (e) {
      var row = rowFromEvent(e); if (!row) return;
      var st = rowStates.get(row); if (!st || !st.focus) return;
      st.focus = false; syncRow(st);
    });
    try {
      var lmo = new MutationObserver(function () { enhanceButtons(listEl); });
      lmo.observe(listEl, { childList: true });
    } catch (e) {}
    enhanceButtons(listEl);
  }

  /* ============================================== Préférence réduite (live) */
  function shutdown() {
    if (off) return;
    off = true;
    try { if (sc.raf) cancelAnimationFrame(sc.raf); sc.raf = 0; } catch (e) {}
    try { if (indRaf) cancelAnimationFrame(indRaf); indRaf = 0; } catch (e) {}
    var arr = live.slice();
    for (var i = 0; i < arr.length; i++) { try { arr[i].cancel(); } catch (e) {} }
    live.length = 0;
    if (headerW) { headerW.style.transform = ''; headerW.style.willChange = ''; }
    if (glass) { glass.style.opacity = ''; glass.style.willChange = ''; }
    if (heroPnl) { heroPnl.style.transform = ''; heroPnl.style.willChange = ''; }
    if (heroCopy) { heroCopy.style.transform = ''; heroCopy.style.willChange = ''; }
    if (ind && ind.parentNode) ind.parentNode.removeChild(ind);
    if (nav) nav.classList.remove('m-has-ind');
    if (tuner && tuner.parentNode) tuner.parentNode.removeChild(tuner);
    enhancedBtns.forEach(function (el) {
      if (!el.parentNode) return;
      el.style.willChange = '';
      var inner = directChild(el, 'm-btn-in'), halo = directChild(el, 'm-halo');
      if (inner) inner.style.willChange = '';
      if (halo) halo.style.willChange = '';
    });
    enhancedRows.forEach(function (row) {
      if (!row.parentNode) return;
      row.style.willChange = '';
      var scEl = row.querySelector('.sc'); if (scEl) scEl.style.willChange = '';
      var sh = directChild(row, 'm-sheen');
      if (sh) { sh.style.willChange = ''; var b = sh.querySelector('i'); if (b) b.style.willChange = ''; }
    });
  }
  if (mqReduce && mqReduce.addEventListener) {
    mqReduce.addEventListener('change', function () { if (mqReduce.matches) shutdown(); });
  }

  /* API discrète (QA / réglage manuel) */
  try {
    Object.defineProperty(window, 'FIABLE_MOTION', {
      value: {
        get scale() { return slowmo; },
        setScale: function (v) { applySlowmo(v, true); return slowmo; },
        activeCount: function () { return live.length; },
        version: 'fiable-slowmo-1'
      },
      configurable: true
    });
  } catch (e) {}
})();

