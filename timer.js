(function(){try{var W=window,si=W.setInterval,n=navigator,lite=(n.deviceMemory&&n.deviceMemory<=3)||(n.hardwareConcurrency&&n.hardwareConcurrency<=4),floor=lite?3000:2000;
W.setInterval=function(f,d){var a=Array.prototype.slice.call(arguments,2);if(typeof f!=="function")return si.apply(W,arguments);
var ms=+d||0,g=f;
if(ms>=1000&&ms<floor)ms=floor;
if(ms<=5000&&ms>=1000){g=function(){if(document.hidden)return;return f.apply(this,arguments)}}
return si.apply(W,[g,ms].concat(a))}}catch(e){}})();
