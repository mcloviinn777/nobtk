(function(){
  var ua=navigator.userAgent;
  var ios=/iP(hone|ad|od)/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  var inApp=/FBAN|FBAV|Instagram|Line\//.test(ua);
  var q=new URLSearchParams(location.search).get("os");
  var os=q==="ios"||q==="android"?q:(ios?"ios":"android");
  function show(o){document.querySelectorAll("[data-os]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.os===o))});
    document.querySelectorAll("[data-sec]").forEach(function(s){s.hidden=s.dataset.sec!==o})}
  document.querySelectorAll("[data-os]").forEach(function(b){b.onclick=function(){show(b.dataset.os)}});
  if(ios&&inApp)document.querySelector('[data-k="notsafari"]').hidden=false;
  show(os);
})();
