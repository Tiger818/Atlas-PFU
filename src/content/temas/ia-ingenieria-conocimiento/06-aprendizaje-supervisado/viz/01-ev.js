(function(){try{
var root=document.getElementById('ev');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"ej":[{"c":"CINCO CAJAS","pasos":[{"h":"ANTES DE EMPEZAR","t":"Cada casilla es una regla posible. Hay 27 y, de momento, todas valen.","v":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26],"x":[],"c":"ninguna","d":""},{"h":"CAJA 1 · A MANO","t":"Era grande, frágil y de cartón, y fue a mano. Caen todas las reglas que la habrían mandado a la cinta. Quedan 8.","v":[12,14,15,17,21,23,24,26],"x":[0,1,2,3,4,5,6,7,8,9,10,11,13,16,18,19,20,22,25],"c":"grande · frágil · cartón","d":"A mano"},{"h":"CAJA 2 · CINTA","t":"Esta fue a la cinta. Caen las reglas que la habrían mandado a mano, como «a mano siempre».","v":[12,14,15,17,21,23],"x":[24,26],"c":"pequeña · resistente · cartón","d":"A la cinta"},{"h":"CAJA 3 · A MANO","t":"Otra a mano, ahora de madera. Las reglas que pedían cartón ya no valen.","v":[14,17,23],"x":[12,15,21],"c":"grande · frágil · madera","d":"A mano"},{"h":"CAJA 4 · CINTA","t":"Grande, pero no frágil, y fue a la cinta. Así que ser grande no basta.","v":[14,23],"x":[17],"c":"grande · resistente · madera","d":"A la cinta"},{"h":"CAJA 5 · A MANO","t":"Pequeña y frágil, a mano. El tamaño tampoco hace falta. Solo queda una regla: a mano si es frágil.","v":[23],"x":[14],"c":"pequeña · frágil · cartón","d":"A mano"}],"qs":[{"k":1,"r":25,"q":"Llega otra caja: grande · frágil · cartón. La responsable la manda a mano. ¿Qué pasa con la regla marcada?","p":"La regla marcada dice: «a mano si es de madera».","ops":["SIGUE EN PIE","SE TACHA"],"ans":1,"mal":"Aplica la regla a la caja nueva. ¿Qué habría decidido?","sol":"La caja es de cartón. Esta regla la habría mandado a la cinta, y fue a mano: se tacha."},{"k":3,"r":14,"q":"Llega otra caja: grande · frágil · madera. La responsable la manda a mano. ¿Qué pasa con la regla marcada?","p":"La regla marcada dice: «a mano si es grande y frágil».","ops":["SIGUE EN PIE","SE TACHA"],"ans":0,"mal":"El embalaje no aparece en esta regla. Mira solo lo que pide.","sol":"La caja es grande y frágil, así que la regla acierta y sigue en pie."},{"k":5,"r":14,"q":"Llega otra caja: pequeña · frágil · cartón. La responsable la manda a mano. ¿Qué pasa con la regla marcada?","p":"La regla marcada dice: «a mano si es grande y frágil».","ops":["SIGUE EN PIE","SE TACHA"],"ans":1,"mal":"La regla exige dos cosas a la vez. ¿Cumple las dos?","sol":"La caja es pequeña. La regla la habría mandado a la cinta, y fue a mano: se tacha."}],"fin":1},{"c":"UNA RESPUESTA MAL APUNTADA","pasos":[{"h":"ANTES DE EMPEZAR","t":"Las mismas 27 reglas y las mismas cuatro primeras cajas.","v":[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26],"x":[],"c":"ninguna","d":""},{"h":"CAJA 1 · A MANO","t":"Grande, frágil y de cartón, a mano. Quedan 8.","v":[12,14,15,17,21,23,24,26],"x":[0,1,2,3,4,5,6,7,8,9,10,11,13,16,18,19,20,22,25],"c":"grande · frágil · cartón","d":"A mano"},{"h":"CAJA 2 · CINTA","t":"Pequeña, resistente y de cartón, a la cinta. Quedan 6.","v":[12,14,15,17,21,23],"x":[24,26],"c":"pequeña · resistente · cartón","d":"A la cinta"},{"h":"CAJA 3 · A MANO","t":"Grande, frágil y de madera, a mano. Quedan 3.","v":[14,17,23],"x":[12,15,21],"c":"grande · frágil · madera","d":"A mano"},{"h":"CAJA 4 · CINTA","t":"Grande, resistente y de madera, a la cinta. Quedan 2.","v":[14,23],"x":[17],"c":"grande · resistente · madera","d":"A la cinta"},{"h":"CAJA 5 · CINTA","t":"Aquí está el error: fue a mano y alguien apuntó «cinta». Se tacha la regla buena y queda otra que parece perfecta. No hay ningún aviso.","v":[14],"x":[23],"c":"pequeña · frágil · cartón","d":"A la cinta"},{"h":"CAJA 6 · A MANO","t":"La caja siguiente desmiente a la única que quedaba. No queda ninguna. Con una sola respuesta mal apuntada, este método se rompe.","v":[],"x":[14],"c":"pequeña · frágil · madera","d":"A mano"}],"qs":[],"fin":0}],"rg":["A mano si es pequeña y resistente y de cartón","A mano si es pequeña y resistente y de madera","A mano si es pequeña y resistente","A mano si es pequeña y frágil y de cartón","A mano si es pequeña y frágil y de madera","A mano si es pequeña y frágil","A mano si es pequeña y de cartón","A mano si es pequeña y de madera","A mano si es pequeña","A mano si es grande y resistente y de cartón","A mano si es grande y resistente y de madera","A mano si es grande y resistente","A mano si es grande y frágil y de cartón","A mano si es grande y frágil y de madera","A mano si es grande y frágil","A mano si es grande y de cartón","A mano si es grande y de madera","A mano si es grande","A mano si es resistente y de cartón","A mano si es resistente y de madera","A mano si es resistente","A mano si es frágil y de cartón","A mano si es frágil y de madera","A mano si es frágil","A mano si es de cartón","A mano si es de madera","A mano siempre"]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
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
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?574:360,cw=hz?50:82,ch=hz?38:36,lx=hz?0:108,H=hz?232:574;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var E0=['De cartón','De madera','Cualquier embalaje'],T0=['Pequeña','Grande','Cualquiera'],C0=hz?['Resist.','Frágil','Todas']:['Resistente','Frágil','Todas'];
 [0,1,2].forEach(function(e){var x0=hz?90+e*164:lx,y0=hz?66:54+e*184;
  svg.appendChild(tx('ev-e b',x0+1.5*cw,y0-36,E0[e]));
  C0.forEach(function(t,c){svg.appendChild(tx('ev-e',x0+(c+.5)*cw,y0-10,t));});
  T0.forEach(function(t,f){if(!hz||e===0)svg.appendChild(tx('ev-e d',x0-10,y0+(f+.5)*ch+5,t));
   [0,1,2].forEach(function(c){var i=f*9+c*3+e,v=p.v.indexOf(i)>=0,n=p.x.indexOf(i)>=0&&!q,x=x0+c*cw+2,y=y0+f*ch+2,w=cw-4,h=ch-4,g=el('g',{class:'ev-c'+(v?' v':n?' n':' m')+(q&&q.r===i?' q':'')});
    g.appendChild(el('rect',{class:'ev-b',x:x,y:y,width:w,height:h,rx:2}));
    if(!v){g.appendChild(el('line',{class:'ev-x',x1:x+w/2-6,y1:y+h/2-6,x2:x+w/2+6,y2:y+h/2+6}));g.appendChild(el('line',{class:'ev-x',x1:x+w/2+6,y1:y+h/2-6,x2:x+w/2-6,y2:y+h/2+6}));}
    svg.appendChild(g);});});});
 svg.appendChild(tx('ev-e b',W/2,H-12,(p.v.length===1?'Queda 1':p.v.length?'Quedan '+p.v.length:'No queda ninguna')+' de 27 reglas'));}
function rows(rw,p,fin){var R=D.rg;row(rw,'','CAJA',p.c);row(rw,'','DECISIÓN',p.d||'—');row(rw,'','REGLAS TACHADAS AHORA',String(p.x.length));
 if(p.v.length<=3)p.v.forEach(function(i,j){row(rw,(j?'':'sep ')+'now','SIGUE EN PIE',R[i]);});
 if(!p.v.length)row(rw,'sep now','SIGUE EN PIE','Ninguna');}
function render(){var N=NN(),q=waiting?Q():null,fin=!waiting&&st===N-1,p=E[ei].pasos[st],svg=$('ev-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,q,fin);
 var rw=$('ev-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('ev-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('ev-narr');nr.textContent='';
 if(q){ap(nr,'span','nk','PASO '+(q.k+1)+' / '+N+' · PREDICE');ap(nr,'span','qq',q.q);nr.appendChild(document.createTextNode(q.p));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pv-ans');q.ops.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===q.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(p.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · ELIGE OTRO BOTÓN DE ARRIBA PARA MÁS PREGUNTAS':'PULSA ▶ PARA SEGUIR');}
 $('ev-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('ev-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('ev-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('ev-bk').disabled=st===0&&!waiting;$('ev-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('ev-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){var q=Q();if(!q)return;st=q.k-1;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}var q=Q();if(q&&st===q.k-1){if(!waiting)ask();else{stop();nudge();}return;}fb=null;st++;render();}
function pick(c){if(!waiting)return;var q=Q(),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pv-ans');
 if(c===q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:''};waiting=false;tries=0;wrong=[];st=q.k;qi++;render();if(had)$('ev-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?q.sol+' Púlsalo para seguir.':q.mal};
 render();nudge();if(had){var b=root.querySelector('.pv-ans .btn[data-c="'+(tries>=2?q.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;qi=0;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('ev-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('ev-rs').onclick=reset;
$('ev-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(st>0){fb=null;st--;render();}};
$('ev-fw').onclick=function(){stop();next();};
$('ev-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);var q=Q();if(q)st=Math.min(st,q.k-1);render();};
$('ev-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;qi=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1500);};
$('ev-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;qi=0;if(pred){score=[0,0];}st=0;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){var q=Q();if(q&&+ev.key<=q.ops.length){ev.preventDefault();pick(+ev.key-1);}return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('ev-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__ev={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('ev-pr').click();},next:next,pick:pick,ask:ask,state:function(){var q=Q();return {st:st,waiting:waiting,ei:ei,n:NN(),ne:E.length,qi:qi,score:score.slice(),ans:q?q.ans:null,k:q?q.k:null};}};
}catch(e){var n=document.getElementById('ev-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
