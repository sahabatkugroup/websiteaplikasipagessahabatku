import{db,ref,push,update,remove,onValue}from"./drive.js";
(function(){"use strict";
var W=window,D=document,$=function(i){return D.getElementById(i)};
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function nz(v){return String(v==null?"":v).trim().toLowerCase().replace(/\s+/g," ")}
function rp(n){return"Rp "+(Math.round(n)||0).toLocaleString("id-ID")}
function cmp(a,b){return String(a).localeCompare(String(b),"id",{sensitivity:"base",numeric:true})}
function LIST(){return W.__ongkirList||{}}
function isKurir(){try{var s=JSON.parse(localStorage.getItem("sahabatku_session")||"null");return!!s&&s.role==="kurir"}catch(e){return false}}
function visible(it){return!!it&&(!isKurir()||it.tampilKurir!==false)}
function zonaOf(it){var z=it&&it.zona;if(!z)return[];if(typeof z==="string")z=[z];if(!Array.isArray(z))z=Object.values(z);var o=[],s={};z.forEach(function(x){var t=String(x||"").trim(),k=nz(t);if(k&&!s[k]){s[k]=1;o.push(t)}});return o}
var REG={};function allZonas(){var m={};Object.values(REG).forEach(function(r){var t=String(r&&r.nama||"").trim();if(t&&!m[nz(t)])m[nz(t)]=t});Object.values(LIST()).forEach(function(it){zonaOf(it).forEach(function(z){var k=nz(z);if(!m[k])m[k]=z})});return Object.keys(m).map(function(k){return m[k]}).sort(cmp)}
function find(nama){var q=nz(nama);if(!q)return null;var L=LIST();for(var k in L){var it=L[k];if(it&&visible(it)&&nz(it.wilayah)===q)return it}return null}
function tarifOf(it){return it?(parseInt(it.tarif)||0):0}
function hue(z){var h=0,s=nz(z);for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return h}
function chip(z){return'<span class="zn-c" style="--h:'+hue(z)+'">'+esc(z)+'</span>'}
function share(a,b){var x=zonaOf(a).map(nz),y=zonaOf(b).map(nz);return x.some(function(z){return y.indexOf(z)>=0})}
function shared(a,b){var y=zonaOf(b).map(nz);return zonaOf(a).filter(function(z){return y.indexOf(nz(z))>=0})}
/* ---------- CSS ---------- */
function css(){if($("zn-css"))return;var s=D.createElement("style");s.id="zn-css";s.textContent=
".zn-c{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:99px;font-size:10px;font-weight:800;line-height:1.2;background:hsl(var(--h) 85% 93%);color:hsl(var(--h) 60% 30%);white-space:nowrap}"+
"html.dark .zn-c{background:hsl(var(--h) 40% 22%);color:hsl(var(--h) 80% 82%)}"+
".zn-f{display:flex;flex-direction:column;gap:7px}.zn-l{font-size:10px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#8b99b3;display:flex;align-items:center;gap:5px}"+
".zn-sel{display:flex;flex-wrap:wrap;gap:6px;min-height:6px}.zn-sel .zn-c{padding:4px 6px 4px 10px;font-size:11px}.zn-sel button{border:0;background:rgba(0,0,0,.12);color:inherit;width:17px;height:17px;border-radius:50%;font-size:11px;line-height:1;font-weight:900}"+
".zn-in{display:flex;gap:6px}.zn-in input{flex:1;min-width:0;padding:9px 12px;border:1px solid #e2e8f0;border-radius:14px;font-size:12px;background:transparent;color:inherit}html.dark .zn-in input{border-color:#334155}.zn-in button{flex:none;padding:0 14px;border:0;border-radius:14px;background:#7c3aed;color:#fff;font-size:11px;font-weight:900}"+
".zn-ex{display:flex;flex-wrap:wrap;gap:6px;max-height:84px;overflow-y:auto}.zn-ex button{border:1px dashed hsl(var(--h) 50% 65%);background:transparent;padding:4px 10px;border-radius:99px;font-size:10.5px;font-weight:800;color:hsl(var(--h) 55% 38%)}html.dark .zn-ex button{color:hsl(var(--h) 75% 78%)}"+
".zn-fl{display:flex;gap:6px;overflow-x:auto;padding:2px 1px 8px;scrollbar-width:none}.zn-fl::-webkit-scrollbar{display:none}.zn-fl button{flex:none;border:1px solid #e2e8f0;background:#fff;color:#475569;padding:7px 13px;border-radius:99px;font-size:11px;font-weight:800;display:flex;align-items:center;gap:6px}html.dark .zn-fl button{background:#16233b;border-color:#25375a;color:#cbd5e1}"+
".zn-fl button b{font-size:9.5px;opacity:.7}.zn-fl button.on{background:linear-gradient(135deg,#7c3aed,#9333ea);border-color:transparent;color:#fff;box-shadow:0 5px 12px rgba(124,58,237,.3)}.zn-fl button.on b{opacity:.9}"+
".zn-hd{display:flex;align-items:center;gap:10px;padding:11px 13px;border-radius:16px;background:linear-gradient(135deg,#f5f3ff,#ede9fe);color:#5b21b6;font-size:11px;font-weight:800}html.dark .zn-hd{background:#2a2147;color:#ddd6fe}.zn-hd b{font-size:13px;font-weight:900}"+
".zn-cd{background:#fff;border:1px solid #eef1f6;border-radius:18px;padding:12px;box-shadow:0 3px 12px rgba(15,40,90,.04)}html.dark .zn-cd{background:#16233b;border-color:#25375a}"+
".zn-top{display:flex;align-items:center;gap:10px}.zn-ic{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-weight:900;font-size:14px;color:#fff;background:linear-gradient(135deg,#a78bfa,#7c3aed)}.zn-nm{min-width:0;flex:1}.zn-nm b{display:block;font-size:13px;font-weight:900;color:#16233b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html.dark .zn-nm b{color:#eaf1ff}.zn-nm small{font-size:10px;font-weight:800}.zn-tf{flex:none;padding:5px 11px;border-radius:99px;background:#ecfdf5;color:#047857;font-size:11px;font-weight:900}html.dark .zn-tf{background:#0f3a2c;color:#6ee7b7}"+
".zn-zs{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}.zn-no{font-size:10px;font-weight:700;color:#94a3b8}"+
".zn-act{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px}.zn-act button{padding:9px 4px;border-radius:12px;border:0;font-size:10px;font-weight:900;text-transform:uppercase;display:flex;align-items:center;justify-content:center;gap:4px}.zn-act .e{background:#eff6ff;color:#2563eb}.zn-act .h{background:#fff1f2;color:#e11d48}.zn-act .v{background:#ecfdf5;color:#047857}.zn-act .v.off{background:#f1f5f9;color:#64748b}"+
"html.dark .zn-act .e{background:#172a4d}html.dark .zn-act .h{background:#3a1d28}html.dark .zn-act .v{background:#0f3a2c;color:#6ee7b7}html.dark .zn-act .v.off{background:#1e293b;color:#94a3b8}"+
".zn-lst{display:flex;flex-direction:column;gap:8px}.zn-ab{position:sticky;top:0;font-size:10px;font-weight:900;letter-spacing:.1em;color:#7c3aed;padding:2px 4px;margin-top:2px}"+
".zn-note{margin-top:8px;padding:8px 11px;border-radius:12px;background:rgba(255,255,255,.7);font-size:10.5px;font-weight:700;line-height:1.5;color:#334155;text-align:left}.zn-note b{color:#7c3aed}"+
".zn-sg{position:absolute;left:0;right:0;top:100%;margin-top:4px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 10px 24px rgba(15,40,90,.14);max-height:190px;overflow-y:auto;z-index:30}html.dark .zn-sg{background:#16233b;border-color:#25375a}.zn-sg div{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;font-size:12px;font-weight:700;border-bottom:1px solid #f1f5f9}html.dark .zn-sg div{border-color:#25375a}.zn-sg div:last-child{border:0}.zn-sg small{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}"+
".zn-row{position:relative;display:flex;gap:6px;align-items:center}.zn-row .n{flex:none;width:22px;height:22px;border-radius:8px;background:#ede9fe;color:#6d28d9;font-size:10px;font-weight:900;display:grid;place-items:center}.zn-row input{flex:1;min-width:0;padding:9px 12px;border:1px solid #e2e8f0;border-radius:14px;font-size:12px;background:transparent;color:inherit}html.dark .zn-row input{border-color:#334155}.zn-row .x{flex:none;width:30px;height:30px;border:0;border-radius:10px;background:#fff1f2;color:#e11d48;font-weight:900}"+
".zn-tb{display:flex;gap:6px;margin:0 0 8px}.zn-tb button{flex:1;display:flex;align-items:center;justify-content:center;gap:5px;padding:10px 4px;border:0;border-radius:14px;font-size:11px;font-weight:900;background:#f5f3ff;color:#6d28d9}.zn-tb button.p{background:linear-gradient(135deg,#7c3aed,#9333ea);color:#fff;box-shadow:0 5px 12px rgba(124,58,237,.28)}html.dark .zn-tb button{background:#2a2147;color:#ddd6fe}html.dark .zn-tb button.p{background:linear-gradient(135deg,#7c3aed,#9333ea);color:#fff}"+
".zn-ov{position:fixed;inset:0;z-index:10060;background:rgba(8,20,48,.55);display:flex;align-items:flex-end;justify-content:center}.zn-sh{width:100%;max-width:480px;max-height:88vh;overflow-y:auto;background:#fff;color:#16233b;border-radius:26px 26px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -12px 40px rgba(0,0,0,.25);animation:znUp .22s ease}@keyframes znUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}html.dark .zn-sh{background:#16233b;color:#eaf1ff}"+
".zn-sh h4{margin:0 0 4px;font-size:15px;font-weight:900}.zn-sh p{margin:0 0 12px;font-size:11.5px;color:#64748b;line-height:1.5}.zn-sh .zn-x{float:right;width:30px;height:30px;border-radius:50%;border:0;background:#f1f5f9;color:#64748b;font-weight:900}html.dark .zn-sh .zn-x{background:#25375a;color:#cbd5e1}"+
".zn-pk{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 12px}.zn-pk button{border:1.5px solid hsl(var(--h) 45% 78%);background:transparent;color:hsl(var(--h) 55% 34%);padding:7px 13px;border-radius:99px;font-size:11.5px;font-weight:800}html.dark .zn-pk button{color:hsl(var(--h) 75% 80%);border-color:hsl(var(--h) 40% 40%)}.zn-pk button.on{background:hsl(var(--h) 65% 46%);border-color:transparent;color:#fff}html.dark .zn-pk button.on{color:#fff}"+
".zn-btn{width:100%;padding:13px;border:0;border-radius:16px;background:linear-gradient(135deg,#7c3aed,#9333ea);color:#fff;font-size:12.5px;font-weight:900;text-transform:uppercase;letter-spacing:.03em;box-shadow:0 8px 18px rgba(124,58,237,.3)}.zn-btn.red{background:linear-gradient(135deg,#f43f5e,#e11d48);box-shadow:0 8px 18px rgba(225,29,72,.28)}.zn-btn:disabled{opacity:.45;box-shadow:none}"+
".zn-inp{width:100%;padding:12px 14px;border:1px solid #e2e8f0;border-radius:14px;font-size:13px;background:transparent;color:inherit;margin-bottom:10px}html.dark .zn-inp{border-color:#334155}"+
".zn-er{display:flex;gap:6px;align-items:center;margin-bottom:8px}.zn-er input{flex:1;min-width:0;padding:10px 12px;border:1px solid #e2e8f0;border-radius:12px;font-size:12.5px;font-weight:700;background:transparent;color:inherit}html.dark .zn-er input{border-color:#334155}.zn-er button{flex:none;border:0;border-radius:12px;padding:10px 12px;font-size:11px;font-weight:900}.zn-er .s{background:#ede9fe;color:#6d28d9}.zn-er .d{background:#fff1f2;color:#e11d48}.zn-er small{flex:none;width:34px;text-align:center;font-size:10px;font-weight:800;color:#94a3b8}"+
".zn-bar{position:fixed;left:10px;right:10px;bottom:calc(78px + env(safe-area-inset-bottom));z-index:9000;background:#16233b;color:#fff;border-radius:20px;padding:10px 12px;box-shadow:0 14px 34px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:8px}.zn-bar .t{display:flex;align-items:center;justify-content:space-between;font-size:11.5px;font-weight:800}.zn-bar .t button{margin-left:12px;border:0;background:transparent;color:#c4b5fd;font-size:11px;font-weight:900}.zn-bar .g{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}.zn-bar .g button{border:0;border-radius:12px;padding:10px 2px;font-size:10.5px;font-weight:900;color:#fff;background:#7c3aed}.zn-bar .g button.m{background:#2563eb}.zn-bar .g button.r{background:#e11d48}.zn-bar .g button:disabled{opacity:.4}"+
".zn-ck{flex:none;width:24px;height:24px;border-radius:50%;border:2px solid #cbd5e1;display:grid;place-items:center;color:transparent;font-size:13px;font-weight:900}.zn-cd.sel{border-color:#7c3aed;box-shadow:0 0 0 2px rgba(124,58,237,.18)}.zn-cd.sel .zn-ck{background:#7c3aed;border-color:#7c3aed;color:#fff}"+
"#modal-edit-ongkir>div{max-height:92vh;overflow-y:auto}"+
".zn-add{width:100%;padding:9px;border:1px dashed #a78bfa;border-radius:14px;background:transparent;color:#7c3aed;font-size:11px;font-weight:900}"+
".zn-res{border-radius:20px;padding:16px;text-align:center;color:#fff;background:linear-gradient(135deg,#f59e0b,#f97316);box-shadow:0 10px 22px rgba(245,158,11,.3)}.zn-res h3{font-size:24px;font-weight:900;margin:0}.zn-res small{font-size:10px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;opacity:.9}.zn-res .zn-note{background:rgba(255,255,255,.9)}"+
".zn-ls{margin:8px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.zn-ls li{display:flex;justify-content:space-between;gap:8px;font-size:10.5px;color:#475569;font-weight:700}.zn-ls li span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}";
D.head.appendChild(s)}
/* ---------- field zona (form tambah / edit) ---------- */
var ZS={add:[],edit:[]},ZQ={add:"",edit:""};
function fieldId(k){return"zn-f-"+k}
function renderField(k){var box=$(fieldId(k));if(!box)return;var sel=ZS[k],q=nz(ZQ[k]),ex=allZonas().filter(function(z){return sel.map(nz).indexOf(nz(z))<0&&(!q||nz(z).indexOf(q)>=0)});
 box.querySelector(".zn-sel").innerHTML=sel.map(function(z,i){return'<span class="zn-c" style="--h:'+hue(z)+'">'+esc(z)+'<button type="button" data-d="'+i+'" aria-label="Hapus">×</button></span>'}).join("");
 var e=box.querySelector(".zn-ex");e.innerHTML=ex.length?ex.map(function(z){return'<button type="button" style="--h:'+hue(z)+'" data-z="'+esc(z)+'">+ '+esc(z)+'</button>'}).join(""):'<span class="zn-no">'+(allZonas().length?"Tidak ada zona lain yang cocok.":"Belum ada zona. Ketik nama zona lalu tekan + Zona.")+'</span>';
 e.previousSibling&&0}
function addZ(k,v){v=String(v||"").trim();if(!v)return;var ex=allZonas().filter(function(z){return nz(z)===nz(v)})[0];v=ex||v;if(ZS[k].map(nz).indexOf(nz(v))<0)ZS[k].push(v);ZQ[k]="";var inp=$(fieldId(k)).querySelector("input");inp.value="";renderField(k)}
function mkField(k,afterId){var a=$(afterId);if(!a||$(fieldId(k)))return;var d=D.createElement("div");d.id=fieldId(k);d.className="zn-f";
 d.innerHTML='<div class="zn-l">🗺️ Zona <span style="font-weight:700;text-transform:none;letter-spacing:0">(boleh lebih dari satu)</span></div><div class="zn-sel"></div><div class="zn-in"><input type="text" placeholder="Ketik zona, mis. Zona 1" autocomplete="off" enterkeyhint="done"><button type="button">+ Zona</button></div><div class="zn-l" style="margin-top:2px">Zona yang sudah ada</div><div class="zn-ex"></div>';
 a.insertAdjacentElement("afterend",d);var inp=d.querySelector("input");
 inp.addEventListener("input",function(){ZQ[k]=inp.value;renderField(k)});
 inp.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===","){e.preventDefault();addZ(k,inp.value)}});
 d.querySelector(".zn-in button").addEventListener("click",function(){addZ(k,inp.value)});
 d.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;if(t.dataset.d!=null){ZS[k].splice(+t.dataset.d,1);renderField(k)}else if(t.dataset.z){addZ(k,t.dataset.z)}});
 renderField(k)}
W.__znGet=function(k){var f=$(fieldId(k));if(f){var inp=f.querySelector("input");if(inp&&inp.value.trim())addZ(k,inp.value)}return ZS[k].slice()};
W.__znSet=function(k,z){ZS[k]=zonaOf({zona:z});ZQ[k]="";var f=$(fieldId(k));if(f)f.querySelector("input").value="";renderField(k)};
/* ---------- daftar wilayah ---------- */
var ZF="",SELM=false,SEL={};
function inits(n){return String(n||"?").trim().charAt(0).toUpperCase()}
W.__znFilter=function(z){ZF=ZF===z?"":z;W.__znList()};
W.__znList=function(){css();var c=$("container-admin-ongkir");if(!c)return;var q0=$("admin-ongkir-search"),q=nz(q0&&q0.value);
 if(q&&c.dataset.open!=="1"){c.dataset.open="1";var bt=$("btn-toggle-ongkir-text");bt&&(bt.innerText="Tutup")}
 if(c.dataset.open!=="1"){c.innerHTML="";return}
 var L=LIST(),keys=Object.keys(L).filter(function(k){return L[k]&&L[k].wilayah}),Z=allZonas(),cnt={},none=0;
 keys.forEach(function(k){var z=zonaOf(L[k]);if(!z.length)none++;z.forEach(function(x){cnt[nz(x)]=(cnt[nz(x)]||0)+1})});
 if(ZF&&ZF!=="__none"&&!Z.some(function(z){return nz(z)===nz(ZF)}))ZF="";
 var fl=keys.filter(function(k){var it=L[k],z=zonaOf(it);if(ZF==="__none"){if(z.length)return false}else if(ZF&&!z.some(function(x){return nz(x)===nz(ZF)}))return false;
  if(q&&nz(it.wilayah).indexOf(q)<0&&!z.some(function(x){return nz(x).indexOf(q)>=0}))return false;return true}).sort(function(a,b){return cmp(L[a].wilayah,L[b].wilayah)});
 var h='';
 if(Z.length){h+='<div class="zn-fl"><button type="button" class="'+(ZF?"":"on")+'" onclick="__znFilter(\'\')">Semua <b>'+keys.length+'</b></button>'+Z.map(function(z){return'<button type="button" class="'+(nz(ZF)===nz(z)?"on":"")+'" data-z="'+esc(z)+'">🗺️ '+esc(z)+' <b>'+(cnt[nz(z)]||0)+'</b></button>'}).join("")+(none?'<button type="button" class="'+(ZF==="__none"?"on":"")+'" data-z="__none">Tanpa zona <b>'+none+'</b></button>':'')+'</div>'}
 if(ZF&&ZF!=="__none"){var mx=0;fl.forEach(function(k){mx=Math.max(mx,tarifOf(L[k]))});h+='<div class="zn-hd"><span style="font-size:18px">🗺️</span><span><b>'+esc(Z.filter(function(z){return nz(z)===nz(ZF)})[0]||ZF)+'</b><br>'+fl.length+' wilayah • tarif tertinggi '+rp(mx)+' (dihitung bila searah)</span></div>'}
 var last="";
 h+='<div class="zn-lst">'+(fl.length?fl.map(function(k){var it=L[k],z=zonaOf(it),on=it.tampilKurir!==false,ch=inits(it.wilayah),sec="";if(ch!==last){last=ch;sec='<div class="zn-ab">'+esc(ch)+'</div>'}
  return sec+'<div class="zn-cd'+(SELM&&SEL[k]?" sel":"")+'"'+(SELM?' data-k="'+k+'"':'')+'><div class="zn-top">'+(SELM?'<span class="zn-ck">✓</span>':'')+'<span class="zn-ic">'+esc(ch)+'</span><span class="zn-nm"><b>'+esc(it.wilayah)+'</b><small style="color:'+(on?"#059669":"#94a3b8")+'">'+(on?"● Tampil di kurir":"○ Disembunyikan dari kurir")+'</small></span><span class="zn-tf">'+rp(tarifOf(it))+'</span></div>'+
  '<div class="zn-zs">'+(z.length?z.map(chip).join(""):'<span class="zn-no">Belum ada zona</span>')+'</div>'+
  (SELM?'':'<div class="zn-act"><button type="button" class="v'+(on?"":" off")+'" onclick="setOngkirKurir(\''+k+'\','+(!on)+')">'+(on?"👁 Tampil":"🙈 Sembunyi")+'</button><button type="button" class="e" onclick="editDataOngkir(\''+k+'\')">Edit</button><button type="button" class="h" onclick="hapusDataOngkir(\''+k+'\')">Hapus</button></div>')+'</div>'}).join(""):'<div class="zn-no" style="text-align:center;padding:16px">'+(keys.length?"Tidak ada wilayah yang cocok.":"Belum ada data ongkir.")+'</div>')+'</div>';
 c.innerHTML=h;
 var fb=c.querySelector(".zn-fl");fb&&fb.addEventListener("click",function(e){var b=e.target.closest("button[data-z]");b&&W.__znFilter(b.dataset.z)});
 if(SELM&&!c.__sel){c.__sel=1;c.addEventListener("click",function(e){var cd=e.target.closest(".zn-cd[data-k]");if(!cd||!SELM)return;var k=cd.dataset.k;if(SEL[k])delete SEL[k];else SEL[k]=1;cd.classList.toggle("sel",!!SEL[k]);bar()})}
 bar()};
W.__znVisKeys=function(){var c=$("container-admin-ongkir");return c?[].map.call(c.querySelectorAll(".zn-cd[data-k]"),function(x){return x.dataset.k}):[]};
/* ---------- toolbar, pilih, popup ---------- */
function selKeys(){return Object.keys(SEL).filter(function(k){return SEL[k]&&LIST()[k]})}
function bar(){var b=$("zn-bar");if(!SELM){b&&b.remove();return}var n=selKeys().length;
 if(!b){b=D.createElement("div");b.id="zn-bar";b.className="zn-bar";D.body.appendChild(b);b.addEventListener("click",function(e){var t=e.target.closest("button");if(!t||t.disabled)return;var a=t.dataset.a;
  if(a==="all"){var ks=W.__znVisKeys(),all=ks.every(function(k){return SEL[k]});ks.forEach(function(k){if(all)delete SEL[k];else SEL[k]=1});W.__znList()}
  else if(a==="done")selMode(false);else if(a)aksi(a)})}
 b.innerHTML='<div class="t"><span>'+n+' wilayah dipilih</span><span><button data-a="all">Pilih semua</button><button data-a="done">Selesai</button></span></div><div class="g"><button data-a="masuk" '+(n?"":"disabled")+'>➕ Masukkan zona</button><button class="m" data-a="pindah" '+(n?"":"disabled")+'>🔁 Pindahkan zona</button><button class="r" data-a="batal" '+(n?"":"disabled")+'>🚫 Batalkan zona</button></div>'}
function selMode(on){SELM=!!on;SEL={};var c=$("container-admin-ongkir");if(c){if(on&&c.dataset.open!=="1"){c.dataset.open="1";var bt=$("btn-toggle-ongkir-text");bt&&(bt.innerText="Tutup")}}
 var pb=$("zn-pilih");pb&&(pb.innerHTML=SELM?"✖ Batal Pilih":"☑ Pilih");W.__znList()}
function sheet(inner){css();var ov=D.createElement("div");ov.className="zn-ov ph-ov";ov.innerHTML='<div class="zn-sh">'+inner+'</div>';D.body.appendChild(ov);
 ov.addEventListener("click",function(e){if(e.target===ov||e.target.closest(".zn-x"))ov.remove()});return ov}
function msg(t){W.toast&&W.toast(t)}
function pad2(){return""}
function aksi(mode){var ks=selKeys();if(!ks.length)return;var L=LIST(),pick={},pool;
 if(mode==="batal"){var m={};ks.forEach(function(k){zonaOf(L[k]).forEach(function(z){m[nz(z)]=z})});pool=Object.keys(m).map(function(k){return m[k]}).sort(cmp)}else pool=allZonas();
 var T={masuk:["Masukkan ke Zona","Zona terpilih akan ditambahkan ke "+ks.length+" wilayah (zona lamanya tetap ada)."],pindah:["Pindahkan Zona","Zona lama "+ks.length+" wilayah diganti dengan zona yang dipilih."],batal:["Batalkan Zona","Lepas zona yang dipilih dari "+ks.length+" wilayah."]}[mode];
 var ov=sheet('<button class="zn-x" type="button">✕</button><h4>'+T[0]+'</h4><p>'+T[1]+(mode==="batal"?"":" Boleh pilih lebih dari satu.")+'</p><div class="zn-pk"></div>'+(mode==="batal"?'<button type="button" class="zn-ck-all" style="border:0;background:transparent;color:#e11d48;font-size:11.5px;font-weight:900;margin:-4px 0 10px;padding:0">Lepas semua zona dari wilayah terpilih</button>':'<input class="zn-inp" placeholder="+ Zona baru (opsional), mis. Zona 3" autocomplete="off">')+'<button type="button" class="zn-btn'+(mode==="batal"?" red":"")+'" disabled>'+(mode==="batal"?"Batalkan Zona":"Terapkan")+'</button>');
 var pk=ov.querySelector(".zn-pk"),go=ov.querySelector(".zn-btn"),inp=ov.querySelector(".zn-inp"),allMode=false;
 function draw(){pk.innerHTML=pool.length?pool.map(function(z){return'<button type="button" style="--h:'+hue(z)+'" data-z="'+esc(z)+'" class="'+(pick[nz(z)]?"on":"")+'">'+esc(z)+'</button>'}).join(""):'<span class="zn-no">'+(mode==="batal"?"Wilayah terpilih belum punya zona.":"Belum ada zona. Ketik nama zona baru di bawah.")+'</span>';
  go.disabled=!(allMode||Object.keys(pick).length||(inp&&inp.value.trim()))}
 pk.addEventListener("click",function(e){var b=e.target.closest("button[data-z]");if(!b)return;var k=nz(b.dataset.z);if(pick[k])delete pick[k];else pick[k]=b.dataset.z;allMode=false;draw()});
 inp&&inp.addEventListener("input",draw);
 var ca=ov.querySelector(".zn-ck-all");ca&&ca.addEventListener("click",function(){allMode=true;pick={};go.disabled=false;pk.querySelectorAll("button").forEach(function(b){b.classList.add("on")})});
 draw();
 go.addEventListener("click",function(){var chosen=Object.keys(pick).map(function(k){return pick[k]});if(inp&&inp.value.trim()){var nn=inp.value.trim(),ex=allZonas().filter(function(z){return nz(z)===nz(nn)})[0];nn=ex||nn;if(chosen.map(nz).indexOf(nz(nn))<0)chosen.push(nn);if(!ex)push(ref(db,"ongkir_zona"),{nama:nn}).catch(function(){})}
  var up={},cnt=0;ks.forEach(function(k){var cur=zonaOf(L[k]),nw;
   if(mode==="masuk"){nw=cur.slice();chosen.forEach(function(z){if(nw.map(nz).indexOf(nz(z))<0)nw.push(z)})}
   else if(mode==="pindah"){nw=chosen.slice()}
   else{nw=allMode?[]:cur.filter(function(z){return chosen.map(nz).indexOf(nz(z))<0})}
   if(JSON.stringify(nw)!==JSON.stringify(cur)){up["ongkir_wilayah/"+k+"/zona"]=nw.length?nw:null;L[k].zona=nw.length?nw:null;cnt++}});
  ov.remove();if(!cnt){msg("Tidak ada perubahan.");return}
  update(ref(db),up).then(function(){msg(cnt+" wilayah diperbarui.")}).catch(function(e){msg("Gagal menyimpan: "+(e&&e.message||e))});selMode(false)})}
function tambahZona(){var ov=sheet('<button class="zn-x" type="button">✕</button><h4>Tambah Zona</h4><p>Buat nama zona baru. Wilayahnya bisa dimasukkan lewat menu Pilih atau saat Tambah/Edit ongkir.</p><input class="zn-inp" placeholder="Nama zona, mis. Zona 1" autocomplete="off" enterkeyhint="done"><button type="button" class="zn-btn">Simpan Zona</button>'),inp=ov.querySelector("input"),b=ov.querySelector(".zn-btn");
 function ok(){var n=inp.value.trim().replace(/\s+/g," ");if(!n)return msg("Isi nama zona.");if(allZonas().some(function(z){return nz(z)===nz(n)}))return msg("Zona itu sudah ada.");
  push(ref(db,"ongkir_zona"),{nama:n}).then(function(){msg("Zona ditambahkan.")}).catch(function(e){msg("Gagal: "+(e&&e.message||e))});ov.remove();W.__znList()}
 b.addEventListener("click",ok);inp.addEventListener("keydown",function(e){e.key==="Enter"&&ok()});setTimeout(function(){inp.focus()},120)}
function editZona(){var Z=allZonas();if(!Z.length)return msg("Belum ada zona. Tambah zona dulu.");var L=LIST();
 var ov=sheet('<button class="zn-x" type="button">✕</button><h4>Edit Zona</h4><p>Ubah nama zona. Wilayah di dalam zona tetap sama dan ikut memakai nama baru.</p><div class="zn-erl">'+Z.map(function(z,i){var n=Object.keys(L).filter(function(k){return zonaOf(L[k]).some(function(x){return nz(x)===nz(z)})}).length;return'<div class="zn-er" data-o="'+esc(z)+'"><input value="'+esc(z)+'" autocomplete="off"><small>'+n+'</small><button type="button" class="s">Simpan</button><button type="button" class="d">🗑</button></div>'}).join("")+'</div>');
 ov.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;var row=t.closest(".zn-er");if(!row)return;var old=row.dataset.o;
  if(t.classList.contains("s"))renameZona(old,row.querySelector("input").value,ov);
  else if(t.classList.contains("d")){var n=row.querySelector("small").textContent;(W.showConfirm?W.showConfirm('Hapus "'+old+'"? Zona ini dilepas dari '+n+' wilayah (wilayahnya tidak dihapus).'):Promise.resolve(true)).then(function(y){y&&delZona(old,ov)})}})}
function mapZona(fn){var L=LIST(),up={};Object.keys(L).forEach(function(k){var cur=zonaOf(L[k]);if(!cur.length)return;var nw=fn(cur);if(JSON.stringify(nw)!==JSON.stringify(cur)){up["ongkir_wilayah/"+k+"/zona"]=nw.length?nw:null;L[k].zona=nw.length?nw:null}});return up}
function regKeys(name){return Object.keys(REG).filter(function(k){return nz(REG[k]&&REG[k].nama)===nz(name)})}
function renameZona(old,nw,ov){nw=String(nw||"").trim().replace(/\s+/g," ");if(!nw)return msg("Nama zona tidak boleh kosong.");if(nw===old)return;
 if(nz(nw)!==nz(old)&&allZonas().some(function(z){return nz(z)===nz(nw)}))return msg("Nama zona itu sudah dipakai.");
 var up=mapZona(function(cur){return cur.map(function(z){return nz(z)===nz(old)?nw:z})});
 var keys=regKeys(old);keys.forEach(function(k){up["ongkir_zona/"+k+"/nama"]=nw;if(REG[k])REG[k].nama=nw});
 if(ZF&&nz(ZF)===nz(old))ZF=nw;
 var done=function(){msg('Zona diubah menjadi "'+nw+'".');ov&&ov.remove();W.__znList()};
 if(!Object.keys(up).length){done();return}
 update(ref(db),up).then(done).catch(function(e){msg("Gagal menyimpan: "+(e&&e.message||e))})}
function delZona(old,ov){var up=mapZona(function(cur){return cur.filter(function(z){return nz(z)!==nz(old)})});regKeys(old).forEach(function(k){up["ongkir_zona/"+k]=null;delete REG[k]});if(ZF&&nz(ZF)===nz(old))ZF="";
 var done=function(){msg("Zona dihapus.");ov&&ov.remove();W.__znList()};if(!Object.keys(up).length){done();return}update(ref(db),up).then(done).catch(function(e){msg("Gagal: "+(e&&e.message||e))})}
function mkToolbar(){var q=$("admin-ongkir-search");if(!q||$("zn-tb"))return;var d=D.createElement("div");d.id="zn-tb";d.className="zn-tb";d.innerHTML='<button type="button" class="p" id="zn-new">＋ Zona</button><button type="button" id="zn-ed">✏️ Edit Zona</button><button type="button" id="zn-pilih">☑ Pilih</button>';q.insertAdjacentElement("afterend",d);
 $("zn-new").onclick=tambahZona;$("zn-ed").onclick=editZona;$("zn-pilih").onclick=function(){selMode(!SELM)}}
/* ---------- rumus ---------- */
function fmtN(n){return(Math.round(n)||0).toLocaleString("id-ID")}
function note(id,html){var d=$(id);if(!d)return;var n=d.parentElement.querySelector(".zn-note");if(!n){n=D.createElement("div");n.className="zn-note";d.insertAdjacentElement("afterend",n)}n.innerHTML=html;n.style.display=html?"":"none"}
/* 2 titik: searah (zona sama) -> tertinggi; beda zona -> asal+tujuan-6000 */
W.__ongkir2=function(asal,tujuan,ta,tt,dispId){css();var A=find(asal),B=find(tujuan),hasil,msg;
 var miss=(!A?'<br>⚠️ <b>'+esc(asal)+'</b> tidak ada di daftar wilayah (dihitung Rp 0)':'')+(!B?'<br>⚠️ <b>'+esc(tujuan)+'</b> tidak ada di daftar wilayah (dihitung Rp 0)':'');
 if(A&&B&&share(A,B)){hasil=Math.max(ta,tt);msg='🟢 <b>Searah</b> ('+shared(A,B).map(esc).join(", ")+') → ambil ongkir <b>tertinggi</b> (wilayah terjauh): '+esc(ta>=tt?A.wilayah:B.wilayah)+' '+rp(hasil)}
 else{hasil=ta+tt-6000;msg='🔀 <b>Beda arah</b> → asal + tujuan − 6.000<br>'+fmtN(ta)+' + '+fmtN(tt)+' − 6.000 = <b>'+rp(Math.max(0,hasil))+'</b>'}
 dispId==="admin-ongkir-display-normal"&&note(dispId,msg+miss);return hasil};
/* multi: asal, titik..., tujuan */
function calcMulti(names){var items=names.map(find),t=items.map(tarifOf),n=names.length,par=names.map(function(_,i){return i});
 function f(i){while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i}
 for(var i=0;i<n;i++)for(var j=i+1;j<n;j++)if(items[i]&&items[j]&&share(items[i],items[j]))par[f(j)]=f(i);
 var g={};for(var k=0;k<n;k++){var r=f(k);(g[r]=g[r]||[]).push(k)}
 var G=Object.keys(g).map(function(r){var idx=g[r],mx=Math.max.apply(null,idx.map(function(x){return t[x]}));return{idx:idx,tarif:mx}}),ng=G.length,sum=G.reduce(function(a,x){return a+x.tarif},0),hasil,rumus;
 if(ng===1){hasil=G[0].tarif;rumus="Semua searah → ongkir tertinggi"}
 else if(ng===2){hasil=sum-6000;rumus=G.map(function(x){return fmtN(x.tarif)}).join(" + ")+" − 6.000"}
 else{hasil=sum-6000-ng*1000;rumus=G.map(function(x){return fmtN(x.tarif)}).join(" + ")+" − 6.000 (dasar) − "+fmtN(ng*1000)+" ("+ng+" titik)"}
 return{items:items,t:t,G:G,ng:ng,hasil:Math.max(0,hasil),rumus:rumus,miss:names.filter(function(_,i){return!items[i]})}}
/* ---------- UI 2> arah (admin) ---------- */
var ST=["","",""],OPEN=-1;
function lbl(i){return i===0?"Asal":i===ST.length-1?"Tujuan":(ST.length>3?"Titik "+i:"Titik")}
function renderMulti(){var b=$("zn-multi");if(!b)return;
 b.innerHTML='<h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">Cek Ongkir 2&gt; Arah</h3><div class="zn-note" style="background:#fffbeb;margin:0">Rumus: <b>asal + titik + … + tujuan − 6.000 − (jumlah titik × 1.000)</b>. Wilayah yang satu zona dianggap searah (diambil yang tertinggi).</div>'+
 ST.map(function(v,i){var last=i===ST.length-1;return'<div class="zn-row" data-i="'+i+'"><span class="n">'+(i+1)+'</span><input type="text" placeholder="'+lbl(i)+'" value="'+esc(v)+'" autocomplete="off">'+((i>0&&!last&&ST.length>3)?'<button type="button" class="x" data-x="'+i+'" aria-label="Hapus titik">×</button>':'')+'<div class="zn-sg hidden" style="display:none"></div></div>'}).join("")+
 '<button type="button" class="zn-add" id="zn-addt">+ Tambah Titik</button><div style="display:grid;grid-template-columns:1fr auto;gap:8px"><button type="button" id="zn-go" class="w-full py-2 bg-amber-500 text-white text-xs font-bold rounded-xl uppercase">Hitung</button><button type="button" id="zn-clr" class="px-4 py-2 bg-slate-100 text-slate-500 dark:bg-slate-800 text-xs rounded-xl">Clear</button></div><div id="zn-out"></div>'}
function sugFor(row){var i=+row.dataset.i,inp=row.querySelector("input"),box=row.querySelector(".zn-sg"),q=nz(inp.value);ST[i]=inp.value;
 if(!q){box.style.display="none";return}var L=LIST(),m=Object.keys(L).map(function(k){return L[k]}).filter(function(it){return it&&it.wilayah&&visible(it)&&nz(it.wilayah).indexOf(q)>=0}).sort(function(a,b){return cmp(a.wilayah,b.wilayah)}).slice(0,8);
 if(!m.length){box.style.display="none";return}box.innerHTML=m.map(function(it){return'<div data-n="'+esc(it.wilayah)+'"><span>'+esc(it.wilayah)+'<br><span style="font-size:10px;color:#059669">'+rp(tarifOf(it))+'</span></span><small>'+zonaOf(it).map(chip).join("")+'</small></div>'}).join("");box.style.display="block"}
function bindMulti(){var b=$("zn-multi");if(!b||b.__b)return;b.__b=1;
 b.addEventListener("input",function(e){var r=e.target.closest(".zn-row");r&&e.target.tagName==="INPUT"&&sugFor(r)});
 b.addEventListener("click",function(e){var t=e.target;
  var s=t.closest(".zn-sg div");if(s){var r=s.closest(".zn-row"),i=+r.dataset.i;ST[i]=s.dataset.n;r.querySelector("input").value=s.dataset.n;r.querySelector(".zn-sg").style.display="none";return}
  var x=t.closest("[data-x]");if(x){ST.splice(+x.dataset.x,1);renderMulti();return}
  if(t.closest("#zn-addt")){ST.splice(ST.length-1,0,"");renderMulti();var rs=b.querySelectorAll(".zn-row input");rs[ST.length-2]&&rs[ST.length-2].focus();return}
  if(t.closest("#zn-clr")){ST=["","",""];renderMulti();return}
  if(t.closest("#zn-go")){W.__znMulti()}
  b.querySelectorAll(".zn-sg").forEach(function(z){z.style.display="none"})})}
W.__znMulti=function(){css();var out=$("zn-out");if(!out)return;var names=ST.map(function(v){return String(v||"").trim()});
 if(names.some(function(n){return!n})){W.toast&&W.toast("Lengkapi semua kolom (asal, titik, tujuan).");return}
 var r=calcMulti(names);
 out.innerHTML='<div class="zn-res"><small>Estimasi ongkir '+names.length+' titik</small><h3>'+rp(r.hasil)+'</h3><div class="zn-note"><b>'+esc(r.rumus)+'</b> = <b>'+rp(r.hasil)+'</b>'+(r.miss.length?'<br>⚠️ Tidak ada di daftar (dihitung Rp 0): '+r.miss.map(esc).join(", "):'')+
 '<ul class="zn-ls">'+names.map(function(n,i){var it=r.items[i];return'<li><span>'+(i+1)+'. '+esc(n)+'</span><span>'+rp(r.t[i])+'</span></li>'+(it&&zonaOf(it).length?'<li style="margin-top:-2px"><span>'+zonaOf(it).map(chip).join(" ")+'</span><span></span></li>':'')}).join("")+'</ul></div></div>'};
/* ---------- init ---------- */
try{onValue(ref(db,"ongkir_zona"),function(sn){REG=sn.val()||{};var c=$("container-admin-ongkir");c&&c.dataset.open==="1"&&!SELM&&W.__znList()})}catch(e){}
function init(){css();var me=$("modal-edit-ongkir");me&&D.body.appendChild(me);mkToolbar();mkField("add","ongkir-tarif");mkField("edit","edit-ongkir-tarif");
 var rb=document.querySelector('button[onclick="showAdminOngkirMode(\'rahasia\')"]');rb&&(rb.textContent="2> Arah");
 var r=$("admin-ongkir-rahasia");if(r&&!$("zn-multi")){r.innerHTML='<div id="zn-multi" class="space-y-2.5"></div>';renderMulti();bindMulti()}
 var fl=$("container-admin-ongkir");if(fl&&!fl.__z){fl.__z=1}}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",init);else init();
/* render ulang daftar ketika data berubah (poll ringan sampai ada) */
var lastSig="";setInterval(function(){if(D.hidden)return;var c=$("container-admin-ongkir");if(SELM&&c&&!c.offsetParent)selMode(false);if(!c||c.dataset.open!=="1")return;var L=LIST(),sig=Object.keys(L).length+"|"+JSON.stringify(Object.values(L).map(function(x){return x&&[x.wilayah,x.tarif,x.zona,x.tampilKurir]}));if(sig!==lastSig){lastSig=sig;if(!c.querySelector("input:focus"))W.__znList()}},2500);
})();

/* tampilan kotak ceklis */
(function(){var s=document.createElement("style");s.textContent=".zn-ck{border-radius:7px}.zn-pk{display:grid;grid-template-columns:1fr 1fr;gap:8px}.zn-pk button{display:flex;align-items:center;gap:8px;border-radius:14px;text-align:left;padding:11px}.zn-pk button:before{content:'';flex:none;width:18px;height:18px;border-radius:6px;border:2px solid currentColor;display:grid;place-items:center;font-size:12px}.zn-pk button.on:before{content:'\\2713'}.zn-pk .zn-no{grid-column:1/-1}#modal-edit-ongkir{z-index:10030}";document.head.appendChild(s)})();
