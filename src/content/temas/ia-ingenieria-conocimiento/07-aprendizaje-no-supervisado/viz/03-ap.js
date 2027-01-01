(function(){try{
var root=document.getElementById('ap');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"cj":[["cajas"],["cinta"],["etiquetas"],["film"],["guantes"],["cajas","cinta"],["cajas","etiquetas"],["cajas","film"],["cajas","guantes"],["cinta","etiquetas"],["cinta","film"],["cinta","guantes"],["etiquetas","film"],["etiquetas","guantes"],["film","guantes"],["cajas","cinta","etiquetas"],["cajas","cinta","film"],["cajas","cinta","guantes"],["cajas","etiquetas","film"],["cajas","etiquetas","guantes"],["cajas","film","guantes"],["cinta","etiquetas","film"],["cinta","etiquetas","guantes"],["cinta","film","guantes"],["etiquetas","film","guantes"]],"ej":[{"c":"4 PEDIDOS","m":4,"pasos":[{"h":"ANTES DE CONTAR","t":"Diez pedidos y cinco productos. Buscamos lo que aparece junto en al menos 4 pedidos.","v":[-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2],"ya":0,"no":0,"fr":0},{"h":"PRODUCTOS SUELTOS","t":"Se cuentan los cinco. Las etiquetas salen en 2 pedidos y no llegan al mínimo.","v":[6,9,2,5,5,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2],"ya":5,"no":0,"fr":4},{"h":"PAREJAS QUE SOBRAN","t":"Las cuatro parejas con etiquetas se descartan sin contarlas: no pueden aparecer en más de 2 pedidos.","v":[6,9,2,5,5,-2,-1,-2,-2,-1,-2,-2,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2],"ya":5,"no":4,"fr":4},{"h":"PAREJAS","t":"Se cuentan las otras seis. Dos no llegan a 4: cajas con guantes y film con guantes.","v":[6,9,2,5,5,6,-1,4,1,-1,5,4,-1,-1,2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2],"ya":11,"no":4,"fr":8},{"h":"TRÍOS QUE SOBRAN","t":"Todos los tríos con alguna pareja que no llegaba se descartan. De diez, queda uno.","v":[6,9,2,5,5,6,-1,4,1,-1,5,4,-1,-1,2,-1,-2,-1,-1,-1,-1,-1,-1,-1,-1],"ya":11,"no":13,"fr":8},{"h":"EL ÚLTIMO TRÍO","t":"Cajas, cinta y film aparecen juntos en 4 pedidos. Para un grupo de cuatro harían falta más tríos, así que se acabó: 12 recuentos en lugar de 31.","v":[6,9,2,5,5,6,-1,4,1,-1,5,4,-1,-1,2,-1,4,-1,-1,-1,-1,-1,-1,-1,-1],"ya":12,"no":13,"fr":9}],"qs":[{"k":2,"r":6,"q":"¿Hay que contar la pareja marcada, cajas y etiquetas?","p":"Las etiquetas aparecen en 2 pedidos y el mínimo es 4.","ops":["SÍ, HAY QUE CONTARLA","NO HACE FALTA"],"ans":1,"mal":"¿En cuántos pedidos puede aparecer la pareja, como mucho?","sol":"No hace falta: la pareja no puede salir más veces que las etiquetas solas."},{"k":4,"r":23,"q":"¿Y el trío marcado: cinta, film y guantes?","p":"Busca arriba las tres parejas que lleva dentro.","ops":["NO HACE FALTA","SÍ, HAY QUE CONTARLO"],"ans":0,"mal":"Una de sus parejas no ha llegado al mínimo. ¿Cuál?","sol":"No hace falta: film y guantes solo salen juntos en 2 pedidos."},{"k":5,"r":16,"q":"Queda un trío: cajas, cinta y film. ¿Hay que contarlo?","p":"Comprueba sus tres parejas.","ops":["NO HACE FALTA","SÍ, HAY QUE CONTARLO"],"ans":1,"mal":"Sus tres parejas han llegado a 4. Eso lo permite, pero no lo asegura.","sol":"Sí: todas sus parejas llegan al mínimo, así que podría llegar y hay que mirarlo."}]},{"c":"2 PEDIDOS","m":2,"pasos":[{"h":"ANTES DE CONTAR","t":"Los mismos pedidos con un mínimo más bajo: basta con aparecer en 2.","v":[-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2],"ya":0,"no":0,"fr":0},{"h":"PRODUCTOS SUELTOS","t":"Ahora los cinco llegan al mínimo.","v":[6,9,2,5,5,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2],"ya":5,"no":0,"fr":5},{"h":"PAREJAS","t":"Hay que contar las diez, porque ningún producto se ha quedado fuera.","v":[6,9,2,5,5,6,1,4,1,1,5,4,0,1,2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2],"ya":15,"no":0,"fr":10},{"h":"TRÍOS","t":"Solo se cuentan dos. Con el mínimo en 2 hay más trabajo y más resultados, y también más casualidades.","v":[6,9,2,5,5,6,1,4,1,1,5,4,0,1,2,-1,4,-1,-1,-1,-1,-1,-1,2,-1],"ya":17,"no":8,"fr":12}],"qs":[]}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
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
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?540:360,cw=W/5,m=D.ej[ei].m,Y=[26,108,286],H0=[50,70,90],H=Y[2]+2*(H0[2]+6)+2;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 ['Productos sueltos','Parejas','Tríos'].forEach(function(t,i){svg.appendChild(tx('ap-e b i',2,Y[i]-10,t));});
 var n=[0,0,0];D.cj.forEach(function(c,i){var l=c.length-1,j=n[l]++,x=(j%5)*cw+2,y=Y[l]+Math.floor(j/5)*(H0[l]+6),w=cw-4,h=H0[l],v=p.v[i];
  var g=el('g',{class:'ap-c '+(v===-2?'pe':v===-1?'no':v>=m?'si':'po')+(q&&q.r===i?' q':'')});
  g.appendChild(el('rect',{class:'ap-b',x:x.toFixed(1),y:y,width:w.toFixed(1),height:h}));
  c.forEach(function(t,z){g.appendChild(tg('ap-e',x+w/2,y+17+z*20,t));});
  g.appendChild(tg('ap-e n',x+w/2,y+h-12,v===-2?'':v===-1?'sin contar':v+(v===1?' pedido':' pedidos')));svg.appendChild(g);});}
function rows(rw,p,fin){row(rw,'now','CONJUNTOS CONTADOS',String(p.ya));row(rw,'','DESCARTADOS SIN CONTAR',String(p.no+(fin?6:0)));row(rw,'','LLEGAN AL MÍNIMO',String(p.fr));if(fin)row(rw,'','DE CUATRO Y DE CINCO PRODUCTOS','6, ninguno se cuenta');}
function render(){var N=NN(),q=waiting?Q():null,fin=!waiting&&st===N-1,p=E[ei].pasos[st],svg=$('ap-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,q,fin);
 var rw=$('ap-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('ap-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('ap-narr');nr.textContent='';
 if(q){ap(nr,'span','nk','PASO '+(q.k+1)+' / '+N+' · PREDICE');ap(nr,'span','qq',q.q);nr.appendChild(document.createTextNode(q.p));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pv-ans');q.ops.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===q.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(p.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · ELIGE OTRO BOTÓN DE ARRIBA PARA MÁS PREGUNTAS':'PULSA ▶ PARA SEGUIR');}
 $('ap-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('ap-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('ap-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('ap-bk').disabled=st===0&&!waiting;$('ap-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('ap-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){var q=Q();if(!q)return;st=q.k-1;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}var q=Q();if(q&&st===q.k-1){if(!waiting)ask();else{stop();nudge();}return;}fb=null;st++;render();}
function pick(c){if(!waiting)return;var q=Q(),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pv-ans');
 if(c===q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:''};waiting=false;tries=0;wrong=[];st=q.k;qi++;render();if(had)$('ap-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?q.sol+' Púlsalo para seguir.':q.mal};
 render();nudge();if(had){var b=root.querySelector('.pv-ans .btn[data-c="'+(tries>=2?q.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;qi=0;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('ap-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('ap-rs').onclick=reset;
$('ap-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(st>0){fb=null;st--;render();}};
$('ap-fw').onclick=function(){stop();next();};
$('ap-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);var q=Q();if(q)st=Math.min(st,q.k-1);render();};
$('ap-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;qi=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1500);};
$('ap-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;qi=0;if(pred){score=[0,0];}st=0;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){var q=Q();if(q&&+ev.key<=q.ops.length){ev.preventDefault();pick(+ev.key-1);}return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('ap-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__ap={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('ap-pr').click();},next:next,pick:pick,ask:ask,state:function(){var q=Q();return {st:st,waiting:waiting,ei:ei,n:NN(),ne:E.length,qi:qi,score:score.slice(),ans:q?q.ans:null,k:q?q.k:null};}};
}catch(e){var n=document.getElementById('ap-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
