/* Halaman Profil (kurir & admin): header, daftar menu, mode tampilan, gelembung, update, keluar */
(function(){"use strict";var W=window,D=document;
function $(i){return D.getElementById(i)}
function ses(){try{return JSON.parse(localStorage.getItem("sahabatku_session")||"null")}catch(e){return null}}
function toast(m){try{(W.toast||alert)(m)}catch(e){}}
function isKurir(s){return !!s&&s.role==="kurir"}
function dataKurir(s){try{var l=W.getCloudKurirList?W.getCloudKurirList():{};return l[s.id]||{}}catch(e){return{}}}
var ROLE={owner:"Owner",admin:"Admin",manajemen:"Manajemen"};
var AVK="ph_av_v2";
function avCache(){try{return JSON.parse(localStorage.getItem(AVK)||"null")}catch(e){return null}}
function avSave(u){if(!u||!W.fetch||avSave.b===u)return;avSave.b=u;fetch(u).then(function(r){return r.blob()}).then(function(b){return createImageBitmap(b)}).then(function(bm){var c=D.createElement("canvas"),z=Math.min(1,192/Math.max(bm.width,bm.height));c.width=Math.round(bm.width*z);c.height=Math.round(bm.height*z);c.getContext("2d").drawImage(bm,0,0,c.width,c.height);var d=c.toDataURL("image/webp",.8);if(d.length<120000)localStorage.setItem(AVK,JSON.stringify({u:u,d:d}))}).catch(function(){}).then(function(){avSave.b=""})}
function setAv(src){var img=$("ph-av-img"),av=$("ph-av"),c=avCache(),use=c&&c.u===src?c.d:src;
 if(img.getAttribute("data-s")!==use){img.setAttribute("data-s",use);img.onload=function(){av.classList.add("has")};img.onerror=function(){var cc=avCache();if(cc&&cc.d&&img.getAttribute("src")!==cc.d)img.src=cc.d;else av.classList.remove("has")};img.src=use}else if(img.complete&&img.naturalWidth)av.classList.add("has");
 if(!c||c.u!==src)avSave(src)}
function modeInfo(s){var via=!!s.viaAdmin,kat=String(s.kategori||"").trim(),adm=!via&&(s.role==="owner"||(s.role==="manajemen"&&(kat==="Owner"||kat==="Admin")));return{via:via,kat:kat,adm:adm}}
function fill(){var s=ses(),el=$("screen-pengaturan");if(!s||!el)return;var k=isKurir(s),d=k?dataKurir(s):{},mi=modeInfo(s);
 var nama=(d.nama||s.nama||s.username||"-"),user=d.username||s.username||"-";
 $("ph-kicker").textContent=k?"Profil Saya":"Profil";$("ph-nama").textContent=nama;$("ph-user").textContent="@"+user;
 var ch=$("ph-chip");if(k){ch.style.display="none"}else{ch.style.display="";ch.textContent=mi.via?"Mode "+(mi.kat||"Manajemen"):(mi.kat||ROLE[s.role]||"Admin")}
 var ini=$("ph-av-ini"),src=k?(d.fotoUrl||""):"logo-sahabatku.png";
 ini.textContent=String(nama).trim().charAt(0).toUpperCase()||"?";
 if(src)setAv(src);else{$("ph-av").classList.remove("has");$("ph-av-img").removeAttribute("src");$("ph-av-img").removeAttribute("data-s")}
 $("ph-av").classList.toggle("logo",!k);
 $("ph-r-ubah").style.display=k?"":"none";$("ph-r-bayar").style.display=k?"":"none";$("ph-sec-t").textContent=mi.adm?"Keamanan Akun Admin":"Keamanan Akun";var rs=$("ph-r-sec"),rm=$("ph-r-mm"),rb=$("ph-r-back");rs&&(rs.style.display=mi.via?"none":"");rm&&(rm.style.display=mi.adm?"":"none");if(rb){rb.style.display=mi.via?"":"none";var bs=$("ph-back-sub");bs&&mi.via&&(bs.textContent="Keluar dari mode "+(mi.kat||"manajemen"))}
 themeUi();bubUi();W.__phUp&&W.__phUp()}
function themeUi(){var m="auto";try{var t=localStorage.getItem("theme");m=t==="dark"||t==="light"?t:"auto"}catch(e){}
 var b=$("ph-theme");if(b)[].forEach.call(b.children,function(x){x.classList.toggle("on",x.getAttribute("data-m")===m)});
 var s=$("ph-theme-sub");s&&(s.textContent=m==="light"?"Terang":m==="dark"?"Gelap":"Otomatis")}
W.phTheme=function(m){try{if(m==="auto"){localStorage.removeItem("theme");var dk=W.matchMedia&&W.matchMedia("(prefers-color-scheme: dark)").matches;D.documentElement.classList.toggle("dark",!!dk);var t=$("dark-mode-toggle");t&&(t.checked=!!dk)}else{W.toggleDarkMode&&W.toggleDarkMode(m==="dark");var t2=$("dark-mode-toggle");t2&&(t2.checked=m==="dark")}}catch(e){}themeUi();W.__sbSync&&setTimeout(W.__sbSync,60)};
function bubUi(){var on=!!($("bubble-toggle")&&$("bubble-toggle").checked),b=$("ph-bub");if(b)[].forEach.call(b.children,function(x){x.classList.toggle("on",(x.getAttribute("data-m")==="on")===on)})}
W.phBub=function(on){try{W.sdBubbleToggle&&W.sdBubbleToggle(on)}catch(e){}var t=$("bubble-toggle");t&&(t.checked=!!on);bubUi();setTimeout(bubUi,600);setTimeout(bubUi,1800)};
W.phFoto=function(){var s=ses(),k=isKurir(s),d=k?dataKurir(s):{},u=k?d.fotoUrl:"logo-sahabatku.png";if(!u){toast("Belum ada foto profil. Atur di Ubah Profil.");return}
 var big=/googleusercontent\.com\/d\//.test(u)?u.replace(/=[sw]\d+(-c)?$/,"")+"=s1200":u,o=D.createElement("div");o.className="ph-ov";o.id="ph-foto";
 o.innerHTML='<div class="ph-fbox"><img alt="Foto profil" src="'+big.replace(/"/g,"&quot;")+'"><div class="ph-fb"><button type="button" data-a="dl" class="p">Unduh Gambar</button><button type="button" data-a="x">Tutup</button></div></div>';
 o.onclick=function(e){var a=e.target.getAttribute&&e.target.getAttribute("data-a");if(e.target===o||a==="x")o.remove();else if(a==="dl"){var n=(d.nama||s&&s.nama||"profil")+"_foto-profil";if(W.__drv&&W.__drv.unduhGambar&&k)W.__drv.unduhGambar(big,n);else if(W.Native&&W.Native.saveImage)fetch(u).then(function(r){return r.blob()}).then(function(b){var f=new FileReader;f.onload=function(){W.Native.saveImage(f.result,n+".png")};f.readAsDataURL(b)});else{var l=D.createElement("a");l.href=u;l.download=n+".png";D.body.appendChild(l);l.click();l.remove()}}};
 D.body.appendChild(o)};
W.phModeMm=function(){var b=$("sd-mode-admin-btn");if(!b){try{W.sdChipModeAdmin&&W.sdChipModeAdmin()}catch(e){}b=$("sd-mode-admin-btn")}b?b.click():toast("Mode manajemen belum siap, coba lagi.")};
W.phSec=function(){var k=isKurir(ses()),box=$(k?"security-account-box":"admin-security-account-box"),pool=$("ph-pool");if(!box)return;
 var o=D.createElement("div");o.className="ph-ov";o.id="ph-sec";o.innerHTML='<div class="ph-sheet"><div class="ph-sh"><b>'+(k?"Keamanan Akun":"Keamanan Akun Admin")+'</b><button type="button" data-a="x" aria-label="Tutup">✕</button></div><div class="ph-sb"></div></div>';
 var body=o.querySelector(".ph-sb");box.classList.remove("hidden");body.appendChild(box);
 try{if(!k){var cu=$("admin-current-username"),s=ses();cu&&!cu.value&&s&&(cu.value=s.username||"")}}catch(e){}
 function close(){try{box.classList.add("hidden");pool&&pool.appendChild(box)}catch(e){}o.remove()}
 o.onclick=function(e){if(e.target===o||(e.target.getAttribute&&e.target.getAttribute("data-a")==="x"))close()};o.__close=close;D.body.appendChild(o)};
try{var sc=$("screen-pengaturan");sc&&new MutationObserver(function(){sc.classList.contains("active")&&fill()}).observe(sc,{attributes:true,attributeFilter:["class"]})}catch(e){}
setInterval(function(){var sc=$("screen-pengaturan");!D.hidden&&sc&&sc.classList.contains("active")&&bubUi()},1500);
D.addEventListener("DOMContentLoaded",fill);setTimeout(fill,1200);setTimeout(fill,5000);W.phFill=fill})();
