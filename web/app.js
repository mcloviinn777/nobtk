// Start screen of the NOBTK app: returning users go straight to their screen.
(function(){
  function get(k){try{var v=localStorage.getItem(k);return v==null?null:JSON.parse(v)}catch(e){return null}}
  var role=get("nobtk-role"),shop=get("nobtk-shop");
  document.addEventListener("click",function(e){var a=e.target.closest("[data-role]");if(a)try{localStorage.setItem("nobtk-role",JSON.stringify(a.dataset.role))}catch(x){}});
  if(role==="barber"){location.replace("index.html"+(shop?"?s="+encodeURIComponent(shop):"")+"#barber");return}
  if(shop){location.replace("index.html?s="+encodeURIComponent(shop)+"#client");return}
})();
