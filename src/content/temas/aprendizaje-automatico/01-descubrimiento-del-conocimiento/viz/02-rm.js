(function(){try{
var root=document.getElementById('rm');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var INI=['datos_brutos','hay_duplicados','peso_con_nulos','fecha_es_texto'];
var R=[['R1',['fecha_convertida'],'dia_semana_creado'],['R2',['datos_brutos'],'datos_objetivo'],['R3',['datos_objetivo','hay_duplicados'],'sin_duplicados'],['R4',['datos_objetivo','peso_con_nulos'],'peso_imputado'],['R5',['datos_objetivo','fecha_es_texto'],'fecha_convertida']];
var on={};INI.forEach(function(x){on[x]=true;});
var steps=[],k=0,timer=null,pred=false,waiting=false,tries=0,fb=null,wrong=[],score=[0,0];
var NS='http://www.w3.org/2000/svg';
var SK=1,GEO={"sh":{"rg":[["polygon",{"points":"113.6,122.0 137.9,136.0 162.1,78.0 137.9,64.0"},"tp"],["polygon",{"points":"137.9,136.0 186.4,108.0 162.1,78.0"},"rf"]],"mo":[["polygon",{"points":"338.4,231.5 301.6,231.5 301.6,201.5 338.4,201.5"},"lf"],["polygon",{"points":"301.6,231.5 283.3,213.1 283.3,183.1 301.6,201.5"},"lf"],["polygon",{"points":"356.7,213.1 338.4,231.5 338.4,201.5 356.7,183.1"},"rf"],["polygon",{"points":"338.4,201.5 301.6,201.5 283.3,183.1 301.6,164.8 338.4,164.8 356.7,183.1"},"tp"]],"me":[["path",{"d":"M458.2 80.0 L458.2 120.0 A31.8 18.4 0 0 0 521.8 120.0 L521.8 80.0 A31.8 18.4 0 0 1 458.2 80.0 Z"},"lf"],["ellipse",{"cx":"490.0","cy":"80.0","rx":"31.8","ry":"18.4"},"tp"]]},"ar":{"rm":[[180.31,117.5],[282.87,176.71]],"mw":[[358.0,176.21],[453.83,120.88]]},"bd":{"rg":[103.6,100,"L"],"me":[531.8,100,"R"]}},bandKey='',bandRaf=null,endKey='';
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function pts(a){return a.map(function(p){return (+p[0]).toFixed(2)+','+(+p[1]).toFixed(2);}).join(' ');}
function defs(svg){var d=el('defs',{});['n','d','c','e'].forEach(function(q){var p=el('pattern',{id:'rm-h'+q,width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(-35)'});p.appendChild(el('rect',{class:'hb',width:6,height:6}));p.appendChild(el('rect',{class:'hs '+q,width:2,height:6}));d.appendChild(p);});
 var rg=el('radialGradient',{id:'rm-gmr'});[['0',1],['.7',.35],['1',0]].forEach(function(t){var s=el('stop',{offset:t[0]});s.setAttribute('style','stop-color:#fff;stop-opacity:'+t[1]);rg.appendChild(s);});d.appendChild(rg);
 var m=el('mask',{id:'rm-gm'});m.appendChild(el('rect',{x:0,y:0,width:640,height:280,fill:'url(#rm-gmr)'}));d.appendChild(m);svg.appendChild(d);
 var gr=el('g',{class:'gr',mask:'url(#rm-gm)'});var GD=280/Math.tan(Math.PI/6);for(var x=-480;x<=1120;x+=36.95){gr.appendChild(el('line',{x1:x,y1:0,x2:x+GD,y2:280}));gr.appendChild(el('line',{x1:x,y1:0,x2:x-GD,y2:280}));}svg.appendChild(gr);}
function shape(svg,nm,st,ex){var g=el('g',{class:'cu '+st+(ex||'')});GEO.sh[nm].forEach(function(e){var n=el(e[0],e[1]);n.setAttribute('class',e[2]);if(e[2].split(' ')[0]=='rf')n.setAttribute('fill','url(#rm-h'+(st=='q'?'d':st)+')');g.appendChild(n);});svg.appendChild(g);return g;}
function band(svg,ab,anim,key){var p0=ab[0],p1=ab[1],dx=p1[0]-p0[0],dy=p1[1]-p0[1];
 var cs=el('path',{class:'bcase'}),bd=el('path',{class:'band'}),ar=el('polygon',{class:'arw'});svg.appendChild(cs);svg.appendChild(bd);svg.appendChild(ar);
 function fr(s){var tx_=p0[0]+dx*s,ty_=p0[1]+dy*s,Ln=Math.hypot(dx,dy)||1,ax=dx/Ln,ay=dy/Ln,AL=11*SK,AW=6*SK;
  bd.setAttribute('d','M'+p0[0].toFixed(2)+' '+p0[1].toFixed(2)+' L'+(tx_-ax*AL*.7).toFixed(2)+' '+(ty_-ay*AL*.7).toFixed(2));
  var w_=SK*Math.max(1.8,3.4-14*Math.max(0,s-1));bd.style.strokeWidth=w_.toFixed(2);cs.setAttribute('d',bd.getAttribute('d'));cs.style.strokeWidth=(w_+3).toFixed(2);
  ar.setAttribute('points',pts([[tx_,ty_],[tx_-ax*AL-ay*AW,ty_-ay*AL+ax*AW],[tx_-ax*AL+ay*AW,ty_-ay*AL-ax*AW]]));}
 if(!anim||RM||key===bandKey){fr(1);return;}
 bandKey=key;var t0=null,DUR=timer?1300:1600;fr(0.02);
 var f=function(ts){if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/DUR),s=t>=1?1:1-Math.exp(-7*t)*(Math.cos(9*t)+7/9*Math.sin(9*t));fr(s);bandRaf=(t<1&&bd.isConnected)?requestAnimationFrame(f):null;};
 bandRaf=requestAnimationFrame(f);}
function badge(svg,a,lab,c){var g=el('g',{class:'bdg'+(c?' c':''),'aria-hidden':'true'}),t=tx('',0,0,lab);g.appendChild(t);svg.appendChild(g);
 var tw=0;try{tw=t.getBBox().width;}catch(e){}var wd=Math.max(24,(tw||lab.length*7.8)+14),hh=Math.max(21,(t.getBBox?t.getBBox().height:15)+6),x=a[2]=='L'?a[0]-wd:a[0];
 t.setAttribute('x',x+wd/2);t.setAttribute('y',a[1]+hh*0.21);g.insertBefore(el('rect',{x:x,y:a[1]-hh/2,width:wd,height:hh,rx:3}),t);}
function stage(f){if(bandRaf){cancelAnimationFrame(bandRaf);bandRaf=null;}
 var svg=$('rm-svg');svg.textContent='';defs(svg);var sw_=svg.getBoundingClientRect().width||640;SK=Math.max(1,Math.min(1.8,0.9*640/sw_));
 var fin=!waiting&&k===steps.length&&steps.length>0,enter=fin&&endKey!==String(k)+base().join();endKey=fin?String(k)+base().join():'';
 var sR,sM,sW='d',bR=null,bWc=false,ar=0;
 if(fin){sR=sM=sW='e';ar=2;bWc=true;}
 else if(waiting){sR='c';sM=k>0?'d':'n';bR='?';}
 else if(k>0){sR='d';sM='c';bR=R[steps[k-1].r][0];bWc=true;ar=1;}
 else{sR=steps.length?'q':'n';sM='n';}
 var rs=(enter&&!RM)?' rise':'';
 [['rg',sR],['mo',sM],['me',sW]].forEach(function(p,j){var g=shape(svg,p[0],p[1],rs);if(rs)g.style.animationDelay=(j*0.09)+'s';});
 if(ar){band(svg,GEO.ar.rm,false);band(svg,GEO.ar.mw,ar===1,k+'|'+base().join());}
 [['OPERACIONES','5 reglas SI… ENTONCES',150,42],['ESTADO DEL DATASET','hechos y operaciones',490,42],['ASISTENTE','elige y aplica',320,254]].forEach(function(l){
  svg.appendChild(tx('cpn mid',l[2],l[3],l[0]));svg.appendChild(tx('cpa mid',l[2],l[3]+14,l[1]));});
 if(bR)badge(svg,GEO.bd.rg,bR,true);
 badge(svg,GEO.bd.me,f.length+' HECHOS',bWc);
 if(fin){var bn=el('g',{class:'endb','aria-hidden':'true'});bn.appendChild(tx('t1',320,92,'PREPARACIÓN TERMINADA'));bn.appendChild(tx('t2',320,110,steps.length+(steps.length>1?' operaciones aplicadas':' operación aplicada')));svg.appendChild(bn);}}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function mini(){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 16 16');s.setAttribute('aria-hidden','true');
 [['8,1.5 14.5,5 8,8.5 1.5,5','t'],['1.5,5 8,8.5 8,14.5 1.5,11','l'],['8,8.5 14.5,5 14.5,11 8,14.5','r']].forEach(function(p){var q=document.createElementNS(NS,'polygon');q.setAttribute('points',p[0]);q.setAttribute('class',p[1]);s.appendChild(q);});return s;}
function base(){return INI.filter(function(x){return on[x];});}
function elig(f){return R.map(function(r,j){return j;}).filter(function(j){var r=R[j];return f.indexOf(r[2])<0&&r[1].every(function(c){return f.indexOf(c)>=0;});});}
function compute(){var f=base(),out=[];for(;;){var e=elig(f);if(!e.length)break;out.push({r:e[0],add:R[e[0]][2],cs:e.map(function(j){return R[j][0];})});f.push(R[e[0]][2]);}steps=out;}
function factsAt(n){var f=base();for(var j=0;j<n;j++)f.push(steps[j].add);return f;}
function render(){
 var f=factsAt(k),fired=(!waiting&&k>0)?steps[k-1].r:-1,done=steps.slice(0,waiting?k:Math.max(0,k-1)).map(function(s){return s.r;}),el_=elig(f);
 stage(f);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',!waiting&&k===steps.length&&steps.length>0);
 var rl=$('rm-rules');rl.textContent='';
 R.forEach(function(r,j){var c='rule'+(j===fired?' fired':(done.indexOf(j)>=0?' done':(el_.indexOf(j)>=0&&!waiting?' elig':'')));
  if(waiting){if(wrong.indexOf(j)>=0)c+=' no';if(tries>=2&&j==steps[k].r)c+=' hint';}
  var d=ap(rl,'div',c);d.setAttribute('role','button');d.setAttribute('tabindex',waiting?'0':'-1');
  ap(d,'span','rid',String(j+1));
  var tx=ap(d,'span','');tx.appendChild(document.createTextNode('SI '));
  r[1].forEach(function(cn,q){if(q)tx.appendChild(document.createTextNode(' Y '));ap(tx,'code','',cn);});
  tx.appendChild(document.createTextNode(' → '));ap(tx,'code','',r[2]);
  ap(d,'span','tag',j===fired?'SE DISPARA':(done.indexOf(j)>=0?'✓ DISPARADA':(el_.indexOf(j)>=0&&!waiting?'APLICABLE':'')));
  d.addEventListener('click',function(){pick(j);});
  d.addEventListener('keydown',function(ev){if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();pick(j);}});});
 var fc=$('rm-facts');fc.textContent='';var b0=base();
 f.forEach(function(x){var nw=!waiting&&k>0&&x===steps[k-1].add,c='fact'+(b0.indexOf(x)>=0?'':(nw?' new':' der')),s=ap(fc,'span',c);s.appendChild(mini());ap(s,'span','',x);});
 var nr=$('rm-narr');nr.textContent='';
 if(waiting){ap(nr,'span','nk','PASO '+k+' / '+steps.length+' · PREDICE');ap(nr,'span','qq','¿Qué regla se dispara ahora?');
  nr.appendChild(document.createTextNode('Pulsa la regla o escribe su número (1–5).'));if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';}
 else{var head,msg;
  if(k===0){head='PUNTO DE PARTIDA';msg='El asistente parte de '+b0.length+' hechos sobre el conjunto de datos y todavía no ha aplicado ninguna operación.';}
  else{var s=steps[k-1],r=R[s.r];head=r[0]+' SE DISPARA';msg=(r[1].length>1?'Se cumplen ':'Se cumple ')+r[1].join(' y ')+', así que '+r[0]+' añade «'+s.add+'» al estado del conjunto de datos.'+(s.cs.length>1?' Había un conjunto conflicto ('+s.cs.join(' y ')+'): el asistente elige la primera por orden.':'');}
  if(k===steps.length){var pend=R.filter(function(r){return f.indexOf(r[2])<0;});
   if(!steps.length)msg='Con estos hechos ninguna regla puede dispararse: sin datos de partida no hay nada que preparar.';else msg+=' Ya no quedan operaciones aplicables: el asistente se detiene.';
   if(pend.length){var falt=[];pend.forEach(function(r){r[1].forEach(function(c){if(f.indexOf(c)<0&&falt.indexOf(c)<0)falt.push(c);});});msg+=' No se han podido disparar '+pend.map(function(r){return r[0];}).join(', ')+' porque faltan: '+falt.join(', ')+'.';}}
  var fin=k===steps.length&&steps.length>0;ap(nr,'span','nk','PASO '+k+' / '+steps.length+' · '+(fin?'FINAL · '+head:head));if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);if(fin)ap(nr,'span','qq','El asistente termina: '+f.length+' hechos en el estado');nr.appendChild(document.createTextNode(msg));
  if(pred)ap(nr,'span','ph',k===steps.length?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA':'PULSA ▶ PARA SEGUIR HASTA LA SIGUIENTE PREGUNTA');}
 $('rm-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('rm-sb');sb.max=Math.max(1,steps.length);sb.value=k;sb.style.setProperty('--pct',(steps.length?k/steps.length*100:0)+'%');
 var ct=$('rm-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(k);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+steps.length));
 $('rm-bk').disabled=k===0&&!waiting;$('rm-fw').disabled=k>=steps.length;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('rm-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function next(){if(k>=steps.length){stop();return;}
 if(pred){if(!waiting){waiting=true;tries=0;wrong=[];fb=null;stop();render();}else{stop();nudge();}return;}
 fb=null;k++;render();}
function pick(j){if(!waiting)return;var ans=steps[k].r,f=factsAt(k),e=elig(f),r=R[j];
 if(j==ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:r[0]+' tiene sus condiciones en el estado y es la primera aplicable. '};waiting=false;tries=0;wrong=[];k++;render();return;}
 tries++;if(wrong.indexOf(j)<0)wrong.push(j);
 var why;if(f.indexOf(r[2])>=0)why=r[0]+' ya se disparó: «'+r[2]+'» ya está en el estado y el asistente no la repite.';
 else if(e.indexOf(j)<0){var fl=r[1].filter(function(c){return f.indexOf(c)<0;});why=r[0]+' no puede dispararse: falta «'+fl.join('» y «')+'» en el estado.';}
 else why=r[0]+' también es aplicable, pero hay un conjunto conflicto y el asistente elige por orden: gana la primera de la lista.';
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Se dispara '+R[ans][0]+': es la primera regla cuyas condiciones están todas en el estado. Púlsala para seguir.':why};render();nudge();}
function reset(){stop();waiting=false;fb=null;k=0;compute();if(pred){score=[0,0];next();}else render();}
INI.forEach(function(x){var b=ap($('rm-tg'),'button','btn',x);b.type='button';b.setAttribute('aria-pressed','true');
 b.addEventListener('click',function(){on[x]=!on[x];b.setAttribute('aria-pressed',String(on[x]));reset();});});
$('rm-rs').onclick=reset;
$('rm-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(k>0){fb=null;k--;render();}};
$('rm-fw').onclick=function(){stop();next();};
$('rm-sb').oninput=function(){stop();waiting=false;fb=null;k=Math.min(steps.length,+this.value);render();};
$('rm-pl').onclick=function(){var p=this;if(timer){stop();return;}if(k>=steps.length){k=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(k<steps.length&&!waiting)next();else stop();},1700);};
$('rm-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;if(pred){score=[0,0];if(k<steps.length)next();else render();}else{waiting=false;render();}};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-5]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('rm-bk').click();}});
stop();compute();render();
var rzr_;window.addEventListener('resize',function(){clearTimeout(rzr_);rzr_=setTimeout(render,150);});
window.__rm={steps:function(){return steps;},next:next,pick:pick,state:function(){return {k:k,waiting:waiting};},geo:GEO};
}catch(e){var n=document.getElementById('rm-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
