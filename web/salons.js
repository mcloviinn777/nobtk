(function(){
  var ls={get:function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
  var T={
    fr:{h1:"Trouve ton salon",sub:"Choisis ton barbier et prends ton tour sans attendre.",ph:"Nom du salon ou ville",mine:"Ton salon",all:"Tous les salons",allc:"Toutes",on:"Ouvert · file en direct",pause:"En pause",off:"Fermé pour l'instant",none:"Aucun salon trouvé. Essaie un autre nom ou une autre ville.",err:"Impossible de charger les salons. Vérifie ta connexion et réessaie.",barber:"Tu es barbier ?",barber_a:"Installe NOBTK",n:"{n} salons",waiting:"{n} en attente"},
    ar:{h1:"لقا الصالون ديالك",sub:"ختار الحلاق ديالك وخود نوبتك بلا ما تسنى.",ph:"سمية الصالون ولا المدينة",mine:"الصالون ديالك",all:"كاع الصالونات",allc:"الكل",on:"محلول · الصف مباشر",pause:"واقف شوية",off:"مسدود دابا",none:"ما لقينا حتى صالون. جرب سمية أخرى ولا مدينة أخرى.",err:"ما قدرناش نجيبو الصالونات. شوف الانترنت وعاود.",barber:"نتا حلاق؟",barber_a:"ثبت NOBTK",n:"{n} صالونات",waiting:"{n} كيتسناو"}
  };
  var lang=ls.get("nobtk-lang","fr");if(lang!=="ar")lang="fr";
  var shops=null,city="",q="";
  var $=function(id){return document.getElementById(id)};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
  var norm=function(s){return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim()};
  var t=function(k,v){var s=(T[lang][k]||T.fr[k]||k);if(v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s};
  // outside the opening hours a salon is closed, whatever its phone says
  function inHours(s){var h=s.hours;if(!Array.isArray(h)||h.length<7)return true;var now=new Date(),min=now.getHours()*60+now.getMinutes();var hm=function(v){var m=/^(\d{1,2}):(\d{2})/.exec(v||"");return m?(+m[1])*60+(+m[2]):null};
   var y=h[(now.getDay()+5)%7];if(y&&y.open){var f0=hm(y.from),t0=hm(y.to);if(f0!=null&&t0!=null&&t0<f0&&min<t0)return true}
   var d=h[(now.getDay()+6)%7];if(!d||!d.open)return false;var f=hm(d.from),to=hm(d.to);if(f==null||to==null)return true;var end=to<=f?to+1440:to;return min>=f&&min<end}
  function state(s){if(!inHours(s))return"off";if(s.paused)return"pause";return(Date.now()-(s.lastSeen||0)<4*60000)?"on":"off"}
  function card(s,mine){
    var st=state(s),ini=esc((s.name||"?").trim().charAt(0).toUpperCase());
    var av=s.photo&&/^data:image\/(jpeg|png|webp);base64,/.test(s.photo)?'<img class="av" src="'+esc(s.photo)+'" alt="">':'<div class="ini">'+ini+'</div>';
    var place=[s.city,s.address].filter(Boolean).join(" · ");
    return '<a class="shop'+(mine?' mine':'')+'" href="index.html?s='+encodeURIComponent(s.id)+'#client" data-id="'+esc(s.id)+'">'+av+
      '<div class="info"><b>'+esc(s.name)+'</b>'+(place?'<span>'+esc(place)+'</span>':'')+'<div class="st '+st+'"><i></i>'+t(st)+'</div></div>'+
      '<svg class="go" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></a>';
  }
  function render(){
    document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-t]").forEach(function(e){e.textContent=t(e.dataset.t)});
    $("q").placeholder=t("ph");$("lang").textContent=lang==="ar"?"Français":"العربية";
    if(!shops)return;
    var mineId=ls.get("nobtk-shop",null),mine=shops.find(function(s){return s.id===mineId});
    $("mine").hidden=$("mineLbl").hidden=!mine||!!q||!!city;
    $("mine").innerHTML=mine?card(mine,true):"";
    var cities=[];shops.forEach(function(s){var c=(s.city||"").trim();if(c&&!cities.some(function(x){return norm(x)===norm(c)}))cities.push(c)});
    cities.sort();
    $("cities").hidden=cities.length<2;
    $("cities").innerHTML=['<button type="button" data-c="" aria-pressed="'+(!city)+'">'+t("allc")+'</button>'].concat(cities.map(function(c){return'<button type="button" data-c="'+esc(c)+'" aria-pressed="'+(norm(c)===norm(city))+'">'+esc(c)+'</button>'})).join("");
    var nq=norm(q);
    var list=shops.filter(function(s){return(!city||norm(s.city)===norm(city))&&(!nq||norm(s.name).indexOf(nq)>-1||norm(s.city).indexOf(nq)>-1||norm(s.address).indexOf(nq)>-1)});
    var rank={on:0,pause:1,off:2};
    list.sort(function(a,b){return(rank[state(a)]-rank[state(b)])||String(a.name).localeCompare(String(b.name))});
    $("allLbl").textContent=t("all")+" · "+t("n",{n:list.length});
    $("list").innerHTML=list.length?list.map(function(s){return card(s,false)}).join(""):'<div class="empty">'+t("none")+'</div>';
  }
  $("q").oninput=function(e){q=e.target.value;render()};
  $("cities").onclick=function(e){var b=e.target.closest("button");if(!b)return;city=b.dataset.c;render()};
  $("lang").onclick=function(){lang=lang==="ar"?"fr":"ar";ls.set("nobtk-lang",lang);render()};
  document.addEventListener("click",function(e){var a=e.target.closest(".shop");if(a){ls.set("nobtk-shop",a.dataset.id);if(ls.get("nobtk-role",null)!=="barber")ls.set("nobtk-role","client")}});
  render();
  try{
    var C=window.NOBTK_CONFIG||{};
    if(!window.firebase||!C.firebase)throw new Error("no-firebase");
    var app=firebase.apps.length?firebase.app():firebase.initializeApp(C.firebase);
    firebase.firestore(app).collection("shops").get().then(function(snap){
      shops=[];snap.forEach(function(d){var s=d.data()||{};if(s.name&&s.active!==false&&s.listed!==false)shops.push(Object.assign({id:d.id},s))});
      render();
    }).catch(function(e){console.warn(e);$("list").innerHTML='<div class="empty">'+t("err")+'</div>'});
  }catch(e){$("list").innerHTML='<div class="empty">'+t("err")+'</div>'}
})();
