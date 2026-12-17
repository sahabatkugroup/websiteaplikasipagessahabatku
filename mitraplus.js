import{db,ref,remove,toast}from"./drive.js";
(function(){"use strict";
var W=window,D=document,$=function(i){return D.getElementById(i)},removed={};
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function nz(v){return String(v==null?"":v).trim().toLowerCase().replace(/\s+/g," ")}
function C(){try{return W.sdGetCloud()||{}}catch(e){return{}}}
function today(){try{return W.sdKpi.today()}catch(e){return new Date().toISOString().slice(0,10)}}
function tg(t){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t||"");return m?m[3]+"/"+m[2]+"/"+m[1]:String(t||"-")}
function jam(w){var m=/^(\d{1,2}):(\d{2})/.exec(String(w||""));return m?String(m[1]).padStart(2,"0")+":"+m[2]:"--:--"}
function blb(b){try{return new Date(b+"-01").toLocaleDateString("id-ID",{month:"long",year:"numeric"})}catch(e){return b}}
function dim(b){var m=/^(\d{4})-(\d{2})$/.exec(b);return m?new Date(Date.UTC(+m[1],+m[2],0)).getUTCDate():30}
function logs(){var o=C().mitra||{},a=[];for(var k in o){var l=o[k];if(!l||!l.mitraNama||!l.tglRaw||removed[k])continue;a.push({k:k,m:l.mitraNama,tgl:l.tglRaw,w:l.waktu||"",kn:l.kurirNama||l.kurirUsername||"-",ku:nz(l.kurirUsername||l.kurirNama),t:parseInt(l.trxInput)||0})}
 a.sort(function(x,y){return(y.tgl+y.w).localeCompare(x.tgl+x.w)});return a}
/* ---- css ---- */
function css(){if($("mp-css"))return;var s=D.createElement("style");s.id="mp-css";s.textContent=
".mp-lihat{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:8px;padding:9px 12px;border:0;border-radius:12px;background:linear-gradient(120deg,#2563eb,#38bdf8);color:#fff;font:800 11px inherit;font-family:inherit;letter-spacing:.03em}"+
".mp-ov{position:fixed;inset:0;z-index:10060;background:rgba(8,20,48,.55);display:flex;align-items:flex-end;justify-content:center}"+
".mp-bx{width:100%;max-width:520px;max-height:88dvh;display:flex;flex-direction:column;background:#fff;color:#16233b;border-radius:26px 26px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.25);animation:mpUp .25s ease;font-family:inherit}"+
"@keyframes mpUp{from{transform:translateY(30px);opacity:.4}to{transform:none;opacity:1}}html.lite .mp-bx{animation:none}"+
".mp-hd{padding:14px 16px 10px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #eef2f8}.mp-hd div{min-width:0;flex:1}.mp-hd small{display:block;font-size:9.5px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#8b99b3}.mp-hd b{display:block;font-size:15px;font-weight:900;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".mp-x{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:#eef3fb;color:#475569;font-size:18px;line-height:1}"+
".mp-sc{overflow-y:auto;padding:12px 16px 20px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}"+
".mp-sel{width:100%;padding:10px 12px;border:1px solid #e2e8f0;border-radius:12px;background:#f8fafc;font:700 12px inherit;font-family:inherit;color:inherit}"+
".mp-g4{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.mp-st{border-radius:14px;background:#f4f8ff;border:1px solid #e3ecfb;padding:9px 11px}.mp-st small{display:block;font-size:9px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#8b99b3}.mp-st b{display:block;font-size:17px;font-weight:900;color:#2563eb;margin-top:2px}"+
".mp-ch{display:flex;flex-wrap:wrap;gap:6px}.mp-ch span{padding:4px 10px;border-radius:99px;background:#eef3fb;font-size:10.5px;font-weight:800;color:#475569}.mp-ch span b{color:#2563eb}"+
".mp-h{margin:0;font-size:10px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#7b8aa6}"+
".mp-li{display:flex;align-items:center;gap:10px;padding:9px 11px;border:1px solid #edf1f7;border-radius:14px;background:#fafcff}.mp-li div{min-width:0;flex:1}.mp-li b{display:block;font-size:12px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mp-li small{display:block;font-size:10px;color:#8b99b3;margin-top:1px}.mp-li em{flex:none;font-style:normal;font-weight:900;font-size:13px;color:#2563eb}"+
".mp-del{flex:none;width:30px;height:30px;border:0;border-radius:50%;background:#fff1f2;color:#e11d48;font-size:13px;font-weight:900}"+
".mp-more{padding:10px;border:0;border-radius:12px;background:#eef3fb;color:#475569;font:800 11px inherit;font-family:inherit}.mp-em{padding:18px 0;text-align:center;font-size:11.5px;color:#94a3b8}"+
".mp-screen{padding:16px}.mp-hero{border-radius:24px;padding:16px;color:#fff;background:linear-gradient(135deg,#0f766e,#14b8a6 60%,#5eead4);box-shadow:0 12px 26px rgba(20,184,166,.3);margin-bottom:12px}.mp-hero h3{margin:0;font-size:16px;font-weight:900}.mp-hero p{margin:4px 0 0;font-size:11px;opacity:.9}"+
".mp-ctl{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.mp-ctl input{width:100%;padding:10px 12px;border:1px solid #e2e8f0;border-radius:12px;background:#fff;font:700 12px inherit;font-family:inherit;color:#16233b}"+
".mp-kc{border:1px solid #e8eef6;border-radius:18px;background:#fff;padding:12px;margin-bottom:8px}.mp-kc summary{list-style:none;display:flex;align-items:center;gap:10px}.mp-kc summary::-webkit-details-marker{display:none}"+
".mp-rn{flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:900;background:#eef3fb;color:#475569}.mp-kc.t1 .mp-rn{background:linear-gradient(135deg,#ffd75e,#ffb300);color:#6b4500}.mp-kc.t2 .mp-rn{background:#e2e8f0}.mp-kc.t3 .mp-rn{background:linear-gradient(135deg,#fdba74,#fb923c);color:#7c2d12}"+
".mp-km{min-width:0;flex:1}.mp-km b{display:block;font-size:13px;font-weight:900;color:#16233b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mp-km small{display:block;font-size:10px;color:#8b99b3;margin-top:1px}.mp-kv{flex:none;text-align:right}.mp-kv b{display:block;font-size:16px;font-weight:900;color:#0f766e;line-height:1}.mp-kv small{font-size:9px;font-weight:800;color:#94a3b8}"+
".mp-bar{height:5px;border-radius:9px;background:#e8eef6;overflow:hidden;margin-top:6px}.mp-bar u{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#14b8a6,#2563eb)}"+
".mp-bd{margin-top:10px;padding-top:10px;border-top:1px dashed #e2e8f0;display:flex;flex-direction:column;gap:8px}.mp-ml{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:#51607a}.mp-ml b{color:#16233b}.mp-ml i{font-style:normal;color:#0f766e;font-weight:900}"+
".mp-tag{display:inline-block;padding:2px 8px;border-radius:99px;font-size:9.5px;font-weight:900}.mp-tg1{background:#dcfce7;color:#15803d}.mp-tg2{background:#dbeafe;color:#1d4ed8}.mp-tg3{background:#fef3c7;color:#b45309}.mp-tg4{background:#ffe4e6;color:#be123c}"+
"html.dark .mp-bx,html.dark .mp-kc{background:#16233b;color:#eaf1ff;border-color:#25375a}html.dark .mp-hd{border-color:#25375a}html.dark .mp-x,html.dark .mp-more,html.dark .mp-ch span,html.dark .mp-rn{background:#25375a;color:#cbd5e1}html.dark .mp-st,html.dark .mp-li{background:#1a2a47;border-color:#25375a}html.dark .mp-sel,html.dark .mp-ctl input{background:#1a2a47;border-color:#25375a;color:#eaf1ff}html.dark .mp-km b,html.dark .mp-ml b{color:#eaf1ff}html.dark .mp-ml{color:#a9b8d4}html.dark .mp-bar{background:#25375a}html.dark .mp-del{background:#3a1f2b}";
 D.head.appendChild(s)}
/* ---- Lihat Trx (per mitra) ---- */
var cur=null;
function drawLihat(){if(!cur)return;var ov=cur.ov,all=logs().filter(function(l){return nz(l.m)===cur.nm}),months={};all.forEach(function(l){months[l.tgl.slice(0,7)]=1});var ml=Object.keys(months).sort().reverse();
 if(cur.b!=="all"&&ml.indexOf(cur.b)<0&&ml.length&&!cur.init){}cur.init=1;
 var L=cur.b==="all"?all:all.filter(function(l){return l.tgl.slice(0,7)===cur.b}),tot=0,kur={},hari={};L.forEach(function(l){tot+=l.t;var o=kur[l.ku]||(kur[l.ku]={n:l.kn,t:0});o.t+=l.t;hari[l.tgl]=1});
 var kl=Object.keys(kur).map(function(k){return kur[k]}).sort(function(a,b){return b.t-a.t}),lim=cur.lim||40;
 ov.querySelector(".mp-sc").innerHTML='<select class="mp-sel" id="mp-bln"><option value="all"'+(cur.b==="all"?" selected":"")+'>Semua bulan</option>'+ml.map(function(m){return'<option value="'+m+'"'+(m===cur.b?" selected":"")+'>'+blb(m)+'</option>'}).join("")+'</select>'+
 '<div class="mp-g4"><div class="mp-st"><small>Total Trx</small><b>'+tot+'</b></div><div class="mp-st"><small>Jumlah Input</small><b>'+L.length+'</b></div><div class="mp-st"><small>Kurir</small><b>'+kl.length+'</b></div><div class="mp-st"><small>Hari Ada Trx</small><b>'+Object.keys(hari).length+'</b></div></div>'+
 (kl.length?'<h4 class="mp-h">Rekap per kurir</h4><div class="mp-ch">'+kl.map(function(k){return'<span>'+esc(k.n)+' <b>'+k.t+'</b></span>'}).join("")+'</div>':'')+
 '<h4 class="mp-h">Riwayat transaksi</h4>'+(L.length?L.slice(0,lim).map(function(l){return'<div class="mp-li"><div><b>'+esc(l.kn)+'</b><small>'+tg(l.tgl)+' • '+jam(l.w)+' WIB</small></div><em>'+l.t+' trx</em><button type="button" class="mp-del" data-k="'+esc(l.k)+'" aria-label="Hapus">✕</button></div>'}).join("")+(L.length>lim?'<button type="button" class="mp-more" id="mp-more">Tampilkan lagi ('+(L.length-lim)+' tersisa)</button>':''):'<div class="mp-em">Belum ada transaksi pada periode ini.</div>')}
function bukaLihat(nama){css();if(cur&&cur.ov)cur.ov.remove();var ov=D.createElement("div");ov.className="mp-ov ph-ov";
 var td=today().slice(0,7),sel=$("am-filter-bulan"),b=(sel&&sel.value)||td;
 ov.innerHTML='<div class="mp-bx"><div class="mp-hd"><div><small>Riwayat Trx Mitra</small><b>'+esc(nama)+'</b></div><button type="button" class="mp-x" aria-label="Tutup">×</button></div><div class="mp-sc"></div></div>';
 ov.addEventListener("click",function(e){var t=e.target;if(t===ov||t.closest(".mp-x")){ov.remove();cur=null;return}
  var d=t.closest(".mp-del");if(d){hapus(d.getAttribute("data-k"));return}if(t.closest("#mp-more")){cur.lim=(cur.lim||40)+60;drawLihat()}});
 ov.addEventListener("change",function(e){if(e.target.id==="mp-bln"){cur.b=e.target.value;cur.lim=40;drawLihat()}});
 D.body.appendChild(ov);cur={ov:ov,nm:nz(nama),b:b,lim:40};drawLihat()}
function hapus(k){if(!k)return;Promise.resolve(W.showConfirm?W.showConfirm("Hapus riwayat transaksi input ini?"):confirm("Hapus riwayat transaksi input ini?")).then(function(ok){if(!ok)return;
 remove(ref(db,"log_mitra/"+k)).then(function(){removed[k]=1;toast&&toast("Riwayat transaksi dihapus","success");drawLihat();var kb=$("screen-admin-mitra-kontribusi");kb&&kb.classList.contains("active")&&drawKb()}).catch(function(e){toast&&toast("Gagal hapus: "+(e&&e.message||e))})})}
W.mpLihatTrx=bukaLihat;
function inject(){var c=$("container-admin-daftar-mitra");if(!c)return;c.querySelectorAll("h5").forEach(function(h){var card=h.closest(".relative.overflow-hidden");if(!card||card.__mp)return;card.__mp=1;css();var b=D.createElement("button");b.type="button";b.className="mp-lihat";b.setAttribute("data-n",h.textContent.trim());b.innerHTML='<span style="font-size:13px">🧾</span> Lihat Trx';card.appendChild(b)})}
D.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".mp-lihat");if(b){e.preventDefault();e.stopPropagation();bukaLihat(b.getAttribute("data-n"))}},true);
var obs=null;function watch(){var c=$("container-admin-daftar-mitra");if(!c)return setTimeout(watch,1500);if(obs)return;var t=0;obs=new MutationObserver(function(){clearTimeout(t);t=setTimeout(inject,120)});obs.observe(c,{childList:true,subtree:true});inject()}
watch();
/* ---- Kontribusi Kurir ---- */
var KB={b:"",q:""};
function ensure(){if($("screen-admin-mitra-kontribusi"))return;var main=D.querySelector("main");if(!main)return;var d=D.createElement("div");d.id="screen-admin-mitra-kontribusi";d.className="screen mp-screen";main.appendChild(d);
 d.addEventListener("input",function(e){if(e.target.id==="mp-kb-q"){KB.q=e.target.value;drawKb(1)}});d.addEventListener("change",function(e){if(e.target.id==="mp-kb-b"){KB.b=e.target.value||KB.b;drawKb()}});
 d.addEventListener("click",function(e){var x=e.target.closest(".mp-lihatk");if(x){bukaLihat(x.getAttribute("data-n"))}})}
function drawKb(keepFocus){ensure();var d=$("screen-admin-mitra-kontribusi");if(!d)return;css();var td=today(),b=KB.b||td.slice(0,7);KB.b=b;
 var all=logs().filter(function(l){return l.tgl.slice(0,7)===b}),KL={};try{KL=W.getCloudKurirList()||{}}catch(e){}
 var akt={};for(var id in KL){var u=KL[id];if(u&&u.role==="kurir"&&(!u.status||u.status==="aktif"))akt[nz(u.username)]={n:u.nama||u.username,l:u.leader||""}}
 var base=0,perM={};all.forEach(function(l){base+=l.t;var k=nz(l.m);perM[k]=(perM[k]||0)+l.t});
 var K={};all.forEach(function(l){var a=akt[l.ku];if(!a)return;var o=K[l.ku]||(K[l.ku]={n:a.n,l:a.l,t:0,e:[],m:{},h:{}});o.t+=l.t;o.e.push(l);var mk=nz(l.m),mm=o.m[mk]||(o.m[mk]={n:l.m,t:0,c:0});mm.t+=l.t;mm.c++;o.h[l.tgl]=1});
 Object.keys(akt).forEach(function(k){if(!K[k])K[k]={n:akt[k].n,l:akt[k].l,t:0,e:[],m:{},h:{}}});
 var cur2=td.slice(0,7)===b,el=cur2?Math.max(1,+td.slice(8,10)):dim(b),q=nz(KB.q);
 var A=Object.keys(K).map(function(k){return K[k]}).filter(function(x){return!q||nz(x.n).indexOf(q)>-1}).sort(function(x,y){return y.t-x.t||x.n.localeCompare(y.n)}),aktifN=A.filter(function(x){return x.t>0}).length;
 var html='<div class="mp-hero"><h3>Kontribusi Kurir</h3><p>Seberapa banyak tiap kurir menyumbang trx di seluruh mitra • '+blb(b)+'</p></div>'+
 '<div class="mp-ctl"><input type="month" id="mp-kb-b" value="'+b+'"><input type="search" id="mp-kb-q" placeholder="Cari kurir..." value="'+esc(KB.q)+'"></div>'+
 '<div class="mp-g4" style="margin-bottom:12px"><div class="mp-st"><small>Total Trx Semua Mitra</small><b>'+base+'</b></div><div class="mp-st"><small>Kurir Berkontribusi</small><b>'+aktifN+'</b></div></div>';
 html+=A.length?A.map(function(x,i){var pct=base?x.t/base*100:0,hari=Object.keys(x.h).length,kon=Math.min(100,hari/el*100),lb=kon>=80?["Sangat konsisten","mp-tg1"]:kon>=60?["Konsisten","mp-tg2"]:kon>=35?["Cukup","mp-tg3"]:["Kurang","mp-tg4"],ms=Object.keys(x.m).map(function(k){return x.m[k]}).sort(function(a,c){return c.t-a.t});
  var det='<div class="mp-bd"><div class="mp-ml"><span>Konsistensi input</span><span><span class="mp-tag '+lb[1]+'">'+lb[0]+'</span> <b>'+hari+'/'+el+' hari</b></span></div>'+
   (ms.length?'<h4 class="mp-h" style="margin-top:2px">Kontribusi per mitra</h4>'+ms.map(function(m){var sh=perM[nz(m.n)]?m.t/perM[nz(m.n)]*100:0;return'<div class="mp-ml"><span><b>'+esc(m.n)+'</b> • '+m.c+'x input</span><span><i>'+m.t+' trx</i> • '+sh.toFixed(0)+'% dari mitra</span></div>'}).join(""):'<div class="mp-em" style="padding:6px 0">Belum ada trx bulan ini.</div>')+
   (ms.length?'<h4 class="mp-h" style="margin-top:4px">Riwayat</h4>'+x.e.slice(0,15).map(function(l){return'<div class="mp-ml"><span>'+tg(l.tgl)+' '+jam(l.w)+' • '+esc(l.m)+'</span><i>'+l.t+' trx</i></div>'}).join("")+(x.e.length>15?'<div class="mp-ml"><span>+'+(x.e.length-15)+' riwayat lainnya (buka tiap mitra via Lihat Trx)</span></div>':''):'')+'</div>';
  return'<details class="mp-kc'+(i<3&&x.t>0?" t"+(i+1):"")+'"><summary><span class="mp-rn">'+(i+1)+'</span><span class="mp-km"><b>'+esc(x.n)+'</b><small>'+ms.length+' mitra • '+hari+' hari aktif • '+pct.toFixed(1)+'% dari total</small></span><span class="mp-kv"><b>'+x.t+'</b><small>TRX</small></span></summary><div class="mp-bar"><u style="width:'+Math.max(2,Math.min(100,pct*3))+'%"></u></div>'+det+'</details>'}).join(""):'<div class="mp-em">Tidak ada kurir ditemukan.</div>';
 var act=D.activeElement,keep=keepFocus&&act&&act.id==="mp-kb-q",pos=keep?act.selectionStart:0;d.innerHTML=html;if(keep){var n=$("mp-kb-q");n&&(n.focus(),n.setSelectionRange(pos,pos))}}
W.mpKontribusi=function(){ensure();KB.q="";drawKb();W.navigateTo&&W.navigateTo("screen-admin-mitra-kontribusi")};
try{ensure();var sc=$("screen-admin-mitra-kontribusi");sc&&new MutationObserver(function(){sc.classList.contains("active")&&drawKb()}).observe(sc,{attributes:!0,attributeFilter:["class"]})}catch(e){}
})();
