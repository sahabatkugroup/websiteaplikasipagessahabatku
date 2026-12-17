/* Sinkron warna & ikon status bar dengan tampilan teratas (terang/gelap/biru) */
;(function(){try{var n=navigator,low=(n.deviceMemory&&n.deviceMemory<=3)||(n.hardwareConcurrency&&n.hardwareConcurrency<=4);low&&document.documentElement.classList.add("lite")}catch(e){}})();
(function(){"use strict";
var C=window.Capacitor,SB=C&&C.Plugins&&C.Plugins.StatusBar,last="",D=document;
function parse(s){var m=/rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,/]+([\d.]+))?/.exec(s||"");return m?{r:+m[1],g:+m[2],b:+m[3],a:m[4]==null?1:+m[4]}:null}
function hex(c){return"#"+[c.r,c.g,c.b].map(function(v){return("0"+Math.max(0,Math.min(255,v)).toString(16)).slice(-2)}).join("")}
function colorAt(){try{var x=Math.round(innerWidth/2),el=D.elementFromPoint(x,2),n=0;while(el&&n++<14){var cs=getComputedStyle(el),bi=cs.backgroundImage,c;
 if(bi&&bi!=="none"&&/gradient/.test(bi)){c=parse(bi.slice(bi.indexOf("(")));if(c&&c.a>.5)return c}
 c=parse(cs.backgroundColor);if(c&&c.a>.5)return c;el=el.parentElement}}catch(e){}
 var dk=D.documentElement.classList.contains("dark");return dk?{r:15,g:23,b:42,a:1}:{r:255,g:255,b:255,a:1}}
function sync(){if(D.hidden)return;var c=colorAt(),h=hex(c);if(h===last)return;last=h;
 var lum=(.299*c.r+.587*c.g+.114*c.b)/255;
 try{var m=D.querySelector('meta[name="theme-color"]');m&&m.setAttribute("content",h)}catch(e){}
 if(SB){try{SB.setBackgroundColor({color:h})}catch(e){}try{SB.setStyle({style:lum<.6?"DARK":"LIGHT"})}catch(e){}}}
var t;function soon(){clearTimeout(t);t=setTimeout(sync,120)}
setInterval(sync,1200);D.addEventListener("visibilitychange",soon);addEventListener("resize",soon);addEventListener("orientationchange",soon);
try{new MutationObserver(soon).observe(D.documentElement,{attributes:true,attributeFilter:["class"]})}catch(e){}
D.addEventListener("click",soon,true);setTimeout(sync,300);window.__sbSync=sync})();
