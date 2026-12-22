(function(){try{
var root=document.getElementById('tk');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var E=[{"n": "PESO · 13 ENVÍOS", "c": "PESO", "u": "kg", "v": [2.3, 6.0, 12.3, 12.8, 15.0, 18.9, 24.4, 26.0, 26.8, 27.8, 35.1, 39.2, 59.3], "cls": ["in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "out"], "eje": [-20, 80], "mk": [-20, 0, 20, 40, 60, 80], "q": 12, "ans": 1, "wl": 2.3, "wh": 39.2, "brk": null, "q1": 12.8, "q2": 24.4, "q3": 27.8, "iqr": 15.0, "lo": -9.7, "hi": 50.3, "lo3": -32.2, "hi3": 72.8}, {"n": "PESO CON UN ERROR DE TECLEO", "c": "ERROR", "u": "kg", "v": [12.0, 12.3, 17.6, 19.6, 22.4, 24.2, 25.6, 27.5, 28.4, 38.3, 43.0, 46.1, 4600.0], "cls": ["in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "ext"], "eje": [-20, 100], "mk": [-20, 0, 20, 40, 60, 80, 100], "q": 12, "ans": 2, "wl": 12.0, "wh": 46.1, "brk": 100, "q1": 19.6, "q2": 25.6, "q3": 38.3, "iqr": 18.7, "lo": -8.45, "hi": 66.35, "lo3": -36.5, "hi3": 94.4}, {"n": "DISTANCIA · 13 ENVÍOS", "c": "DISTANCIA", "u": "km", "v": [57.0, 63.0, 132.0, 192.0, 232.0, 241.0, 245.0, 278.0, 282.0, 324.0, 334.0, 362.0, 364.0], "cls": ["in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "in", "in"], "eje": [-100, 600], "mk": [-100, 0, 100, 200, 300, 400, 500, 600], "q": 12, "ans": 0, "wl": 57.0, "wh": 364.0, "brk": null, "q1": 192.0, "q2": 245.0, "q3": 324.0, "iqr": 132.0, "lo": -6.0, "hi": 522.0, "lo3": -204.0, "hi3": 720.0}],NS='http://www.w3.org/2000/svg',N=6,MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var CL=['DENTRO','ATÍPICO','EXTREMO'],CLm=['dentro de las vallas','atípico','extremo'];
var ei=0,st=0,timer=null,pred=false,waiting=false,tries=0,fb=null,wrong=[],score=[0,0];
// lienzo fijo por modo: no cambia entre pasos ni entre ejemplos
var L={hz:{W:520,H:276,X0:30,X1:500,yCap:24,yMed:54,yQ:78,yB0:88,yB1:122,yD:154,yAx:204,yTl:224,yF:246,yF3:266,r:7,LV:[0,1,-1,2]},
       nr:{W:360,H:316,X0:22,X1:342,yCap:24,yMed:56,yQ:82,yB0:92,yB1:128,yD:160,yAx:212,yTl:234,yF:279,yF3:303,r:6,LV:[0,1,-1,2,3]}};
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function f1(v){var r=Math.round(v*10)/10;return (Math.abs(r-Math.round(r))<1e-9?String(Math.round(r)):r.toFixed(1)).replace('.',',').replace('-','−');}
function fu(v,u){return f1(v)+' '+u;}
function badge(svg,x,y,lab,c,W,mn){var g=el('g',{class:'bdg'+(c?' c':''),'aria-hidden':'true'}),t=tx('',0,0,lab);g.appendChild(t);svg.appendChild(g);
 var bb={width:lab.length*8,height:16};try{bb=t.getBBox();}catch(e){}var wd=bb.width+16,hh=Math.max(24,bb.height+8);x=Math.max(mn||6,Math.min(W-6-wd,x-wd/2));
 t.setAttribute('x',x+wd/2);t.setAttribute('y',y+hh*0.21);var rg=el('g',{});rg.appendChild(el('rect',{x:x,y:y-hh/2,width:wd,height:hh,rx:3}));g.insertBefore(rg,t);return g;}
function cls(j){return E[ei].cls[j];}
function stage(){var svg=$('tk-svg');svg.textContent='';var k=lay(),G=L[k],e=E[ei],fin=!waiting&&st===N-1;
 svg.setAttribute('viewBox','0 0 '+G.W+' '+G.H);svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');
 var a=e.eje[0],b=e.eje[1],X1=e.brk?G.X1-56:G.X1;
 var sx=function(v){if(e.brk&&v>e.brk)return G.X1-14;return G.X0+(v-a)/(b-a)*(X1-G.X0);};
 // eje y marcas
 svg.appendChild(el('line',{class:'tk-ax',x1:G.X0,y1:G.yAx,x2:X1,y2:G.yAx}));
 e.mk.forEach(function(m,j){if(k==='nr'&&j%2)return;var x=sx(m);svg.appendChild(el('line',{class:'tk-tk',x1:x,y1:G.yAx,x2:x,y2:G.yAx+6}));svg.appendChild(tx('tk-tl',x,G.yTl,f1(m)));});
 if(e.brk){var xb=X1+18;svg.appendChild(el('line',{class:'tk-ax',x1:xb+12,y1:G.yAx,x2:G.X1,y2:G.yAx}));
  svg.appendChild(el('path',{class:'tk-brk',d:'M'+(X1+4)+' '+(G.yAx+7)+' L'+(X1+12)+' '+(G.yAx-7)+' M'+(X1+12)+' '+(G.yAx+7)+' L'+(X1+20)+' '+(G.yAx-7)}));
  svg.appendChild(tx('tk-tl',G.X1-14,G.yTl,'4600'));}
 svg.appendChild(tx('tk-cap',G.X0,G.yCap,(k==='nr'?e.c:e.n)+' ('+e.u+')'));
 var xq1=sx(e.q1),xq2=sx(e.q2),xq3=sx(e.q3);
 // vallas (paso 4 en adelante)
 if(st>=4){[e.lo,e.hi].forEach(function(v,j){var x=sx(v);svg.appendChild(el('line',{class:'tk-fn',x1:x,y1:G.yB0-4,x2:x,y2:G.yAx-4}));
   var lb=tx('tk-lb f'+(j?' end':''),j?x-6:x+6,G.yF,(k==='nr'?'':'VALLA ')+f1(v));svg.appendChild(lb);if(k==='nr')svg.appendChild(tx('tk-lb f'+(j?' end':''),j?x-6:x+6,G.yF-23,'VALLA'));});
  [e.lo3,e.hi3].forEach(function(v,j){if(v<a||v>b)return;var x=sx(v);svg.appendChild(el('line',{class:'tk-fx',x1:x,y1:G.yB0-4,x2:x,y2:G.yAx-4}));
   svg.appendChild(tx('tk-lb x'+(j?' end':''),j?x-6:x+6,G.yF3,'EXTERIOR '+f1(v)));});
  var yw=(G.yB0+G.yB1)/2;svg.appendChild(el('line',{class:'tk-wh',x1:sx(e.wl),y1:yw,x2:xq1,y2:yw}));svg.appendChild(el('line',{class:'tk-wh',x1:xq3,y1:yw,x2:sx(e.wh),y2:yw}));
  [e.wl,e.wh].forEach(function(v){var x=sx(v);svg.appendChild(el('line',{class:'tk-wh',x1:x,y1:yw-9,x2:x,y2:yw+9}));});}
 // caja (paso 2)
 if(st>=2){var bs=st===2?'c':(fin?'e':'');svg.appendChild(el('rect',{class:'tk-box '+bs,x:xq1,y:G.yB0,width:Math.max(1,xq3-xq1),height:G.yB1-G.yB0}));}
 if(st>=2){svg.appendChild(el('line',{class:'tk-q',x1:xq1,y1:G.yB0,x2:xq1,y2:G.yB1}));svg.appendChild(el('line',{class:'tk-q',x1:xq3,y1:G.yB0,x2:xq3,y2:G.yB1}));
  if(st===2||k==='hz'){svg.appendChild(tx('tk-lb end',xq1-6,G.yQ,'Q1'));svg.appendChild(tx('tk-lb',xq3+6,G.yQ,'Q3'));}}
 // IQR (paso 3)
 if(st===3){var yi=G.yB0-6;svg.appendChild(el('path',{class:'tk-iqr',d:'M'+xq1+' '+G.yB0+' L'+xq1+' '+yi+' L'+xq3+' '+yi+' L'+xq3+' '+G.yB0}));
  svg.appendChild(tx('tk-lb mid f',(xq1+xq3)/2,G.yQ-6,k==='nr'?'IQR':'IQR '+f1(e.iqr)));}
 // mediana (paso 1)
 if(st>=1){svg.appendChild(el('line',{class:'tk-med',x1:xq2,y1:st>=2?G.yB0:G.yMed+(k==='nr'?13:10),x2:xq2,y2:G.yB1}));
  if(st===1||k==='hz')svg.appendChild(tx('tk-lb mid',xq2,G.yMed,st===1?'MEDIANA '+f1(e.q2):'MEDIANA'));}
 // puntos apilados para que no se toquen
 var lv=[],r=G.r,LV=G.LV;e.v.forEach(function(v,j){var x=sx(v),l=0,z=0;while(z<LV.length-1&&lv.some(function(p){return p.l===LV[z]&&Math.abs(p.x-x)<2*r+3;}))z++;l=LV[z];lv.push({x:x,l:l});
  var y=G.yD+l*(2*r+2),c='nd'+(st>=5&&cls(j)!=='in'?' out':'')+(st===0||waiting?'':'');
  if((st>=4||waiting)&&j===e.q)svg.appendChild(el('circle',{class:'tk-ring',cx:x,cy:y,r:r+5}));
  svg.appendChild(el('circle',{class:c,cx:x.toFixed(2),cy:y.toFixed(2),r:r}));
  if(st>=5&&cls(j)!=='in'&&!waiting)badge(svg,x,G.yMed-4,cls(j)==='ext'?'EXTREMO':'ATÍPICO',fin,G.W);});
 if(fin){var nf=e.cls.filter(function(c){return c!=='in';}).length;if(!nf)badge(svg,G.W,G.yCap-5,'NINGUNO SE SALE',true,G.W);}}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function rows(){var e=E[ei],rw=$('tk-rows'),u=e.u;rw.textContent='';
 var R=[[1,'MEDIANA (7.º DE 13)',fu(e.q2,u)],[2,'Q1 (4.º) Y Q3 (10.º)',f1(e.q1)+' y '+fu(e.q3,u)],[3,'IQR = Q3 − Q1',fu(e.iqr,u)],[4,'VALLAS 1,5 IQR',f1(e.lo)+' y '+fu(e.hi,u)],[4,'VALLAS 3 IQR',f1(e.lo3)+' y '+fu(e.hi3,u)]];
 var out=e.v.filter(function(v,j){return e.cls[j]!=='in';});
 if(st===0){ap(rw,'p','tk-empty','Todavía no se ha calculado nada. Pulsa ▶ para ordenar y buscar el centro.');return;}
 R.forEach(function(x){if(st<x[0])return;var d=ap(rw,'div','tk-row'+(st===x[0]?' now':''));ap(d,'span','',x[1]);ap(d,'b','',x[2]);});
 if(st>=5&&!waiting){var d=ap(rw,'div','tk-row now');ap(d,'span','','FUERA DE LAS VALLAS');ap(d,'b','',out.length?out.map(function(v){return fu(v,u);}).join(', '):'ninguno');}}
function render(){var e=E[ei],fin=!waiting&&st===N-1,u=e.u,x=e.v[e.q];
 stage();rows();
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('tk-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('tk-narr');nr.textContent='';
 if(waiting){ap(nr,'span','nk','PASO 5 / '+N+' · PREDICE');ap(nr,'span','qq','¿Dónde cae '+fu(x,u)+'?');
  nr.appendChild(document.createTextNode('Compáralo con las vallas: las discontinuas están a 1,5 IQR de la caja ('+f1(e.lo)+' y '+f1(e.hi)+') y las punteadas, a 3 IQR ('+f1(e.lo3)+' y '+f1(e.hi3)+').'));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','tk-ans');[0,1,2].forEach(function(c){var b=ap(an,'button','btn',(c+1)+' · '+CL[c]);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===e.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{var head,msg,out=e.v.filter(function(v,j){return e.cls[j]!=='in';});
  if(st===0){head='LOS DATOS';msg='Trece valores de '+(u==='kg'?'peso':'distancia')+' sacados del registro simulado'+(e.brk?', uno de ellos tecleado sin la coma (4600 en vez de 46,0). No cabe en la escala: va tras el corte del eje':'')+'. Están ordenados de menor a mayor; los que casi coinciden se apilan para que se vean todos.';}
  else if(st===1){head='MEDIANA';msg='La mediana es el valor central: con trece datos, el 7.º. Vale '+fu(e.q2,u)+'. Deja seis valores por debajo y seis por encima'+(e.brk?', y no le importa nada que el último sea 4600: solo cuenta su posición':'')+'.';}
  else if(st===2){head='CUARTILES';msg='Q1 deja por debajo una cuarta parte de los datos y Q3, tres cuartas partes. Con trece valores caen justo en el 4.º y el 10.º: '+fu(e.q1,u)+' y '+fu(e.q3,u)+'. La caja va de uno a otro y encierra la mitad central de los datos.';}
  else if(st===3){head='RANGO INTERCUARTÍLICO';msg='El IQR es el ancho de la caja: '+f1(e.q3)+' − '+f1(e.q1)+' = '+fu(e.iqr,u)+'. Mide la dispersión de la mitad central y, como los cuartiles, apenas se mueve por un valor disparatado.';}
  else if(st===4){head='VALLAS';msg='Tukey propone vigilar lo que quede a más de 1,5 IQR de la caja: '+f1(e.q1)+' − 1,5 × '+f1(e.iqr)+' = '+f1(e.lo)+' y '+f1(e.q3)+' + 1,5 × '+f1(e.iqr)+' = '+fu(e.hi,u)+'. A 3 IQR están las vallas exteriores. Los bigotes llegan hasta el último valor que queda dentro.'+(e.lo<0?' La valla de abajo es negativa: por ese lado no puede salirse nada.':'');}
  else{head='LO QUE SE SALE';
   msg=out.length?(e.cls[e.q]==='ext'?fu(x,u)+' queda muy lejos de la valla exterior ('+f1(e.hi3)+'): es extremo. Aquí es un error de tecleo; se corrige con la regla del registro (dividir entre 100), no se adivina.':fu(x,u)+' supera la valla de '+f1(e.hi)+' pero no la de '+f1(e.hi3)+': es atípico. No es un error: hay envíos así de pesados. Se marca para revisar, no se borra.'):'Ningún valor queda fuera de las vallas: la distancia se reparte de forma pareja entre 5 y 400 km. Que la regla no marque nada también es información.';}
  ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+head);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(msg));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · CAMBIA DE EJEMPLO PARA OTRA PREGUNTA':'PULSA ▶ PARA SEGUIR');}
 $('tk-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('tk-sb');sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('tk-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(st+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+N));
 $('tk-bk').disabled=st===0&&!waiting;$('tk-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('tk-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){st=4;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=N-1){stop();return;}
 if(pred&&st===4){if(!waiting)ask();else{stop();nudge();}return;}
 fb=null;st++;render();}
function refocus(c){var b=root.querySelector('.tk-ans .btn[data-c="'+c+'"]');if(b&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#tk'))b.focus();}
function pick(c){if(!waiting)return;var e=E[ei],x=e.v[e.q],had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.tk-ans');
 if(c===e.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:fu(x,e.u)+' está '+(c===0?'entre '+f1(e.lo)+' y '+f1(e.hi)+'. ':c===1?'fuera de '+f1(e.hi)+' pero dentro de '+f1(e.hi3)+'. ':'más allá de '+f1(e.hi3)+'. ')};waiting=false;tries=0;wrong=[];st=5;render();if(had)$('tk-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Es '+CLm[e.ans]+': '+fu(x,e.u)+(e.ans===0?' no pasa de '+f1(e.hi):e.ans===1?' pasa de '+f1(e.hi)+' pero no de '+f1(e.hi3):' pasa de '+f1(e.hi3))+'. Púlsalo para seguir.':'Mira primero la valla discontinua ('+f1(e.hi)+') y después la punteada ('+f1(e.hi3)+'). ¿Cuál de las dos cruza '+fu(x,e.u)+'?'};
 render();nudge();if(had)refocus(e.ans===c?0:e.ans);}
function reset(){stop();waiting=false;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('tk-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('tk-rs').onclick=reset;
$('tk-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;st=3;render();return;}if(st>0){fb=null;st--;render();}};
$('tk-fw').onclick=function(){stop();next();};
$('tk-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(N-1,+this.value);if(pred&&st>4)st=4;render();};
$('tk-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=N-1){st=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<N-1&&!waiting)next();else stop();},1700);};
$('tk-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;if(pred){score=[0,0];st=0;}render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[123]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('tk-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__tk={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('tk-pr').click();},next:next,pick:pick,ask:ask,state:function(){return {st:st,waiting:waiting,ei:ei,score:score.slice(),ans:E[ei].ans};}};
}catch(e){var n=document.getElementById('tk-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
