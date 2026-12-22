(function(){try{
var root=document.getElementById('rm');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var INI=['C-17 : CajaPesada','F-1 : Carretilla','transporta(F-1, C-17)','C-17 : Carretilla','transporta(C-17, F-1)'],OFF={'C-17 : Carretilla':1,'transporta(C-17, F-1)':1};
var R=[['A1','sub','CajaPesada','Caja','CajaPesada ⊑ Caja'],['A2','sub','Caja','ObjetoFisico','Caja ⊑ ObjetoFisico'],['A3','sub','Carretilla','Vehiculo','Carretilla ⊑ Vehiculo'],['A4','sub','Vehiculo','ObjetoFisico','Vehiculo ⊑ ObjetoFisico'],['A5','dom','transporta','Vehiculo','transporta: dominio Vehiculo'],['A6','rng','transporta','Caja','transporta: rango Caja'],['A7','dis','Caja','Vehiculo','Caja disjunta de Vehiculo']];
var on={};INI.forEach(function(x){on[x]=!OFF[x];});
var steps=[],k=0,timer=null,pred=false,waiting=false,tries=0,fb=null,wrong=[],score=[0,0];
var NS='http://www.w3.org/2000/svg';
var FT={hz:{W:520,H:306,X0:6,Y0:36,XC:[146,334],CW:180,RP:38,RH:32,hy:22,ey:296},nr:{W:340,H:316,X0:4,Y0:34,XC:[112,228],CW:108,RP:40,RH:34,hy:20,ey:304}},
 FILAS=[['transporta a',null],['es CajaPesada','CajaPesada'],['es Caja','Caja'],['es Carretilla','Carretilla'],['es Vehiculo','Vehiculo'],['es ObjetoFisico','ObjetoFisico']],IND=['C-17','F-1'];
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
// celda [fila, columna] de un hecho
function celda(f){var p=parse(f);if(p.k=='r')return [0,IND.indexOf(p.s)];if(p.k=='t')for(var i=1;i<FILAS.length;i++)if(FILAS[i][1]==p.c)return [i,IND.indexOf(p.i)];return null;}
function stage(f){var svg=$('rm-svg');svg.textContent='';
 var kk=window.matchMedia&&matchMedia('(max-width:540px)').matches?'nr':'hz',G=FT[kk],b0=base(),bad=incons()&&k===steps.length&&!waiting,fin=!waiting&&k===steps.length;
 svg.setAttribute('viewBox','0 0 '+G.W+' '+G.H);svg.setAttribute('class',kk);
 var T={},ax={};steps.slice(0,k).forEach(function(s){ax[s.add]=R[s.r][0];});
 f.forEach(function(x){var c=celda(x);if(!c)return;T[c]={h:b0.indexOf(x)>=0?'escrito':'deducido ('+ax[x]+')',c:b0.indexOf(x)>=0?'w':'d',o:c[0]?'':parse(x).o};});
 if(!waiting&&k>0){var s=steps[k-1];if(s.add.charAt(0)!='⊥'){T[celda(s.add)].c='n';T[celda(s.src)].s=1;}
  else{var q=s.add.slice(2).split(' : '),j=IND.indexOf(q[0]);q[1].split(' y ').forEach(function(c){FILAS.forEach(function(r,i){if(r[1]==c)T[[i,j]].c='x';});});}}
 IND.forEach(function(n,j){svg.appendChild(tx('rk-h mid',G.XC[j]+G.CW/2,G.hy,n));});
 FILAS.forEach(function(r,i){var y=G.Y0+i*G.RP,ym=y+G.RH/2+4.8;svg.appendChild(tx('rk-r',G.X0,ym,r[0]));
  IND.forEach(function(n,j){var c=T[[i,j]],g=el('g',{class:'rk-c '+(c?c.c+(c.s?' s':''):'v')});
   g.appendChild(el('rect',{x:G.XC[j],y:y,width:G.CW,height:G.RH,rx:3}));
   g.appendChild(tx('rk-t mid',G.XC[j]+G.CW/2,ym,c?(c.o?c.o+': '+c.h:c.h):'no consta'));svg.appendChild(g);});});
 var ded=f.filter(function(x){return b0.indexOf(x)<0&&x.charAt(0)!='⊥';}).length,m=b0.length+(b0.length==1?' HECHO ESCRITO · ':' HECHOS ESCRITOS · ')+ded+(ded==1?' DEDUCIDO':' DEDUCIDOS');
 svg.appendChild(tx('rk-e mid'+(fin?' on':''),G.W/2,G.ey,bad?steps[steps.length-1].add.slice(2).replace(' : ',' NO PUEDE SER ').toUpperCase():fin?'SIN CONTRADICCIONES · '+ded+(ded==1?' DEDUCIDO':' DEDUCIDOS'):m));}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function mini(){var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 16 16');s.setAttribute('aria-hidden','true');
 [['8,1.5 14.5,5 8,8.5 1.5,5','t'],['1.5,5 8,8.5 8,14.5 1.5,11','l'],['8,8.5 14.5,5 14.5,11 8,14.5','r']].forEach(function(p){var q=document.createElementNS(NS,'polygon');q.setAttribute('points',p[0]);q.setAttribute('class',p[1]);s.appendChild(q);});return s;}
function base(){return INI.filter(function(x){return on[x];});}
function parse(f){var m=f.match(/^(\S+) : (\S+)$/);if(m)return {k:'t',i:m[1],c:m[2]};m=f.match(/^(\w+)\((\S+), (\S+)\)$/);if(m)return {k:'r',p:m[1],s:m[2],o:m[3]};return {k:'x'};}
function apps(f){var out=[];if(f.some(function(x){return x.charAt(0)=='⊥';}))return out;
 R.forEach(function(a,ai){for(var j=0;j<f.length;j++){var p=parse(f[j]),nf=null,why='';
  if(a[1]=='sub'&&p.k=='t'&&p.c==a[2]){nf=p.i+' : '+a[3];why=p.i+' es '+a[2]+' y todo '+a[2]+' es '+a[3];}
  else if(a[1]=='dom'&&p.k=='r'&&p.p==a[2]){nf=p.s+' : '+a[3];why=p.s+' aparece a la izquierda de '+f[j]+' y el dominio de '+a[2]+' es '+a[3];}
  else if(a[1]=='rng'&&p.k=='r'&&p.p==a[2]){nf=p.o+' : '+a[3];why=p.o+' aparece a la derecha de '+f[j]+' y el rango de '+a[2]+' es '+a[3];}
  else if(a[1]=='dis'&&p.k=='t'&&p.c==a[2]&&f.indexOf(p.i+' : '+a[3])>=0){nf='⊥ '+p.i+' : '+a[2]+' y '+a[3];why=p.i+' pertenece a '+a[2]+' y a '+a[3]+', que son disjuntas';}
  if(nf&&f.indexOf(nf)<0){out.push({r:ai,add:nf,why:why,src:f[j]});break;}}});return out;}
function elig(f){return apps(f).map(function(a){return a.r;});}
function compute(){var f=base(),out=[];for(var g=0;g<60;g++){var e=apps(f);if(!e.length)break;out.push({r:e[0].r,add:e[0].add,why:e[0].why,src:e[0].src,cs:e.map(function(a){return R[a.r][0];})});f.push(e[0].add);if(e[0].add.charAt(0)=='⊥')break;}steps=out;}
function incons(){return steps.length>0&&steps[steps.length-1].add.charAt(0)=='⊥';}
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
  var tx=ap(d,'span','');ap(tx,'code','',r[4]);
  ap(d,'span','tag',j===fired?(r[1]=='dis'?'CONTRADICCIÓN':'SE APLICA'):(done.indexOf(j)>=0?'✓ APLICADO':(el_.indexOf(j)>=0&&!waiting?'APLICABLE':'')));
  d.addEventListener('click',function(){pick(j);});
  d.addEventListener('keydown',function(ev){if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();pick(j);}});});
 var fc=$('rm-facts');fc.textContent='';var b0=base();
 f.forEach(function(x){var nw=!waiting&&k>0&&x===steps[k-1].add,c='fact'+(x.charAt(0)=='⊥'?' bot':(b0.indexOf(x)>=0?'':(nw?' new':' der'))),s=ap(fc,'span',c);s.appendChild(mini());ap(s,'span','',x);});
 var nr=$('rm-narr');nr.textContent='';
 if(waiting){ap(nr,'span','nk','PASO '+k+' / '+steps.length+' · PREDICE');ap(nr,'span','qq','¿Qué axioma aplica ahora el razonador?');
  nr.appendChild(document.createTextNode('Pulsa el axioma o escribe su número (1–7). Recuerda que el razonador prueba los axiomas en orden.'));if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';}
 else{var head,msg,bad=incons(),fin=k===steps.length&&steps.length>0;
  if(k===0){head='PUNTO DE PARTIDA';msg=b0.length+' afirmaciones activas y ninguna inferencia todavía. Las afirmaciones son lo que alguien ha escrito; lo que aparezca después lo deduce el razonador.';}
  else{var s=steps[k-1],r=R[s.r];
   if(s.add.charAt(0)=='⊥'){head=r[0]+' · CONTRADICCIÓN';msg=s.why.charAt(0).toUpperCase()+s.why.slice(1)+'. La ontología es inconsistente y el razonador se detiene. Busca qué afirmación activa es falsa y desactívala; no borres el axioma.';}
   else{head=r[0]+' SE APLICA';msg='Como '+s.why+', se infiere «'+s.add+'».'+(s.cs.length>1?' Podían aplicarse '+s.cs.join(' y ')+': el razonador sigue el orden de la lista.':'');}}
  if(k===steps.length&&!bad){msg+=(steps.length?' No se puede inferir nada más.':' No hay nada que inferir.')+' La ontología es consistente.';}
  ap(nr,'span','nk','PASO '+k+' / '+steps.length+' · '+(fin?'FINAL · '+head:head));if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
  if(fin)ap(nr,'span','qq',bad?'Ontología inconsistente':'Ontología consistente: '+(f.length-b0.length)+' pertenencias inferidas');
  nr.appendChild(document.createTextNode(msg));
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
 if(j==ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:r[0]+' es el primer axioma de la lista que produce algo nuevo. '};waiting=false;tries=0;wrong=[];k++;render();return;}
 tries++;if(wrong.indexOf(j)<0)wrong.push(j);
 var why;if(e.indexOf(j)<0)why=r[0]+' no produce nada nuevo ahora: o no hay ningún hecho al que aplicarlo, o su conclusión ya está en la lista.';
 else why=r[0]+' también se puede aplicar, pero el razonador prueba los axiomas en orden y hay uno anterior que ya produce algo nuevo.';
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Se aplica '+R[ans][0]+': es el primero de la lista que produce un hecho nuevo. Púlsalo para seguir.':why};render();nudge();}
function reset(){stop();waiting=false;fb=null;k=0;compute();if(pred){score=[0,0];next();}else render();}
INI.forEach(function(x){var b=ap($('rm-tg'),'button','btn',x);b.type='button';b.setAttribute('aria-pressed',String(on[x]));
 b.addEventListener('click',function(){on[x]=!on[x];b.setAttribute('aria-pressed',String(on[x]));reset();});});
$('rm-rs').onclick=reset;
$('rm-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(k>0){fb=null;k--;render();}};
$('rm-fw').onclick=function(){stop();next();};
$('rm-sb').oninput=function(){stop();waiting=false;fb=null;k=Math.min(steps.length,+this.value);render();};
$('rm-pl').onclick=function(){var p=this;if(timer){stop();return;}if(k>=steps.length){k=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(k<steps.length&&!waiting)next();else stop();},1700);};
$('rm-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;if(pred){score=[0,0];if(k<steps.length)next();else render();}else{waiting=false;render();}};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-7]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('rm-bk').click();}});
stop();compute();render();
var rzr_;window.addEventListener('resize',function(){clearTimeout(rzr_);rzr_=setTimeout(render,150);});
window.__rm={steps:function(){return steps;},next:next,pick:pick,state:function(){return {k:k,waiting:waiting};}};
}catch(e){var n=document.getElementById('rm-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
