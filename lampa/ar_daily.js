(function(){var B="https://shachmaoui.github.io/clients-data/lampa/";function get(n,cb){var x=new XMLHttpRequest();try{x.open("GET",B+n+"?v="+(new Date()).getTime(),true);x.timeout=20000;}catch(e){cb("");return;}x.onload=function(){cb((x.status>=200&&x.status<300)?x.responseText:"")};x.onerror=function(){cb("")};x.ontimeout=function(){cb("")};try{x.send()}catch(e2){cb("")}}
function cg(k){try{return Lampa.Storage.get(k,"")||""}catch(e){return""}}
function cs(k,v){try{Lampa.Storage.set(k,v)}catch(e){}}
function run(c){try{(0,eval)(c)}catch(e){}}
function one(n){get(n,function(t){if(t&&t.length>500){cs("arc_"+n,t);run(t)}else{var c=cg("arc_"+n);if(c)run(c)}})}
function boot(){one("ar_daily_core.js")}
if(window.Lampa&&Lampa.Storage)boot();else{var i=0,t=setInterval(function(){i++;if(window.Lampa&&Lampa.Storage){clearInterval(t);boot()}else if(i>300)clearInterval(t)},200)}})();
