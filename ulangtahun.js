(function(){
var W=window,D=document,AVK="ph_av_v2";
function ses(){try{return JSON.parse(localStorage.getItem("sahabatku_session")||"null")}catch(e){return null}}
function fotoUrl(s){var u="";try{var k=(W.getCloudKurirList?W.getCloudKurirList():{})[s.id];if(!k){var l=W.getCloudKurirList?W.getCloudKurirList():{},un=String(s.username||"").toLowerCase();for(var i in l){if(l[i]&&String(l[i].username||"").toLowerCase()===un){k=l[i];break}}}u=k&&k.fotoUrl?String(k.fotoUrl):""}catch(e){}
 try{var key="sd_fk_url_"+(s.id||s.username);u?localStorage.setItem(key,u):u=localStorage.getItem(key)||""}catch(e){}return u}
function prof(s){var a={};try{a=(W.getCloudProfilKurirList?W.getCloudProfilKurirList():{})[s.id]||{}}catch(e){}return{nama:a.namaLengkap||s.nama||s.username||"",lahir:a.tanggalLahir||"",foto:fotoUrl(s)}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function cek(s,p){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(p.lahir||"");if(!m)return null;var y=+m[1],mo=+m[2],d=+m[3],n=new Date(),ny=n.getFullYear();
 if(mo===2&&d===29&&!((ny%4===0&&ny%100!==0)||ny%400===0))d=28;
 if(n.getMonth()+1!==mo||n.getDate()!==d)return null;var u=ny-y;return u>0&&u<100?u:null}
function fotoCand(p){var u=p.foto,c=[];if(!u)return c;try{var k=JSON.parse(localStorage.getItem(AVK)||"null");if(k&&k.u===u&&k.d)c.push(k.d)}catch(e){}
 try{var D2=W.__drv;if(D2&&D2.kecil)c.push(D2.kecil(u,300))}catch(e){}
 var m=/[?&]id=([\w-]+)|\/d\/([\w-]+)/.exec(u),id=m&&(m[1]||m[2]);if(id)c.push("https://drive.google.com/thumbnail?id="+id+"&sz=w300");c.push(u);return c.filter(function(x,i,a){return x&&a.indexOf(x)===i})}
function css(){if(D.getElementById("bd-css"))return;var st=D.createElement("style");st.id="bd-css";st.textContent=
"#bd-card{display:none;align-items:center;gap:12px;margin:2px 16px 12px;padding:11px 14px;border-radius:18px;border:0;width:calc(100% - 32px);text-align:left;color:#fff;background:linear-gradient(120deg,#0057d9,#2e9bff 70%,#7cc4ff);box-shadow:0 8px 20px rgba(0,87,217,.25);-webkit-tap-highlight-color:transparent;font-family:inherit}"+
"#bd-card.on{display:flex}#bd-card .bi{flex:none;width:40px;height:40px;border-radius:13px;background:rgba(255,255,255,.2);display:grid;place-items:center;font-size:22px}"+
"#bd-card .bt{flex:1;min-width:0}#bd-card b{display:block;font-size:14px;font-weight:800;line-height:1.2}#bd-card span.s{display:block;font-size:11.5px;opacity:.9;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
"#bd-card .bp{flex:none;font-size:10.5px;font-weight:800;background:#fff;color:#0057d9;border-radius:99px;padding:4px 9px}"+
".bd-ov{position:fixed;inset:0;z-index:10080;background:rgba(8,20,48,.6);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}"+
".bd-bx{position:relative;width:100%;max-width:380px;max-height:calc(100dvh - 32px);overflow-y:auto;border-radius:28px;background:#fff;color:#16233b;box-shadow:0 24px 60px rgba(0,0,0,.35);text-align:center;font-family:inherit;animation:bdIn .35s ease}"+
"@keyframes bdIn{from{transform:translateY(18px) scale(.96);opacity:0}to{transform:none;opacity:1}}"+
".bd-hd{padding:26px 20px 52px;color:#fff;background:linear-gradient(135deg,#003fb5,#0a7cff 60%,#46b4ff);border-radius:28px 28px 0 0;position:relative;overflow:hidden}"+
".bd-hd:before,.bd-hd:after{content:'';position:absolute;border-radius:50%;background:rgba(255,255,255,.12)}.bd-hd:before{width:130px;height:130px;top:-50px;right:-30px}.bd-hd:after{width:90px;height:90px;bottom:-40px;left:-20px}"+
".bd-hd h2{margin:0;font-size:23px;font-weight:900;letter-spacing:.5px;position:relative}.bd-hd p{margin:5px 0 0;font-size:10.5px;font-weight:700;letter-spacing:1.6px;opacity:.9;position:relative}"+
".bd-av{width:104px;height:104px;border-radius:50%;margin:-52px auto 0;border:4px solid #fff;background:#e8f1ff;overflow:hidden;position:relative;box-shadow:0 8px 22px rgba(0,87,217,.3);display:grid;place-items:center;font-size:40px;font-weight:900;color:#0057d9}"+
".bd-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}"+
".bd-bd{padding:12px 22px 22px}.bd-nm{font-size:19px;font-weight:900;line-height:1.25;margin:6px 0 8px;word-break:break-word}"+
".bd-age{display:inline-block;padding:6px 16px;border-radius:99px;background:#e8f1ff;color:#0057d9;font-weight:900;font-size:14px;letter-spacing:.8px}"+
".bd-sb{margin:14px 0 2px;font-weight:800;font-size:15px}.bd-sb2{font-size:12.5px;color:#0a7cff;font-weight:700}"+
".bd-tx{margin:12px 0 0;font-size:13px;line-height:1.6;color:#4a5a76;text-align:left}.bd-tx p{margin:0 0 9px}"+
".bd-ft{margin-top:14px;padding-top:12px;border-top:1px dashed #cfdcf0;font-size:11.5px;color:#6b7a95}.bd-ft b{display:block;margin-top:2px;font-size:13px;letter-spacing:1px;color:#0057d9}"+
".bd-ok{margin-top:14px;width:100%;height:46px;border:0;border-radius:14px;background:linear-gradient(120deg,#0057d9,#2e9bff);color:#fff;font-weight:800;font-size:14px;font-family:inherit}"+
".bd-x{position:absolute;top:10px;right:10px;z-index:2;width:32px;height:32px;border:0;border-radius:50%;background:rgba(255,255,255,.22);color:#fff;font-size:18px;line-height:1}"+
"html.lite .bd-ov{-webkit-backdrop-filter:none;backdrop-filter:none}html.lite .bd-bx{animation:none}"+
"html.dark .bd-bx,[data-theme=dark] .bd-bx{background:#16233b;color:#eaf1ff}html.dark .bd-tx,[data-theme=dark] .bd-tx{color:#b3c2dc}html.dark .bd-age,[data-theme=dark] .bd-age{background:#1d3358;color:#8cc4ff}html.dark .bd-av,[data-theme=dark] .bd-av{background:#1d3358}html.dark .bd-ft,[data-theme=dark] .bd-ft{border-color:#2d4570}";
 D.head.appendChild(st)}
function buka(s,p,u){if(D.querySelector(".bd-ov"))return;css();var o=D.createElement("div");o.className="bd-ov";
 var ini=esc(String(p.nama||"?").trim().charAt(0).toUpperCase()),fc=fotoCand(p);
 o.innerHTML='<div class="bd-bx"><button class="bd-x" type="button" aria-label="Tutup">×</button><div class="bd-hd"><h2>HAPPY BIRTHDAY!</h2><p>SPECIAL DAY • SAHABATKU GROUP</p></div>'+
 '<div class="bd-av"><span>'+ini+'</span>'+(fc.length?'<img alt="" decoding="async" src="'+esc(fc[0])+'">':'')+'</div>'+
 '<div class="bd-bd"><div class="bd-nm">'+esc(String(p.nama).toUpperCase())+'</div><div class="bd-age">'+u+' TAHUN</div>'+
 '<div class="bd-sb">Selamat bertambah usia!</div><div class="bd-sb2">Hari Istimewa untukmu!</div>'+
 '<div class="bd-tx"><p><b>Selamat ulang tahun! 🎂</b><br>Segenap keluarga besar Sahabatku Group mengucapkan selamat ulang tahun. Semoga di usia yang baru ini, senantiasa diberikan kesehatan, kebahagiaan, kelancaran rezeki, serta kesuksesan dalam setiap langkah.</p><p>Terima kasih telah menjadi bagian dari perjalanan Sahabatku. Tetap semangat, terus bertumbuh, dan terus menjadi pribadi yang memberikan manfaat bagi sesama.</p></div>'+
 '<div class="bd-ft">With Appreciation,<b>SAHABATKU GROUP</b></div><button class="bd-ok" type="button">Terima Kasih 🎉</button></div></div>';
 var im=o.querySelector(".bd-av img");if(im){var ix=0;im.onerror=function(){ix<fc.length-1?im.src=fc[++ix]:im.remove()}}
 o.addEventListener("click",function(e){if(e.target===o||e.target.closest(".bd-x,.bd-ok"))o.remove()});D.body.appendChild(o)}
function hari(){var n=new Date();return n.getFullYear()+"-"+(n.getMonth()+1)+"-"+n.getDate()}
var auto=false;
function sync(){try{var s=ses(),c=D.getElementById("bd-card");
 if(!s||s.role!=="kurir"){c&&c.classList.remove("on");return}
 var p=prof(s),u=cek(s,p);
 if(!u){c&&c.classList.remove("on");return}
 css();
 if(!c){var top=D.querySelector("#screen-dashboard .sd-top");if(!top)return;
  c=D.createElement("button");c.type="button";c.id="bd-card";top.insertAdjacentElement("afterend",c);
  c.onclick=function(){var s2=ses();if(!s2)return;var p2=prof(s2),u2=cek(s2,p2);u2&&buka(s2,p2,u2)}}
 c.innerHTML='<span class="bi">🎂</span><span class="bt"><b>Selamat ulang tahun!</b><span class="s">'+esc(p.nama)+' • '+u+' tahun</span></span><span class="bp">Buka</span>';
 c.classList.add("on");
 var k="bd_seen_"+s.id;
 if(!auto){auto=true;var seen="";try{seen=localStorage.getItem(k)}catch(e){}
  if(seen!==hari()){try{localStorage.setItem(k,hari())}catch(e){}setTimeout(function(){var d=D.getElementById("screen-dashboard");d&&d.classList.contains("active")&&buka(s,p,u)},900)}}
}catch(e){}}
setInterval(function(){D.hidden||sync()},4000);setTimeout(sync,1500);setTimeout(sync,5000);
})();
