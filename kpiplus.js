import{db,ref}from"./drive.js";
import{get,query,orderByKey,startAt,endAt}from"./fb.js";
(function(){
var W=window,D=document;
function nz(v){return String(v==null?"":v).trim().toLowerCase()}
function nk(v){return String(v||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function C(){try{return W.sdGetCloud()||{}}catch(e){return{}}}
function today(){try{return W.sdKpi.today()}catch(e){return new Date().toISOString().slice(0,10)}}
function rp(v){return"Rp "+Number(v||0).toLocaleString("id-ID")}
function ini(n){var p=String(n||"?").trim().split(/\s+/);return(p.length>1?p[0][0]+p[1][0]:p[0][0]).toUpperCase()}
function tglId(t){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t||"");return m?m[3]+"/"+m[2]:String(t||"")}
function dim(b){var m=/^(\d{4})-(\d{2})$/.exec(b);return m?new Date(Date.UTC(+m[1],+m[2],0)).getUTCDate():30}
function prevB(b){var m=/^(\d{4})-(\d{2})$/.exec(b);if(!m)return b;var y=+m[1],mo=+m[2]-1;if(!mo){mo=12;y--}return y+"-"+String(mo).padStart(2,"0")}
var SH={pagi:"Pagi",siang:"Siang",sore_malam:"Sore/Malam"},HARI=["minggu","senin","selasa","rabu","kamis","jumat","sabtu"];
/* ---- kurir aktif ---- */
var _as=null,_at=0;
W.__kurirAktifSet=function(){var n=Date.now();if(_as&&n-_at<1500)return _as;var s=new Set,l={};try{l=W.getCloudKurirList()||{}}catch(e){}
 for(var id in l){var u=l[id];if(!u||u.role!=="kurir"||(u.status&&u.status!=="aktif"))continue;s.add(nz(u.username));s.add(nz(id))}
 _as=s;_at=n;return s};
/* ---- piket ---- */
var PK={};W.__kpPK=PK;
function loadPiket(b){var e=PK[b];if(e&&Date.now()-e.at<(e.err?6e4:3e5))return;PK[b]={at:Date.now(),j:null,k:null,err:0,busy:1};
 var prm=Promise.all([get(ref(db,"piket_jadwal")),get(query(ref(db,"piket_konfirmasi"),orderByKey(),startAt(b+"-01"),endAt(b+"-31")))]);
 prm.then(function(r){PK[b]={at:Date.now(),j:r[0].exists()?r[0].val():{},k:r[1].exists()?r[1].val():{},err:0};refresh()}).catch(function(){PK[b]={at:Date.now(),j:null,k:null,err:1}})}
var _rt=0;
function refresh(){clearTimeout(_rt);_rt=setTimeout(function(){try{var a=D.getElementById("screen-admin-kpi");if(a&&a.classList.contains("active")&&W.renderKPISection)W.renderKPISection(W.__kpiSec||"penghargaan");var s=D.getElementById("screen-statistik");if(s&&s.classList.contains("active")&&W.renderStatistikKurir)W.renderStatistikKurir()}catch(e){}},400)}
/* ---- index absensi/jadwal/testimoni per bulan ---- */
var IX=null;
function idx(b){var c=C(),now=Date.now();if(IX&&IX.b===b&&IX.a===c.absen&&IX.j===c.jadwal&&IX.t2===c.testi&&now-IX.t<2000)return IX;
 var abs=new Map,jad=new Map,tes=[],any=0;function add(m,k,o){if(!k)return;var a=m.get(k);a?a.push(o):m.set(k,[o])}
 Object.values(c.absen||{}).forEach(function(a){if(!a||String(a.tanggal||"").slice(0,7)!==b)return;any++;var ks={};[a.namaKurir,a.nama,a.username,a.kurirUsername,a.idKurir,a.kurirId].forEach(function(x){x=nz(x);if(x&&!ks[x]){ks[x]=1;add(abs,x,a)}})});
 Object.values(c.jadwal||{}).forEach(function(j){if(!j)return;var m=String(j.tanggalMulai||j.tanggal||"").trim(),e=String(j.tanggalSelesai||m).trim();if(!m||m.slice(0,7)>b||e.slice(0,7)<b)return;var ks={};[j.nama,j.namaKurir,j.kurirNama,j.username,j.kurirUsername,j.idKurir,j.kurirId].forEach(function(x){x=nz(x);if(x&&!ks[x]){ks[x]=1;add(jad,x,j)}})});
 Object.values(c.testi||{}).forEach(function(t){if(!t||!t.nama||!t.timestamp)return;var d;try{d=new Date(t.timestamp).toISOString().slice(0,7)}catch(e){return}if(d!==b)return;var r=Math.min(5,Math.max(0,parseInt(t.rating)||0));if(r)tes.push({k:nk(t.nama),r:r})});
 IX={b:b,t:now,a:c.absen,j:c.jadwal,t2:c.testi,abs:abs,jad:jad,tes:tes,any:any};return IX}
function kpiX(b,who){var ix=idx(b),keys=[nz(who.nama),nz(who.username),nz(who.id)].filter(Boolean),seen=new Set,A=[],J=[];
 keys.forEach(function(k){(ix.abs.get(k)||[]).forEach(function(a){if(!seen.has(a)){seen.add(a);A.push(a)}});(ix.jad.get(k)||[]).forEach(function(j){if(!seen.has(j)){seen.add(j);J.push(j)}})});
 var td=today(),res={alfa:[],lupaMasuk:[],lupaPulang:[],tdkPiket:[],detail:[],b:{1:0,2:0,3:0,4:0,5:0},n:0},days=dim(b),y=+b.slice(0,4),mo=+b.slice(5,7);
 var start=b+"-01";if(who.tglGabung){try{var g=new Date(who.tglGabung);g.setDate(g.getDate()+1);var gs=g.toISOString().slice(0,10);if(gs>start)start=gs}catch(e){}}
 var lr={};J.forEach(function(j){var jn=nz(j.jenisOff);if(jn!=="off reguler"&&jn!=="izin"&&jn!=="sakit")return;var m0=String(j.tanggalMulai||j.tanggal||"").trim(),e0=String(j.tanggalSelesai||m0).trim(),s0=new Date(m0+"T00:00:00Z"),f0=new Date(e0+"T00:00:00Z");if(isNaN(s0)||isNaN(f0))return;for(var d0=s0,i0=0;d0<=f0&&i0<62;d0=new Date(d0.getTime()+864e5),i0++){lr[d0.toISOString().slice(0,10)]=1}});A.forEach(function(a){var st=nz(a.status);if((st==="izin"||st==="sakit"||st==="off")&&a.tanggal)lr[String(a.tanggal).trim()]=1});
 if(ix.any){var hadir={},libur={};
  A.forEach(function(a){var t=String(a.tanggal||"").trim();if(!t)return;if(a.jamMasuk||a.jamPulang)hadir[t]=1;
   if(a.jamPulang&&!a.jamMasuk){res.lupaMasuk.push(t);res.detail.push({tgl:t,jenis:"Lupa absen masuk"})}
   else if(a.jamMasuk&&!a.jamPulang&&t<td){res.lupaPulang.push(t);res.detail.push({tgl:t,jenis:"Lupa absen pulang"})}});
  J.forEach(function(j){var jn=nz(j.jenisOff);if(jn!=="off reguler"&&jn!=="izin"&&jn!=="sakit")return;var m=String(j.tanggalMulai||j.tanggal||"").trim(),e=String(j.tanggalSelesai||m).trim();libur[m]=1;var s=new Date(m+"T00:00:00Z"),f=new Date(e+"T00:00:00Z");if(isNaN(s)||isNaN(f))return;for(var d=s,i=0;d<=f&&i<62;d=new Date(d.getTime()+864e5),i++){0}});
  for(var d=1;d<=days;d++){var t=b+"-"+String(d).padStart(2,"0");if(t>=td)break;if(t<start)continue;if(!hadir[t]&&!libur[t]){res.alfa.push(t);res.detail.push({tgl:t,jenis:"Alfa"})}}}
 /* piket */
 var lrx=lr||{};var pk=PK[b];if(!pk)loadPiket(b);else if(pk.j){var wk=function(k,v){return nz(k)===nz(who.username)||nz(k)===nz(who.id)||(v&&nz(v.nama)===nz(who.nama))};
  for(var d2=1;d2<=days;d2++){var t2=b+"-"+String(d2).padStart(2,"0");if(t2>=td||t2<start||lrx[t2])continue;var hr=HARI[new Date(Date.UTC(y,mo-1,d2)).getUTCDay()],hs=pk.j[hr];if(!hs)continue;
   for(var sh in hs){var ent=hs[sh];if(!ent||typeof ent!=="object")continue;if(sh==="sore_malam"){var yd=new Date(td+"T00:00:00Z");yd=new Date(yd.getTime()-864e5).toISOString().slice(0,10);if(t2>=yd)continue}
    var mine=Object.keys(ent).some(function(k){return wk(k,ent[k])});if(!mine)continue;var kf=(pk.k||{})[t2+"_"+sh];var done=kf&&Object.keys(kf).some(function(k){return wk(k,kf[k])});
    if(!done){res.tdkPiket.push(t2);res.detail.push({tgl:t2,jenis:"Tidak piket ("+(SH[sh]||sh)+")"})}}}}
 var wkeys=[nk(who.nama),nk(who.username)].filter(Boolean),V={5:1,4:.75,3:.5,2:.25,1:0},sv=0;
 ix.tes.forEach(function(t){var ok=wkeys.some(function(w){return t.k===w||(t.k.length>=4&&(w.indexOf(t.k+" ")===0||t.k.indexOf(w+" ")===0))});if(ok){res.b[t.r]++;res.n++;sv+=V[t.r]}});
 res.testiScore=12*(sv+1)/(res.n+2);
 res.disiplinScore=Math.max(0,16-4*res.alfa.length-1.5*(res.lupaMasuk.length+res.lupaPulang.length)-2*res.tdkPiket.length);
 res.detail.sort(function(a,b){return b.tgl<a.tgl?-1:b.tgl>a.tgl?1:0});return res}
W.__kpiX=kpiX;
/* ---- performa harian (konsistensi) ---- */
var PF=null;
function perf(b){var c=C(),now=Date.now();if(PF&&PF.b===b&&PF.n===c.nota&&PF.m===c.mitra&&now-PF.t<2000)return PF;var mp={},norm=c.norm;
 function g(u){return mp[u]||(mp[u]={nd:{},inc:0,md:{},ms:{},ol:0})}
 Object.values(c.nota||{}).forEach(function(n){if(!n||!n.tanggalRaw||!n.kurirUsername||String(n.tanggalRaw).slice(0,7)!==b)return;var o=g(nz(n.kurirUsername));o.nd[n.tanggalRaw]=1;try{if(norm&&norm(n.status)==="ol")o.ol++}catch(e){}});
 Object.values(c.mitra||{}).forEach(function(l){if(!l||!l.tglRaw||!l.kurirUsername||String(l.tglRaw).slice(0,7)!==b)return;var o=g(nz(l.kurirUsername));o.md[l.tglRaw]=1;var k=nz(l.mitraNama);if(k)o.ms[k]=(o.ms[k]||0)+(parseInt(l.trxInput)||0)});
 PF={b:b,t:now,n:c.nota,m:c.mitra,map:mp};return PF}
/* ---- data baris ---- */
function rows(b){var r;try{r=W.sdKpi.build(b)||[]}catch(e){r=[]}var pf=perf(b).map,td=today(),cur=td.slice(0,7)===b,el=cur?Math.max(1,+td.slice(8,10)-1):dim(b);if(!cur&&b>td.slice(0,7))el=1;
 return r.map(function(x){var p=pf[nz(x.username)]||{nd:{},md:{},ms:{},ol:0},off=(x.totalOff||0)+(x.totalIzin||0)+(x.totalSakit||0),kerja=Math.max(1,el-off);
  x.ol=p.ol||0;x.hariNota=Object.keys(p.nd).length;x.hariMitra=Object.keys(p.md).length;x.nMitra=Object.keys(p.ms).length;x.el=el;x.kerja=kerja;x.offAll=off;x.avgNota=(x.totalNota||0)/el;
  var n5=x.b5||0,n=x.nTesti||0,avg=n?((x.b5*5+x.b4*4+x.b3*3+x.b2*2+x.b1)/n):0;x.avgStar=avg;return x})}
function prestasi(L){var mx=function(k){return Math.max(1,Math.max.apply(null,L.map(function(x){return x[k]||0})))},mP=mx("totalPenghasilan"),mA=mx("avgNota"),mT=mx("trxMitra"),mM=mx("nMitra"),m5=mx("b5");
 L.forEach(function(x){var pel=Math.min(1,(x.alfa||0)*.25+((x.lupaMasuk||0)+(x.lupaPulang||0))*.1+(x.tdkPiket||0)*.15),A=Math.min(1,(x.hadir||0)/x.kerja)*(1-pel),Kp=Math.min(1,x.hariNota/x.kerja),Kt=Math.min(1,x.hariMitra/x.kerja),
  P=.6*(x.totalPenghasilan/mP)+.4*Kp,N=x.avgNota/mA,T=.5*(x.trxMitra/mT)+.3*Kt+.2*(x.nMitra/mM),O=1-Math.min(1,x.offAll/4),S=x.nTesti?(.6*(x.b5/m5)+.4*(x.avgStar/5)):.3;
  var base=100*(.24*A+.18*P+.14*N+.16*T+.08*O+.2*S),pn=Math.min(.5,(x.alfa||0)*.08+((x.lupaMasuk||0)+(x.lupaPulang||0))*.03+(x.tdkPiket||0)*.05);x.penPoin=Math.round(base*pn*10)/10;x.prestasi=Math.round(base*(1-pn)*10)/10});return L}
/* ---- CSS ---- */
function css(){if(D.getElementById("kp-css"))return;var s=D.createElement("style");s.id="kp-css";s.textContent=
".kp{display:flex;flex-direction:column;gap:12px}.kp *{box-sizing:border-box}.kp-card{background:#fff;border:1px solid #e8eef6;border-radius:20px;padding:14px;box-shadow:0 4px 14px rgba(15,40,90,.05)}"+
".kp-h{margin:0 0 10px;font-size:10.5px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#7b8aa6;display:flex;align-items:center;gap:6px}"+
".kp-hero{position:relative;overflow:hidden;border-radius:24px;padding:18px;color:#3a2600;background:linear-gradient(135deg,#ffd75e,#ffb300 60%,#ff9d00);box-shadow:0 12px 28px rgba(255,170,0,.32)}"+
".kp-hero:before{content:'';position:absolute;right:-30px;top:-40px;width:140px;height:140px;border-radius:50%;background:rgba(255,255,255,.22)}"+
".kp-hr{position:relative;display:flex;gap:14px;align-items:center}.kp-av{flex:none;width:66px;height:66px;border-radius:21px;background:rgba(255,255,255,.4);border:3px solid rgba(255,255,255,.6);display:grid;place-items:center;font-size:21px;font-weight:900;color:#fff;position:relative}"+
".kp-av i{position:absolute;top:-12px;right:-10px;width:28px;height:28px;border-radius:50%;background:#fff;display:grid;place-items:center;font-style:normal;font-size:15px}"+
".kp-ht{min-width:0;flex:1}.kp-ht small{display:block;font-size:9.5px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;opacity:.75}.kp-ht b{display:block;font-size:19px;font-weight:900;line-height:1.2;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".kp-sc{display:inline-block;margin-top:6px;padding:4px 11px;border-radius:99px;background:rgba(255,255,255,.5);font-size:11px;font-weight:900}"+
".kp-chips{position:relative;display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.kp-chips span{padding:4px 9px;border-radius:99px;background:rgba(255,255,255,.4);font-size:10px;font-weight:800}"+
".kp-aw{display:flex;align-items:center;gap:11px;padding:11px 12px;border:1px solid #edf1f7;border-radius:16px;background:#fafcff}"+
".kp-ai{flex:none;width:42px;height:42px;border-radius:14px;display:grid;place-items:center;font-size:20px;color:#fff;box-shadow:0 6px 14px rgba(0,0,0,.12)}.kp-at{min-width:0;flex:1}.kp-at small{display:block;font-size:9px;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#8b99b3}"+
".kp-at b{display:block;font-size:13.5px;font-weight:900;color:#16233b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kp-am{flex:none;max-width:42%;text-align:right;font-size:10px;font-weight:900;color:#2563eb;line-height:1.3}"+
".kp-aws{display:flex;flex-direction:column;gap:8px}"+
".kp-pod{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.kp-pd{border-radius:16px;padding:10px 6px;text-align:center;background:#f4f8ff;border:1px solid #e3ecfb}.kp-pd i{display:block;font-style:normal;font-size:20px}.kp-pd b{display:block;font-size:11px;font-weight:900;color:#16233b;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kp-pd small{font-size:10px;font-weight:800;color:#2563eb}"+
".kp-seg{display:flex;gap:6px;background:#eef3fb;padding:4px;border-radius:15px}.kp-seg button{flex:1;border:0;border-radius:12px;padding:9px 4px;font:800 11px inherit;font-family:inherit;color:#64748b;background:transparent}.kp-seg button.on{background:#fff;color:#16233b;box-shadow:0 2px 8px rgba(15,40,90,.1)}"+
".kp-seg.bad button.on{color:#e11d48}.kp-seg.good button.on{color:#059669}"+
".kp-t5{display:flex;flex-direction:column;gap:6px}.kp-r{display:flex;align-items:center;gap:9px;font-size:12px}.kp-rn{flex:none;width:22px;height:22px;border-radius:8px;display:grid;place-items:center;font-size:10.5px;font-weight:900;background:#eef3fb;color:#64748b}"+
".kp-r:nth-child(1) .kp-rn{background:#ffe08a;color:#7a5200}.kp-rb{min-width:0;flex:1}.kp-rb b{display:block;font-weight:800;color:#16233b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kp-rb i{display:block;height:4px;border-radius:9px;background:#e8eef6;margin-top:4px;overflow:hidden}.kp-rb i u{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#2563eb,#38bdf8)}"+
".bad .kp-rb i u,.kp-bad .kp-rb i u{background:linear-gradient(90deg,#f43f5e,#fb923c)}.kp-rv{flex:none;font-weight:900;font-size:11.5px;color:#2563eb}.kp-bad .kp-rv{color:#e11d48}"+
".kp-em{padding:10px 0;text-align:center;font-size:11px;color:#94a3b8}"+
".kp-pl{border:1px solid #fde4e8;background:#fff8f9;border-radius:14px;padding:9px 11px}.kp-pl summary{list-style:none;display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;color:#16233b}.kp-pl summary::-webkit-details-marker{display:none}.kp-pl summary b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kp-pl summary em{font-style:normal;color:#e11d48;font-size:11px;font-weight:900}"+
".kp-pl ul{margin:8px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px}.kp-pl li{display:flex;justify-content:space-between;gap:8px;font-size:11px;color:#51607a}.kp-pl li b{color:#e11d48;font-weight:800}"+
".kp-rk{display:flex;flex-direction:column;gap:8px}.kp-rkc{border:1px solid #e8eef6;border-radius:18px;background:#fff;padding:11px 12px}.kp-rkc summary{list-style:none;display:flex;align-items:center;gap:10px}.kp-rkc summary::-webkit-details-marker{display:none}"+
".kp-rkn{flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:900;background:#eef3fb;color:#475569}.kp-rkc.t1 .kp-rkn{background:linear-gradient(135deg,#ffd75e,#ffb300);color:#6b4500}.kp-rkc.t2 .kp-rkn{background:linear-gradient(135deg,#e2e8f0,#cbd5e1);color:#475569}.kp-rkc.t3 .kp-rkn{background:linear-gradient(135deg,#fdba74,#fb923c);color:#7c2d12}"+
".kp-rkm{min-width:0;flex:1}.kp-rkm b{display:block;font-size:13px;font-weight:900;color:#16233b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kp-rkm small{display:block;font-size:10px;color:#8b99b3;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".kp-rks{flex:none;text-align:right}.kp-rks b{display:block;font-size:15px;font-weight:900;color:#2563eb;line-height:1}.kp-rks small{font-size:9px;font-weight:800;color:#94a3b8}"+
".kp-star{display:inline-flex;align-items:center;gap:3px;margin-top:4px;font-size:10px;font-weight:900;color:#b45309;background:#fff4d6;border-radius:99px;padding:2px 8px}"+
".kp-bd{margin-top:10px;display:flex;flex-direction:column;gap:7px;padding-top:10px;border-top:1px dashed #e2e8f0}.kp-bl{display:flex;justify-content:space-between;font-size:10.5px;color:#51607a;font-weight:700}.kp-bl b{color:#16233b}.kp-bar{height:5px;border-radius:9px;background:#eef3fb;overflow:hidden;margin-top:3px}.kp-bar u{display:block;height:100%;border-radius:9px}"+
".kp-note{font-size:10.5px;line-height:1.5;color:#64748b}.kp-note b{color:#16233b}"+
".kp-ev{margin-top:8px;border-radius:12px;background:#fff6f7;border:1px solid #fde4e8;padding:8px 10px;font-size:10.5px;color:#51607a}.kp-ev b{color:#e11d48}"+
".kp-sg{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:14px}.kp-sgt{background:rgba(255,255,255,.45);border-radius:14px;padding:8px 6px;text-align:center;min-width:0}.kp-sgt span{display:block;font-size:15px;line-height:1}.kp-sgt small{display:block;font-size:9px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;opacity:.7;margin-top:4px}.kp-sgt b{display:block;font-size:12px;font-weight:900;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
".kp-pen{position:relative;margin-top:10px;padding:7px 10px;border-radius:12px;background:rgba(190,18,60,.16);color:#7f1d1d;font-size:10.5px;font-weight:800;text-align:center}.kp-pen.ok{background:rgba(5,150,105,.16);color:#065f46}"+
".kp-awg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.kp-aw2{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:12px;border:1px solid #edf1f7;border-radius:18px;background:#fafcff;min-width:0}.kp-aw2 .kp-ai{width:38px;height:38px;border-radius:12px;font-size:18px;margin-bottom:6px}.kp-aw2 small{font-size:9px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:#8b99b3;line-height:1.3}.kp-aw2 b{max-width:100%;font-size:13px;font-weight:900;color:#16233b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kp-aw2 em{font-style:normal;font-size:10px;font-weight:800;color:#2563eb;line-height:1.35;margin-top:2px}.kp-awg .kp-aw2:last-child:nth-child(odd){grid-column:1/-1}"+
".kp-rh{border-radius:22px;padding:16px;color:#fff;background:linear-gradient(135deg,#2563eb,#38bdf8);box-shadow:0 10px 24px rgba(37,99,235,.28)}.kp-rh small{font-size:10px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;opacity:.85}.kp-rh .g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}.kp-rh .g div{background:rgba(255,255,255,.2);border-radius:12px;padding:8px 2px;text-align:center}.kp-rh .g b{display:block;font-size:16px;font-weight:900}.kp-rh .g span{font-size:9px;font-weight:800;opacity:.9}"+
".kp-rc{border:1px solid #e8eef6;border-radius:20px;background:#fff;padding:12px;box-shadow:0 4px 14px rgba(15,40,90,.04)}.kp-rc summary{list-style:none}.kp-rc summary::-webkit-details-marker{display:none}.kp-rct{display:flex;align-items:center;gap:10px}.kp-rav{flex:none;width:40px;height:40px;border-radius:14px;background:linear-gradient(135deg,#60a5fa,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:14px}.kp-rcn{min-width:0;flex:1}.kp-rcn b{display:block;font-size:13px;font-weight:900;color:#16233b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kp-rcn small{font-size:10px;color:#8b99b3}.kp-dp{flex:none;padding:4px 9px;border-radius:99px;font-size:10px;font-weight:900;background:#dcfce7;color:#047857}.kp-dp.m{background:#fef3c7;color:#b45309}.kp-dp.r{background:#ffe4e6;color:#be123c}"+
".kp-rg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}.kp-rg div{background:#f4f8ff;border-radius:12px;padding:7px 2px;text-align:center}.kp-rg b{display:block;font-size:14px;font-weight:900;color:#16233b}.kp-rg span{display:block;font-size:8.5px;font-weight:800;color:#8b99b3;text-transform:uppercase;letter-spacing:.03em}.kp-rg .w b{color:#e11d48}.kp-rg .w{background:#fff1f3}"+
"html.dark .kp-aw2,html.dark .kp-rc{background:#1a2a47;border-color:#25375a}html.dark .kp-aw2 b,html.dark .kp-rcn b,html.dark .kp-rg b{color:#eaf1ff}html.dark .kp-rg div{background:#25375a}html.dark .kp-rg .w{background:#3a2030}"+
"html.dark .kp-card,html.dark .kp-rkc{background:#16233b;border-color:#25375a}html.dark .kp-aw{background:#1a2a47;border-color:#25375a}html.dark .kp-at b,html.dark .kp-rb b,html.dark .kp-rkm b,html.dark .kp-pd b,html.dark .kp-bl b,html.dark .kp-pl summary{color:#eaf1ff}html.dark .kp-pd{background:#1a2a47;border-color:#25375a}html.dark .kp-seg{background:#1a2a47}html.dark .kp-seg button.on{background:#25375a;color:#eaf1ff}html.dark .kp-pl,html.dark .kp-ev{background:#2a1d28;border-color:#4a2a3a}html.dark .kp-pl li,html.dark .kp-note,html.dark .kp-bl{color:#a9b8d4}html.dark .kp-rn,html.dark .kp-rkn{background:#25375a;color:#cbd5e1}html.dark .kp-rb i,html.dark .kp-bar{background:#25375a}html.dark .kp-star{background:#3a2e12;color:#fbbf24}";
 D.head.appendChild(s)}
/* ---- helpers render ---- */
function tile(emoji,tone,label,nama,metric){return'<div class="kp-aw2"><span class="kp-ai" style="background:'+tone+'">'+emoji+'</span><small>'+label+'</small><b>'+esc(nama||"-")+'</b><em>'+esc(metric||"")+'</em></div>'}
function sgt(ic,l,v){return'<div class="kp-sgt"><span>'+ic+'</span><small>'+l+'</small><b>'+esc(String(v))+'</b></div>'}
function maxBy(L,f){var b=null,v=-Infinity;L.forEach(function(x){var y=f(x);if(y>v){v=y;b=x}});return b}
function top(L,f,n,asc){var a=L.slice().sort(function(x,y){var d=f(y)-f(x);return asc?-d:d||(x.nama||"").localeCompare(y.nama||"")});return a.slice(0,n)}
function list(L,f,fmt,bad,keep){var a=keep?L.filter(keep):L;if(!a.length)return'<div class="kp-em">Belum ada data.</div>';var mx=Math.max(1,Math.max.apply(null,a.map(function(x){return Math.abs(f(x))})));
 return'<div class="kp-t5'+(bad?" kp-bad":"")+'">'+a.map(function(x,i){var v=f(x);return'<div class="kp-r"><span class="kp-rn">'+(i+1)+'</span><span class="kp-rb"><b>'+esc(x.nama)+'</b><i><u style="width:'+Math.max(4,Math.round(Math.abs(v)/mx*100))+'%"></u></i></span><span class="kp-rv">'+fmt(v,x)+'</span></div>'}).join("")+'</div>'}
function sec(t,ic,body){return'<div class="kp-card"><h4 class="kp-h"><span>'+ic+'</span>'+t+'</h4>'+body+'</div>'}
function bulanLabel(b){try{return new Date(b+"-01").toLocaleDateString("id-ID",{month:"long",year:"numeric"})}catch(e){return b}}
/* ---- penghargaan ---- */
function rPenghargaan(b){var L=prestasi(rows(b)),box;if(!L.length)return'<div class="kp-card"><div class="kp-em">Belum ada kurir aktif / data bulan ini.</div></div>';
 var elig=L.filter(function(x){return(x.hadir||0)>0||(x.totalNota||0)>0}),hero=maxBy(elig.length?elig:L,function(x){return x.prestasi}),rt=L.slice().sort(function(a,b){return(b.rating||0)-(a.rating||0)}).slice(0,3);
 var P=rows(prevB(b)),pm={};P.forEach(function(x){pm[x.id]=x});var imp=maxBy(L.filter(function(x){var o=pm[x.id];return o&&((o.totalNota||0)>0||(o.hadir||0)>0)}),function(x){return(x.rating||0)-pm[x.id].rating}),dI=imp?(imp.rating-pm[imp.id].rating):0;
 var tb=maxBy(L.filter(function(x){return x.nTesti>0}),function(x){return x.b5*10+x.avgStar+x.nTesti/100}),tm=maxBy(L,function(x){return x.trxMitra||0}),ak=maxBy(L,function(x){return(x.hadir||0)*10000+(x.menitKerja||0)-((x.offAll||0)*100)}),ds=maxBy(L,function(x){return(x.disiplinScore||0)*1000+(x.hadirFull||0)});
 var medal=["🥇","🥈","🥉"],PELN=((hero.alfa||0)+(hero.lupaMasuk||0)+(hero.lupaPulang||0)+(hero.tdkPiket||0));
 return'<div class="kp"><div class="kp-hero"><div class="kp-hr"><span class="kp-av">'+esc(ini(hero.nama))+'<i>👑</i></span><span class="kp-ht"><small>🏆 Kurir Berprestasi Bulan Ini</small><b>'+esc(hero.nama)+'</b><span class="kp-sc">Skor Prestasi '+hero.prestasi.toFixed(1)+' / 100</span></span></div>'+
 '<div class="kp-sg">'+sgt("📅","Hadir",(hero.hadir||0)+" hari")+sgt("💰","Penghasilan",rp(hero.totalPenghasilan))+sgt("🧾","Nota",(hero.totalNota||0))+sgt("🏪","Trx Mitra",(hero.trxMitra||0))+sgt("⭐","Bintang 5",(hero.b5||0)+"x")+sgt(PELN?"🚨":"✅","Pelanggaran",PELN)+'</div>'+(hero.penPoin>0?'<div class="kp-pen">⚠️ Penalti pelanggaran −'+hero.penPoin.toFixed(1)+' poin dari skor prestasi</div>':'<div class="kp-pen ok">✅ Tanpa pelanggaran — tidak ada pengurangan skor</div>')+'</div>'+
 sec("Podium Ranking KPI • "+esc(bulanLabel(b)),"🏅",'<div class="kp-pod">'+rt.map(function(x,i){return'<div class="kp-pd"><i>'+medal[i]+'</i><b>'+esc(x.nama)+'</b><small>'+Number(x.rating||0).toFixed(1)+'%</small></div>'}).join("")+'</div>')+
 sec("Penghargaan Lainnya","✨",'<div class="kp-awg">'+
 tile("💬","linear-gradient(135deg,#fb7185,#e11d48)","Testimoni Terbaik",tb&&tb.nama,tb?("★ 5 x "+tb.b5+" • rata-rata "+tb.avgStar.toFixed(1)+"/5 • "+tb.nTesti+" ulasan"):"Belum ada testimoni")+
 tile("🏪","linear-gradient(135deg,#6366f1,#3b82f6)","Transaksi Mitra Terbanyak",tm&&tm.trxMitra?tm.nama:"-",(tm?tm.trxMitra:0)+" transaksi • "+(tm?tm.nMitra:0)+" mitra")+
 tile("🔥","linear-gradient(135deg,#fb923c,#f59e0b)","Kurir Paling Aktif",ak&&ak.hadir?ak.nama:"-",ak?(ak.hadir||0)+" hari hadir • "+Math.floor((ak.menitKerja||0)/60)+"j "+((ak.menitKerja||0)%60)+"m aktif":"")+
 tile("📋","linear-gradient(135deg,#34d399,#059669)","Kurir Terdisiplin",ds&&ds.hadirFull?ds.nama:"-",ds?"Disiplin "+ds.disiplinScore.toFixed(1)+"/16 • "+(ds.hadirFull||0)+" hari lengkap":"")+
 tile("🚀","linear-gradient(135deg,#a78bfa,#7c3aed)","Most Improved",imp&&dI>0?imp.nama:"-",imp&&dI>0?("+"+dI.toFixed(1)+" poin • "+pm[imp.id].rating.toFixed(1)+" → "+imp.rating.toFixed(1)):"Belum ada kenaikan vs bulan lalu")+
 '</div>')+
 '<div class="kp-card kp-note"><b>Kurir Berprestasi</b> menggabungkan: kehadiran tanpa pelanggaran, penghasilan yang konsisten, rata-rata nota per hari, trx mitra yang konsisten &amp; tersebar di banyak mitra, minim off/izin/sakit, dan bintang 5 terbanyak. <b>Most Improved</b> membandingkan skor KPI bulan ini dengan bulan lalu.</div></div>'}
/* ---- top5 ---- */
var T5="baik";
function rTop5(b){var L=rows(b);if(!L.length)return'<div class="kp-card"><div class="kp-em">Belum ada data.</div></div>';
 var seg='<div class="kp-seg '+(T5==="baik"?"good":"bad")+'"><button type="button" class="'+(T5==="baik"?"on":"")+'" onclick="window.__kpT5(\'baik\')">👍 TOP 5 Terbaik</button><button type="button" class="'+(T5==="buruk"?"on":"")+'" onclick="window.__kpT5(\'buruk\')">⚠️ TOP 5 Terendah</button></div>',h="";
 if(T5==="baik"){h=sec("Penghasilan Terbaik","💰",list(top(L,function(x){return x.totalPenghasilan||0},5),function(x){return x.totalPenghasilan||0},function(v){return rp(v)},0,function(x){return x.totalPenghasilan>0}))+
  sec("TRX Mitra Terbanyak","🏪",list(top(L,function(x){return x.trxMitra||0},5),function(x){return x.trxMitra||0},function(v){return v+" trx"},0,function(x){return x.trxMitra>0}))+
  sec("Orderan Luar Terbanyak","🛵",list(top(L,function(x){return x.ol||0},5),function(x){return x.ol||0},function(v){return v+" order"},0,function(x){return x.ol>0}))+
  sec("Nota Terbanyak","🧾",list(top(L,function(x){return x.totalNota||0},5),function(x){return x.totalNota||0},function(v){return v+" nota"},0,function(x){return x.totalNota>0}))+
  sec("Kurir Terbaik","🏆",list(top(L,function(x){return x.rating||0},5),function(x){return x.rating||0},function(v){return v.toFixed(1)+"%"},0,function(x){return x.rating>0}))}
 else{var td=today(),lim=new Date(td+"T00:00:00Z");lim=new Date(lim.getTime()-7*864e5).toISOString().slice(0,10);var KL={};try{KL=W.getCloudKurirList()||{}}catch(e){}
  var lama=L.filter(function(x){var u=KL[x.id];return!(u&&u.tglGabung&&u.tglGabung>lim)});
  var pel=lama.filter(function(x){return x.detailPel&&x.detailPel.length}).sort(function(a,c){return c.detailPel.length-a.detailPel.length||(a.nama||"").localeCompare(c.nama||"")}).slice(0,5);
  var pelH=pel.length?'<div class="kp-aws">'+pel.map(function(x){var d=x.detailPel;return'<details class="kp-pl"><summary><b>'+esc(x.nama)+'</b><em>'+d.length+' pelanggaran</em></summary><ul>'+d.slice(0,31).map(function(e){return'<li><span>'+tglId(e.tgl)+'</span><b>'+esc(e.jenis)+'</b></li>'}).join("")+'</ul></details>'}).join("")+'</div>':'<div class="kp-em">Tidak ada pelanggaran bulan ini 🎉</div>';
  h=sec("Absensi &amp; Pelanggaran","🚨",pelH)+
  sec("Nota Terendah (jumlah)","📉",list(top(lama,function(x){return x.totalNota||0},5,1),function(x){return x.totalNota||0},function(v){return v+" nota"},1))+
  sec("TRX Mitra Terendah","📉",list(top(lama,function(x){return x.trxMitra||0},5,1),function(x){return x.trxMitra||0},function(v){return v+" trx"},1))+
  sec("Ranking Terendah","📉",list(top(lama,function(x){return x.rating||0},5,1),function(x){return x.rating||0},function(v){return v.toFixed(1)+"%"},1))+
  '<div class="kp-card kp-note">Kurir yang baru bergabung kurang dari 7 hari tidak dimasukkan ke daftar terendah.</div>'}
 return'<div class="kp">'+seg+h+'</div>'}
W.__kpT5=function(m){T5=m;W.renderKPISection("top5")};
/* ---- ranking ---- */
var COMP=[["hadir","Kehadiran",18,"#3b82f6","kehadiranScore"],["peng","Penghasilan",14,"#10b981","totalPenghasilanScore"],["nota","Total Nota",14,"#6366f1","totalNotaScore"],["trx","Trx Mitra",14,"#f59e0b","trxMitraScore"],["off","Off / Izin / Sakit",12,"#a855f7","offScore"],["dis","Kedisiplinan",16,"#f43f5e","disiplinScore"],["tes","Testimoni",12,"#eab308","testiScore"]];
function bdHTML(x){return'<div class="kp-bd">'+COMP.map(function(c){var v=x[c[4]]||0;return'<div><div class="kp-bl"><span>'+c[1]+'</span><b>'+v.toFixed(1)+' / '+c[2]+'</b></div><div class="kp-bar"><u style="width:'+Math.min(100,v/c[2]*100)+'%;background:'+c[3]+'"></u></div></div>'}).join("")+
 '<div class="kp-bl"><span>Hadir '+(x.hadir||0)+' hari • '+(x.totalNota||0)+' nota • '+rp(x.totalPenghasilan)+' • '+(x.trxMitra||0)+' trx</span></div>'+
 '<div class="kp-bl"><span>Bintang: 5★ '+(x.b5||0)+' • 4★ '+(x.b4||0)+' • 3★ '+(x.b3||0)+' • 2★ '+(x.b2||0)+' • 1★ '+(x.b1||0)+'</span></div>'+
 ((x.detailPel&&x.detailPel.length)?'<div class="kp-ev"><b>Pelanggaran:</b> '+x.detailPel.slice(0,6).map(function(e){return tglId(e.tgl)+" "+esc(e.jenis)}).join(" • ")+(x.detailPel.length>6?" • +"+(x.detailPel.length-6)+" lagi":"")+'</div>':'')+'</div>'}
function rRanking(b){var L=rows(b);if(!L.length)return'<div class="kp-card"><div class="kp-em">Belum ada data.</div></div>';var bad=W.sdKpi.badge;
 return'<div class="kp"><div class="kp-card kp-note"><b>Komponen skor (100):</b> Kehadiran 18 • Penghasilan 14 • Nota 14 • Trx Mitra 14 • Off/Izin/Sakit 12 • Kedisiplinan 16 • Testimoni 12. Alfa, lupa absen masuk/pulang dan tidak piket mengurangi Kedisiplinan; bintang 5 memberi poin Testimoni terbesar.</div><div class="kp-rk">'+
 L.map(function(x,i){var bg={};try{bg=bad(x.rating||0)||{}}catch(e){}return'<details class="kp-rkc'+(i<3?" t"+(i+1):"")+'"><summary><span class="kp-rkn">'+(i+1)+'</span><span class="kp-rkm"><b>'+esc(x.nama)+'</b><small>'+esc(x.leader||"-")+' • '+(bg.emoji||"")+' '+esc(bg.label||"")+'</small><span class="kp-star">★ 5 x '+(x.b5||0)+(x.nTesti?" / "+x.nTesti+" ulasan":"")+'</span></span><span class="kp-rks"><b>'+Number(x.rating||0).toFixed(1)+'</b><small>SKOR</small></span></summary>'+bdHTML(x)+'</details>'}).join("")+'</div></div>'}
/* ---- rekap jadwal (tambahan) ---- */
function postRekap(){css();var c=D.getElementById("container-kpi-kurir");if(!c)return;var b=W.sdKpi.month?(D.getElementById("kpi-filter-bulan")&&D.getElementById("kpi-filter-bulan").value||W.sdKpi.month()):"";var L=rows(b),m={};L.forEach(function(x){m[nz(x.nama)]=x});
 c.querySelectorAll(".rekap-mini-stat").forEach(function(){});var grids=c.querySelectorAll(".grid.grid-cols-3");
 grids.forEach(function(g){if(g.__kp)return;var card=g.parentElement,nm=card&&card.querySelector(".font-bold.text-sm.truncate");if(!nm)return;var x=m[nz(nm.textContent)];if(!x)return;g.__kp=1;
  var mk=function(ic,cl,lb,v,red){return'<div class="rekap-mini-stat"><div class="rms-icon '+cl+'"><i data-lucide="'+ic+'" class="w-3 h-3"></i></div><div class="rms-label">'+lb+'</div><div class="rms-value'+(red&&v?" text-rose-500":"")+'">'+v+'</div></div>'};
  g.insertAdjacentHTML("beforeend",mk("alert-triangle","bg-rose-100 dark:bg-rose-950/40 text-rose-500","Alfa",x.alfa||0,1)+mk("log-in","bg-amber-100 dark:bg-amber-950/40 text-amber-500","Lupa Masuk",x.lupaMasuk||0,1)+mk("log-out","bg-amber-100 dark:bg-amber-950/40 text-amber-500","Lupa Pulang",x.lupaPulang||0,1)+mk("calendar-off","bg-slate-100 dark:bg-slate-800 text-slate-500","Tdk Piket",x.tdkPiket||0,1));
  g.insertAdjacentHTML("afterend",'<div class="kp-ev" style="margin-top:8px">Kedisiplinan: <b style="color:#16233b">'+(x.disiplinScore||0).toFixed(1)+' / 16</b> • alfa, lupa absen &amp; tidak piket mengurangi nilai.</div>')});
 try{W.lucide&&W.lucide.createIcons()}catch(e){}}
function rRekap(b){var L=rows(b);if(!L.length)return'<div class="kp-card"><div class="kp-em">Belum ada data.</div></div>';var T=function(k){return L.reduce(function(a,x){return a+(x[k]||0)},0)},pv=function(x){return(x.alfa||0)+(x.lupaMasuk||0)+(x.lupaPulang||0)+(x.tdkPiket||0)};
 var S=L.slice().sort(function(a,c){return pv(c)-pv(a)||(a.nama||"").localeCompare(c.nama||"")});
 return'<div class="kp"><div class="kp-rh"><small>Rekap Jadwal • '+esc(bulanLabel(b))+'</small><div class="g"><div><b>'+T("hadir")+'</b><span>Hadir</span></div><div><b>'+(T("totalOff")+T("totalIzin")+T("totalSakit"))+'</b><span>Off/Izin/Sakit</span></div><div><b>'+T("alfa")+'</b><span>Alfa</span></div><div><b>'+(T("lupaMasuk")+T("lupaPulang")+T("tdkPiket"))+'</b><span>Lupa/Tdk Piket</span></div></div></div>'+
 S.map(function(x){var ds=x.disiplinScore||0,cl=ds>=14?"":ds>=10?" m":" r",pl=x.detailPel||[];
  return'<details class="kp-rc"><summary><div class="kp-rct"><span class="kp-rav">'+esc(ini(x.nama))+'</span><span class="kp-rcn"><b>'+esc(x.nama)+'</b><small>'+esc(x.leader||"-")+'</small></span><span class="kp-dp'+cl+'">Disiplin '+ds.toFixed(1)+'</span></div>'+
  '<div class="kp-rg"><div><b>'+(x.hadir||0)+'</b><span>Hadir</span></div><div><b>'+(x.totalOff||0)+'</b><span>Off</span></div><div><b>'+(x.totalIzin||0)+'</b><span>Izin</span></div><div><b>'+(x.totalSakit||0)+'</b><span>Sakit</span></div>'+
  '<div class="'+(x.alfa?"w":"")+'"><b>'+(x.alfa||0)+'</b><span>Alfa</span></div><div class="'+(x.lupaMasuk?"w":"")+'"><b>'+(x.lupaMasuk||0)+'</b><span>Lupa Masuk</span></div><div class="'+(x.lupaPulang?"w":"")+'"><b>'+(x.lupaPulang||0)+'</b><span>Lupa Pulang</span></div><div class="'+(x.tdkPiket?"w":"")+'"><b>'+(x.tdkPiket||0)+'</b><span>Tdk Piket</span></div></div></summary>'+
  (pl.length?'<div class="kp-ev"><b>Pelanggaran:</b><br>'+pl.slice(0,31).map(function(e){return tglId(e.tgl)+" — "+esc(e.jenis)}).join("<br>")+'</div>':'<div class="kp-ev" style="background:#f0fdf4;border-color:#bbf7d0">Tidak ada pelanggaran 👍</div>')+'</details>'}).join("")+
 '<div class="kp-card kp-note">Tap kartu untuk melihat tanggal pelanggaran. Alfa mengikuti Detail Rekap Absensi; Tidak piket mengikuti Riwayat Piket (hari off/izin/sakit tidak dihitung).</div></div>'}
/* ---- wrap renderKPISection ---- */
var TABS=["penghargaan","top5","ranking","rekapjadwal","perbandingan"];
function wrap(){var o=W.renderKPISection;if(typeof o!=="function"||o.__kp)return false;
 var f=function(section){section=section||"penghargaan";W.__kpiSec=section;
  if(section==="perbandingan"){return o.apply(this,arguments)}
  var c=D.getElementById("container-kpi-kurir");if(!c)return;css();W.__kpiSet&&W.__kpiSet(section);
  TABS.forEach(function(k){var bt=D.getElementById("kpi-tab-"+k);bt&&(bt.className=k===section?"kpi-tab active":"kpi-tab")});
  var b=(D.getElementById("kpi-filter-bulan")&&D.getElementById("kpi-filter-bulan").value)||(W.sdKpi&&W.sdKpi.month())||"";
  try{c.innerHTML=section==="penghargaan"?rPenghargaan(b):section==="top5"?rTop5(b):section==="rekapjadwal"?rRekap(b):rRanking(b)}catch(e){c.innerHTML='<div class="kp-card"><div class="kp-em">Gagal memuat data. Coba lagi.</div></div>';try{console.error(e)}catch(_){}}};
 f.__kp=1;W.renderKPISection=f;return true}
var tries=0;(function w(){if(!wrap()&&tries++<60)setTimeout(w,500)})();
/* ---- kurir: pelanggaran ---- */
W.__kpiPelKurir=function(me,el){try{css();var old=D.getElementById("kp-pelk");old&&old.remove();var d=me.detailPel||[];var h='<div id="kp-pelk" class="kp-ev"><b>Bintang testimoni:</b> 5★ '+(me.b5||0)+' • 4★ '+(me.b4||0)+' • 3★ '+(me.b3||0)+' • 2★ '+(me.b2||0)+' • 1★ '+(me.b1||0)+'<br><b>Pelanggaran bulan ini:</b> '+(d.length?d.slice(0,8).map(function(e){return tglId(e.tgl)+" "+esc(e.jenis)}).join(" • ")+(d.length>8?" • +"+(d.length-8)+" lagi":""):"tidak ada 👍")+'</div>';el.insertAdjacentHTML("beforeend",h)}catch(e){}};
})();
