(function(){try{
var root=document.getElementById('dk');if(!root)return;
var NS='http://www.w3.org/2000/svg',$=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var LV=[{n:'OBJETIVO',a:'datos objetivo · tras la selección'},{n:'LIMPIOS',a:'datos preprocesados · tras limpiar'},{n:'TRANSFORMADOS',a:'datos transformados · tras dar forma'},{n:'PATRONES',a:'patrones · tras la minería'},{n:'CONOCIMIENTO',a:'conocimiento · tras interpretar y evaluar'}];
var ART=['el conjunto de datos objetivo','datos preprocesados','datos transformados','un patrón','conocimiento'],WHY=['la selección decide qué registros y qué variables entran','el preprocesado corrige duplicados, errores y vacíos','la transformación crea o cambia variables para expresar mejor el problema','es la regularidad que encuentra el algoritmo, todavía como cifra','el patrón se ha validado, se entiende y se usa para actuar'];
var HINT=['Pista: ¿describe qué datos entran en el análisis, sin cambiarlos?','Pista: ¿corrige algo que estaba mal en los datos?','Pista: ¿crea una variable nueva a partir de las que había?','Pista: ¿es una regularidad con cifras que todavía nadie ha comprobado ni usado?','Pista: ¿alguien ha comprobado el resultado y ha decidido algo con él?'];
var SC=[['Los 1.200 envíos de 2025, solo con lo que se sabe al despachar','Sin las 30 filas repetidas, con los pesos imposibles corregidos y los vacíos rellenos','Con una columna nueva, «pesada», que indica si el envío supera los 30 kg','Zona B y más de 30 kg: 60 % de retrasos, frente al 24 % general','La regla se confirma con envíos nuevos y se cambia el turno de carga de la zona B'],
['Los tiques de las tiendas de la ciudad durante el último año','Sin los tiques anulados ni las devoluciones registradas como ventas','Cada tique convertido en la lista de productos que contiene','Quien compra pasta compra también tomate triturado con mucha frecuencia','Un piloto confirma que colocarlos juntos sube las ventas y se aplica en todas las tiendas'],
['Las visitas a urgencias de los dos últimos años, sin datos identificativos','Sin visitas duplicadas y con las horas de llegada mal escritas corregidas','Con el día de la semana y la franja horaria calculados a partir de la hora','Los lunes de 9 a 12 llegan muchos más pacientes que en cualquier otra franja','Los responsables lo validan y refuerzan el turno de los lunes por la mañana']];
var C30=Math.cos(Math.PI/6),N=5,AX=66,DP=36,RZ=30,GV=16,SK=1,MQ=window.matchMedia?matchMedia('(max-width:780px)'):null,OX=400,OY=300,VB=[0,0,640,416];
var L=[{s:'selección'},{s:'preprocesado'},{s:'transformación'},{s:'minería de datos'},{s:'interpretación'}];
var YS=[];for(var k=0;k<=N;k++)YS.push(DP*N/2-k*DP);
function HZ(k){return RZ*(k+1);}
function P(X,Y,Z){return [OX+(X-Y)*C30,OY+(X+Y)*.5-Z];}
function layout(){var mob=!!(MQ&&MQ.matches);AX=mob?50:66;return mob;}
// lienzo fijo para todos los pasos: se mide una vez por modo (escritorio o móvil) con el caso más ancho
// (las cinco insignias «AQUÍ», la línea de vuelta y el rótulo final) y no cambia al avanzar
var VBK='';
function banner(bn,mob){var R=VB[0]+(mob?8:16),B=VB[1]+VB[3]-(mob?8:16);if(mob){bn.appendChild(tx('t1',R,B-27,'RECORRIDO'));bn.appendChild(tx('t1',R,B,'COMPLETO'));}else{bn.appendChild(tx('t1',R,B-36,'RECORRIDO COMPLETO'));bn.appendChild(tx('t2',R,B-17,'la línea a trazos: se puede'));bn.appendChild(tx('t2',R,B,'volver a cualquier peldaño'));}}
function box(b,m){return [Math.floor(b.x-m),Math.floor(b.y-m),Math.ceil(b.width+2*m),Math.ceil(b.height+2*m)];}
function measure(svg0,mob){var key=mob?'m':'d';if(VBK===key)return;var g=el('g',{class:'cont'}),m=mob?8:16;svg0.appendChild(g);
 for(var k=N-1;k>=0;k--)step(g,'cu n',k,mob);side(g,'n');
 for(var k=0;k<N;k++){var t=label(g,k,mob),bb=t.getBBox(),gb=el('g',{class:'bdg c'}),tt=tx('',0,0,'AQUÍ');gb.appendChild(tt);g.appendChild(gb);var b2=tt.getBBox(),wd=Math.max(24,b2.width+14),hh=Math.max(21,b2.height+6);tt.setAttribute('x',bb.x-8-wd/2);tt.setAttribute('y',bb.y+bb.height/2);gb.appendChild(el('rect',{x:bb.x-8-wd,y:bb.y+bb.height/2-hh/2,width:wd,height:hh}));}
 back(g);VB=box(g.getBBox(),m);var bn=el('g',{class:'endb'});banner(bn,mob);g.appendChild(bn);VB=box(g.getBBox(),m);svg0.removeChild(g);VBK=key;}
function applyVB(svg){svg.setAttribute('viewBox',VB.join(' '));var mr=svg.querySelector('#dk-gm rect');if(mr){mr.setAttribute('x',VB[0]);mr.setAttribute('y',VB[1]);mr.setAttribute('width',VB[2]);mr.setAttribute('height',VB[3]);}}
function back(par){var a=AX+GV,q0=P(a,YS[N],HZ(N-1)),q1=P(a,YS[N],0),q2=P(a,YS[0]-6,0),dx=q2[0]-q1[0],dy=q2[1]-q1[1],Ln=Math.hypot(dx,dy),ax=dx/Ln,ay=dy/Ln,AL=11*SK,AW=6*SK;
 var d='M'+q0[0].toFixed(1)+' '+q0[1].toFixed(1)+' L'+q1[0].toFixed(1)+' '+q1[1].toFixed(1)+' L'+(q2[0]-ax*AL*.7).toFixed(1)+' '+(q2[1]-ay*AL*.7).toFixed(1);
 var g=el('g',{class:'bk','aria-hidden':'true'}),cs=el('path',{class:'bcase',d:d}),bd=el('path',{class:'band bkd',d:d});cs.style.strokeWidth=(2.4*SK+3).toFixed(2);bd.style.strokeWidth=(2.4*SK).toFixed(2);
 g.appendChild(cs);g.appendChild(bd);g.appendChild(el('polygon',{class:'arw',points:pts([q2,[q2[0]-ax*AL-ay*AW,q2[1]-ay*AL+ax*AW],[q2[0]-ax*AL+ay*AW,q2[1]-ay*AL-ax*AW]])}));par.appendChild(g);}
var sc=0,st=[],i=0,timer=null,cls=false,ord=[],qi=0,tries=0,fb=null,wrong=[],placed=[],score=[0,0],bandKey='',bandRaf=null,popK=-1,endKey='';
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function pts(a){return a.map(function(p){return (+p[0]).toFixed(1)+','+(+p[1]).toFixed(1);}).join(' ');}
function poly(par,cl,a){par.appendChild(el('polygon',{class:cl,points:pts(a)}));}
function gen(){var x=SC[sc];return [
 {lv:0,t:'De una fuente enorme, la selección se queda con lo que sirve al objetivo: «'+x[0]+'».'},
 {lv:1,fr:0,t:'El preprocesado resuelve los problemas de calidad: «'+x[1]+'».'},
 {lv:2,fr:1,t:'La transformación da forma al problema: «'+x[2]+'».'},
 {lv:3,fr:2,t:'La minería de datos busca regularidades y encuentra un patrón: «'+x[3]+'».'},
 {lv:4,fr:3,t:'La interpretación y la evaluación lo convierten en conocimiento: «'+x[4]+'».'},
 {lv:5,all:1,t:'Cinco etapas, cinco peldaños: se sube de miles de registros a una decisión. No es una subida de una sola vez: si un peldaño no convence, se vuelve a cualquiera de los anteriores.'}];}
function defs(svg){var d=el('defs',{});['n','d','c','e'].forEach(function(k){var p=el('pattern',{id:'dk-h'+k,width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(-35)'});p.appendChild(el('rect',{class:'hb',width:6,height:6}));p.appendChild(el('rect',{class:'hs '+k,width:2,height:6}));d.appendChild(p);});
 var rg=el('radialGradient',{id:'dk-gmr'});[['0',1],['.7',.35],['1',0]].forEach(function(t){var s=el('stop',{offset:t[0]});s.setAttribute('style','stop-color:#fff;stop-opacity:'+t[1]);rg.appendChild(s);});d.appendChild(rg);
 var m=el('mask',{id:'dk-gm'});m.appendChild(el('rect',{x:0,y:0,width:640,height:440,fill:'url(#dk-gmr)'}));d.appendChild(m);svg.appendChild(d);
 var gr=el('g',{class:'gr',mask:'url(#dk-gm)'});var GD=440/Math.tan(Math.PI/6);for(var x=-760;x<=1400;x+=36.95){gr.appendChild(el('line',{x1:x,y1:0,x2:x+GD,y2:440}));gr.appendChild(el('line',{x1:x,y1:0,x2:x-GD,y2:440}));}svg.appendChild(gr);}
function step(par,cl,k,mob){var g=el('g',{class:cl}),a=AX,y0=YS[k],y1=YS[k+1],z=HZ(k),zl=k?HZ(k-1):0;
 poly(g,'lf',[P(-a,y0,zl),P(a,y0,zl),P(a,y0,z),P(-a,y0,z)]);
 poly(g,'tp',[P(-a,y1,z),P(a,y1,z),P(a,y0,z),P(-a,y0,z)]);
 par.appendChild(g);return g;}
function side(par,hat){var a=AX,D=[P(a,YS[0],0)];for(var k=0;k<N;k++){D.push(P(a,YS[k],HZ(k)));D.push(P(a,YS[k+1],HZ(k)));}D.push(P(a,YS[N],0));
 var g=el('g',{class:'cu sd '+hat,'aria-hidden':'true'}),rf=el('polygon',{class:'rf',points:pts(D)});rf.setAttribute('fill','url(#dk-h'+hat+')');g.appendChild(rf);par.appendChild(g);}
function label(par,k,mob){var a=AX,z=HZ(k),zl=k?HZ(k-1):0,p=P(-a,YS[k],(z+zl)/2),x=p[0]-14,g=el('g',{class:'stl','aria-hidden':'true'});
 if(mob){var t=tx('s1',x,p[1]+6,(k+1)+' · '+LV[k].n);g.appendChild(t);}
 else{var t=tx('s1',x,p[1]-2,(k+1)+' · '+LV[k].n);g.appendChild(t);g.appendChild(tx('s2',x,p[1]+16,L[k].s));}
 par.appendChild(g);return t;}
function state(k,S){if(cls)return placed.indexOf(k)>=0?'d':'n';if(S.all)return 'e';return k<S.lv?'d':(k==S.lv?'c':'n');}
function band(svg,from,to,fixed){var a=AX,yy=(YS[to]+YS[to+1])/2,p0=P(a,yy,HZ(from)-RZ*0.5),p1=P(a,yy,HZ(to)-5),dx=p1[0]-p0[0],dy=p1[1]-p0[1];
 var cs=el('path',{class:'bcase'}),bd=el('path',{class:'band'}),ar=el('polygon',{class:'arw'});svg.appendChild(cs);svg.appendChild(bd);svg.appendChild(ar);
 function fr(s){var tx_=p0[0]+dx*s,ty_=p0[1]+dy*s,Ln=Math.hypot(dx,dy)||1,ax=dx/Ln,ay=dy/Ln,AL=11*SK,AW=6*SK;
  bd.setAttribute('d','M'+p0[0].toFixed(1)+' '+p0[1].toFixed(1)+' L'+(tx_-ax*AL*.7).toFixed(1)+' '+(ty_-ay*AL*.7).toFixed(1));
  var w_=SK*Math.max(1.8,3.4-14*Math.max(0,s-1));bd.style.strokeWidth=w_.toFixed(2);cs.setAttribute('d',bd.getAttribute('d'));cs.style.strokeWidth=(w_+3).toFixed(2);
  ar.setAttribute('points',pts([[tx_,ty_],[tx_-ax*AL-ay*AW,ty_-ay*AL+ax*AW],[tx_-ax*AL+ay*AW,ty_-ay*AL-ax*AW]]));}
 var key=sc+'|'+i;
 if(fixed||RM||key===bandKey){fr(1);return;}
 bandKey=key;var t0=null,DUR=timer?1500:1600;fr(0.02);
 var f=function(ts){if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/DUR),s=t>=1?1:1-Math.exp(-7*t)*(Math.cos(9*t)+7/9*Math.sin(9*t));fr(s);bandRaf=(t<1&&bd.isConnected)?requestAnimationFrame(f):null;};
 bandRaf=requestAnimationFrame(f);}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ap(par,tag,cls_,t){var e=document.createElement(tag);if(cls_)e.className=cls_;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function render(){
 if(bandRaf){cancelAnimationFrame(bandRaf);bandRaf=null;}
 var S=st[i],svg=$('dk-svg'),asking=cls&&qi<5;svg.textContent='';var mob=layout();defs(svg);var svg0=svg;measure(svg0,mob);applyVB(svg0);svg=el('g',{class:'cont'});svg0.appendChild(svg);var sw_=svg.getBoundingClientRect().width||640;SK=Math.max(1,Math.min(1.8,0.9*VB[2]/sw_));
 var isEnd=!cls&&!!S.all,enter=isEnd&&endKey!==sc+'|'+i;endKey=isEnd?sc+'|'+i:'';
 root.classList.toggle('pred',cls);root.classList.toggle('ask',asking);root.classList.toggle('end',isEnd);
 var BD=[],TL=[];
 for(var k=4;k>=0;k--){(function(k){var s=state(k,S),cl='cu '+s;
  if(asking){if(placed.indexOf(k)<0)cl+=' cand';if(wrong.indexOf(k)>=0)cl+=' no';if(tries>=2&&k==ord[qi])cl+=' hint';}
  if(k===popK)cl+=' pop';if(enter&&!RM)cl+=' rise';
  var g=step(svg,cl,k,mob);if(cl.indexOf(' rise')>=0)g.style.animationDelay=(k*0.09)+'s';
  g.setAttribute('role','button');g.setAttribute('tabindex',cls?'0':'-1');g.setAttribute('aria-label','Peldaño '+(k+1)+': '+LV[k].n.toLowerCase());
  g.addEventListener('click',function(){pick(k);});
  g.addEventListener('keydown',function(ev){if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();pick(k);}});
  var lab=null,bc='bdg';
  if(asking&&wrong.indexOf(k)>=0){lab='✕';bc='bdg no';}
  else if(s=='c'){lab='AQUÍ';bc='bdg c';}else if(s=='e'){lab='✓';bc='bdg c';}else if(s=='d'){lab='✓';}
  TL[k]=[lab,bc];
 })(k);}
 side(svg,cls?'n':(S.all?'e':'n'));
 for(var k=0;k<4;k++){if(!cls&&S.fr===k)band(svg,k,k+1);else if(isEnd)band(svg,k,k+1,true);}
 for(var k=0;k<5;k++){var t1=label(svg,k,mob);if(TL[k][0]){var bb=t1.getBBox();BD.push([bb.x-8,bb.y+bb.height/2,TL[k][0],TL[k][1]]);}}
 if(isEnd)back(svg);
 BD.forEach(function(d){var gb=el('g',{class:d[3],'aria-hidden':'true'}),t=tx('',0,0,d[2]);gb.appendChild(t);svg.appendChild(gb);var bb=t.getBBox(),wd=Math.max(24,bb.width+14),hh=Math.max(21,bb.height+6);t.setAttribute('x',d[0]-wd/2);t.setAttribute('y',d[1]+hh*0.21);gb.insertBefore(el('rect',{x:d[0]-wd,y:d[1]-hh/2,width:wd,height:hh,rx:3}),t);});
 if(isEnd){var bn=el('g',{class:'endb','aria-hidden':'true'});banner(bn,mob);svg.appendChild(bn);}
 popK=-1;
 // narración
 var nr=$('dk-narr');nr.textContent='';
 if(cls){
  if(qi<5){var k0=ord[qi];ap(nr,'span','nk','CLASIFICAR · FRASE '+(qi+1)+' DE 5');
   if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
   ap(nr,'span','qq','«'+SC[sc][k0]+'»');nr.appendChild(document.createTextNode('¿Qué etapa la produce? Pulsa su peldaño o escribe su número (1–5).'));
   if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';}
  else{ap(nr,'span','nk','CLASIFICAR · RESULTADO');if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
   nr.appendChild(document.createTextNode('Has clasificado las cinco frases: '+score[0]+' de 5 a la primera.'));ap(nr,'span','ph','⏮ REPITE CON OTRO ORDEN · «CLASIFICAR» VUELVE AL RECORRIDO');}
  $('dk-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 }else{ap(nr,'span','nk','PASO '+(i+1)+' / '+st.length+' · '+(S.all?'FINAL · RECORRIDO COMPLETO':'PELDAÑO '+(S.lv+1)+' · '+LV[S.lv].n));if(S.all)ap(nr,'span','qq','De los datos al conocimiento');nr.appendChild(document.createTextNode(S.t));if(S.all)ap(nr,'span','ph','⏮ VUELVE A EMPEZAR · «CLASIFICAR» PONE A PRUEBA LO APRENDIDO');}
 // tarjetas
 var ls=$('dk-lst'),lsx=ls.scrollLeft;ls.textContent='';
 for(var k=0;k<5;k++){var s2=state(k,S),c=ap(ls,'div','lvc '+s2);ap(c,'b','',(k+1)+' · '+LV[k].n);ap(c,'span','ad',LV[k].a);
  var shown=cls?placed.indexOf(k)>=0:(S.all||k<=S.lv);ap(c,'span','fr',shown?'«'+SC[sc][k]+'»':'—');}
 // fila de tarjetas: conserva el desplazamiento y trae a la vista la tarjeta actual
 ls.scrollLeft=lsx;var cur=ls.querySelector('.lvc.c');if(cur){var l0=cur.offsetLeft-ls.offsetLeft,r0=l0+cur.offsetWidth;if(l0<ls.scrollLeft||r0>ls.scrollLeft+ls.clientWidth)ls.scrollTo({left:Math.max(0,l0-(ls.clientWidth-cur.offsetWidth)/2),behavior:RM?'auto':'smooth'});}
 lsArw();
 // barra
 var sb=$('dk-sb');sb.max=st.length-1;sb.value=i;sb.style.setProperty('--pct',(i/(st.length-1)*100)+'%');
 var ct=$('dk-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(i+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+st.length));
 $('dk-bk').disabled=cls||i==0;$('dk-fw').disabled=cls||i==st.length-1;$('dk-pl').disabled=cls;sb.disabled=cls;
}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('dk-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function go(n){i=Math.max(0,Math.min(st.length-1,n));render();}
function next(){if(i>=st.length-1){stop();return;}go(i+1);}
function shuffle(){var a;do{a=[0,1,2,3,4];for(var k=4;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t;}}while(a.join('')=='01234');return a;}
function startCls(){ord=shuffle();qi=0;tries=0;wrong=[];placed=[];fb=null;score=[0,0];}
function pick(k){if(!cls||qi>=5)return;var ans=ord[qi];
 if(k==ans){score[1]++;if(!tries)score[0]++;placed.push(k);popK=k;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:'«'+SC[sc][k]+'» es '+ART[k]+', porque '+WHY[k]+'.'};tries=0;wrong=[];qi++;render();}
 else{tries++;if(wrong.indexOf(k)<0)wrong.push(k);fb={ok:false,lab:'✕ NO',t:tries>=2?'Es '+ART[ans]+', porque '+WHY[ans]+'. Pulsa ese peldaño para seguir.':HINT[ans]};render();nudge();}}
$('dk-fw').onclick=function(){stop();next();};$('dk-bk').onclick=function(){stop();go(i-1);};
$('dk-rs').onclick=function(){stop();if(cls)startCls();go(0);};
$('dk-sb').oninput=function(){stop();go(+this.value);};
$('dk-pl').onclick=function(){var p=this;if(timer){stop();return;}if(i>=st.length-1)go(0);p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');timer=setInterval(next,2600);};
$('dk-sc').onchange=function(){sc=+this.value;stop();st=gen();if(cls)startCls();go(0);};
$('dk-pr').onclick=function(){cls=!cls;this.setAttribute('aria-pressed',String(cls));stop();if(cls)startCls();else fb=null;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(cls&&/^[1-5]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(cls)return;if(ev.key=='ArrowRight'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'){ev.preventDefault();stop();go(i-1);}});
function lsArw(){var ls=$('dk-lst'),mx=ls.scrollWidth-ls.clientWidth;$('dk-lp').classList.toggle('on',ls.scrollLeft>2);$('dk-ln').classList.toggle('on',ls.scrollLeft<mx-2);}
function lsGo(d){var ls=$('dk-lst'),c=ls.querySelector('.lvc'),w=c?c.offsetWidth+10:ls.clientWidth;ls.scrollBy({left:d*Math.max(w,Math.floor(ls.clientWidth/w)*w),behavior:RM?'auto':'smooth'});}
$('dk-lp').onclick=function(){lsGo(-1);};$('dk-ln').onclick=function(){lsGo(1);};
$('dk-lst').addEventListener('scroll',lsArw,{passive:true});window.addEventListener('resize',lsArw);
st=gen();stop();go(0);
var rz_;window.addEventListener('resize',function(){clearTimeout(rz_);rz_=setTimeout(render,150);});if(MQ&&MQ.addEventListener)MQ.addEventListener('change',function(){render();});
window.__dk={go:go,steps:function(){return st;},pick:pick,ord:function(){return ord;}};
}catch(e){var n=document.getElementById('dk-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
