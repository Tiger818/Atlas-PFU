(function(){try{
var root=document.getElementById('co');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"ej":[{"c":"POR EL PESO","u":"kg","x":"Peso (kg)","n":"Peso","mx":60,"p":[[4,0],[8,0],[12,0],[17,0],[22,1],[25,0],[28,0],[32,1],[36,1],[42,0],[47,1],[55,1]],"pasos":[{"h":"ANTES DE CORTAR","t":"Doce envíos ordenados por peso: siete a tiempo y cinco con retraso. La mezcla, medida con el índice de Gini, vale 0,49.","k":null,"w":[]},{"h":"CORTE EN 10 KG","t":"El lado izquierdo queda limpio, pero solo tiene dos envíos. Los otros diez siguen tan mezclados como antes.","k":{"c":10,"n":[2,0,10,5],"g":["0,00","0,50"],"d":"0,42","v":0.0694,"gn":"0,07"},"w":[[10.0,0.0694]]},{"h":"CORTE EN 19,5 KG","t":"Mejor: cuatro envíos limpios a la izquierda. A la derecha, cinco retrasos entre ocho.","k":{"c":19.5,"n":[4,0,8,5],"g":["0,00","0,47"],"d":"0,31","v":0.1736,"gn":"0,17"},"w":[[10.0,0.0694],[19.5,0.1736]]},{"h":"CORTE EN 44,5 KG","t":"Ahora el lado limpio es el derecho, otra vez con solo dos envíos. La ganancia baja.","k":{"c":44.5,"n":[10,3,2,2],"g":["0,42","0,00"],"d":"0,35","v":0.1361,"gn":"0,14"},"w":[[10.0,0.0694],[19.5,0.1736],[44.5,0.1361]]},{"h":"EL MEJOR CORTE","t":"Probados los once cortes posibles, gana el de 30 kg. Ningún lado queda puro del todo, pero los dos mejoran mucho. Esta es la pregunta que hará el árbol.","k":{"c":30,"n":[7,1,5,4],"g":["0,24","0,32"],"d":"0,28","v":0.2099,"gn":"0,21"},"w":[[6.0,0.0316],[10.0,0.0694],[14.5,0.1157],[19.5,0.1736],[23.5,0.0671],[26.5,0.125],[30.0,0.2099],[34.0,0.1111],[39.0,0.0417],[44.5,0.1361],[51.0,0.0619]]}],"qs":[{"k":1,"q":"Con el corte en 10 kg, el lado izquierdo queda limpio. ¿Será un gran corte?","p":"A la izquierda quedan 2 envíos y a la derecha 10.","ops":["SÍ, HAY UN LADO PURO","NO, ES MUY PEQUEÑO"],"ans":1,"mal":"Cada lado cuenta según los envíos que tiene.","sol":"No: el lado limpio solo tiene 2 de los 12."},{"k":4,"q":"¿Dónde estará el mejor corte?","p":"De los tres probados, el mejor es el de 19,5 kg. Mira dónde empiezan a mandar las cruces.","ops":["EN 19,5 KG","EN 30 KG","EN 39 KG"],"ans":1,"mal":"Cuenta las cruces y los círculos que quedarían a cada lado.","sol":"En 30 kg: 1 cruz de 7 a la izquierda y 4 de 5 a la derecha."}],"m":[30.0,"0,21"]},{"c":"POR LA DISTANCIA","u":"km","x":"Distancia (km)","n":"Distancia","mx":400,"p":[[182,0],[91,0],[299,0],[39,0],[221,1],[247,0],[117,0],[52,1],[351,1],[325,0],[143,1],[273,1]],"pasos":[{"h":"LOS MISMOS ENVÍOS","t":"Los mismos doce envíos, ordenados ahora por distancia. Las cruces están repartidas por toda la fila.","k":null,"w":[]},{"h":"CORTE EN 130 KM","t":"A la izquierda, 1 retraso de 4; a la derecha, 4 de 8. Se separa un poco.","k":{"c":130,"n":[4,1,8,4],"g":["0,38","0,50"],"d":"0,46","v":0.0278,"gn":"0,03"},"w":[[130.0,0.0278]]},{"h":"CORTE EN 234 KM","t":"Por la mitad no se separa nada: los dos lados tienen casi la misma proporción de retrasos.","k":{"c":234,"n":[7,3,5,2],"g":["0,49","0,48"],"d":"0,49","v":0.0004,"gn":"0,00"},"w":[[130.0,0.0278],[234.0,0.0004]]},{"h":"EL MEJOR CORTE","t":"Lo mejor que ofrece la distancia es apartar un envío y ganar 0,06. El peso ganaba 0,21. El árbol compara todos los atributos y pregunta por el peso.","k":{"c":338,"n":[11,4,1,1],"g":["0,46","0,00"],"d":"0,42","v":0.0619,"gn":"0,06"},"w":[[45.5,0.0316],[71.5,0.0028],[104.0,0.0046],[130.0,0.0278],[162.5,0.0004],[201.5,0.0139],[234.0,0.0004],[260.0,0.0069],[286.0,0.0046],[312.0,0.0028],[338.0,0.0619]]}],"qs":[{"k":2,"q":"¿Cuánto se ganará con un corte por la mitad, en 234 km?","p":"Quedarían 7 envíos a la izquierda y 5 a la derecha. Cuenta las cruces de cada lado.","ops":["CASI NADA","MUCHO"],"ans":0,"mal":"A la izquierda hay 3 cruces de 7. ¿Y a la derecha?","sol":"Casi nada: 3 de 7 y 2 de 5 son proporciones muy parecidas."},{"k":3,"q":"El mejor corte por peso gana 0,21. ¿Lo superará alguno por distancia?","p":"El árbol se queda con el atributo y el corte que más ganan.","ops":["SÍ","NO"],"ans":1,"mal":"En esta fila no hay ningún sitio que separe bien las cruces.","sol":"No: el mejor por distancia gana 0,06."}],"m":[338.0,"0,06"]}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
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
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?584:360,H=372,e=E[ei],L=14,R=W-14,y0=84,X=function(v){return L+v/e.mx*(R-L);},c=p.k;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 svg.appendChild(tx('co-e b',W/2,18,c?'¿'+e.n+' ≤ '+String(c.c).replace('.',',')+'?':'Sin cortar'));
 if(c){svg.appendChild(el('rect',{class:'co-z',x:L,y:46,width:(X(c.c)-L).toFixed(1),height:62}));svg.appendChild(el('rect',{class:'co-z n',x:X(c.c).toFixed(1),y:46,width:(R-X(c.c)).toFixed(1),height:62}));
  svg.appendChild(el('line',{class:'co-k',x1:X(c.c),y1:36,x2:X(c.c),y2:108}));svg.appendChild(tx('co-e s d',X(c.c)-8,40,'sí'));svg.appendChild(tx('co-e s i',X(c.c)+8,40,'no'));}
 else svg.appendChild(el('rect',{class:'co-z',x:L,y:46,width:R-L,height:62}));
 e.p.forEach(function(d){var x=X(d[0]),y=78;svg.appendChild(d[1]?el('path',{class:'co-x',d:'M'+(x-5.5).toFixed(1)+' '+(y-5.5)+'l11 11m0 -11l-11 11'}):el('circle',{class:'co-o',cx:x.toFixed(1),cy:y,r:5.5}));});
 for(var v=0;v<=e.mx;v+=e.mx>100?100:10)svg.appendChild(tx('co-e',Math.max(X(v),L+5),124,String(v)));svg.appendChild(tx('co-e',W/2,146,e.x));
 var bw=(W-28-24)/2,bar=function(x,w,n,t,lab,g){svg.appendChild(tx('co-e i',x,176,lab));svg.appendChild(el('rect',{class:'co-b',x:x,y:184,width:w,height:18}));svg.appendChild(el('rect',{class:'co-b t',x:x,y:184,width:(w*t/n).toFixed(1),height:18}));svg.appendChild(tx('co-e i',x,220,t+' de '+n+' · Gini '+g));};
 if(c){bar(L,bw,c.n[0],c.n[1],'Lado sí',c.g[0]);bar(L+bw+24,bw,c.n[2],c.n[3],'Lado no',c.g[1]);}else bar(L,R-L,12,5,'Todos juntos','0,49');
 var B=H-18,T=272,Y=function(g){return B-g/.24*(B-T);};svg.appendChild(tx('co-e i s',L,244,'Ganancia de cada corte probado'));
 svg.appendChild(el('line',{class:'co-l',x1:L,y1:B,x2:R,y2:B}));
 p.w.forEach(function(w){var on=w[0]===c.c;svg.appendChild(el('line',{class:'co-s'+(on?' on':''),x1:X(w[0]),y1:B,x2:X(w[0]),y2:Y(w[1]).toFixed(1)}));svg.appendChild(el('circle',{class:'co-p'+(on?' on':''),cx:X(w[0]),cy:Y(w[1]).toFixed(1),r:on?6:4}));
  if(on||!fin)svg.appendChild(tx('co-e'+(on?' b':''),X(w[0]),Y(w[1])-10,String(w[1].toFixed(2)).replace('.',',')));});
 if(!c)svg.appendChild(tx('co-e',W/2,310,'todavía no se ha probado ninguno'));}
function rows(rw,p,fin){var c=p.k;row(rw,'','GINI ANTES DE CORTAR','0,49');row(rw,'','GINI DESPUÉS, PESANDO CADA LADO',c?c.d:'—');row(rw,c?'now':'','GANANCIA',c?c.gn:'—');
 row(rw,'sep','MEJOR CORTE',fin?String(e2(E[ei].m[0]))+' '+E[ei].u:'—');}
function e2(v){return String(v).replace('.',',');}
function render(){var N=NN(),q=waiting?Q():null,fin=!waiting&&st===N-1,p=E[ei].pasos[st],svg=$('co-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,q,fin);
 var rw=$('co-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('co-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('co-narr');nr.textContent='';
 if(q){ap(nr,'span','nk','PASO '+(q.k+1)+' / '+N+' · PREDICE');ap(nr,'span','qq',q.q);nr.appendChild(document.createTextNode(q.p));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pv-ans');q.ops.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===q.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(p.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · ELIGE OTRO BOTÓN DE ARRIBA PARA MÁS PREGUNTAS':'PULSA ▶ PARA SEGUIR');}
 $('co-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('co-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('co-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('co-bk').disabled=st===0&&!waiting;$('co-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('co-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){var q=Q();if(!q)return;st=q.k-1;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}var q=Q();if(q&&st===q.k-1){if(!waiting)ask();else{stop();nudge();}return;}fb=null;st++;render();}
function pick(c){if(!waiting)return;var q=Q(),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pv-ans');
 if(c===q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:''};waiting=false;tries=0;wrong=[];st=q.k;qi++;render();if(had)$('co-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?q.sol+' Púlsalo para seguir.':q.mal};
 render();nudge();if(had){var b=root.querySelector('.pv-ans .btn[data-c="'+(tries>=2?q.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;qi=0;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('co-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('co-rs').onclick=reset;
$('co-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(st>0){fb=null;st--;render();}};
$('co-fw').onclick=function(){stop();next();};
$('co-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);var q=Q();if(q)st=Math.min(st,q.k-1);render();};
$('co-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;qi=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1500);};
$('co-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;qi=0;if(pred){score=[0,0];}st=0;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){var q=Q();if(q&&+ev.key<=q.ops.length){ev.preventDefault();pick(+ev.key-1);}return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('co-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__co={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('co-pr').click();},next:next,pick:pick,ask:ask,state:function(){var q=Q();return {st:st,waiting:waiting,ei:ei,n:NN(),ne:E.length,qi:qi,score:score.slice(),ans:q?q.ans:null,k:q?q.k:null};}};
}catch(e){var n=document.getElementById('co-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
