(function(){try{
var root=document.getElementById('mz');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"ej":[{"c":"EL ÁRBOL","r":["237 de 300 · 0,79","18 de 27 · 0,67","18 de 72 · 0,25","219 de 228 · 0,96"],"pasos":[{"h":"LAS CUATRO CASILLAS","t":"Los 300 envíos de prueba. Cada fila es lo que pasó y cada columna, lo que dijo el árbol.","v":[219,9,54,18],"d":[],"n":[],"k":0,"f":""},{"h":"EXACTITUD","t":"Se dividen los dos tipos de acierto entre todos los envíos. No distingue qué error se comete.","v":[219,9,54,18],"d":[0,1,2,3],"n":[0,3],"k":1,"f":"237 de los 300 envíos"},{"h":"PRECISIÓN","t":"Se mira solo la columna de los avisos. De 27, 18 eran verdad.","v":[219,9,54,18],"d":[1,3],"n":[3],"k":2,"f":"18 de los 27 avisos"},{"h":"EXHAUSTIVIDAD","t":"Se mira solo la fila de los que llegaron tarde. De 72, el árbol vio 18.","v":[219,9,54,18],"d":[2,3],"n":[3],"k":3,"f":"18 de los 72 retrasos"},{"h":"ESPECIFICIDAD","t":"Se mira solo la fila de los puntuales. A 219 de 228 no se les molestó.","v":[219,9,54,18],"d":[0,1],"n":[0],"k":4,"f":"219 de los 228 puntuales"}],"qs":[{"k":2,"q":"La precisión dice cuántos avisos eran verdad. ¿Entre qué se divide?","p":"Busca en la matriz todos los envíos de los que se avisó.","ops":["ENTRE LOS 300 ENVÍOS","ENTRE LOS 72 RETRASOS","ENTRE LOS 27 AVISOS"],"ans":2,"mal":"Ahí hay envíos de los que no se avisó. Quédate solo con la columna «retraso».","sol":"Entre los avisos: 9 + 18 = 27."},{"k":3,"q":"La exhaustividad dice cuántos retrasos se encontraron. ¿Entre qué se divide?","p":"Busca todos los envíos que llegaron tarde, con aviso o sin él.","ops":["ENTRE LOS 27 AVISOS","ENTRE LOS 72 RETRASOS","ENTRE LOS 237 ACIERTOS"],"ans":1,"mal":"Tienen que estar también los retrasos que el árbol no vio.","sol":"Entre los retrasos: 54 + 18 = 72."}]},{"c":"EL ÁRBOL CON PESOS","r":["220 de 300 · 0,73","38 de 84 · 0,45","38 de 72 · 0,53","182 de 228 · 0,80"],"pasos":[{"h":"LAS CUATRO CASILLAS","t":"Los mismos 300 envíos, con el árbol que da más peso a los retrasos. Avisa mucho más.","v":[182,46,34,38],"d":[],"n":[],"k":0,"f":""},{"h":"EXACTITUD","t":"Acierta menos en total: 220 envíos. Es menos que contestar siempre «a tiempo», que acierta 228.","v":[182,46,34,38],"d":[0,1,2,3],"n":[0,3],"k":1,"f":"220 de los 300 envíos"},{"h":"PRECISIÓN","t":"La columna de los avisos ha crecido. De 84, menos de la mitad eran verdad.","v":[182,46,34,38],"d":[1,3],"n":[3],"k":2,"f":"38 de los 84 avisos"},{"h":"EXHAUSTIVIDAD","t":"La fila de los retrasos sigue sumando 72, porque depende de lo que pasó y no del modelo. Ahora se detecta más de la mitad.","v":[182,46,34,38],"d":[2,3],"n":[3],"k":3,"f":"38 de los 72 retrasos"},{"h":"ESPECIFICIDAD","t":"A cambio, molesta a 46 clientes cuyo envío llegó a tiempo.","v":[182,46,34,38],"d":[0,1],"n":[0],"k":4,"f":"182 de los 228 puntuales"}],"qs":[{"k":2,"q":"Este árbol hace más avisos. ¿Entre cuántos se divide ahora la precisión?","p":"Suma la columna de los avisos.","ops":["ENTRE 84","ENTRE 72","ENTRE 27"],"ans":0,"mal":"El 27 eran los avisos del árbol anterior, y el 72 son los retrasos.","sol":"Entre 46 + 38 = 84."},{"k":3,"q":"¿Y la exhaustividad? ¿Entre cuántos se divide?","p":"Los envíos son los mismos que antes. Solo ha cambiado el modelo.","ops":["ENTRE 84","ENTRE 300","ENTRE 72"],"ans":2,"mal":"Cuenta cuántos envíos llegaron tarde, sin mirar lo que dijo el modelo.","sol":"Entre 72: los retrasos que hubo no dependen del modelo."}]}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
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
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?584:360,x0=hz?130:88,cw=hz?216:131,ch=hz?88:92,g=8,T=62,H=T+2*ch+g+44;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var N=['Silencio correcto','Falsa alarma','Se escapa','Aviso correcto'];
 svg.appendChild(tx('mz-e',x0+cw+g/2,18,'Lo que dijo el modelo'));
 ['«A tiempo»','«Retraso»'].forEach(function(t,i){svg.appendChild(tx('mz-e b',x0+i*(cw+g)+cw/2,44,t));});
 [['Llegó','a tiempo'],['Llegó','tarde']].forEach(function(t,i){var y=T+i*(ch+g)+ch/2;svg.appendChild(tx('mz-e b d',x0-12,y-6,t[0]));svg.appendChild(tx('mz-e b d',x0-12,y+17,t[1]));});
 p.v.forEach(function(v,i){var x=x0+(i%2)*(cw+g),y=T+(i>>1)*(ch+g),d=p.d.indexOf(i)>=0,n=p.n.indexOf(i)>=0,G=el('g',{class:'mz-c'+(n?' n':d?' d':p.k?' off':'')});
  G.appendChild(el('rect',{class:'mz-b',x:x,y:y,width:cw,height:ch,rx:3}));G.appendChild(tx('mz-n',x+cw/2,y+ch/2+4,String(v)));G.appendChild(tx('mz-t',x+cw/2,y+ch/2+27,N[i]));svg.appendChild(G);});
 svg.appendChild(tx('mz-e b',W/2,H-14,p.k?p.f:'300 envíos de prueba'));}
function rows(rw,p,fin){['EXACTITUD','PRECISIÓN','EXHAUSTIVIDAD','ESPECIFICIDAD'].forEach(function(n,i){row(rw,p.k===i+1?'now':'',n,p.k>i?E[ei].r[i]:'—');});}
function render(){var N=NN(),q=waiting?Q():null,fin=!waiting&&st===N-1,p=E[ei].pasos[st],svg=$('mz-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,q,fin);
 var rw=$('mz-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('mz-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('mz-narr');nr.textContent='';
 if(q){ap(nr,'span','nk','PASO '+(q.k+1)+' / '+N+' · PREDICE');ap(nr,'span','qq',q.q);nr.appendChild(document.createTextNode(q.p));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pv-ans');q.ops.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===q.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(p.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · ELIGE OTRO BOTÓN DE ARRIBA PARA MÁS PREGUNTAS':'PULSA ▶ PARA SEGUIR');}
 $('mz-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('mz-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('mz-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('mz-bk').disabled=st===0&&!waiting;$('mz-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('mz-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){var q=Q();if(!q)return;st=q.k-1;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}var q=Q();if(q&&st===q.k-1){if(!waiting)ask();else{stop();nudge();}return;}fb=null;st++;render();}
function pick(c){if(!waiting)return;var q=Q(),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pv-ans');
 if(c===q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:''};waiting=false;tries=0;wrong=[];st=q.k;qi++;render();if(had)$('mz-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?q.sol+' Púlsalo para seguir.':q.mal};
 render();nudge();if(had){var b=root.querySelector('.pv-ans .btn[data-c="'+(tries>=2?q.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;qi=0;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('mz-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('mz-rs').onclick=reset;
$('mz-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(st>0){fb=null;st--;render();}};
$('mz-fw').onclick=function(){stop();next();};
$('mz-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);var q=Q();if(q)st=Math.min(st,q.k-1);render();};
$('mz-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;qi=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1500);};
$('mz-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;qi=0;if(pred){score=[0,0];}st=0;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){var q=Q();if(q&&+ev.key<=q.ops.length){ev.preventDefault();pick(+ev.key-1);}return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('mz-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__mz={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('mz-pr').click();},next:next,pick:pick,ask:ask,state:function(){var q=Q();return {st:st,waiting:waiting,ei:ei,n:NN(),ne:E.length,qi:qi,score:score.slice(),ans:q?q.ans:null,k:q?q.k:null};}};
}catch(e){var n=document.getElementById('mz-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
