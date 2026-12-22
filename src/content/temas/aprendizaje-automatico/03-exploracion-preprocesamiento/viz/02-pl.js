(function(){try{
var root=document.getElementById('pl');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"ntr": 900, "nte": 300, "htr": 32, "hte": 8, "cv": 0.772, "ok": {"med": 22.85, "mu": 25.25, "sd": 13.79, "cats": ["A", "B", "C"], "acc": 0.777}, "mal": {"med": 22.8, "mu": 25.21, "sd": 13.66, "cats": ["A", "B", "C"], "acc": 0.777}, "base": 0.759},NS='http://www.w3.org/2000/svg',N=6,MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ST=['IMPUTAR','ESCALAR','CODIFICAR','MODELO'],OPT=['SOLO ENTRENAMIENTO','ENTRENAMIENTO Y PRUEBA'];
var ei=0,st=0,timer=null,pred=false,waiting=false,tries=0,fb=null,wrong=[],score=[0,0];
function f(v,d){return v.toFixed(d===undefined?2:d).replace('.',',');}
function C(){return ei?D.mal:D.ok;}
function leak(s){return ei===1&&s<3;}          // con «preparar antes», imputar, escalar y codificar aprenden con todo
function ans(s){return leak(s)?1:0;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function badge(svg,x,y,lab,c,W){var g=el('g',{class:'bdg'+(c?' c':''),'aria-hidden':'true'}),t=tx('',0,0,lab);g.appendChild(t);svg.appendChild(g);
 var bb={width:lab.length*8,height:16};try{bb=t.getBBox();}catch(e){}var wd=bb.width+16,hh=Math.max(24,bb.height+8);x=Math.max(6,Math.min(W-6-wd,x));
 t.setAttribute('x',x+wd/2);t.setAttribute('y',y+hh*0.21);var rg=el('g',{});rg.appendChild(el('rect',{x:x,y:y-hh/2,width:wd,height:hh,rx:3}));g.insertBefore(rg,t);return g;}
// Textos de las fichas: [cabeza, línea 1, línea 2] para entrenamiento (fit) y prueba (transform)
function tTr(s){var c=C(),AJ=lay()==='nr'?'AJUSTA CON ':'AJUSTA ',w=AJ+(leak(s)?'1.200':'900');
 if(s===0)return [w,'mediana','del peso: '+f(c.med)];
 if(s===1)return [w,'media '+f(c.mu),'desviación '+f(c.sd)];
 if(s===2)return [w,'zonas','A, B y C'];
 return [AJ+'900','guarda los','900 envíos'];}
function tTe(s){var c=C();
 if(s===0)return ['APLICA',D.hte+' huecos','→ '+f(c.med)];
 if(s===1)return ['APLICA','resta '+f(c.mu),'divide por '+f(c.sd)];
 if(s===2)return ['APLICA','zona en','3 columnas'];
 return ['PREDICE','acierto en','prueba: '+f(c.acc,3)];}
var L={hz:{W:520,H:286},nr:{W:360,H:494}};
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function geo(k){if(k==='hz'){var w=106,g=24,x0=(520-4*w-3*g)/2,T=[],P=[];for(var s=0;s<4;s++){T.push({x:x0+s*(w+g),y:54,w:w,h:66});P.push({x:x0+s*(w+g),y:176,w:w,h:66});}return {T:T,P:P};}
 var w=150,g=24,x0=(360-2*w-g)/2,T=[],P=[];for(var s=0;s<4;s++){var y=40+s*112;T.push({x:x0,y:y,w:w,h:84});P.push({x:x0+w+g,y:y,w:w,h:84});}return {T:T,P:P};}
function tile(svg,b,lines,cls,nm){var g=el('g',{class:'pl-tile '+cls});g.appendChild(el('rect',{x:b.x,y:b.y,width:b.w,height:b.h,rx:3}));
 var cx=b.x+b.w/2,o=0;if(nm){g.appendChild(tx('plt h s',cx,b.y+19,nm));o=18;}[[0,19,'plt h'],[1,39,'plt'],[2,56,'plt']].forEach(function(r){if(lines[r[0]])g.appendChild(tx(r[2],cx,b.y+r[1]+o,lines[r[0]]));});svg.appendChild(g);}
function arrow(svg,x1,y1,x2,y2,cls){svg.appendChild(el('line',{class:'pl-ar '+cls,x1:x1,y1:y1,x2:x2,y2:y2}));
 var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,s=7;
 svg.appendChild(el('path',{class:'pl-hp'+(/\bn\b/.test(cls)?' n':''),d:'M'+x2+' '+y2+' L'+(x2-ux*s*1.4-uy*s*0.8)+' '+(y2-uy*s*1.4+ux*s*0.8)+' L'+(x2-ux*s*1.4+uy*s*0.8)+' '+(y2-uy*s*1.4-ux*s*0.8)+' Z'}));}
function sOf(s){var fin=!waiting&&st===N-1,cur=st-1;   // paso s (0..3) del pipeline frente al paso de la narración
 if(waiting&&s===st-1)return 'q';if(s<cur||(fin&&s<3))return 'd';if(s===cur)return 'c';return 'n';}
function stage(){var svg=$('pl-svg');svg.textContent='';var k=lay(),G=L[k],g=geo(k),fin=!waiting&&st===N-1,c=C();
 svg.setAttribute('viewBox','0 0 '+G.W+' '+G.H);svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');
 if(k==='hz'){ST.forEach(function(n,s){svg.appendChild(tx('pl-hd',g.T[s].x+g.T[s].w/2,22,n));});
  svg.appendChild(tx('pl-ln on',g.T[0].x,44,'ENTRENAMIENTO · '+D.ntr+' ENVÍOS'));svg.appendChild(tx('pl-ln on',g.P[0].x,264,'PRUEBA · '+D.nte+' ENVÍOS'));}
 else{svg.appendChild(tx('pl-hd',g.T[0].x+g.T[0].w/2,24,'ENTRENAMIENTO'));svg.appendChild(tx('pl-hd',g.P[0].x+g.P[0].w/2,24,'PRUEBA'));}
 for(var s=0;s<4;s++){var t=g.T[s],p=g.P[s],sc=sOf(s),done=sc==='d'||sc==='c'||(fin&&s===3);
  // flechas dentro de cada carril
  if(s<3){var nt=g.T[s+1],np=g.P[s+1],on=sOf(s+1)!=='n';
   if(k==='hz'){arrow(svg,t.x+t.w+3,t.y+t.h/2,nt.x-4,nt.y+nt.h/2,on?'':'n');arrow(svg,p.x+p.w+3,p.y+p.h/2,np.x-4,np.y+np.h/2,on?'':'n');}
   else{arrow(svg,t.x+t.w/2,t.y+t.h+3,nt.x+nt.w/2,nt.y-4,on?'':'n');arrow(svg,p.x+p.w/2,p.y+p.h+3,np.x+np.w/2,np.y-4,on?'':'n');}}
  // parámetros que bajan (y fuga que sube)
  var down=done&&(s<3||fin),lk=leak(s)&&done;
  if(k==='hz'){var cx=t.x+t.w/2;arrow(svg,cx-14,t.y+t.h+3,cx-14,p.y-4,down?'':'n');if(lk){arrow(svg,cx+14,p.y-3,cx+14,t.y+t.h+4,'f');}}
  else{var cy=t.y+t.h/2;arrow(svg,t.x+t.w+3,cy-12,p.x-4,cy-12,down?'':'n');if(lk)arrow(svg,p.x-3,cy+12,t.x+t.w+4,cy+12,'f');}
  var trs=sc==='q'?'q':sc,tes=sc==='q'?'n':(s===3&&!fin?'n':sc);if(fin&&s===3){trs='d';tes='e';}
  var nm=k==='nr'?ST[s]:null;tile(svg,t,sc==='n'?['AJUSTA','…','']:(sc==='q'?['AJUSTA ?','¿con qué','datos?']:tTr(s)),trs,nm);
  tile(svg,p,(tes==='n')?[s===3?'PREDICE':'APLICA','…','']:tTe(s),tes,nm);
  if(lk&&k==='hz'&&(sc==='c'||fin&&s===0))badge(svg,t.x+t.w/2+22,(t.y+t.h+p.y)/2,'FUGA',false,G.W);}
 if(fin&&ei===1)badge(svg,G.W,G.H-16,'ACIERTO SIN GARANTÍA',true,G.W);
 if(fin&&ei===0)badge(svg,G.W,G.H-16,'PRUEBA LIMPIA',true,G.W);}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f_=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f_.appendChild(bb);f_.appendChild(document.createTextNode(t));return f_;}
function rows(){var rw=$('pl-rows'),c=C();rw.textContent='';var cur=waiting?st-1:st-1;
 if(st===0&&!waiting){ap(rw,'p','pl-empty','Todavía no ha aprendido nada ningún paso. Pulsa ▶ para empezar por el primero.');return;}
 var V=['mediana '+f(c.med)+' kg','media '+f(c.mu)+' · desv. '+f(c.sd),'categorías A, B, C','900 envíos (k = 35)'];
 for(var s=0;s<4;s++){if(s>cur||(waiting&&s===cur))break;var d=ap(rw,'div','pl-row'+(s===cur&&st<N-1?' now':'')+(leak(s)?' leak':''));ap(d,'span','',ST[s]);ap(d,'b','',V[s]);ap(d,'span','tag',leak(s)?'1.200 · CON PRUEBA':'900 · SOLO ENTRENAMIENTO');}}
function render(){var c=C(),fin=!waiting&&st===N-1;
 stage();rows();
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('pl-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('pl-narr');nr.textContent='';
 if(waiting){var s=st-1;ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · PREDICE');ap(nr,'span','qq','¿Con qué datos aprende '+ST[s].toLowerCase()+'?');
  nr.appendChild(document.createTextNode(ei?'En este ejemplo se prepara la tabla entera y después se separa la prueba. Piensa qué filas había cuando se calculó.':'En este ejemplo todo va dentro del pipeline, que se ajusta con el entrenamiento y después se aplica a la prueba.'));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pl-ans');[0,1].forEach(function(o){var b=ap(an,'button','btn',(o+1)+' · '+OPT[o]);b.type='button';b.setAttribute('data-c',o);
   if(wrong.indexOf(o)>=0)b.classList.add('no');if(tries>=2&&o===ans(s))b.classList.add('hint');b.addEventListener('click',function(){pick(o);});});}
 else{var head,msg;
  if(st===0){head='SEPARAR';msg=ei?'Así se hace mal: primero se imputa, se escala y se codifica la tabla entera de 1.200 envíos, y solo después se separan 300 para la prueba. Fíjate en lo que aprende cada paso.':'Lo primero es separar: '+D.ntr+' envíos para entrenar y '+D.nte+' para la prueba, estratificados para que los dos tengan la misma proporción de retrasos. La prueba no se toca hasta el final.';}
  else if(st===1){head='IMPUTAR';msg=leak(0)?'La mediana del peso se calcula con los 1.200 envíos: '+f(c.med)+' kg. Los 300 de prueba ya han influido en el valor con el que se rellenan los huecos.':'La mediana del peso se aprende con los 900 de entrenamiento: '+f(c.med)+' kg. Baja a la prueba ya calculada, y con ella se rellenan los '+D.hte+' huecos de la prueba. La prueba no aporta nada al cálculo.';}
  else if(st===2){head='ESCALAR';msg=leak(1)?'La media y la desviación del peso salen de los 1.200 envíos: '+f(c.mu)+' y '+f(c.sd)+'. Con un pipeline serían '+f(D.ok.mu)+' y '+f(D.ok.sd)+'. La diferencia es pequeña, pero el escalador ya conoce la prueba.':'El escalador aprende la media ('+f(c.mu)+') y la desviación ('+f(c.sd)+') del peso con el entrenamiento. A la prueba se le resta y divide por esos mismos números, aunque su media sea otra.';}
  else if(st===3){head='CODIFICAR';msg=leak(2)?'El codificador aprende las zonas mirando toda la tabla. Aquí salen las mismas (A, B y C), pero si una categoría solo apareciera en la prueba, el modelo ya contaría con ella.':'El codificador aprende las zonas que hay en el entrenamiento (A, B y C) y crea una columna por zona. Si en la prueba apareciera una zona nueva, con handle_unknown=\'ignore\' quedaría con las tres columnas a cero.';}
  else if(st===4){head='MODELO';msg='Los k vecinos se entrenan con los 900 envíos ya preparados: guardan los ejemplos. En los dos ejemplos el modelo solo ve el entrenamiento; la diferencia está en los pasos de antes.';}
  else{head='EVALUAR';msg=ei?'El acierto en la prueba vuelve a ser '+f(c.acc,3)+'. Aquí la fuga no cambia la cifra, pero el procedimiento ya no garantiza nada: en el experimento del ruido de este apartado, seleccionar los atributos con toda la tabla llevó un acierto al azar de 0,510 a 0,750.':'Acierto en la prueba: '+f(c.acc,3)+', frente al '+f(D.base,3)+' de decir siempre «a tiempo». La validación cruzada del entrenamiento daba '+f(D.cv,3)+'. Las dos cifras son honestas: la prueba no participó en nada.';}
  ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+head);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(msg));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · CAMBIA DE EJEMPLO Y COMPARA':'PULSA ▶ PARA SEGUIR');}
 $('pl-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('pl-sb');sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('pl-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(st+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+N));
 $('pl-bk').disabled=st===0&&!waiting;$('pl-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('pl-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function next(){if(st>=N-1){stop();return;}
 if(pred&&st<4){if(!waiting){st++;waiting=true;tries=0;wrong=[];fb=null;stop();render();}else{stop();nudge();}return;}
 fb=null;st++;render();}
function refocus(o){var b=root.querySelector('.pl-ans .btn[data-c="'+o+'"]');if(b&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#pl'))b.focus();}
function pick(o){if(!waiting)return;var s=st-1,a=ans(s),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pl-ans');
 if(o===a){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:(a?'Se ajustó antes de separar: los 1.200 envíos, prueba incluida. ':'Solo con los '+D.ntr+' de entrenamiento. ')};waiting=false;tries=0;wrong=[];render();if(had)$('pl-fw').focus();return;}
 tries++;if(wrong.indexOf(o)<0)wrong.push(o);
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Es '+OPT[a].toLowerCase()+'. Púlsalo para seguir.':(ei&&s<3?'Mira el orden: cuando se calculó este paso, ¿estaban ya separados los 300 de prueba?':'Un paso solo aprende de los datos con los que se ajusta. ¿Con cuáles se ajusta aquí?')};
 render();nudge();if(had)refocus(a);}
function reset(){stop();waiting=false;fb=null;st=0;render();}
Array.prototype.forEach.call($('pl-ex').children,function(b,j){b.addEventListener('click',function(){ei=j;reset();});});
$('pl-rs').onclick=reset;
$('pl-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;st--;render();return;}if(st>0){fb=null;st--;render();}};
$('pl-fw').onclick=function(){stop();next();};
$('pl-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(N-1,+this.value);render();};
$('pl-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=N-1){st=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<N-1&&!waiting)next();else stop();},1800);};
$('pl-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;st=0;if(pred)score=[0,0];render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[12]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('pl-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__pl={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('pl-pr').click();},next:next,pick:pick,state:function(){return {st:st,waiting:waiting,ei:ei,score:score.slice(),ans:waiting?ans(st-1):null};}};
}catch(e){var n=document.getElementById('pl-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
