(function(){try{
var root=document.getElementById('po');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"ej":[{"c":"DEJAR CRECER","poda":0,"pasos":[{"h":"UN NIVEL","t":"Una sola pregunta, por el peso. El árbol es demasiado simple: acierta el 73 % tanto en los envíos conocidos como en los nuevos.","n":[["","peso ≤ 30,5",0,60],["s","",0,26],["n","",1,34]],"l":2,"c":["73 %",0.733],"v":["73 %",0.73]},{"h":"DOS NIVELES","t":"Con la distancia en la rama de los pesados aparece la regla verdadera. En los envíos nuevos sube al 87 %. La otra pregunta, a la izquierda, no cambia ninguna respuesta.","n":[["","peso ≤ 30,5",0,60],["s","peso ≤ 23,5",0,26],["ss","",0,19],["sn","",0,7],["n","km ≤ 160",1,34],["ns","",0,16],["nn","",1,18]],"l":4,"c":["97 %",0.967],"v":["87 %",0.871]},{"h":"TRES NIVELES","t":"En los conocidos sube un poco; en los nuevos baja al 83 %. Mira la hoja con un 1: es un solo envío raro, convertido en regla.","n":[["","peso ≤ 30,5",0,60],["s","peso ≤ 23,5",0,26],["ss","",0,19],["sn","km ≤ 145",0,7],["sns","",1,1],["snn","",0,6],["n","km ≤ 160",1,34],["ns","km ≤ 42,5",0,16],["nss","",0,2],["nsn","",0,14],["nn","",1,18]],"l":6,"c":["98 %",0.983],"v":["83 %",0.834]},{"h":"SIN LÍMITE","t":"Ya no falla ninguno de los 60 envíos conocidos. En los nuevos acierta menos que con dos niveles: 82 %. Ha memorizado las casualidades.","n":[["","peso ≤ 30,5",0,60],["s","peso ≤ 23,5",0,26],["ss","",0,19],["sn","km ≤ 145",0,7],["sns","",1,1],["snn","",0,6],["n","km ≤ 160",1,34],["ns","km ≤ 42,5",0,16],["nss","km ≤ 25",0,2],["nsss","",0,1],["nssn","",1,1],["nsn","",0,14],["nn","",1,18]],"l":7,"c":["100 %",1.0],"v":["82 %",0.815]}],"qs":[{"k":1,"q":"Con un nivel más, ¿qué pasará con el acierto en los envíos nuevos?","p":"La regla que hay detrás usa el peso y también la distancia.","ops":["SUBIRÁ","BAJARÁ"],"ans":0,"mal":"El árbol todavía no ha podido preguntar por la distancia.","sol":"Subirá: del 73 % al 87 %."},{"k":2,"q":"Con tres niveles acertará más en los conocidos. ¿Y en los nuevos?","p":"La regla verdadera ya está en el árbol.","ops":["TAMBIÉN MÁS","MENOS"],"ans":1,"mal":"Si la regla ya está, ¿qué queda por aprender?","sol":"Menos: lo que queda por aprender son casualidades."}]},{"c":"PODAR","poda":1,"pasos":[{"h":"EL ÁRBOL ENTERO","t":"El mismo árbol, crecido hasta el final: siete hojas, varias con uno o dos envíos. Ahora se recorta.","n":[["","peso ≤ 30,5",0,60],["s","peso ≤ 23,5",0,26],["ss","",0,19],["sn","km ≤ 145",0,7],["sns","",1,1],["snn","",0,6],["n","km ≤ 160",1,34],["ns","km ≤ 42,5",0,16],["nss","km ≤ 25",0,2],["nsss","",0,1],["nssn","",1,1],["nsn","",0,14],["nn","",1,18]],"l":7,"c":["100 %",1.0],"v":["82 %",0.815]},{"h":"PRIMERA PODA","t":"Se corta primero la rama que menos aporta por cada hoja: la de los 42,5 km, que dedicaba tres hojas a separar un solo envío del resto.","n":[["","peso ≤ 30,5",0,60],["s","peso ≤ 23,5",0,26],["ss","",0,19],["sn","km ≤ 145",0,7],["sns","",1,1],["snn","",0,6],["n","km ≤ 160",1,34],["ns","",0,16],["nn","",1,18]],"l":5,"c":["98 %",0.983],"v":["83 %",0.834]},{"h":"SEGUNDA PODA","t":"Cae la rama de los 23,5 kg. Quedan las dos preguntas de la regla verdadera, y el acierto en los nuevos es el mejor: 87 %.","n":[["","peso ≤ 30,5",0,60],["s","",0,26],["n","km ≤ 160",1,34],["ns","",0,16],["nn","",1,18]],"l":3,"c":["97 %",0.967],"v":["87 %",0.871]},{"h":"DEMASIADA PODA","t":"Si cada hoja se cobra demasiado cara, solo queda la raíz, que responde siempre «a tiempo». Se ha podado lo útil.","n":[["","",0,60]],"l":1,"c":["67 %",0.667],"v":["65 %",0.651]}],"qs":[{"k":1,"q":"¿Qué rama se cortará primero?","p":"Se quita la que menos limpia por cada hoja que gasta.","ops":["LA DE KM ≤ 160","LA DE KM ≤ 42,5","LA DE PESO ≤ 30,5"],"ans":1,"mal":"Esa pregunta separa muchos envíos de clases distintas.","sol":"La de los 42,5 km: gasta tres hojas para apartar un solo envío."},{"k":2,"q":"Tras la siguiente poda, ¿qué hará el acierto en los envíos nuevos?","p":"La rama que queda por cortar tiene una hoja con un solo envío.","ops":["SUBIRÁ","BAJARÁ"],"ans":0,"mal":"Esa rama describe una casualidad, no una regla.","sol":"Subirá del 83 % al 87 %."}]}],"pos":{"ss":[0.07142857142857142,2],"sns":[0.21428571428571427,3],"snn":[0.35714285714285715,3],"sn":[0.2857142857142857,2],"s":[0.17857142857142855,1],"nsss":[0.5,4],"nssn":[0.6428571428571429,4],"nss":[0.5714285714285714,3],"nsn":[0.7857142857142857,3],"ns":[0.6785714285714286,2],"nn":[0.9285714285714286,2],"n":[0.8035714285714286,1],"":[0.4910714285714286,0]}},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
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
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?584:360,H=390,L=4,R=W-4,T=24,dy=62,on={},O=D.pos;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);p.n.forEach(function(z){on[z[0]]=z;});
 var X=function(c){return L+O[c][0]*(R-L);},Y=function(c){return T+O[c][1]*dy;},poda=E[ei].poda;
 Object.keys(O).forEach(function(c){if(!c||(!on[c]&&!poda))return;var a=c.slice(0,-1);svg.appendChild(el('line',{class:'po-l'+(on[c]?'':' x'),x1:X(a).toFixed(1),y1:(Y(a)+13).toFixed(1),x2:X(c).toFixed(1),y2:(Y(c)-13).toFixed(1)}));});
 ['s','n'].forEach(function(c){if(on[c])svg.appendChild(tx('po-e '+(c==='s'?'d':'i'),(X('')+X(c))/2+(c==='s'?-4:4),(Y('')+Y(c))/2-11,c==='s'?'sí':'no'));});
 Object.keys(O).forEach(function(c){var z=on[c],x=X(c),y=Y(c);if(!z){if(poda)svg.appendChild(el('rect',{class:'po-b x',x:(x-13).toFixed(1),y:(y-13).toFixed(1),width:26,height:26,rx:2}));return;}
  var w=z[1]?z[1].length*6.6+12:28;svg.appendChild(el('rect',{class:'po-b'+(z[1]?'':z[2]?' h t':' h'),x:(x-w/2).toFixed(1),y:(y-13).toFixed(1),width:w.toFixed(1),height:26,rx:2}));svg.appendChild(tx('po-e s',x,y+5,z[1]||String(z[3])));});
 var bar=function(y,lab,d,c){svg.appendChild(tx('po-e i',L,y,lab));svg.appendChild(tx('po-e b d',R,y,'acierta el '+d[0]));svg.appendChild(el('rect',{class:'po-f',x:L,y:y+7,width:R-L,height:13}));svg.appendChild(el('rect',{class:'po-g'+c,x:L,y:y+7,width:((R-L)*d[1]).toFixed(1),height:13}));};
 bar(322,'Envíos conocidos',p.c,'');bar(364,'Envíos nuevos',p.v,' m');}
function rows(rw,p,fin){E[ei].pasos.forEach(function(x,i){row(rw,i===st?'now':'',x.l===1?'1 HOJA':x.l+' HOJAS',i<=st?'conocidos '+x.c[0]+' · nuevos '+x.v[0]:'—');});}
function render(){var N=NN(),q=waiting?Q():null,fin=!waiting&&st===N-1,p=E[ei].pasos[st],svg=$('po-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,q,fin);
 var rw=$('po-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('po-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('po-narr');nr.textContent='';
 if(q){ap(nr,'span','nk','PASO '+(q.k+1)+' / '+N+' · PREDICE');ap(nr,'span','qq',q.q);nr.appendChild(document.createTextNode(q.p));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pv-ans');q.ops.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===q.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(p.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · ELIGE OTRO BOTÓN DE ARRIBA PARA MÁS PREGUNTAS':'PULSA ▶ PARA SEGUIR');}
 $('po-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('po-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('po-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('po-bk').disabled=st===0&&!waiting;$('po-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('po-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){var q=Q();if(!q)return;st=q.k-1;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}var q=Q();if(q&&st===q.k-1){if(!waiting)ask();else{stop();nudge();}return;}fb=null;st++;render();}
function pick(c){if(!waiting)return;var q=Q(),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pv-ans');
 if(c===q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:''};waiting=false;tries=0;wrong=[];st=q.k;qi++;render();if(had)$('po-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?q.sol+' Púlsalo para seguir.':q.mal};
 render();nudge();if(had){var b=root.querySelector('.pv-ans .btn[data-c="'+(tries>=2?q.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;qi=0;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('po-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('po-rs').onclick=reset;
$('po-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(st>0){fb=null;st--;render();}};
$('po-fw').onclick=function(){stop();next();};
$('po-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);var q=Q();if(q)st=Math.min(st,q.k-1);render();};
$('po-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;qi=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1500);};
$('po-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;qi=0;if(pred){score=[0,0];}st=0;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){var q=Q();if(q&&+ev.key<=q.ops.length){ev.preventDefault();pick(+ev.key-1);}return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('po-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__po={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('po-pr').click();},next:next,pick:pick,ask:ask,state:function(){var q=Q();return {st:st,waiting:waiting,ei:ei,n:NN(),ne:E.length,qi:qi,score:score.slice(),ans:q?q.ans:null,k:q?q.k:null};}};
}catch(e){var n=document.getElementById('po-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
