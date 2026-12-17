(function(){
  var standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  if(standalone)return;
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),ev=null;
  var b=document.createElement("div");b.id="pwa-pasang";
  b.innerHTML='<button type="button" class="p">\u2B07 Pasang Aplikasi</button><button type="button" class="x" aria-label="Tutup">\u2715</button>';
  function tampil(){try{if(sessionStorage.getItem("pwa_x"))return}catch(e){}document.body.appendChild(b)}
  b.querySelector(".x").onclick=function(){b.remove();try{sessionStorage.setItem("pwa_x","1")}catch(e){}};
  b.querySelector(".p").onclick=function(){
    if(ev){ev.prompt();ev=null;b.remove()}
    else alert(ios?"Di iPhone/iPad: buka di Safari, ketuk tombol Bagikan, lalu pilih \u201CTambah ke Layar Utama\u201D.":"Buka menu browser (\u22EE), lalu pilih \u201CInstal aplikasi\u201D atau \u201CTambahkan ke layar utama\u201D.")};
  addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e;tampil()});
  addEventListener("appinstalled",function(){b.remove()});
  if(ios)tampil();
})();
