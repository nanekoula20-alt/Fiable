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
