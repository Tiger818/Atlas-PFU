(function(){try{
var root=document.getElementById('ag');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var POS=['A','B','C'],ACT=['RECOGER','IZQUIERDA','DERECHA','ESPERAR'],T=8,NS='http://www.w3.org/2000/svg';
var CX=[90,220,350],CY0=104,CH=118,CW=116,X0=32;
var ag=0,dyn=0,med=1,k=0,timer=null,pred=false,waiting=false,tries=0,fb=null,wrong=[],score=[0,0],run=null;
function tabla(p){return p===2?'IZQUIERDA':'DERECHA';}
function simulate(a,d){var pos=0,pk=[1,0,1],seen={},fr=[],steps=[];
 for(var t=0;t<T;t++){var arr=false;if(d&&t===5&&!pk[1]){pk[1]=1;arr=true;}
  fr.push({pos:pos,pk:pk.slice(),arr:arr,seen:Object.keys(seen).map(Number).sort()});
  var c=pk[pos]?1:0;seen[pos]=1;var vis=Object.keys(seen).length,act,why;
  if(c){act='RECOGER';why='Hay un paquete: lo recoge.';}
  else if(a===1&&vis===3){act='ESPERAR';why='Ya ha visto las tres posiciones y supone que no queda nada: moverse solo le costaría, así que espera.';}
  else{act=tabla(pos);var miss=POS.filter(function(_,j){return !seen[j];});
   why=a===1?'No hay paquete y aún no ha visto '+miss.join(' ni ')+': sigue su tabla, '+act.toLowerCase()+'.':'No hay paquete y su tabla dice: desde '+POS[pos]+', '+act.toLowerCase()+'.';}
  steps.push({t:t,pos:pos,c:c,act:act,why:why,seen:Object.keys(seen).map(Number).sort()});
  if(act==='RECOGER')pk[pos]=0;else if(act==='DERECHA')pos=Math.min(2,pos+1);else if(act==='IZQUIERDA')pos=Math.max(0,pos-1);}
 fr.push({pos:pos,pk:pk.slice(),arr:false,seen:Object.keys(seen).map(Number).sort()});
 return {fr:fr,st:steps};}
function meas(st,n){var p=0,m=0;for(var j=0;j<n;j++){if(st[j].act==='RECOGER')p++;else if(st[j].act==='DERECHA'||st[j].act==='IZQUIERDA')m++;}return {a:p,b:10*p-m};}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function badge(svg,x,y,lab,c,mid){var g=el('g',{class:'bdg'+(c?' c':''),'aria-hidden':'true'}),t=tx('',0,0,lab);g.appendChild(t);svg.appendChild(g);
 var bb={width:lab.length*8,height:16};try{bb=t.getBBox();}catch(e){}var wd=bb.width+16,hh=Math.max(24,bb.height+8),x0=mid?x-wd/2:x;
 t.setAttribute('x',x0+wd/2);t.setAttribute('y',y+hh*0.21);g.insertBefore(el('rect',{x:x0,y:y-hh/2,width:wd,height:hh,rx:3}),t);}
function hexa(cx,cy,r){var p=[];for(var j=0;j<6;j++){var a=Math.PI/3*j;p.push((cx+r*Math.cos(a)).toFixed(2)+','+(cy+r*Math.sin(a)).toFixed(2));}return p.join(' ');}
function mtxt(v){return med?'MEDIDA B · '+v.b+' PUNTOS':'MEDIDA A · '+v.a+(v.a===1?' PAQUETE':' PAQUETES');}
function stage(){var svg=$('ag-svg');svg.textContent='';var f=run.fr[k],fin=!waiting&&k===T,last=k>0?run.st[k-1]:null,v=meas(run.st,k);
 for(var j=0;j<3;j++){var vis=ag===1&&f.seen.indexOf(j)>=0;
  svg.appendChild(el('rect',{class:'ag-cell'+(vis?' vis':''),x:CX[j]-CW/2,y:CY0,width:CW,height:CH,rx:3}));
  svg.appendChild(tx('ag-pos',CX[j],CY0+CH+26,POS[j]));}
 if(last&&last.act==='RECOGER')svg.appendChild(el('rect',{class:'ag-gh',x:CX[last.pos]+14,y:CY0+16,width:32,height:32,rx:2}));
 for(var j=0;j<3;j++)if(f.pk[j]){var g=el('g',{class:'cu '+(f.arr&&j===1?'nw':'pk')});g.appendChild(el('rect',{x:CX[j]+14,y:CY0+16,width:32,height:32,rx:2}));svg.appendChild(g);}
 var rx=CX[f.pos]-22,ry=CY0+76,hg=el('g',{class:'cu '+(fin?'e':'c')});hg.appendChild(el('polygon',{points:hexa(rx,ry,26)}));svg.appendChild(hg);
 if(waiting)last=null;
 if(last&&(last.act==='DERECHA'||last.act==='IZQUIERDA')&&last.pos!==f.pos){var x1=CX[last.pos]-22,x2=rx,y=CY0-16,dir=x2>x1?1:-1,tip=x2-dir*4;
  svg.appendChild(el('path',{class:'bcase',d:'M'+x1+' '+y+' L'+(tip-dir*9)+' '+y,style:'stroke-width:6'}));
  svg.appendChild(el('path',{class:'band',d:'M'+x1+' '+y+' L'+(tip-dir*9)+' '+y,style:'stroke-width:3'}));
  svg.appendChild(el('polygon',{class:'arw',points:tip+','+y+' '+(tip-dir*12)+','+(y-6)+' '+(tip-dir*12)+','+(y+6)}));}
 else if(last&&!waiting)badge(svg,CX[last.pos],CY0-16,last.act==='RECOGER'?'RECOGE':(last.act==='ESPERAR'?'ESPERA':'CHOCA'),false,true);
 if(waiting)badge(svg,rx,CY0-16,'¿?',true,true);
 svg.appendChild(tx('ag-cap',X0,22,(ag?'CON MEMORIA':'SIN MEMORIA')+' · '+(dyn?'DINÁMICO':'ESTÁTICO')+' · t = '+Math.min(k,T)));
 badge(svg,X0,52,(fin?'FIN · ':'')+mtxt(v),fin,false);}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function pc(s){return '['+POS[s.pos]+', '+(s.c?'caja':'vacía')+']';}
function delta(s){if(s.act==='RECOGER')return med?'+10':'+1';if(s.act==='DERECHA'||s.act==='IZQUIERDA')return med?'−1':'0';return '0';}
function render(){var fin=!waiting&&k===T;
 stage();
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);root.classList.toggle('mem',ag===1);
 [['ag-a',ag],['ag-e',dyn],['ag-m',med]].forEach(function(z){Array.prototype.forEach.call($(z[0]).children,function(b,j){b.setAttribute('aria-pressed',String(j===z[1]));});});
 var rw=$('ag-rows');rw.textContent='';var n=waiting?k+1:k;
 if(!n)ap(rw,'p','ag-empty','Todavía no ha percibido nada. Pulsa ▶ para el primer paso.');
 else{var h=ap(rw,'div','ag-row hd');['T','PERCIBE','HACE'].concat(ag?['MEMORIA']:[]).concat(['SUMA']).forEach(function(x,j,arr){var s=ap(h,'span',(ag&&j===3?'mm':'')+(j===arr.length-1?' dl':''),x);});
  for(var j=0;j<n;j++){var s=run.st[j],q=waiting&&j===k,d=ap(rw,'div','ag-row'+((q||(!waiting&&j===k-1))?' cur':''));
   ap(d,'span','','t'+s.t);ap(d,'span','',pc(s));ap(d,'span','',q?'?':s.act);if(ag)ap(d,'span','mm',s.seen.map(function(x){return POS[x];}).join(' '));ap(d,'span','dl',q?'':delta(s));}}
 var nr=$('ag-narr');nr.textContent='';var v=meas(run.st,k);
 if(waiting){var s=run.st[k],ans=ACT.indexOf(s.act);ap(nr,'span','nk','PASO '+(k+1)+' / '+T+' · PREDICE');ap(nr,'span','qq','¿Qué hace el agente en t = '+k+'?');
  nr.appendChild(document.createTextNode('Percibe '+pc(s)+'.'+(ag?' En su memoria: '+s.seen.map(function(x){return POS[x];}).join(', ')+'.':'')+' Pulsa una acción o escribe su número (1–4).'));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','ag-ans');ACT.forEach(function(a,j){var b=ap(an,'button','btn',(j+1)+' · '+a);b.type='button';b.setAttribute('data-a',j);
   if(wrong.indexOf(j)>=0)b.classList.add('no');if(tries>=2&&j===ans)b.classList.add('hint');b.addEventListener('click',function(){pick(j);});});}
 else{var head,msg,qq=null;
  if(k===0){head='PUNTO DE PARTIDA';msg='El robot está en A. Hay paquetes en A y en C'+(dyn?', y en el paso 5 llegará otro a B':'')+'. '+(ag?'Este agente recuerda qué posiciones ha visto y deja de moverse cuando las ha visto todas.':'Este agente solo mira lo que percibe ahora: si hay paquete, lo recoge; si no, sigue una tabla fija (desde A y B, derecha; desde C, izquierda).');}
  else{var s=run.st[k-1];head='t = '+s.t+' · '+s.act;msg=(dyn&&s.t===5&&run.fr[5].arr?'Acaba de llegar un paquete a B. ':'')+'Percibe '+pc(s)+'. '+s.why+' Lleva '+v.a+(v.a===1?' paquete':' paquetes')+' y '+v.b+' puntos con la medida B.';}
  if(fin){var o=simulate(1-ag,dyn),ov=meas(o.st,T),mine=med?v.b:v.a,oth=med?ov.b:ov.a;qq='Fin: '+v.a+(v.a===1?' paquete':' paquetes')+' y '+v.b+' puntos';
   msg='El otro agente, en este mismo pasillo, saca '+ov.a+' paquetes y '+ov.b+' puntos. Con la medida '+(med?'B':'A')+', '+(mine===oth?'empatan: para esta medida los dos son igual de racionales.':(mine>oth?'este agente es el mejor de los dos.':'el otro agente es mejor.'))+' Cambia la medida o el pasillo para comparar.';}
  ap(nr,'span','nk','PASO '+k+' / '+T+' · '+(fin?'FINAL · ':'')+head);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);if(qq)ap(nr,'span','qq',qq);nr.appendChild(document.createTextNode(msg));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA':'PULSA ▶ PARA SEGUIR HASTA LA SIGUIENTE PREGUNTA');}
 $('ag-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('ag-sb');sb.value=k;sb.style.setProperty('--pct',(k/T*100)+'%');
 var ct=$('ag-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(k);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+T));
 $('ag-bk').disabled=k===0&&!waiting;$('ag-fw').disabled=k>=T;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('ag-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function next(){if(k>=T){stop();return;}
 if(pred){if(!waiting){waiting=true;tries=0;wrong=[];fb=null;stop();render();}else{stop();nudge();}return;}
 fb=null;k++;render();}
function pick(j){if(!waiting)return;var s=run.st[k],ans=ACT.indexOf(s.act),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.ag-ans');
 if(j===ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:s.why+' '};waiting=false;tries=0;wrong=[];k++;render();if(had)$('ag-fw').focus();return;}
 tries++;if(wrong.indexOf(j)<0)wrong.push(j);
 var hint=s.c?'Fíjate en la percepción: ¿hay paquete en la posición donde está?':(ag?'Antes de moverse, este agente mira su memoria: ¿ha visto ya A, B y C?':'Sin paquete, este agente no piensa: aplica su tabla. Desde A y B va a la derecha; desde C, a la izquierda.');
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Hace '+s.act+'. '+s.why+' Púlsala para seguir.':hint};render();nudge();
 if(had){var b=root.querySelector('.ag-ans .btn[data-a="'+(j===0?1:0)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;fb=null;k=0;run=simulate(ag,dyn);if(pred){score=[0,0];next();}else render();}
[['ag-a',['SIN MEMORIA','CON MEMORIA'],function(j){ag=j;reset();}],['ag-e',['ESTÁTICO','DINÁMICO'],function(j){dyn=j;reset();}],['ag-m',['A · PAQUETES','B · PUNTOS'],function(j){med=j;stop();render();}]].forEach(function(z){
 z[1].forEach(function(l,j){var b=ap($(z[0]),'button','btn',l);b.type='button';b.addEventListener('click',function(){z[2](j);});});});
$('ag-rs').onclick=reset;
$('ag-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(k>0){fb=null;k--;render();}};
$('ag-fw').onclick=function(){stop();next();};
$('ag-sb').oninput=function(){stop();waiting=false;fb=null;k=Math.min(T,+this.value);render();};
$('ag-pl').onclick=function(){var p=this;if(timer){stop();return;}if(k>=T){k=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(k<T&&!waiting)next();else stop();},1500);};
$('ag-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;if(pred){score=[0,0];if(k<T)next();else render();}else{waiting=false;render();}};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('ag-bk').click();}});
run=simulate(ag,dyn);stop();render();
var rzr_;window.addEventListener('resize',function(){clearTimeout(rzr_);rzr_=setTimeout(render,150);});
window.__ag={go:function(n){stop();waiting=false;fb=null;k=n;render();},set:function(a,d,m){ag=a;dyn=d;med=m;reset();},pred:function(on){if(on!==pred)$('ag-pr').click();},next:next,pick:pick,
 state:function(){return {k:k,waiting:waiting,ans:k<T?ACT.indexOf(run.st[k].act):-1,score:score.slice()};},trace:function(a,d){var r=simulate(a,d);return {acts:r.st.map(function(s){return s.act;}),m:meas(r.st,T)};}};
}catch(e){var n=document.getElementById('ag-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
