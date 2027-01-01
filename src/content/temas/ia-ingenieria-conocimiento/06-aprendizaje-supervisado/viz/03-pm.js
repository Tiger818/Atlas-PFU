(function(){try{
var root=document.getElementById('pm');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"p":[[2.0,8.0],[8.0,2.0],[8.0,5.0],[8.0,8.0],[11.0,7.0],[14.0,12.0],[17.0,4.0],[21.0,6.0],[21.0,10.0],[22.0,12.0],[13.0,9.0]],"t":[0,0,0,0,0,1,1,1,1,1,0],"ej":[{"c":"QUITAR CAJAS","pasos":[{"h":"TRES RAYAS QUE ACIERTAN","t":"Las tres separan las diez cajas sin un fallo. ¿Cuál elegirías para las cajas que vendrán mañana?","w":[0.41012,0.15379],"b":-6.58738,"sv":[4,5,6],"fuera":null,"n":10,"mal":[],"a":"4,6","varias":1},{"h":"EL PASILLO MÁS ANCHO","t":"La SVM elige la raya que deja más sitio a los dos lados. Tres cajas tocan el borde del pasillo: son los vectores de soporte.","w":[0.41012,0.15379],"b":-6.58738,"sv":[4,5,6],"fuera":null,"n":10,"mal":[],"a":"4,6"},{"h":"SIN UNA CAJA LEJANA","t":"El pasillo no cambia. Esa caja no lo tocaba, así que no lo sujetaba.","w":[0.41012,0.15379],"b":-6.58738,"sv":[4,5,6],"fuera":8,"n":10,"mal":[],"a":"4,6"},{"h":"SIN UNA CAJA DEL BORDE","t":"Ahora sí. Al quitar una de las que lo sujetaban, el pasillo gira y se ensancha.","w":[0.22638,0.26417],"b":-5.33922,"sv":[4,5,7],"fuera":6,"n":10,"mal":[],"a":"5,7"}],"qs":[{"k":2,"m":8,"q":"Quitamos la caja marcada, la de 21 kg y 100 litros, y volvemos a entrenar. ¿Qué le pasa al pasillo?","p":"Mira si la caja toca alguno de los bordes.","ops":["SE QUEDA IGUAL","SE ENSANCHA","SE ESTRECHA"],"ans":0,"mal":"¿Hay algo del pasillo que esté apoyado en esa caja?","sol":"Se queda igual: la caja está lejos del borde."},{"k":3,"m":6,"q":"Devolvemos esa caja y quitamos otra, la de 17 kg y 40 litros. ¿Y ahora?","p":"Fíjate en el aro que la rodea.","ops":["SE ESTRECHA","SE QUEDA IGUAL","SE ENSANCHA"],"ans":2,"mal":"Esa caja toca el borde y lo estaba frenando.","sol":"Se ensancha: desaparece una de las cajas que lo sujetaban."}]},{"c":"UNA CAJA RARA","pasos":[{"h":"SIN LA CAJA RARA","t":"El pasillo de antes, con sus diez cajas.","w":[0.41012,0.15379],"b":-6.58738,"sv":[4,5,6],"fuera":null,"n":10,"mal":[],"a":"4,6"},{"h":"NO SE PERDONA NINGÚN FALLO","t":"Llega una caja de 13 kg y 90 litros que fue a la cinta. Para no fallarla, el pasillo se queda muy estrecho.","w":[0.9409,0.35272],"b":-16.4059,"sv":[5,6,10],"fuera":null,"n":11,"mal":[],"a":"2,0"},{"h":"SE PERDONA ALGO","t":"Con una C pequeña, 0,05, el modelo acepta que alguna caja quede dentro del pasillo. Recupera una raya parecida a la primera.","w":[0.33667,0.00667],"b":-4.75,"sv":[4,5,6,10],"fuera":null,"n":11,"mal":[],"a":"5,9"}],"qs":[]}],"ot":[[1.0,0.1,-12.9],[0.8,1.0,-16.7]]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null,pred=false,waiting=false,qi=0,tries=0,fb=null,wrong=[],score=[0,0];
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].pasos.length;}
function Q(){var q=E[ei].qs;return pred&&qi<q.length?q[qi]:null;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function tg(c,x,y,t){var g=el('g',{class:'pv-tg'});g.appendChild(tx(c,x,y,t));return g;}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function row(par,c,l,r){var d=ap(par,'div','pv-row'+(c?' '+c:''));ap(d,'span','',l);ap(d,'b','',r);return d;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?584:360,H=hz?330:316,L=44,R=W-10,T=34,B=H-50;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var X=function(v){return L+v/24*(R-L);},Y=function(v){return B-v/14*(B-T);},f=function(x,w,b,c){return (c-b-w[0]*x)/w[1];};
 var cl=el('clipPath',{id:'pm-cl'});cl.appendChild(el('rect',{x:L,y:T,width:R-L,height:B-T}));svg.appendChild(cl);
 var G=el('g',{'clip-path':'url(#pm-cl)'});svg.appendChild(G);
 var ln=function(c,w,b,z){G.appendChild(el('line',{class:c,x1:X(0),y1:Y(f(0,w,b,z)).toFixed(1),x2:X(24),y2:Y(f(24,w,b,z)).toFixed(1)}));};
 if(!p.varias){G.appendChild(el('polygon',{class:'pm-z',points:[[0,1],[24,1],[24,-1],[0,-1]].map(function(a){return X(a[0])+','+Y(f(a[0],p.w,p.b,a[1])).toFixed(1);}).join(' ')}));ln('pm-o',p.w,p.b,1);ln('pm-o',p.w,p.b,-1);}
 else D.ot.forEach(function(o){ln('pm-l',[o[0],o[1]],o[2],0);});
 ln('pm-l',p.w,p.b,0);
 svg.appendChild(el('line',{class:'pm-g',x1:L,y1:B,x2:R,y2:B}));svg.appendChild(el('line',{class:'pm-g',x1:L,y1:T,x2:L,y2:B}));
 [5,10,15,20].forEach(function(v){svg.appendChild(tx('pm-e',X(v),B+18,String(v)));});[4,8,12].forEach(function(v){svg.appendChild(tx('pm-e d',L-7,Y(v)+5,v*10));});
 svg.appendChild(tx('pm-e',(L+R)/2,H-8,'kilos'));svg.appendChild(tx('pm-e i',4,18,'litros'));
 for(var i=0;i<p.n;i++){var c=D.p[i],x=X(c[0]),y=Y(c[1]),o=p.fuera===i;
  if(!p.varias&&p.sv.indexOf(i)>=0)svg.appendChild(el('circle',{class:'pm-r',cx:x.toFixed(1),cy:y.toFixed(1),r:12}));
  if(q&&q.m===i)svg.appendChild(el('rect',{class:'pm-m',x:(x-17).toFixed(1),y:(y-17).toFixed(1),width:34,height:34}));
  svg.appendChild(D.t[i]?el('circle',{class:'pm-t'+(o?' o':''),cx:x.toFixed(1),cy:y.toFixed(1),r:6}):el('rect',{class:'pm-b'+(o?' o':''),x:(x-5.5).toFixed(1),y:(y-5.5).toFixed(1),width:11,height:11}));}}
function rows(rw,p,fin){if(p.varias){row(rw,'','RAYAS QUE NO FALLAN','3 de las 3');return;}row(rw,'','CAJAS EN EL BORDE O DENTRO',String(p.sv.length));row(rw,'','CAJAS AL OTRO LADO DE LA RAYA',String(p.mal.length));row(rw,'now','ANCHO DEL PASILLO',p.a);}
function render(){var N=NN(),q=waiting?Q():null,fin=!waiting&&st===N-1,p=E[ei].pasos[st],svg=$('pm-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,q,fin);
 var rw=$('pm-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('pm-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('pm-narr');nr.textContent='';
 if(q){ap(nr,'span','nk','PASO '+(q.k+1)+' / '+N+' · PREDICE');ap(nr,'span','qq',q.q);nr.appendChild(document.createTextNode(q.p));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pv-ans');q.ops.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===q.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(p.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · ELIGE OTRO BOTÓN DE ARRIBA PARA MÁS PREGUNTAS':'PULSA ▶ PARA SEGUIR');}
 $('pm-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('pm-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('pm-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('pm-bk').disabled=st===0&&!waiting;$('pm-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('pm-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){var q=Q();if(!q)return;st=q.k-1;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}var q=Q();if(q&&st===q.k-1){if(!waiting)ask();else{stop();nudge();}return;}fb=null;st++;render();}
function pick(c){if(!waiting)return;var q=Q(),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pv-ans');
 if(c===q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:''};waiting=false;tries=0;wrong=[];st=q.k;qi++;render();if(had)$('pm-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?q.sol+' Púlsalo para seguir.':q.mal};
 render();nudge();if(had){var b=root.querySelector('.pv-ans .btn[data-c="'+(tries>=2?q.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;qi=0;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('pm-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('pm-rs').onclick=reset;
$('pm-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(st>0){fb=null;st--;render();}};
$('pm-fw').onclick=function(){stop();next();};
$('pm-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);var q=Q();if(q)st=Math.min(st,q.k-1);render();};
$('pm-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;qi=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1500);};
$('pm-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;qi=0;if(pred){score=[0,0];}st=0;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){var q=Q();if(q&&+ev.key<=q.ops.length){ev.preventDefault();pick(+ev.key-1);}return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('pm-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__pm={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('pm-pr').click();},next:next,pick:pick,ask:ask,state:function(){var q=Q();return {st:st,waiting:waiting,ei:ei,n:NN(),ne:E.length,qi:qi,score:score.slice(),ans:q?q.ans:null,k:q?q.k:null};}};
}catch(e){var n=document.getElementById('pm-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
