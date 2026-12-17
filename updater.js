// Versi web: pembaruan diambil langsung dari GitHub Pages
async function perbarui(){
  if(!navigator.onLine){alert("Tidak ada internet. Coba lagi saat online.");return}
  if(!confirm("Muat versi terbaru aplikasi sekarang?"))return;
  try{for(const k of await caches.keys())if(k.startsWith("sahabatku-"))await caches.delete(k);
    const r=await navigator.serviceWorker.getRegistration();if(r)await r.unregister()}catch(e){}
  location.reload();
}
function baris(){const el=document.getElementById("ph-update");if(!el)return;
  if(!el.__up){el.__up=1;el.addEventListener("click",perbarui)}
  const s=el.querySelector(".ph-sub"),t="Ketuk untuk memuat versi web terbaru";if(s&&s.textContent!==t)s.textContent=t}
window.__phUp=baris;window.__upDot=()=>{};window.sdUpdateBuka=perbarui;setTimeout(baris,2000);
