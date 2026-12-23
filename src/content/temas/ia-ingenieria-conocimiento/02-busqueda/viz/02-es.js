(function(){try{
var root=document.getElementById('es');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var V=[2, 4, 5, 6, 4, 3, 2, 4, 5, 5, 5, 4, 3, 5, 6, 6, 6, 8, 9, 10, 7, 5],E=[{"c": "EMPIEZA EN LA 0", "x0": 0, "lat": 0, "cam": [0, 1, 2, 3], "mov": ["sube", "sube", "sube"], "z": "CIMA LOCAL", "ans": 1, "txt": ["La escalada empieza en la posición 0, con valor 2. En cada paso mira las dos posiciones vecinas y se mueve a la mejor, solo si mejora.", "Desde la 0 (valor 2): la 1 vale 4. La mejor es la 1, que mejora, así que sube a ella.", "Desde la 1 (valor 4): la 0 vale 2 y la 2 vale 5. La mejor es la 2, que mejora, así que sube a ella.", "Desde la 2 (valor 5): la 1 vale 4 y la 3 vale 6. La mejor es la 3, que mejora, así que sube a ella.", "Se detiene en la posición 3, con valor 6: ninguna vecina es mejor. Es una cima local. La más alta, con 10, está en la 19, pero para llegar habría que bajar antes, y la escalada nunca baja."]}, {"c": "EMPIEZA EN LA 12", "x0": 12, "lat": 0, "cam": [12, 13, 14], "mov": ["sube", "sube"], "z": "HOMBRO", "ans": 2, "txt": ["La escalada empieza en la posición 12, con valor 3. En cada paso mira las dos posiciones vecinas y se mueve a la mejor, solo si mejora.", "Desde la 12 (valor 3): la 11 vale 4 y la 13 vale 5. La mejor es la 13, que mejora, así que sube a ella.", "Desde la 13 (valor 5): la 12 vale 3 y la 14 vale 6. La mejor es la 14, que mejora, así que sube a ella.", "Se detiene en la posición 14, con valor 6: la vecina de la derecha vale lo mismo y la escalada solo se mueve si mejora. Es un hombro: un tramo llano que, más adelante, sigue subiendo."]}, {"c": "EN LA 12, CON LATERALES", "x0": 12, "lat": 3, "cam": [12, 13, 14, 15, 16, 17, 18, 19], "mov": ["sube", "sube", "lado", "lado", "sube", "sube", "sube"], "z": "CIMA MÁS ALTA", "ans": 0, "txt": ["La escalada empieza en la posición 12, con valor 3. En cada paso mira las dos posiciones vecinas y se mueve a la mejor, solo si mejora. Con movimientos laterales, si ninguna mejora pero una iguala, también avanza hacia ella, sin volver atrás y como mucho tres veces seguidas.", "Desde la 12 (valor 3): la 11 vale 4 y la 13 vale 5. La mejor es la 13, que mejora, así que sube a ella.", "Desde la 13 (valor 5): la 12 vale 3 y la 14 vale 6. La mejor es la 14, que mejora, así que sube a ella.", "Desde la 14 (valor 6): la 13 vale 5 y la 15 vale 6. Ninguna mejora, pero la 15 iguala y no la ha visitado: movimiento lateral.", "Desde la 15 (valor 6): la 14 vale 6 y la 16 vale 6. Ninguna mejora, pero la 16 iguala y no la ha visitado: movimiento lateral.", "Desde la 16 (valor 6): la 15 vale 6 y la 17 vale 8. La mejor es la 17, que mejora, así que sube a ella.", "Desde la 17 (valor 8): la 16 vale 6 y la 18 vale 9. La mejor es la 18, que mejora, así que sube a ella.", "Desde la 18 (valor 9): la 17 vale 8 y la 19 vale 10. La mejor es la 19, que mejora, así que sube a ella.", "Llega a la posición 19, con valor 10, la cima más alta del paisaje. Los movimientos laterales le han dejado cruzar el hombro, el tramo llano de la 14 a la 16."]}, {"c": "EN LA 7, CON LATERALES", "x0": 7, "lat": 3, "cam": [7, 8, 9, 10], "mov": ["sube", "lado", "lado"], "z": "MESETA", "ans": 2, "txt": ["La escalada empieza en la posición 7, con valor 4. En cada paso mira las dos posiciones vecinas y se mueve a la mejor, solo si mejora. Con movimientos laterales, si ninguna mejora pero una iguala, también avanza hacia ella, sin volver atrás y como mucho tres veces seguidas.", "Desde la 7 (valor 4): la 6 vale 2 y la 8 vale 5. La mejor es la 8, que mejora, así que sube a ella.", "Desde la 8 (valor 5): la 7 vale 4 y la 9 vale 5. Ninguna mejora, pero la 9 iguala y no la ha visitado: movimiento lateral.", "Desde la 9 (valor 5): la 8 vale 5 y la 10 vale 5. Ninguna mejora, pero la 10 iguala y no la ha visitado: movimiento lateral.", "Se detiene en la posición 10, con valor 5. Ha recorrido la meseta de lado, pero las dos salidas bajan: es una cima plana. Los movimientos laterales no ayudan aquí; haría falta empezar desde otro sitio."]}],Z=[["CIMA LOCAL", 3, 3], ["MESETA", 8, 10], ["HOMBRO", 14, 16], ["CIMA MÁS ALTA", 19, 19]],O=["EN LA CIMA MÁS ALTA", "EN UNA CIMA LOCAL", "EN UNA ZONA LLANA"],NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null,pred=false,waiting=false,asked=false,tries=0,fb=null,wrong=[],score=[0,0];
// lienzo fijo por modo: no cambia entre pasos ni entre ejemplos
var L={hz:{W:520,H:258,X:26,BW:21.4,GAP:4,B:206,U:14,ty:228},nr:{W:360,H:266,X:8,BW:15.6,GAP:3,B:212,U:14,ty:234}};
// posición del rótulo en anchos de barra (3,5 = centro de la barra 3) y alineación
var ZL={hz:[[3.5,'mid'],[9.5,'mid'],[15.5,'mid'],[19.5,'mid']],nr:[[3.5,'mid'],[9.5,'mid'],[15.3,'mid'],[22,'en']]};
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].cam.length+1;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function pos(){var e=E[ei];return e.cam[Math.min(st,e.cam.length-1)];}
function stage(){var svg=$('es-svg');svg.textContent='';var k=lay(),G=L[k],e=E[ei],fin=!waiting&&st===NN()-1,vis=e.cam.slice(0,Math.min(st,e.cam.length-1)+1),cur=pos();
 svg.setAttribute('viewBox','0 0 '+G.W+' '+G.H);svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');
 var cx=function(i){return G.X+i*G.BW+G.BW/2;};
 // rótulos de las zonas, por encima de su barra más alta
 Z.forEach(function(z,j){var a=z[1],b=z[2],top=0;for(var i=a;i<=b;i++)top=Math.max(top,V[i]);var p=ZL[k][j],x=G.X+p[0]*G.BW,y=G.B-top*G.U-12;
  svg.appendChild(tx('es-z'+(p[1]==='en'?' en':''),x,y,z[0]));});
 for(var i=0;i<V.length;i++){var h=V[i]*G.U,s='';if(vis.indexOf(i)>=0)s='d';if(i===cur)s=fin?'e':'c';
  svg.appendChild(el('rect',{class:'es-b '+s,x:G.X+i*G.BW+G.GAP/2,y:G.B-h,width:G.BW-G.GAP,height:h,rx:1.5,'data-k':'P'+i}));}
 svg.appendChild(el('line',{class:'es-ax',x1:G.X-4,y1:G.B+0.7,x2:G.X+V.length*G.BW+4,y2:G.B+0.7}));
 [0,5,10,15,20].forEach(function(i){svg.appendChild(tx('es-tk',cx(i),G.ty,String(i)));});
 svg.appendChild(tx('es-tk',cx(10),G.ty+21,'POSICIÓN'));}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function row(par,c,l,r){var d=ap(par,'div','es-row'+(c?' '+c:''));ap(d,'span','',l);ap(d,'b','',r);return d;}
function rows(){var e=E[ei],rw=$('es-rows'),fin=!waiting&&st===NN()-1,x=pos();rw.textContent='';
 row(rw,'now','AHORA ESTÁ EN LA '+x,'vale '+V[x]);
 if(x>0)row(rw,'','A LA IZQUIERDA, LA '+(x-1),'vale '+V[x-1]);if(x<V.length-1)row(rw,'','A LA DERECHA, LA '+(x+1),'vale '+V[x+1]);
 row(rw,'sep','MOVIMIENTOS LATERALES',e.lat?'sí, hasta '+e.lat+' seguidos':'no');
 if(fin)row(rw,'now','SE DETIENE EN',e.z);}
function render(){var e=E[ei],N=NN(),fin=!waiting&&st===N-1;
 stage();rows();
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('es-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('es-narr');nr.textContent='';
 if(waiting){ap(nr,'span','nk','PASO 1 / '+N+' · PREDICE');ap(nr,'span','qq','¿Dónde se parará la escalada?');
  nr.appendChild(document.createTextNode('Empieza en la posición '+e.x0+' y '+(e.lat?'puede hacer hasta '+e.lat+' movimientos laterales seguidos.':'solo se mueve si una vecina mejora.')));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','es-ans');O.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===e.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{var head=st===0?'SALIDA':(fin?'SE DETIENE':(e.mov[st-1]==='lado'?'MOVIMIENTO LATERAL':'SUBE'));
  ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+head);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(e.txt[st]));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · CAMBIA DE EJEMPLO PARA OTRA PREGUNTA':'PULSA ▶ PARA SEGUIR');}
 $('es-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('es-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('es-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(st+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+N));
 $('es-bk').disabled=st===0&&!waiting;$('es-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('es-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){st=0;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}
 if(pred&&st===0&&!asked){if(!waiting)ask();else{stop();nudge();}return;}
 fb=null;st++;render();}
function pick(c){if(!waiting)return;var e=E[ei],had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.es-ans');
 if(c===e.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:'Se parará '+O[e.ans].toLowerCase().replace('en ','en ')+'. Ahora síguela paso a paso. '};waiting=false;asked=true;tries=0;wrong=[];st=1;render();if(had)$('es-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Se parará '+O[e.ans].toLowerCase()+' ('+e.z.toLowerCase()+'). Púlsalo para seguir.':'Recorre el perfil desde la salida: ¿hacia dónde sube y dónde deja de subir?'};
 render();nudge();if(had){var b=root.querySelector('.es-ans .btn[data-c="'+(tries>=2?e.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;asked=false;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('es-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('es-rs').onclick=reset;
$('es-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;st=0;render();return;}if(st>0){fb=null;st--;render();}};
$('es-fw').onclick=function(){stop();next();};
$('es-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);if(pred&&!asked)st=0;render();};
$('es-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1300);};
$('es-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;asked=false;if(pred){score=[0,0];st=0;}render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-3]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('es-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__es={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('es-pr').click();},next:next,pick:pick,ask:ask,state:function(){return {st:st,waiting:waiting,ei:ei,n:NN(),score:score.slice(),ans:E[ei].ans};}};
}catch(e){var n=document.getElementById('es-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
