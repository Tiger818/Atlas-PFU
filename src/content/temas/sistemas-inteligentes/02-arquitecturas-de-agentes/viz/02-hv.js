(function(){try{
var root=document.getElementById('hv');if(!root)return;
var NS='http://www.w3.org/2000/svg',$=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var GEO={"sh":{"R":[["polygon",{"points":"139.1,280.0 250.0,344.0 250.0,316.0 139.1,252.0"},"lf"],["polygon",{"points":"250.0,344.0 360.9,280.0 360.9,252.0 250.0,316.0"},"rf"],["polygon",{"points":"250.0,188.0 360.9,252.0 250.0,316.0 139.1,252.0"},"tp"]],"P":[["polygon",{"points":"139.1,196.0 250.0,260.0 250.0,232.0 139.1,168.0"},"lf"],["polygon",{"points":"250.0,260.0 360.9,196.0 360.9,168.0 250.0,232.0"},"rf"],["polygon",{"points":"250.0,104.0 360.9,168.0 250.0,232.0 139.1,168.0"},"tp"]],"C":[["polygon",{"points":"139.1,112.0 250.0,176.0 250.0,148.0 139.1,84.0"},"lf"],["polygon",{"points":"250.0,176.0 360.9,112.0 360.9,84.0 250.0,148.0"},"rf"],["polygon",{"points":"250.0,20.0 360.9,84.0 250.0,148.0 139.1,84.0"},"tp"]],"S":[["circle",{"cx":"64.7","cy":"323.0","r":"40.0"},"tp"]],"M":[["polygon",{"points":"344.2,364.1 392.0,391.7 415.9,331.9 368.1,304.3"},"tp"],["polygon",{"points":"392.0,391.7 439.8,364.1 415.9,331.9"},"rf"]],"A":[["path",{"d":"M479.7 408.1 L479.7 437.9 A42.3 24.4 0 0 0 564.2 437.9 L564.2 408.1 A42.3 24.4 0 0 1 479.7 408.1 Z"},"lf"],["path",{"d":"M479.7 408.1 A42.3 24.4 0 1 0 564.2 408.1 A42.3 24.4 0 1 0 479.7 408.1 Z M502.2 408.1 A19.7 11.4 0 1 1 541.6 408.1 A19.7 11.4 0 1 1 502.2 408.1 Z"},"tp"],["ellipse",{"cx":"521.9","cy":"408.1","rx":"19.7","ry":"11.4"},"ho"]]},"e":{"S>R":[[104.41,300.05],[151.27,273.0]],"S>P":[[64.67,277.0],[64.67,239.0],[151.27,189.0]],"S>C":[[64.67,277.0],[64.67,155.0],[151.27,105.0]],"R>M":[[305.43,298.0],[354.09,326.09]],"P>M":[[305.43,214.0],[392.03,264.0],[392.03,313.1]],"C>M":[[305.43,130.0],[392.03,180.0],[392.03,313.1]],"M>A":[[435.07,372.85],[477.78,397.51]],"R>A":[[305.43,298.0],[477.78,397.51]],"C>A":[[305.43,130.0],[521.93,255.0],[521.93,378.66]],"R>P":[[126.15,246],[126.15,202]],"P>R":[[373.85,202],[373.85,246]],"P>C":[[126.15,162],[126.15,118]],"C>P":[[373.85,118],[373.85,162]]},"txt":[[243.07,322.0],[243.07,238.0],[243.07,154.0]],"lab":{"S":[64.7,381.0],"M":[392.0,409.7],"A":[521.9,480.3]}};
var SC=[{sit:'una persona cruza justo delante del robot',n:1,P:{R:'frenar',P:'seguir la ruta',C:'—'},w:'R',why:'La seguridad manda: con una persona a menos de un metro, gana la capa reactiva.',act:'FRENAR',w1:''},
{sit:'una carretilla bloquea el pasillo de la ruta',n:2,P:{R:'esperar',P:'ir por el pasillo B',C:'—'},w:'P',why:'No hay peligro inmediato y la planificación ofrece una ruta alternativa, así que el mediador le da el control.',act:'CAMBIAR AL PASILLO B',w1:'la ruta está bloqueada y solo sabe parar'},
{sit:'llega un pedido de 40 cajas y el robot solo puede llevar 10',n:3,P:{R:'avanzar',P:'seguir el plan',C:'pedir ayuda'},w:'C',why:'Nada es urgente: gana la propuesta que resuelve el problema, que es repartir la carga.',act:'REPARTIR LA CARGA',w1:'solo sabe moverse, no repartir carga'}];
var NM={S:['SENSORES','percepciones'],A:['ACTUADORES','cierran el bucle'],R:['REACTIVA','milisegundos'],P:['PLANIFICACIÓN','segundos'],C:['COOPERATIVA','coordinación'],M:['MEDIADOR','reglas de prioridad']};
var LAY=['R','P','C'];
var KEYS={h:['S>R','S>P','S>C','R>M','P>M','C>M','M>A'],v1:['S>R','R>P','P>C','C>A'],v2:['S>R','R>A','R>P','P>R','P>C','C>P']};
var SK=1,mode='h',sc=0,st=[],i=0,timer=null,pred=false,waiting=false,tries=0,fb=null,wrong=[],score=[0,0],asked=false,bandKey='',raf=[],endKey='';
function gen(){var c=SC[sc],s=[],T=function(t,o){o.t=t;s.push(o);},sit='Situación: '+c.sit+'. ';
 if(mode=='h'){var H='en paralelo';
  T(sit+'La percepción llega a las tres capas a la vez.',{on:['S'],fl:['S>R','S>P','S>C'],hop:H});
  T('Cada capa trabaja por su cuenta y propone una acción. Pueden contradecirse.',{on:['R','P','C'],pr:c.P,hop:H});
  T('Las propuestas viajan al mediador.',{on:['M'],pr:c.P,fl:['R>M','P>M','C>M'],hop:H});
  T('El mediador aplica sus reglas. '+c.why,{on:['M'],win:[c.w],pr:c.P,hop:H});
  T('Se ejecuta: '+c.act+'. Las tres capas decidieron en paralelo, así que no hay esperas en cadena. El precio es diseñar bien el mediador.',{on:['A'],win:[c.w,'M'],fl:['M>A'],pr:c.P,hop:H});
 }else if(mode=='v1'){
  T(sit+'Los sensores solo están conectados con la capa reactiva.',{on:['S'],fl:['S>R'],hop:0});
  T('La capa reactiva procesa la percepción y la pasa hacia arriba. En una sola pasada no puede actuar por su cuenta.',{on:['R'],hop:1});
  T('La capa de planificación recibe el resultado y lo procesa.',{on:['P'],fl:['R>P'],hop:2});
  T('La capa cooperativa recibe todo y produce la acción final.',{on:['C'],fl:['P>C'],hop:3});
  T('Se ejecuta: '+c.act+'. La información atravesó las tres capas'+(c.n==1?': frenar tarda lo que tardan todas, y esa es la desventaja de esta variante.':', y aquí el recorrido completo sí era necesario.'),{on:['A'],win:['C'],fl:['C>A'],hop:3});
 }else{
  T(sit+'La percepción entra por la capa reactiva.',{on:['S'],fl:['S>R'],hop:0});
  if(c.n==1){T('La capa reactiva sabe resolverlo ella sola: frenar. No necesita a las capas superiores.',{on:['R'],hop:1});
   T('Se ejecuta: FRENAR casi al instante. Solo ha intervenido una capa.',{on:['A'],win:['R'],fl:['R>A'],hop:1});}
  else{T('La capa reactiva no puede resolverlo sola ('+c.w1+'). Pide ayuda a la de arriba.',{on:['R'],hop:1});
   T('La situación sube a la capa de planificación.',{on:['P'],fl:['R>P'],hop:2});
   if(c.n==2){T('La capa de planificación calcula una ruta alternativa por el pasillo B.',{on:['P'],hop:2});
    T('La orden baja a la capa reactiva, que sabe cómo ejecutarla.',{on:['R'],fl:['P>R'],hop:3});
    T('Se ejecuta: '+c.act+'. La información ha recorrido 3 capas en serie, pero solo las necesarias.',{on:['A'],win:['R'],fl:['R>A'],hop:3});}
   else{T('La planificación tampoco puede sola: mover 40 cajas exige repartir el trabajo. Sube un nivel más.',{on:['P'],hop:2});
    T('La capa cooperativa negocia con otros robots (por ejemplo, con un cfp de Contract Net).',{on:['C'],fl:['P>C'],hop:3});
    T('El resultado baja y la planificación ajusta su plan.',{on:['P'],fl:['C>P'],hop:4});
    T('La orden baja a la capa reactiva.',{on:['R'],fl:['P>R'],hop:5});
    T('Se ejecuta: '+c.act+'. Ha hecho falta recorrer 5 capas en serie: es el coste de un problema que lo exigía.',{on:['A'],win:['R'],fl:['R>A'],hop:5});}}}
 return s;}
// pregunta del modo predecir: en qué paso y cuál es la respuesta
function quiz(){var c=SC[sc];
 if(mode=='h')return {at:3,ans:c.w,q:'¿Qué propuesta elige el mediador?',hint:'Pista: el mediador da prioridad a la seguridad; si nada es urgente, gana la propuesta que resuelve el problema.',why:c.why};
 if(mode=='v1')return {at:1,ans:'C',q:'¿Qué capa producirá la acción?',hint:'Pista: en una sola pasada la información no puede volver atrás. ¿Por qué capa sale?',why:'En una sola pasada la información sube hasta arriba y la acción sale por la última capa, la cooperativa.'};
 var up=['R','P','C'][c.n-1];
 return {at:1,ans:up,q:'¿Hasta qué capa tendrá que subir la percepción?',hint:'Pista: cada capa solo pide ayuda a la de arriba cuando no puede resolverlo sola. ¿Qué exige la situación: frenar, replanificar o coordinarse con otros?',
  why:['La capa reactiva sabe frenar sola: no hace falta subir.','Hace falta replanificar la ruta: sube hasta la planificación y no más.','Repartir la carga exige coordinarse con otros robots: sube hasta la cooperativa.'][c.n-1]};}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
// lienzo plano para el móvil: las mismas piezas, de frente y con su nombre dentro
var MQ=window.matchMedia?matchMedia('(max-width:540px)'):null,PL={W:340,H:246,y:{C:36,P:114,R:192},
 e:{h:{'S>R':[[78,136],[90,136],[90,214],[102,214]],'S>P':[[78,136],[102,136]],'S>C':[[78,136],[90,136],[90,58],[102,58]],'R>M':[[216,214],[229,214],[229,136],[243,136]],'P>M':[[216,136],[243,136]],'C>M':[[216,58],[229,58],[229,136],[243,136]],'M>A':[[291,158],[291,190]]},
  v1:{'S>R':[[78,214],[102,214]],'R>P':[[160,192],[160,160]],'P>C':[[160,114],[160,82]],'C>A':[[216,58],[243,58]]},
  v2:{'S>R':[[78,214],[102,214]],'R>A':[[216,214],[243,214]],'R>P':[[142,192],[142,160]],'P>R':[[178,158],[178,190]],'P>C':[[142,114],[142,82]],'C>P':[[178,80],[178,112]]}}};
function plano(){return !!(MQ&&MQ.matches);}
function caja(svg,k,st,ex){var L=LAY.indexOf(k)>=0,x=L?104:(k=='S'?2:245),w=L?112:(k=='S'?76:93),y=L?PL.y[k]:(k=='M'?114:(k=='S'?(mode=='h'?114:192):(mode=='v1'?36:192)));
 var g=el('g',{class:'cu '+st+(ex||'')});g.appendChild(el('rect',{class:'hvp',x:x,y:y,width:w,height:44,rx:3}));
 g.appendChild(tx('hvn',x+w/2,y+(L?19:27),NM[k][0]));if(L)g.appendChild(tx('hvs',x+w/2,y+36,NM[k][1]));svg.appendChild(g);return g;}
function pts(a){return a.map(function(p){return (+p[0]).toFixed(2)+','+(+p[1]).toFixed(2);}).join(' ');}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function defs(svg){var d=el('defs',{});['n','d','c','e'].forEach(function(q){var p=el('pattern',{id:'hv-h'+q,width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(-35)'});p.appendChild(el('rect',{class:'hb',width:6,height:6}));p.appendChild(el('rect',{class:'hs '+q,width:2,height:6}));d.appendChild(p);});
 var rg=el('radialGradient',{id:'hv-gmr'});[['0',1],['.7',.35],['1',0]].forEach(function(t){var s=el('stop',{offset:t[0]});s.setAttribute('style','stop-color:#fff;stop-opacity:'+t[1]);rg.appendChild(s);});d.appendChild(rg);
 var m=el('mask',{id:'hv-gm'});m.appendChild(el('rect',{x:0,y:0,width:590,height:506,fill:'url(#hv-gmr)'}));d.appendChild(m);svg.appendChild(d);
 var gr=el('g',{class:'gr',mask:'url(#hv-gm)'});var GD=506/Math.tan(Math.PI/6);for(var x=-800;x<=1440;x+=36.95){gr.appendChild(el('line',{x1:x,y1:0,x2:x+GD,y2:506}));gr.appendChild(el('line',{x1:x,y1:0,x2:x-GD,y2:506}));}svg.appendChild(gr);}
function shape(svg,nm,st,ex){var g=el('g',{class:'cu '+st+(ex||'')});GEO.sh[nm].forEach(function(e){var n=el(e[0],e[1]);n.setAttribute('class',e[2]);if(e[2].split(' ')[0]=='rf')n.setAttribute('fill','url(#hv-h'+st+')');g.appendChild(n);});svg.appendChild(g);return g;}
function plen(p){var L=0;for(var j=1;j<p.length;j++)L+=Math.hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1]);return L;}
function head(a,b,AL,AW){var dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ax=dx/L,ay=dy/L;return {pts:[[b[0],b[1]],[b[0]-ax*AL-ay*AW,b[1]-ay*AL+ax*AW],[b[0]-ax*AL+ay*AW,b[1]-ay*AL-ax*AW]],bx:b[0]-ax*AL*.7,by:b[1]-ay*AL*.7};}
function trail(svg,p){var hd=head(p[p.length-2],p[p.length-1],9*SK,4.8*SK),q=p.slice(0,-1).concat([[hd.bx,hd.by]]),d='M'+q.map(function(v){return v[0].toFixed(2)+' '+v[1].toFixed(2);}).join(' L');
 var cs=el('path',{class:'bcase',d:d});cs.style.strokeWidth=(2.4*SK+3).toFixed(2);svg.appendChild(cs);
 var tr=el('path',{class:'trail',d:d});tr.style.strokeWidth=(2.4*SK).toFixed(2);svg.appendChild(tr);svg.appendChild(el('polygon',{class:'trh',points:pts(hd.pts)}));}
// flecha elástica a lo largo de una polilínea recta
function band(svg,p,anim){var L=plen(p),cs=el('path',{class:'bcase'}),bd=el('path',{class:'band'}),ar=el('polygon',{class:'arw'});svg.appendChild(cs);svg.appendChild(bd);svg.appendChild(ar);
 function fr(s){var d=s*L,q=[p[0]],acc=0,j=1,a=p[0],b=p[1];
  for(;j<p.length;j++){a=p[j-1];b=p[j];var sl=Math.hypot(b[0]-a[0],b[1]-a[1]);if(acc+sl>=d||j==p.length-1)break;acc+=sl;q.push(b);}
  var sl2=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=(d-acc)/sl2,tip=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  var hd=head(a,tip,12*SK,6.5*SK);q.push([hd.bx,hd.by]);
  var dd='M'+q.map(function(v){return v[0].toFixed(2)+' '+v[1].toFixed(2);}).join(' L'),w=SK*Math.max(1.8,3.4-14*Math.max(0,s-1));
  bd.setAttribute('d',dd);cs.setAttribute('d',dd);bd.style.strokeWidth=w.toFixed(2);cs.style.strokeWidth=(w+3).toFixed(2);ar.setAttribute('points',pts(hd.pts));}
 if(!anim||RM){fr(1);return;}
 var t0=null,DUR=timer?1500:1600;fr(0.02);
 var f=function(ts){if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/DUR),s=t>=1?1:1-Math.exp(-7*t)*(Math.cos(9*t)+7/9*Math.sin(9*t));fr(s);if(t<1&&bd.isConnected)raf.push(requestAnimationFrame(f));};
 raf.push(requestAnimationFrame(f));}
function stOf(k,S,fin){var on=S.on||[],wn=S.win||[],seen={};for(var j=0;j<i;j++)(st[j].on||[]).forEach(function(x){seen[x]=1;});
 if(fin)return (wn.indexOf(k)>=0||k=='A')?'e':(seen[k]?'d':'n');
 if(wn.indexOf(k)>=0)return 'e';if(on.indexOf(k)>=0)return 'c';return seen[k]?'d':'n';}
function draw(){raf.forEach(cancelAnimationFrame);raf=[];
 var S=st[i],svg=$('hv-svg'),fin=!waiting&&i==st.length-1,enter=fin&&endKey!==mode+sc;endKey=fin?mode+sc:'';
 fl=plano(),E=fl?PL.e[mode]:GEO.e;svg.textContent='';svg.setAttribute('viewBox',fl?'0 0 '+PL.W+' '+PL.H:'0 0 590 506');if(!fl)defs(svg);var sw=svg.getBoundingClientRect().width||640;SK=fl?.95:Math.max(1,Math.min(1.8,0.9*590/sw));
 var ks=KEYS[mode],cur=waiting?[]:(S.fl||[]),done={};
 for(var j=0;j<(waiting?i+1:i);j++)(st[j].fl||[]).forEach(function(x){done[x]=1;});
 if(!waiting)cur.forEach(function(x){delete done[x];});
 ks.forEach(function(x){if(!done[x]&&cur.indexOf(x)<0)svg.appendChild(el('path',{class:'wire',d:'M'+E[x].map(function(v){return v[0]+' '+v[1];}).join(' L')}));});
 var order=['S','R','P','C'].concat(mode=='h'?['M']:[]).concat(['A']),Q=quiz();
 order.forEach(function(k,j){var s=stOf(k,S,fin),ex=(enter&&!RM)?' rise':'';
  if(waiting&&LAY.indexOf(k)>=0){ex+=' cand';if(wrong.indexOf(k)>=0)ex+=' no';if(tries>=2&&k==Q.ans)ex+=' hint';}
  var g=(fl?caja:shape)(svg,k,s,ex);if(ex.indexOf('rise')>=0)g.style.animationDelay=(j*0.07)+'s';
  if(LAY.indexOf(k)>=0){var li=LAY.indexOf(k);if(!fl){var o=GEO.txt[li],m='matrix(0.866,0.5,0,1,'+o[0]+','+o[1]+')';
   var t1=el('text',{class:'slt tae',transform:m,x:0,y:7});t1.textContent=NM[k][0];g.appendChild(t1);}
   g.setAttribute('role','button');g.setAttribute('tabindex',waiting?'0':'-1');g.setAttribute('aria-label','Capa '+(li+1)+': '+NM[k][0].toLowerCase());
   g.addEventListener('click',function(){pick(k);});g.addEventListener('keydown',function(ev){if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();pick(k);}});}});
 Object.keys(done).forEach(function(x){if(ks.indexOf(x)>=0&&!fin)trail(svg,E[x]);});
 var key=mode+sc+'|'+i;
 if(fin){Object.keys(done).concat(cur).forEach(function(x){band(svg,E[x],false);});}
 else cur.forEach(function(x){band(svg,E[x],key!==bandKey);});
 if(!waiting)bandKey=key;
 if(!fl)['S','M','A'].forEach(function(k){if(k=='M'&&mode!='h')return;var l=GEO.lab[k];svg.appendChild(tx('cpn',l[0],l[1],NM[k][0]));svg.appendChild(tx('cpa',l[0],l[1]+21,NM[k][1]));});
 if(fin&&fl)svg.appendChild(tx('hvf',170,18,'EJECUTADA · '+(typeof S.hop=='number'?S.hop+(S.hop==1?' CAPA EN SERIE':' CAPAS EN SERIE'):'CAPAS EN PARALELO')));
 if(fin&&!fl){var c=SC[sc],bn=el('g',{class:'endb','aria-hidden':'true'});bn.appendChild(tx('t1',590-16,40,'ACCIÓN EJECUTADA'));
  bn.appendChild(tx('t2',590-16,61,typeof S.hop=='number'?S.hop+(S.hop==1?' capa en serie':' capas en serie'):'capas en paralelo'));svg.appendChild(bn);}
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 ui(S,fin,Q);}
function ui(S,fin,Q){var nr=$('hv-narr');nr.textContent='';
 if(waiting){ap(nr,'span','nk','PASO '+(i+1)+' / '+st.length+' · PREDICE');if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);ap(nr,'span','qq',Q.q);
  nr.appendChild(document.createTextNode('Pulsa la capa o escribe su número (1–3).'));if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';}
 else{ap(nr,'span','nk','PASO '+(i+1)+' / '+st.length+(fin?' · FINAL':''));if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);if(fin)ap(nr,'span','qq','Acción: '+SC[sc].act.toLowerCase());nr.appendChild(document.createTextNode(S.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · CAMBIA DE MODO O DE SITUACIÓN':(asked?'PULSA ▶ PARA SEGUIR':'PULSA ▶ HASTA LA PREGUNTA'));}
 var ls=$('hv-lst');ls.textContent='';
 LAY.slice().reverse().forEach(function(k){var s=stOf(k,S,fin),c=ap(ls,'div','lvc '+s),li=LAY.indexOf(k);ap(c,'b','',(li+1)+' · '+NM[k][0]);ap(c,'span','ad','capa '+(li+1)+' · '+NM[k][1]);
  var w=(S.win||[]).indexOf(k)>=0,o=(S.on||[]).indexOf(k)>=0;
  ap(c,'span','fr',S.pr&&S.pr[k]!==undefined?(S.pr[k]=='—'?'no propone nada':(w?'✓ decide: ':'propone: ')+S.pr[k]):(w?'✓ decide':(o?'interviene ahora':(s=='d'?'ya intervino':'—'))));});
 var hp=ap(ls,'div','lvc hop');ap(hp,'b','','RECORRIDO');ap(hp,'span','ad',mode=='h'?'horizontal':'vertical');ap(hp,'span','fr',typeof S.hop=='number'?S.hop+(S.hop==1?' capa en serie':' capas en serie'):'capas '+S.hop);
 $('hv-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('hv-sb');sb.max=st.length-1;sb.value=i;sb.style.setProperty('--pct',(i/(st.length-1)*100)+'%');
 var ct=$('hv-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(i+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+st.length));
 $('hv-bk').disabled=i==0&&!waiting;$('hv-fw').disabled=i==st.length-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('hv-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function go(n){waiting=false;i=Math.max(0,Math.min(st.length-1,n));draw();}
function next(){if(i>=st.length-1){stop();return;}
 if(pred&&!asked&&i+1==quiz().at){if(!waiting){waiting=true;tries=0;wrong=[];fb=null;stop();draw();}else{stop();nudge();}return;}
 fb=null;i++;draw();}
function pick(k){if(!waiting)return;var Q=quiz();
 if(k==Q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:Q.why+' '};waiting=false;asked=true;tries=0;wrong=[];i++;draw();return;}
 tries++;if(wrong.indexOf(k)<0)wrong.push(k);var li=LAY.indexOf(Q.ans);
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Es la capa '+(li+1)+' ('+NM[Q.ans][0].toLowerCase()+'). '+Q.why+' Púlsala para seguir.':Q.hint};draw();nudge();}
function reset(){stop();st=gen();fb=null;asked=false;waiting=false;bandKey='';go(0);}
$('hv-fw').onclick=function(){stop();next();};
$('hv-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;draw();return;}fb=null;go(i-1);};
$('hv-rs').onclick=reset;
$('hv-sb').oninput=function(){stop();fb=null;go(+this.value);};
$('hv-pl').onclick=function(){var p=this;if(timer){stop();return;}if(i>=st.length-1)go(0);p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');
 timer=setInterval(function(){if(i<st.length-1&&!waiting)next();else stop();},2400);};
$('hv-sc').onchange=function(){sc=+this.value;reset();};
$('hv-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));if(pred)score=[0,0];reset();if(pred)next();};
document.querySelectorAll('#hv .hv-m').forEach(function(b){b.onclick=function(){mode=b.dataset.m;document.querySelectorAll('#hv .hv-m').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});reset();if(pred)next();};});
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-3]$/.test(ev.key)){ev.preventDefault();pick(LAY[+ev.key-1]);return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('hv-bk').click();}});
reset();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',draw);
window.__hv={go:go,next:next,pick:pick,steps:function(){return st;},quiz:quiz,state:function(){return {i:i,waiting:waiting,mode:mode,sc:sc};},
 set:function(m,s){mode=m;sc=s;$('hv-sc').value=s;document.querySelectorAll('#hv .hv-m').forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.m===m));});reset();}};
}catch(e){var n=document.getElementById('hv-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
