(function(){try{
var root=document.getElementById('kv');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var E=[{"c": "C05 · PESADA", "id": "C05", "v": 1, "peso": 32, "refr": false, "fr": false, "rot": "baja", "filas": [{"id": "R1", "q": "¿REFRIGERADA?", "d": "FRÍO"}, {"id": "R2", "q": "¿FRÁGIL?", "d": "FRÁGILES"}, {"id": "R3", "q": "¿MÁS DE 25 KG?", "d": "BAJA"}, {"id": "R4", "q": "¿ROTACIÓN ALTA?", "d": "MUELLE"}], "camino": [{"row": 0, "si": false, "t": "no va refrigerada"}, {"row": 1, "si": false, "t": "no es frágil"}, {"row": 2, "si": true, "t": "pesa 32 kg, más de 25"}], "dest": "BAJA", "regla": "R3", "exp": "BAJA", "ans": 2, "fin": "Las reglas dan BAJA y la experta también la puso en la balda baja: coinciden. Con esta caja, el orden de las reglas no importa."}, {"c": "C09 · PESADA Y FRÁGIL", "id": "C09", "v": 1, "peso": 30, "refr": false, "fr": true, "rot": "baja", "filas": [{"id": "R1", "q": "¿REFRIGERADA?", "d": "FRÍO"}, {"id": "R2", "q": "¿FRÁGIL?", "d": "FRÁGILES"}, {"id": "R3", "q": "¿MÁS DE 25 KG?", "d": "BAJA"}, {"id": "R4", "q": "¿ROTACIÓN ALTA?", "d": "MUELLE"}], "camino": [{"row": 0, "si": false, "t": "no va refrigerada"}, {"row": 1, "si": true, "t": "es frágil"}], "dest": "FRÁGILES", "regla": "R2", "exp": "BAJA", "ans": 1, "fin": "Las reglas dan FRÁGILES, pero la experta la puso en la balda baja. Para ella, una caja de más de 25 kg va abajo aunque sea frágil. Es conocimiento que no dijo en la entrevista; en la versión 2, el peso se mira antes que la fragilidad."}, {"c": "C09 · REGLAS CORREGIDAS", "id": "C09", "v": 2, "peso": 30, "refr": false, "fr": true, "rot": "baja", "filas": [{"id": "R1", "q": "¿REFRIGERADA?", "d": "FRÍO"}, {"id": "R4", "q": "¿ROTACIÓN ALTA?", "d": "MUELLE"}, {"id": "R3", "q": "¿MÁS DE 25 KG?", "d": "BAJA"}, {"id": "R2", "q": "¿FRÁGIL?", "d": "FRÁGILES"}], "camino": [{"row": 0, "si": false, "t": "no va refrigerada"}, {"row": 1, "si": false, "t": "se pide poco (rotación baja)"}, {"row": 2, "si": true, "t": "pesa 30 kg, más de 25"}], "dest": "BAJA", "regla": "R3", "exp": "BAJA", "ans": 2, "fin": "Con el nuevo orden, R3 se mira antes que R2 y la caja va a la balda baja, como decidió la experta. No ha hecho falta una regla nueva: bastaba con cambiar la prioridad."}, {"c": "C04 · REGLAS CORREGIDAS", "id": "C04", "v": 2, "peso": 5, "refr": false, "fr": true, "rot": "alta", "filas": [{"id": "R1", "q": "¿REFRIGERADA?", "d": "FRÍO"}, {"id": "R4", "q": "¿ROTACIÓN ALTA?", "d": "MUELLE"}, {"id": "R3", "q": "¿MÁS DE 25 KG?", "d": "BAJA"}, {"id": "R2", "q": "¿FRÁGIL?", "d": "FRÁGILES"}], "camino": [{"row": 0, "si": false, "t": "no va refrigerada"}, {"row": 1, "si": true, "t": "se pide mucho (rotación alta)"}], "dest": "MUELLE", "regla": "R4", "exp": "MUELLE", "ans": 3, "fin": "La rotación alta se mira ahora en segundo lugar y la caja va al muelle, como hizo la experta. Con la versión 1 iba a frágiles, porque R2 se miraba antes."}],D=["FRÍO", "FRÁGILES", "BAJA", "MUELLE", "ALTA"],DS={"FRÍO": "cámara de frío", "FRÁGILES": "zona de frágiles", "BAJA": "balda baja", "MUELLE": "junto al muelle", "ALTA": "estantería alta"},DA={"FRÍO": "a la cámara de frío", "FRÁGILES": "a la zona de frágiles", "BAJA": "a la balda baja", "MUELLE": "junto al muelle", "ALTA": "a la estantería alta"},NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null,pred=false,waiting=false,asked=false,tries=0,fb=null,wrong=[],score=[0,0];
// lienzo fijo por modo: no cambia entre pasos ni entre ejemplos
var L={hz:{W:520,H:384,NX:20,NW:230,DX:306,DW:194,Y0:44,P:72,H0:44,cap:24,sy:11,ny:18},
       nr:{W:360,H:384,NX:6,NW:186,DX:234,DW:120,Y0:44,P:72,H0:44,cap:24,sy:12,ny:19}};
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].camino.length+2;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function tile(svg,x,y,w,h,c,l1,l2,mid){var g=el('g',{class:'kv-tile '+c});g.appendChild(el('rect',{x:x,y:y,width:w,height:h,rx:3}));
 var tx0=mid?x+w/2:x+12,cl=mid?' mid':'';g.appendChild(tx('kvt h'+cl,tx0,y+(l2?19:27),l1));if(l2)g.appendChild(tx('kvt'+cl,tx0,y+36,l2));svg.appendChild(g);return g;}
function arrow(svg,x1,y1,x2,y2,on){svg.appendChild(el('line',{class:'kv-ar'+(on?' on':''),x1:x1,y1:y1,x2:x2,y2:y2}));
 var d=x2>x1?'M'+x2+' '+y2+' l-8 -4.5 l0 9 z':'M'+x2+' '+y2+' l-4.5 -8 l9 0 z';svg.appendChild(el('path',{class:'kv-hp'+(on?' on':''),d:d}));}
// estado de cada fila en el paso actual: n sin mirar, c la que se mira, d ya mirada (no), e la que se cumple al final
function rowState(k){var e=E[ei],cm=e.camino,n=cm.length,seen=Math.min(st,n),fin=!waiting&&st===NN()-1;
 for(var j=0;j<seen;j++){if(cm[j].row!==k)continue;if(j===seen-1&&st<=n)return cm[j].si?'c':'c';return cm[j].si?(fin?'e':'d'):'d';}return 'n';}
function stage(){var svg=$('kv-svg');svg.textContent='';var k=lay(),G=L[k],e=E[ei],cm=e.camino,n=cm.length,fin=!waiting&&st===NN()-1;
 svg.setAttribute('viewBox','0 0 '+G.W+' '+G.H);svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');
 var cap=k==='nr'?e.id+' · REGLAS, VERSIÓN '+e.v:e.id+' · '+String(e.peso).replace('.',',')+' KG'+(e.refr?' · REFRIGERADA':'')+(e.fr?' · FRÁGIL':'')+' · ROTACIÓN '+e.rot.toUpperCase()+' · REGLAS V'+e.v;
 svg.appendChild(tx('kv-cap',G.NX,G.cap,cap));
 var seen=Math.min(st,n),fired=(st>=n)?cm[n-1]:null;
 for(var r=0;r<5;r++){var y=G.Y0+G.P*r,s=rowState(r);
  if(r<4){var f=e.filas[r],res=null;for(var j=0;j<seen;j++)if(cm[j].row===r)res=cm[j].si;
   var l2=res===null?(fin?'no se llega a mirar':''):(res?'SÍ':'NO');
   if(waiting&&s==='n')s='n';
   tile(svg,G.NX,y,G.NW,G.H0,s,f.id+' · '+f.q,l2||null,false);
   // salida por el sí, a su destino
   var on=fired&&fired.row===r,ds=on?(fin?'e':'c'):'n',ym=y+G.H0/2;
   arrow(svg,G.NX+G.NW+2,ym,G.DX-4,ym,on);svg.appendChild(tx('kv-lb mid'+(on?' on':''),(G.NX+G.NW+G.DX-8)/2,ym-G.sy,'SÍ'));
   var sub=DS[f.d];if(fin&&on)sub=f.d===e.exp?'COINCIDEN':'REGLAS';else if(fin&&f.d===e.exp)sub='EXPERTA';
   tile(svg,G.DX,y,G.DW,G.H0,ds,f.d,sub,true);
   if(fin&&f.d===e.exp)svg.appendChild(el('rect',{class:'kv-ex',x:G.DX-5,y:y-5,width:G.DW+10,height:G.H0+10,rx:5}));
   // bajada por el no
   var down=res===false,cx=G.NX+G.NW/2;arrow(svg,cx,y+G.H0+2,cx,y+G.P-4,down);svg.appendChild(tx('kv-lb'+(down?' on':''),cx+10,y+G.H0+G.ny,'NO'));}
  else{var on5=fired&&fired.row===4,s5=on5?(fin?'e':'c'):'n',sub5='R5 · el resto';if(fin&&e.exp==='ALTA')sub5=on5?'COINCIDEN':'EXPERTA';else if(fin&&on5)sub5='REGLAS';
   tile(svg,G.NX,y,G.NW,G.H0,s5,'ALTA',sub5,true);if(fin&&e.exp==='ALTA')svg.appendChild(el('rect',{class:'kv-ex',x:G.NX-5,y:y-5,width:G.NW+10,height:G.H0+10,rx:5}));}}}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function rows(){var e=E[ei],rw=$('kv-rows'),cm=e.camino,n=cm.length,fin=!waiting&&st===NN()-1;rw.textContent='';
 var cur=(st>=1&&st<=n)?e.filas[cm[st-1].row]:null,cid=cur?cur.id:(st>=1&&st<=n&&cm[st-1].row===4?'R5':'');
 var A=[['R3','PESO',String(e.peso).replace('.',',')+' kg'],['R1','REFRIGERADA',e.refr?'sí':'no'],['R2','FRÁGIL',e.fr?'sí':'no'],['R4','ROTACIÓN',e.rot]];
 A.forEach(function(x){var d=ap(rw,'div','kv-row'+(cid===x[0]&&!waiting?' now':''));ap(d,'span','',x[1]);ap(d,'b','',x[2]);});
 if(fin){var d1=ap(rw,'div','kv-row sep');ap(d1,'span','','LAS REGLAS');ap(d1,'b','',e.dest+' ('+e.regla+')');
  var d2=ap(rw,'div','kv-row');ap(d2,'span','','LA EXPERTA');ap(d2,'b','',e.exp);
  var d3=ap(rw,'div','kv-row now');ap(d3,'span','','RESULTADO');ap(d3,'b','',e.dest===e.exp?'COINCIDEN':'NO COINCIDEN');}}
function render(){var e=E[ei],cm=e.camino,n=cm.length,N=NN(),fin=!waiting&&st===N-1;
 stage();rows();
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('kv-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('kv-narr');nr.textContent='';
 if(waiting){ap(nr,'span','nk','PASO 1 / '+N+' · PREDICE');ap(nr,'span','qq','¿Dónde colocarán la caja '+e.id+' las reglas de la versión '+e.v+'?');
  nr.appendChild(document.createTextNode('Las reglas se prueban de arriba abajo, en el orden de la figura, y manda la primera que se cumple. Los datos de la caja están en la lista.'));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','kv-ans');D.forEach(function(dn,c){var b=ap(an,'button','btn',(c+1)+' · '+dn);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===e.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{var head,msg;
  if(st===0){head='LA CAJA';msg='La caja '+e.id+' pesa '+String(e.peso).replace('.',',')+' kg, '+(e.fr?'es frágil, ':'no es frágil, ')+(e.refr?'va refrigerada':'no va refrigerada')+' y '+(e.rot==='alta'?'se pide mucho (rotación alta)':'se pide poco (rotación baja)')+'. Las reglas de la versión '+e.v+' se prueban de arriba abajo y se aplica la primera que se cumple.';}
  else if(st<=n){var p=cm[st-1],f=p.row<4?e.filas[p.row]:null;head=f?f.id+' · '+f.q:'R5 · EL RESTO';
   msg=f?(p.si?'Sí: la caja '+p.t+'. La regla '+f.id+' se cumple y la manda '+DA[f.d]+'. Las reglas de debajo ya no se miran.':'No: la caja '+p.t+'. La regla '+f.id+' no se cumple y se pasa a la siguiente.'):'Ninguna de las cuatro preguntas se cumple: la caja va a la estantería alta.';}
  else{head='COMPARAR CON LA EXPERTA';msg=e.fin;}
  ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+head);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(msg));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · CAMBIA DE EJEMPLO PARA OTRA PREGUNTA':'PULSA ▶ PARA SEGUIR');}
 $('kv-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('kv-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('kv-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(st+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+N));
 $('kv-bk').disabled=st===0&&!waiting;$('kv-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('kv-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){st=0;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}
 if(pred&&st===0&&!asked){if(!waiting)ask();else{stop();nudge();}return;}
 fb=null;st++;render();}
function refocus(c){var b=root.querySelector('.kv-ans .btn[data-c="'+c+'"]');if(b&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#kv'))b.focus();}
function pick(c){if(!waiting)return;var e=E[ei],had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.kv-ans');
 if(c===e.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:'Va '+DA[e.dest]+' por la regla '+e.regla+'. Ahora recorre las reglas para verlo. '};waiting=false;asked=true;tries=0;wrong=[];st=1;render();if(had)$('kv-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Va '+DA[e.dest]+' ('+e.dest+'): la primera regla que se cumple es '+e.regla+'. Púlsalo para seguir.':'Prueba las reglas en el orden de la figura y para en la primera que se cumpla: ¿cuál es?'};
 render();nudge();if(had)refocus(e.ans===c?0:e.ans);}
function reset(){stop();waiting=false;asked=false;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('kv-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('kv-rs').onclick=reset;
$('kv-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;st=0;render();return;}if(st>0){fb=null;st--;render();}};
$('kv-fw').onclick=function(){stop();next();};
$('kv-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);if(pred&&!asked)st=0;render();};
$('kv-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1700);};
$('kv-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;asked=false;if(pred){score=[0,0];st=0;}render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-5]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('kv-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__kv={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('kv-pr').click();},next:next,pick:pick,ask:ask,state:function(){return {st:st,waiting:waiting,ei:ei,n:NN(),score:score.slice(),ans:E[ei].ans};}};
}catch(e){var n=document.getElementById('kv-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
