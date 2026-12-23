(function(){try{
var root=document.getElementById('kn');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var P=[[0.1, 0.15, 0], [0.22, 0.3, 0], [0.15, 0.55, 0], [0.35, 0.12, 0], [0.45, 0.35, 0], [0.3, 0.62, 0], [0.6, 0.2, 0], [0.55, 0.5, 0], [0.78, 0.12, 0], [0.62, 0.78, 1], [0.8, 0.7, 1], [0.72, 0.9, 1], [0.9, 0.85, 1], [0.48, 0.72, 1], [0.88, 0.45, 1], [0.4, 0.88, 1]],Q=[[0.8, 0.82], [0.53, 0.59], [0.95, 0.32]],KS=[1,3,5],CL=['a tiempo','retraso'],CU=['A TIEMPO','RETRASO'];
var X0=56,X1=424,Y0=78,Y1=446,NS='http://www.w3.org/2000/svg',N=5;
var qi=1,K=3,st=0,timer=null,pred=false,waiting=false,tries=0,fb=null,wrong=[],score=[0,0];
function sx(v){return X0+v*(X1-X0);}function sy(v){return Y1-v*(Y1-Y0);}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function num(v){return v.toFixed(3).replace('.',',');}
function order(){var q=Q[qi];return P.map(function(p,i){return {i:i,c:p[2],d:Math.hypot(p[0]-q[0],p[1]-q[1])};}).sort(function(a,b){return a.d-b.d;});}
function vote(o,k){var r=0;for(var j=0;j<k;j++)r+=o[j].c;return {r:r,t:k-r,w:r*2>k?1:0};}
function badge(svg,x,y,lab,c){var g=el('g',{class:'bdg'+(c?' c':''),'aria-hidden':'true'}),t=tx('',0,0,lab);g.appendChild(t);svg.appendChild(g);
 var bb={width:lab.length*8,height:16};try{bb=t.getBBox();}catch(e){}var wd=bb.width+16,hh=Math.max(24,bb.height+8);
 t.setAttribute('x',x+wd/2);t.setAttribute('y',y+hh*0.21);g.insertBefore(el('rect',{x:x,y:y-hh/2,width:wd,height:hh,rx:3}),t);}
function stage(o,v){var svg=$('kn-svg');svg.textContent='';var q=Q[qi],qx=sx(q[0]),qy=sy(q[1]),fin=!waiting&&st===N-1;
 var d=el('defs',{}),cp=el('clipPath',{id:'kn-clip'});cp.appendChild(el('rect',{x:X0,y:Y0,width:X1-X0,height:Y1-Y0}));d.appendChild(cp);svg.appendChild(d);
 for(var j=1;j<4;j++){var gx=X0+j*(X1-X0)/4,gy=Y0+j*(Y1-Y0)/4;svg.appendChild(el('line',{class:'kn-gl',x1:gx,y1:Y0,x2:gx,y2:Y1}));svg.appendChild(el('line',{class:'kn-gl',x1:X0,y1:gy,x2:X1,y2:gy}));}
 svg.appendChild(el('rect',{class:'kn-fr',x:X0,y:Y0,width:X1-X0,height:Y1-Y0}));
 svg.appendChild(tx('kn-ax',X0,476,'DISTANCIA (ESCALADA) →'));
 var ya=tx('kn-ax',0,0,'PESO (ESCALADO) →');ya.setAttribute('transform','translate(34 '+Y1+') rotate(-90)');svg.appendChild(ya);
 if(st>=2){var rr=o[K-1].d*(X1-X0);var cg=el('g',{'clip-path':'url(#kn-clip)'});cg.appendChild(el('circle',{class:'kn-rad',cx:qx,cy:qy,r:rr.toFixed(2)}));svg.appendChild(cg);}
 var nb={};if(st>=2)for(var j=0;j<K;j++)nb[o[j].i]=1;
 var ls=[];if(st===1)ls=o;else if(st>=2)ls=o.slice(0,K);
 ls.forEach(function(r){var p=P[r.i],a={x1:qx,y1:qy,x2:sx(p[0]),y2:sy(p[1])};if(st>=2){a.class='kc';svg.appendChild(el('line',a));}});
 ls.forEach(function(r){var p=P[r.i];svg.appendChild(el('line',{class:'ml'+(st>=2?' nb':''),x1:qx,y1:qy,x2:sx(p[0]),y2:sy(p[1])}));});
 P.forEach(function(p,i){if(nb[i])svg.appendChild(el('circle',{class:'kn-rg',cx:sx(p[0]),cy:sy(p[1]),r:13}));
  svg.appendChild(el('circle',{class:'nd a'+p[2],cx:sx(p[0]).toFixed(2),cy:sy(p[1]).toFixed(2),r:8}));});
 var s=fin?'e':(st>=1||waiting?'c':'n'),g=el('g',{class:'cu '+s}),h=13;
 g.appendChild(el('polygon',{points:[[qx,qy-h],[qx+h,qy],[qx,qy+h],[qx-h,qy]].map(function(z){return z[0].toFixed(2)+','+z[1].toFixed(2);}).join(' ')}));svg.appendChild(g);
 svg.appendChild(tx('kn-cap',X0,24,'ENVÍO '+(qi+1)+' · '+K+(K===1?' VECINO':' VECINOS')+' (k = '+K+')'));
 if(st===3&&!waiting)badge(svg,X0,54,v.r+' RETRASO · '+v.t+' A TIEMPO',false);
 if(fin)badge(svg,X0,54,'PREDICCIÓN: '+CU[v.w],true);}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function render(){var o=order(),v=vote(o,K),q=Q[qi],fin=!waiting&&st===N-1;
 stage(o,v);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 ['kn-q','kn-k'].forEach(function(id,z){Array.prototype.forEach.call($(id).children,function(b,j){b.setAttribute('aria-pressed',String(z?KS[j]===K:j===qi));});});
 var rw=$('kn-rows');rw.textContent='';
 if(st===0){ap(rw,'p','kn-empty','Todavía no se ha medido nada. Pulsa ▶ para calcular las distancias.');}
 else o.slice(0,6).forEach(function(r,j){var isn=st>=2&&j<K,d=ap(rw,'div','kn-row'+(isn?' nb':(st>=2?' out':'')));
  ap(d,'span','',(j+1)+'º');ap(d,'span','',num(r.d));var c=ap(d,'span','');ap(c,'i','ci a'+r.c);c.appendChild(document.createTextNode(CL[r.c]));
  ap(d,'span','tag',isn?'VECINO':'');});
 var nr=$('kn-narr');nr.textContent='';
 if(waiting){ap(nr,'span','nk','PASO 3 / '+N+' · PREDICE');ap(nr,'span','qq','¿Qué predice con k = '+K+'?');
  nr.appendChild(document.createTextNode(K===1?'Mira el vecino marcado: hueco es a tiempo y relleno, retraso.':'Cuenta los '+K+' vecinos marcados: los huecos llegaron a tiempo y los rellenos, con retraso.'));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','kn-ans');[0,1].forEach(function(c){var b=ap(an,'button','btn',(c+1)+' · '+CU[c]);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===v.w)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{var head,msg,qq=null;
  if(st===0){head='LOS DATOS';msg='Dieciséis envíos de ejemplo ya etiquetados: 9 llegaron a tiempo (huecos) y 7 con retraso (rellenos). El rombo es el envío '+(qi+1)+', en ('+num(q[0]).slice(0,4)+'; '+num(q[1]).slice(0,4)+'), y no sabemos su clase. El modelo no tiene nada más: aprender fue guardar estos ejemplos.';}
  else if(st===1){head='MEDIR';msg='Se calcula la distancia euclídea del rombo a los dieciséis envíos. El más cercano está a '+num(o[0].d)+' y el sexto, a '+num(o[5].d)+'. La tabla los ordena de menor a mayor.';}
  else if(st===2){head='ELEGIR '+(K===1?'EL VECINO':'LOS '+K+' VECINOS');msg=(K===1?'Con k = 1 se queda solo el más cercano':'Con k = '+K+' se quedan los '+K+' más cercanos')+', hasta '+num(o[K-1].d)+'. El círculo discontinuo pasa por el '+K+'º: lo que queda dentro vota.';}
  else if(st===3){head='VOTAR';msg=K===1?'Con un solo vecino no hay votación: su clase, '+CL[v.w]+', es la predicción.':'De los '+K+' vecinos, '+v.r+(v.r===1?' llegó':' llegaron')+' con retraso y '+v.t+' a tiempo. Gana la mayoría: '+CL[v.w]+'.';}
  else{head='PREDICCIÓN';var all=KS.map(function(k){return CL[vote(o,k).w];});qq='El envío '+(qi+1)+' se clasifica como '+CL[v.w];
   msg='Con k = 1, 3 y 5, este envío da: '+all.join(', ')+'. '+(all[0]===all[1]&&all[1]===all[2]?'Aquí todos los vecinos cercanos coinciden y k no cambia nada.':'El valor de k cambia la respuesta: elegirlo bien es parte del aprendizaje.');}
  ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+head);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);if(qq)ap(nr,'span','qq',qq);nr.appendChild(document.createTextNode(msg));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · CAMBIA DE ENVÍO O DE k PARA OTRA PREGUNTA':'PULSA ▶ PARA SEGUIR');}
 $('kn-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('kn-sb');sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('kn-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(st+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+N));
 $('kn-bk').disabled=st===0&&!waiting;$('kn-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('kn-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){st=2;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=N-1){stop();return;}
 if(pred&&st===2){if(!waiting)ask();else{stop();nudge();}return;}
 fb=null;st++;render();}
function refocus(c){var b=root.querySelector('.kn-ans .btn[data-c="'+c+'"]');if(b&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#kn'))b.focus();}
function pick(c){if(!waiting)return;var o=order(),v=vote(o,K),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.kn-ans');
 if(c===v.w){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:(K===1?'El único vecino es ':v[c?'r':'t']+' de '+K+' vecinos son ')+CL[c]+'. '};waiting=false;tries=0;wrong=[];st=3;render();if(had)$('kn-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Predice '+CL[v.w]+': '+(K===1?'el vecino más cercano es '+CL[v.w]:v[v.w?'r':'t']+' de los '+K+' vecinos son '+CL[v.w])+'. Púlsalo para seguir.':(K===1?'Con k = 1 solo cuenta el punto con anillo, el más cercano; el resto no vota.':'Cuenta solo los puntos con anillo, dentro del círculo: los que quedan fuera no votan.')};
 render();nudge();if(had)refocus(1-c);}
function reset(){stop();waiting=false;fb=null;st=0;if(pred)ask();else render();}
Q.forEach(function(q,j){var b=ap($('kn-q'),'button','btn',String(j+1));b.type='button';b.setAttribute('aria-label','Envío '+(j+1));b.addEventListener('click',function(){qi=j;reset();});});
KS.forEach(function(k){var b=ap($('kn-k'),'button','btn',String(k));b.type='button';b.setAttribute('aria-label','k = '+k);b.addEventListener('click',function(){K=k;if(st===0||pred)reset();else{stop();fb=null;render();}});});
$('kn-rs').onclick=reset;
$('kn-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;st=1;render();return;}if(st>0){fb=null;st--;render();}};
$('kn-fw').onclick=function(){stop();next();};
$('kn-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(N-1,+this.value);render();};
$('kn-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=N-1){st=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<N-1&&!waiting)next();else stop();},1700);};
$('kn-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;if(pred){score=[0,0];ask();}else{waiting=false;render();}};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[12]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('kn-bk').click();}});
stop();render();
var rzr_;window.addEventListener('resize',function(){clearTimeout(rzr_);rzr_=setTimeout(render,150);});
window.__kn={go:function(n){stop();waiting=false;fb=null;st=n;render();},set:function(q,k){qi=q;K=k;reset();},pred:function(on){if(on!==pred)$('kn-pr').click();},next:next,pick:pick,state:function(){return {st:st,waiting:waiting,qi:qi,K:K,score:score.slice(),ans:vote(order(),K).w};}};
}catch(e){var n=document.getElementById('kn-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
