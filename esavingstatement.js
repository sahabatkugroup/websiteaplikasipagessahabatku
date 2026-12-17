(function(){"use strict";
var BUSY=false,ALB="E-Saving Stat";
var C=window.Capacitor,NAT=!!(C&&C.isNativePlatform&&C.isNativePlatform()),P=C&&C.Plugins||{};
var BLN=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
var rp=function(n){return "Rp "+(Math.round(+n||0)).toLocaleString("id-ID")};
var V=function(){return window.__sv||{}};
function toast(m){try{(V().toast||window.toast||alert)(m)}catch(e){}}
function bl(ym){var y=+String(ym).slice(0,4),m=+String(ym).slice(5,7);return BLN[m-1]+" "+y}
function shift(ym,d){var y=+ym.slice(0,4),m=+ym.slice(5,7)-1+d;y+=Math.floor(m/12);m=((m%12)+12)%12;return y+"-"+String(m+1).padStart(2,"0")}
function tgl(d){d=String(d||"");if(d.length<10)return d||"-";return +d.slice(8,10)+" "+BLN[+d.slice(5,7)-1].slice(0,3)+" "+d.slice(0,4)}
function tglP(d){d=String(d||"");return +d.slice(8,10)+" "+BLN[+d.slice(5,7)-1]+" "+d.slice(0,4)}
/* periode: siklus setor dibuka tgl buka s/d tutup bulan berikutnya = bulan siklus dimulai */
function mode(c){return V().setorMode?V().setorMode(c):(+c.setorBuka<=+c.setorTutup?"ini":"depan")}
function periodeOf(d,c){d=String(d||"");var ym=d.slice(0,7),day=+d.slice(8,10),b=+c.setorBuka||1;if(mode(c)==="depan"&&day<b)return shift(ym,-1);return ym}
function cairDate(per,c){var t=+c.setorTutup||31,k=+c.cairTgl||1,m=(mode(c)==="depan"||k<=t)?shift(per,1):per;return m+"-"+String(k).padStart(2,"0")}
function periodes(tr,c){var o={};for(var id in tr||{}){var t=tr[id];if(!t||!t.tanggal)continue;var p=periodeOf(t.tanggal,c);o[p]=1}return Object.keys(o).sort().reverse()}
function hitung(tr,per,c){
 var rows=[],aw=0,st=0,tk=0,cr=0,bi=0,nc=0;
 for(var id in tr||{}){var t=tr[id];if(!t||!t.tanggal)continue;var p=periodeOf(t.tanggal,c),n=+t.nominal||0;
  if(p<per){aw+=t.tipe==="setor"?n:-n;continue}
  if(p!==per)continue;
  rows.push({tgl:t.tanggal,ts:+t.ts||0,tipe:t.tipe,n:n,cat:t.catatan||""});
  if(t.tipe==="setor")st+=n;else if(t.tipe==="tarik")tk+=n;else if(t.tipe==="cair"){cr+=n;bi+=+t.biaya||0;nc++}}
 rows.sort(function(a,b){return (a.tgl+String(1e13+a.ts)).localeCompare(b.tgl+String(1e13+b.ts))});
 var basis=aw+st-tk,sudah=nc>0,dana=sudah?cr:basis,biaya=sudah?bi:V().biayaHitung(c,Math.max(0,basis));
 var tt=rows.filter(function(r){return r.tipe==="tarik"}).map(function(r){return +r.tgl.slice(8,10)+" "+BLN[+r.tgl.slice(5,7)-1].slice(0,3)}),cc=rows.filter(function(r){return r.tipe==="cair"});
 return {tarikTgl:tt.join(", "),cairReal:cc.length?cc[cc.length-1].tgl:"",rows:rows,awal:aw,setor:st,tarik:tk,dana:dana,biaya:biaya,bersih:dana-biaya,sudah:sudah,cairTgl:cairDate(per,c)}}
/* ---------- gambar ---------- */
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function wrapT(x,t,mw){t=String(t||"-");var w=t.split(/\s+/),l=[],c="";w.forEach(function(s){var n=c?c+" "+s:s;if(x.measureText(n).width>mw&&c){l.push(c);c=s}else c=n});if(c)l.push(c);return l.slice(0,3)}
function loadLogo(){return new Promise(function(r){var i=new Image;i.onload=function(){r(i)};i.onerror=function(){r(null)};i.src="logo-sahabatku.png"})}
var F="system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
async function gambar(p,per,d,c){
 var W=1080,M=56,logo=await loadLogo(),cv=document.createElement("canvas"),x=cv.getContext("2d");
 x.font="600 24px "+F;
 var L=[["Nama lengkap",p.nama],["No. HP / WhatsApp",p.hp],["Alamat",p.alamat]],R=[["Bank",p.bank],["No. rekening",p.noRek],["Atas nama",p.namaRek]];
 function prep(a,mw){return a.map(function(it){return {k:it[0],l:wrapT(x,it[1]||"-",mw)}})}
 var cw=(W-2*M-72)/2,Li=prep(L,cw),Ri=prep(R,cw);
 function hh(a){return a.reduce(function(s,i){return s+26+i.l.length*32+14},0)}
 var cardH=70+Math.max(hh(Li),hh(Ri))+10;
 var nR=d.rows.length,sumRows=2+(d.awal?1:0)+(d.tarik?1:0)+1;
 var H=210+cardH+40+60+nR*54+30+(sumRows*50)+150+170+120;
 cv.width=W;cv.height=H;x=cv.getContext("2d");
 x.fillStyle="#fff";x.fillRect(0,0,W,H);
 var g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,"#1d4ed8");g.addColorStop(1,"#38bdf8");x.fillStyle=g;x.fillRect(0,0,W,12);
 // logo
 if(logo){x.save();x.beginPath();x.arc(M+48,110,48,0,7);x.clip();x.drawImage(logo,M,62,96,96);x.restore()}
 x.textAlign="left";x.fillStyle="#64748b";x.font="800 19px "+F;x.fillText("SAHABATKU DELIVERY",M+120,92);
 x.fillStyle="#0f172a";x.font="900 46px "+F;x.fillText("e-Saving Statement",M+120,140);
 x.textAlign="right";x.fillStyle="#64748b";x.font="800 17px "+F;x.fillText("PERIODE",W-M,92);
 x.fillStyle="#1d4ed8";x.font="900 30px "+F;x.fillText(bl(per),W-M,132);
 var y=194;x.fillStyle="#e2e8f0";x.fillRect(M,y,W-2*M,2);y+=28;
 // nasabah
 rr(x,M,y,W-2*M,cardH,22);x.fillStyle="#f8fafc";x.fill();x.strokeStyle="#e2e8f0";x.lineWidth=2;x.stroke();
 x.textAlign="left";x.fillStyle="#1d4ed8";x.font="900 17px "+F;x.fillText("DATA NASABAH",M+36,y+40);
 function col(a,cx){var yy=y+78;a.forEach(function(i){x.fillStyle="#94a3b8";x.font="700 17px "+F;x.fillText(i.k,cx,yy);yy+=28;x.fillStyle="#0f172a";x.font="700 24px "+F;i.l.forEach(function(s){x.fillText(s,cx,yy);yy+=32});yy+=12})}
 col(Li,M+36);col(Ri,M+36+cw+0);
 y+=cardH+44;
 // tabel
 x.fillStyle="#0f172a";x.font="900 22px "+F;x.fillText("Rincian Transaksi",M,y);y+=22;
 rr(x,M,y,W-2*M,48,12);x.fillStyle="#eff6ff";x.fill();
 x.fillStyle="#475569";x.font="800 16px "+F;x.fillText("TANGGAL",M+24,y+30);x.fillText("KETERANGAN",M+230,y+30);x.textAlign="right";x.fillText("JUMLAH",W-M-24,y+30);y+=48;
 d.rows.forEach(function(r,i){
  if(i%2){x.fillStyle="#fafcff";x.fillRect(M,y,W-2*M,54)}
  var nm=r.tipe==="setor"?"Setoran":r.tipe==="tarik"?"Tarik Dulu":"Pencairan",col=r.tipe==="setor"?"#059669":r.tipe==="tarik"?"#ea580c":"#1d4ed8";
  x.textAlign="left";x.fillStyle="#334155";x.font="600 22px "+F;x.fillText(tgl(r.tgl),M+24,y+35);
  x.fillStyle="#0f172a";x.font="700 22px "+F;x.fillText(nm+(r.cat&&r.tipe==="tarik"?"":""),M+230,y+35);
  x.textAlign="right";x.fillStyle=col;x.font="800 22px "+F;x.fillText((r.tipe==="setor"?"+ ":r.tipe==="tarik"?"\u2212 ":"")+rp(r.n),W-M-24,y+35);
  x.fillStyle="#eef2f7";x.fillRect(M,y+53,W-2*M,1);y+=54});
 y+=34;
 // ringkasan
 var sw=500,sx=W-M-sw;
 function line(a,b,col,bold){x.textAlign="left";x.fillStyle=col||"#475569";x.font=(bold?"900":"600")+" 22px "+F;x.fillText(a,sx,y);x.textAlign="right";x.fillStyle=col||"#0f172a";x.fillText(b,W-M,y);y+=50}
 x.fillStyle="#1d4ed8";x.textAlign="left";x.font="900 17px "+F;x.fillText("RINGKASAN",sx,y-6);y+=30;
 if(d.awal)line("Saldo bawaan",rp(d.awal));
 line("Total setoran","+ "+rp(d.setor),"#059669");
 if(d.tarik)line("Tarik Dulu ("+(d.tarikTgl.length>14?d.rows.filter(function(r){return r.tipe==="tarik"}).length+"x":d.tarikTgl)+")","\u2212 "+rp(d.tarik),"#ea580c");
 x.fillStyle="#e2e8f0";x.fillRect(sx,y-32,sw,2);
 line("Dana "+(d.sudah?"dicairkan":"akan dicairkan"),rp(d.dana),"#0f172a",1);
 line("Biaya admin pencairan","\u2212 "+rp(d.biaya),"#dc2626");
 y+=4;rr(x,sx,y,sw,104,20);var g2=x.createLinearGradient(sx,y,sx+sw,y+104);g2.addColorStop(0,"#1d4ed8");g2.addColorStop(1,"#0ea5e9");x.fillStyle=g2;x.fill();
 x.textAlign="left";x.fillStyle="#dbeafe";x.font="800 17px "+F;x.fillText("TERIMA BERSIH",sx+28,y+38);
 x.fillStyle="#fff";x.font="900 40px "+F;x.fillText(rp(d.bersih),sx+28,y+82);y+=104+34;
 // kiri: status & catatan (sejajar)
 var ny=y-104-34-290;
 // status
 x.textAlign="left";
 if(d.sudah){var st="Sudah dicairkan \u2022 "+tglP(d.cairReal||d.cairTgl);x.font="800 18px "+F;var sw2=x.measureText(st).width+44;rr(x,M,y,sw2,46,23);x.fillStyle="#dcfce7";x.fill();x.fillStyle="#15803d";x.fillText(st,M+22,y+30);y+=76}else y+=10;
 x.fillStyle="#64748b";x.font="600 18px "+F;
 var tot=(d.tarik||0)+d.bersih,ln=[];
 if(d.tarik)ln.push("Tarik Dulu "+rp(d.tarik)+" sudah diterima lebih awal, dikurangkan dari tabungan dan diakumulasikan ke pencairan.");
 ln.push("Total diterima periode ini (tarik dulu + terima bersih): "+rp(tot)+".");
 ln.forEach(function(t){wrapT(x,t,W-2*M).forEach(function(s){x.fillText(s,M,y);y+=26})});
 y+=20;x.fillStyle="#e2e8f0";x.fillRect(M,y,W-2*M,2);y+=34;
 x.fillStyle="#94a3b8";x.font="600 16px "+F;
 x.fillText("Dokumen digital dibuat otomatis oleh Sahabatku Saving \u2022 sah tanpa tanda tangan.",M,y);y+=24;
 x.fillText("Dicetak "+tglP(V().today())+"  \u2022  No. ESS-"+per.replace("-","")+"-"+String(p.username||p.nama||"").replace(/\W/g,"").slice(0,6).toUpperCase(),M,y);
 // pangkas tinggi
 var fh=Math.ceil(y+44),o=document.createElement("canvas");o.width=W;o.height=fh;o.getContext("2d").drawImage(cv,0,0);return o}
/* ---------- PDF ---------- */
function b64ToBytes(b){var s=atob(b),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u}
function bytesToB64(u){var s="";for(var i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)}
function buatPdf(cv){
 var jpg=b64ToBytes(cv.toDataURL("image/jpeg",.92).split(",")[1]),w=595.28,h=+(w*cv.height/cv.width).toFixed(2),enc=new TextEncoder(),parts=[],off=[],len=0;
 function add(b){if(typeof b==="string")b=enc.encode(b);parts.push(b);len+=b.length}
 function obj(n,s){off[n]=len;add(n+" 0 obj\n"+s+"\nendobj\n")}
 add("%PDF-1.4\n");
 obj(1,"<</Type/Catalog/Pages 2 0 R>>");obj(2,"<</Type/Pages/Kids[3 0 R]/Count 1>>");
 obj(3,"<</Type/Page/Parent 2 0 R/MediaBox[0 0 "+w+" "+h+"]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>");
 off[4]=len;add("4 0 obj\n<</Type/XObject/Subtype/Image/Width "+cv.width+"/Height "+cv.height+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+jpg.length+">>\nstream\n");add(jpg);add("\nendstream\nendobj\n");
 var ct="q "+w+" 0 0 "+h+" 0 0 cm /Im0 Do Q";obj(5,"<</Length "+ct.length+">>\nstream\n"+ct+"\nendstream");
 var xr=len;add("xref\n0 6\n0000000000 65535 f \n");for(var i=1;i<=5;i++)add(String(off[i]).padStart(10,"0")+" 00000 n \n");
 add("trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n"+xr+"\n%%EOF");
 var out=new Uint8Array(len),o=0;parts.forEach(function(b){out.set(b,o);o+=b.length});return out}
/* ---------- simpan / bagikan ---------- */
function nmFile(p,per,ext){return String(p.nama||"peserta").replace(/[\\\/:*?"<>|]/g,"").trim()+"_"+bl(per)+"_e-saving statement."+ext}
function dl(href,name){var a=document.createElement("a");a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove()}
async function album(){if(!NAT||!P.Media)return null;try{var r=await P.Media.getAlbums(),f=(r.albums||[]).filter(function(a){return a.name===ALB})[0];if(!f){await P.Media.createAlbum({name:ALB});r=await P.Media.getAlbums();f=(r.albums||[]).filter(function(a){return a.name===ALB})[0]}return f?f.identifier:null}catch(e){return null}}
async function tmp(b64,name){await P.Filesystem.writeFile({path:name,data:b64,directory:"CACHE"});return (await P.Filesystem.getUri({path:name,directory:"CACHE"})).uri}
async function simpanGambar(cv,name){
 var du=cv.toDataURL("image/png");
 if(!NAT||!P.Filesystem){dl(du,name);toast("Gambar diunduh");return}
 var b=du.split(",")[1],id=await album();
 try{var u=await tmp(b,name),o={path:u,fileName:name};if(id)o.albumIdentifier=id;await P.Media.savePhoto(o);toast("Tersimpan di Galeri \u203a "+ALB)}
 catch(e){await P.Filesystem.writeFile({path:"Pictures/"+ALB+"/"+name,data:b,directory:"EXTERNAL_STORAGE",recursive:true});toast("Tersimpan di Galeri \u203a "+ALB)}}
async function simpanPdf(cv,name){
 var u8=buatPdf(cv);
 if(!NAT||!P.Filesystem){dl(URL.createObjectURL(new Blob([u8],{type:"application/pdf"})),name);toast("PDF diunduh");return}
 var b=bytesToB64(u8);
 try{await P.Filesystem.writeFile({path:ALB+"/"+name,data:b,directory:"DOCUMENTS",recursive:true});toast("PDF tersimpan di Dokumen \u203a "+ALB)}
 catch(e){var u=await tmp(b,name);await P.Share.share({title:name,files:[u],dialogTitle:"Simpan PDF"});toast("Pilih \u201cSimpan ke\u2026\u201d untuk menyimpan PDF")}}
function caption(p,per,d,c){return p.nama+" _ "+bl(per)+" (pencairan "+bl(d.cairTgl.slice(0,7))+")\ne-Saving Statement \u2022 Sahabatku Saving"}
async function bagi(cv,p,per,d,c,fmt,wa){
 var cap=caption(p,per,d,c),name=nmFile(p,per,fmt==="pdf"?"pdf":"png");
 if(fmt==="png"){var du=cv.toDataURL("image/png");
  if(window.Native&&Native.shareImages){if(wa&&p.hp)copy(p.hp);return Native.shareImages([{source:du,filename:name}],cap,wa?"wa":"")}
  return navigator.share?navigator.share({text:cap}):simpanGambar(cv,name)}
 var u8=buatPdf(cv);
 if(NAT&&P.Share&&P.Filesystem){var u=await tmp(bytesToB64(u8),name);if(wa&&p.hp)copy(p.hp);return P.Share.share({title:name,text:cap,files:[u],dialogTitle:wa?"Pilih WhatsApp / WhatsApp Business":"Bagikan PDF"})}
 var f=new File([u8],name,{type:"application/pdf"});
 if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f],text:cap});
 dl(URL.createObjectURL(f),name)}
function copy(h){try{navigator.clipboard&&navigator.clipboard.writeText(String(h));toast("Nomor "+h+" disalin \u2014 tempel di pencarian kontak WhatsApp")}catch(e){}}
/* ---------- UI ---------- */
var BTN="border:0;border-radius:14px;padding:13px 10px;font-weight:800;font-size:14px;cursor:pointer;";
function pilihBulan(uk,p,tr){
 var c=V().cfgv(),ps=periodes(tr,c),S=V();
 var h='<div class="sv-h" style="font-size:16px">e-Saving Statement</div><div style="font-size:13px;opacity:.7;margin:-4px 0 12px">'+(p.nama||"")+' \u2022 pilih periode yang punya riwayat transaksi</div>';
 if(!ps.length)h+='<div class="sv-empty">Belum ada riwayat transaksi.</div>';
 else h+='<div style="display:grid;gap:8px;max-height:55vh;overflow:auto">'+ps.map(function(m){var d=hitung(tr,m,c);return '<button type="button" data-es="'+m+'" class="sv-btn g" style="display:flex;justify-content:space-between;align-items:center;text-align:left;padding:13px 14px"><span><b>'+bl(m)+'</b><br><small style="opacity:.65">'+d.rows.length+' transaksi \u2022 '+(d.sudah?"sudah cair":"belum cair")+'</small></span><b style="color:#2563eb">'+rp(d.bersih)+'</b></button>'}).join("")+'</div>';
 S.sheet(h,function(o){o.querySelectorAll("[data-es]").forEach(function(b){b.onclick=function(){tampil(uk,p,tr,b.getAttribute("data-es"))}})})}
async function tampil(uk,p,tr,per){
 if(BUSY)return;BUSY=true;var S=V(),c=S.cfgv();
 try{
  var d=hitung(tr,per,c),cv=await gambar(p,per,d,c);
  S.sheet('<div class="sv-h" style="font-size:16px">e-Saving Statement \u2022 '+bl(per)+'</div><div id="es-img" style="border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;max-height:52vh;overflow-y:auto"></div><div id="es-act" style="margin-top:12px"></div>',function(o){
   cv.style.cssText="width:100%;height:auto;display:block";o.querySelector("#es-img").appendChild(cv);
   var act=o.querySelector("#es-act");
   function utama(){act.innerHTML='<div style="display:flex;gap:8px"><button id="es-s" style="'+BTN+'flex:1;background:#2563eb;color:#fff">Simpan</button><button id="es-b" style="'+BTN+'flex:1;background:#16a34a;color:#fff">Bagikan</button></div><button id="es-k" style="'+BTN+'width:100%;margin-top:8px;background:#f1f5f9;color:#334155">\u2190 Pilih bulan lain</button>';
    act.querySelector("#es-s").onclick=simpanPil;act.querySelector("#es-b").onclick=bagiPil;act.querySelector("#es-k").onclick=function(){pilihBulan(uk,p,tr)}}
   function jalan(fn,msg){return async function(){if(BUSY)return;BUSY=true;toast(msg);try{await fn()}catch(e){toast("Gagal: "+(e&&e.message||e))}BUSY=false}}
   function simpanPil(){act.innerHTML='<div style="font-size:13px;font-weight:800;margin-bottom:8px">Simpan sebagai</div><div style="display:flex;gap:8px"><button id="a1" style="'+BTN+'flex:1;background:#eff6ff;color:#1d4ed8">\u{1F5BC} Gambar<br><small>Galeri \u203a '+ALB+'</small></button><button id="a2" style="'+BTN+'flex:1;background:#fef2f2;color:#b91c1c">\u{1F4C4} PDF<br><small>Dokumen \u203a '+ALB+'</small></button></div><button id="a0" style="'+BTN+'width:100%;margin-top:8px;background:#f1f5f9;color:#334155">Batal</button>';
    act.querySelector("#a1").onclick=jalan(function(){return simpanGambar(cv,nmFile(p,per,"png"))},"Menyimpan gambar\u2026");
    act.querySelector("#a2").onclick=jalan(function(){return simpanPdf(cv,nmFile(p,per,"pdf"))},"Membuat PDF\u2026");act.querySelector("#a0").onclick=utama}
   function bagiPil(){act.innerHTML='<div style="font-size:13px;font-weight:800;margin-bottom:8px">Bagikan sebagai</div><div style="display:flex;gap:8px"><button id="b1" style="'+BTN+'flex:1;background:#eff6ff;color:#1d4ed8">\u{1F5BC} Gambar</button><button id="b2" style="'+BTN+'flex:1;background:#fef2f2;color:#b91c1c">\u{1F4C4} PDF</button></div>'+(p.hp?'<div style="font-size:13px;font-weight:800;margin:12px 0 8px">Kirim lewat WhatsApp \u2022 '+p.hp+'</div><div style="display:flex;gap:8px"><button id="w1" style="'+BTN+'flex:1;background:#dcfce7;color:#15803d">WA \u2022 Gambar</button><button id="w2" style="'+BTN+'flex:1;background:#dcfce7;color:#15803d">WA \u2022 PDF</button></div><button id="w3" style="'+BTN+'width:100%;margin-top:8px;background:#f0fdf4;color:#166534">Buka chat WA nomor peserta (teks)</button>':'')+'<button id="b0" style="'+BTN+'width:100%;margin-top:8px;background:#f1f5f9;color:#334155">Batal</button>';
    var q=function(id,f,fm,wa){var e=act.querySelector(id);if(e)e.onclick=jalan(function(){return bagi(cv,p,per,d,c,fm,wa)},"Menyiapkan\u2026")};
    q("#b1",0,"png",0);q("#b2",0,"pdf",0);q("#w1",0,"png",1);q("#w2",0,"pdf",1);
    var w3=act.querySelector("#w3");if(w3)w3.onclick=function(){window.Native&&Native.shareWhatsApp?Native.shareWhatsApp(caption(p,per,d,c),p.hp.replace(/^0/,"62")):window.open("https://wa.me/"+String(p.hp).replace(/\D/g,"").replace(/^0/,"62")+"?text="+encodeURIComponent(caption(p,per,d,c)))};
    act.querySelector("#b0").onclick=utama}
   utama()})
 }catch(e){toast("Gagal membuat statement: "+(e&&e.message||e))}
 BUSY=false}
window.esStatement=function(uk,p,tr){try{pilihBulan(uk,p,tr||{})}catch(e){toast("Gagal: "+(e&&e.message||e))}};
window.__es={periodeOf:periodeOf,hitung:hitung,periodes:periodes,buatPdf:buatPdf};
})();
