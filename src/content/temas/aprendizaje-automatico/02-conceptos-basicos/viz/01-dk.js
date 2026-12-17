(function(){try{
var root=document.getElementById('dk');if(!root)return;
var NS='http://www.w3.org/2000/svg',$=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var LV=[{n:'SIN ETIQUETAS',a:'aprendizaje no supervisado'},{n:'ALGUNAS',a:'aprendizaje semisupervisado'},{n:'TODAS',a:'aprendizaje supervisado'}];
var ART=['aprendizaje no supervisado','aprendizaje semisupervisado','aprendizaje supervisado'],WHY=['ningún ejemplo trae la respuesta: se busca estructura en los datos','solo unos pocos ejemplos traen la respuesta y se aprovechan también los demás','cada ejemplo trae su respuesta correcta y se aprende a predecirla'];
var HINT=['Pista: ¿alguno de los ejemplos trae la respuesta? ¿Se quiere predecir algo concreto?','Pista: fíjate en cuántos ejemplos tienen la respuesta comparados con el total.','Pista: ¿todos los ejemplos traen la respuesta que se quiere aprender?'];
var SC=[['Agrupar los 1.200 envíos por parecido, sin mirar si llegaron tarde','Solo 80 envíos tienen anotada la causa del retraso; se aprovechan también los otros 1.120','Cada envío del histórico trae si llegó tarde y se aprende a predecirlo'],
['Agrupar los correos de una bandeja por temas, sin categorías previas','Los usuarios han marcado unos pocos cientos de un millón de correos','Miles de correos revisados uno a uno como deseados o no deseados'],
['Buscar las radiografías que no se parecen a ninguna otra del archivo','Un radiólogo ha informado 200 de las 50.000 radiografías del archivo','Cada radiografía del archivo trae su diagnóstico confirmado']];
var SK=1,MQ=window.matchMedia?matchMedia('(max-width:780px)'):null,MQV=window.matchMedia?matchMedia('(max-width:540px)'):null,G=null;
var L=['no supervisado','semisupervisado','supervisado'],LB=[[],[1,8],[0,1,2,3,4,5,6,7,8,9,10,11]];
// lienzo fijo por modo: horizontal o vertical (móvil); no cambia al avanzar ni en Clasificar
function lay(){var v=!!(MQV&&MQV.matches);
 if(!v){var W=520,m=14,gp=16,tw=(W-2*m-2*gp)/3;return {v:false,W:W,H:306,m:m,tw:tw,th:112,ty:84,cx:[0,1,2].map(function(k){return m+tw/2+k*(tw+gp);}),ax:228,R:15};}
 var ty=[44,162,280];return {v:true,W:360,H:528,m:16,x0:62,tw:234,th:100,ty:ty,cy:ty.map(function(y){return y+50;}),ax:34,R:15};}
var sc=0,st=[],i=0,timer=null,cls=false,ord=[],qi=0,tries=0,fb=null,wrong=[],placed=[],score=[0,0],bandKey='',bandRaf=null,popK=-1,endKey='';
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function pts(a){return a.map(function(p){return (+p[0]).toFixed(1)+','+(+p[1]).toFixed(1);}).join(' ');}
function poly(par,cl,a){par.appendChild(el('polygon',{class:cl,points:pts(a)}));}
function gen(){var x=SC[sc];return [
 {lv:0,t:'Sin ninguna etiqueta, el algoritmo solo puede buscar estructura: «'+x[0]+'». Es aprendizaje no supervisado.'},
 {lv:1,fr:0,t:'Con unas pocas etiquetas y muchos datos sin ellas: «'+x[1]+'». Es aprendizaje semisupervisado.'},
 {lv:2,fr:1,t:'Con la respuesta en cada ejemplo: «'+x[2]+'». Es aprendizaje supervisado.'},
 {lv:3,all:1,t:'Tres zonas de una misma línea, según cuántos ejemplos traen la respuesta. Cuanto más etiquetado, más directo es aprender a predecir, pero más caro es conseguir los datos. El refuerzo queda fuera: aprende de recompensas, no de etiquetas.'}];}
function sqs(g,x,y,k,cols,s,gp){var q=el('g',{class:'sqs'});for(var j=0;j<12;j++){var c=j%cols,r=Math.floor(j/cols);q.appendChild(el('rect',{class:LB[k].indexOf(j)>=0?'sq on':'sq',x:(x+c*(s+gp)).toFixed(1),y:(y+r*(s+gp)).toFixed(1),width:s,height:s,rx:1.5}));}g.appendChild(q);}
function zone(par,cl,k){var g=el('g',{class:cl}),x0,y0;
 if(!G.v){var cx=G.cx[k];x0=cx-G.tw/2;y0=G.ty;
  g.appendChild(el('line',{class:'tk',x1:cx,y1:y0+G.th,x2:cx,y2:G.ax-G.R}));
  poly(g,'tp',[[x0,y0],[x0+G.tw,y0],[x0+G.tw,y0+G.th],[x0,y0+G.th]]);
  g.appendChild(tx('spt mid',cx,y0+27,LV[k].n));g.appendChild(tx('sps mid',cx,y0+46,L[k]));
  sqs(g,cx-57,y0+60,k,6,14,6);
  g.appendChild(el('circle',{class:'tp',cx:cx,cy:G.ax,r:G.R}));g.appendChild(tx('spd mid',cx,G.ax+4.5,String(k+1)));}
 else{var cy=G.cy[k];x0=G.x0;y0=G.ty[k];
  g.appendChild(el('line',{class:'tk',x1:G.ax+G.R,y1:cy,x2:x0,y2:cy}));
  poly(g,'tp',[[x0,y0],[x0+G.tw,y0],[x0+G.tw,y0+G.th],[x0,y0+G.th]]);
  g.appendChild(tx('spt',x0+14,y0+29,LV[k].n));g.appendChild(tx('sps',x0+14,y0+52,L[k]));
  sqs(g,x0+14,y0+66,k,12,13,5);
  g.appendChild(el('circle',{class:'tp',cx:G.ax,cy:cy,r:G.R}));g.appendChild(tx('spd mid',G.ax,cy+5,String(k+1)));}
 par.appendChild(g);return g;}
function axis(par){var g=el('g',{class:'axl','aria-hidden':'true'}),R=G.R,c=G.v?G.cy:G.cx,a0=G.v?36:G.m,a1=G.v?G.cy[2]+66:G.W-G.m,Q=function(t){return G.v?[G.ax,t]:[t,G.ax];};
 [[a0,c[0]-R],[c[0]+R,c[1]-R],[c[1]+R,c[2]-R],[c[2]+R,a1-8]].forEach(function(s){var p=Q(s[0]),q=Q(s[1]);g.appendChild(el('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1]}));});
 var t=Q(a1),b=Q(a1-10);g.appendChild(el('polygon',{points:pts(G.v?[t,[t[0]-5,b[1]],[t[0]+5,b[1]]]:[t,[b[0],t[1]-5],[b[0],t[1]+5]])}));par.appendChild(g);}
function head(par){var g=el('g',{class:'sph','aria-hidden':'true'});g.appendChild(tx('',G.m,G.v?24:22,'¿CUÁNTOS EJEMPLOS LLEVAN ETIQUETA?'));par.appendChild(g);}
function key(par){var g=el('g',{class:'spk','aria-hidden':'true'}),v=G.v,y=v?422:270,s=v?15:13;
 [['on','con etiqueta'],['','sin etiqueta']].forEach(function(it,j){var xx=G.m+j*(v?146:126),q=el('g',{});q.appendChild(el('rect',{class:'sk '+it[0],x:xx,y:y-s/2,width:s,height:s,rx:1.5}));g.appendChild(q);g.appendChild(tx('',xx+s+8,y+(v?5:4.5),it[1]));});
 var bx=v?[16,440,328,56]:[262,248,244,50];g.appendChild(el('path',{class:'rfz',d:'M'+bx[0]+' '+bx[1]+'h'+bx[2]+'v'+bx[3]+'h'+(-bx[2])+'z'}));
 g.appendChild(tx('r1',bx[0]+14,bx[1]+(v?23:20),'Refuerzo: fuera de la línea'));g.appendChild(tx('r2',bx[0]+14,bx[1]+(v?44:39),'aprende de recompensas'));par.appendChild(g);}
function banner(par){var g=el('g',{class:'spb','aria-hidden':'true'});if(G.v)g.appendChild(tx('b1',G.m,G.H-14,'RECORRIDO COMPLETO'));else{var x=G.W-G.m;g.appendChild(tx('b1 ra',x,22,'RECORRIDO COMPLETO'));g.appendChild(tx('b2 ra',x,42,'ninguna → algunas → todas'));}par.appendChild(g);}
function badge(par,k,lab,bc){var gb=el('g',{class:bc,'aria-hidden':'true'}),t=tx('',0,0,lab);gb.appendChild(t);par.appendChild(gb);var bb=t.getBBox(),wd=Math.max(24,bb.width+14),hh=Math.max(21,bb.height+6),x0,y;
 if(G.v){x0=G.W-8-wd;y=G.ty[k]+24;}else{x0=G.cx[k]-wd/2;y=G.ty-18;}
 t.setAttribute('x',x0+wd/2);t.setAttribute('y',y+hh*0.21);gb.insertBefore(el('rect',{x:x0,y:y-hh/2,width:wd,height:hh,rx:3}),t);}
function state(k,S){if(cls)return placed.indexOf(k)>=0?'d':'n';if(S.all)return 'e';return k<S.lv?'d':(k==S.lv?'c':'n');}
function band(svg,from,to,fixed){var R=G.R,p0=G.v?[G.ax,G.cy[from]+R+5]:[G.cx[from]+R+5,G.ax],p1=G.v?[G.ax,G.cy[to]-R-3]:[G.cx[to]-R-3,G.ax],dx=p1[0]-p0[0],dy=p1[1]-p0[1];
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
 var S=st[i],svg=$('dk-svg'),asking=cls&&qi<3;svg.textContent='';G=lay();svg.setAttribute('viewBox','0 0 '+G.W+' '+G.H);svg.setAttribute('class',G.v?'vt':'hz');
 var sw_=svg.getBoundingClientRect().width||G.W;SK=Math.max(1,Math.min(1.8,0.9*G.W/sw_));
 var isEnd=!cls&&!!S.all,enter=isEnd&&endKey!==sc+'|'+i;endKey=isEnd?sc+'|'+i:'';
 root.classList.toggle('pred',cls);root.classList.toggle('ask',asking);root.classList.toggle('end',isEnd);
 head(svg);axis(svg);var BD=[];
 for(var k=0;k<3;k++){(function(k){var s=state(k,S),cl='cu '+s;
  if(asking){if(placed.indexOf(k)<0)cl+=' cand';if(wrong.indexOf(k)>=0)cl+=' no';if(tries>=2&&k==ord[qi])cl+=' hint';}
  if(k===popK)cl+=' pop';if(enter&&!RM)cl+=' rise';
  var g=zone(svg,cl,k);if(cl.indexOf(' rise')>=0)g.style.animationDelay=(k*0.09)+'s';
  g.setAttribute('role','button');g.setAttribute('tabindex',cls?'0':'-1');g.setAttribute('aria-label','Zona '+(k+1)+': '+LV[k].n.toLowerCase()+', '+L[k]);
  g.addEventListener('click',function(){pick(k);});
  g.addEventListener('keydown',function(ev){if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();pick(k);}});
  var lab=null,bc='bdg';
  if(asking&&wrong.indexOf(k)>=0){lab='✕';bc='bdg no';}
  else if(s=='c'){lab='AQUÍ';bc='bdg c';}else if(s=='e'){lab='✓';bc='bdg c';}else if(s=='d'){lab='✓';}
  if(lab)BD.push([k,lab,bc]);
 })(k);}
 for(var k=0;k<2;k++){if(!cls&&S.fr===k)band(svg,k,k+1);else if(isEnd)band(svg,k,k+1,true);}
 BD.forEach(function(d){badge(svg,d[0],d[1],d[2]);});
 key(svg);if(isEnd)banner(svg);
 popK=-1;
 // narración
 var nr=$('dk-narr');nr.textContent='';
 if(cls){
  if(qi<3){var k0=ord[qi];ap(nr,'span','nk','CLASIFICAR · SITUACIÓN '+(qi+1)+' DE 3');
   if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
   ap(nr,'span','qq','«'+SC[sc][k0]+'»');nr.appendChild(document.createTextNode('¿Qué tipo de aprendizaje es? Pulsa su zona o escribe su número (1–3).'));
   if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';}
  else{ap(nr,'span','nk','CLASIFICAR · RESULTADO');if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
   nr.appendChild(document.createTextNode('Has clasificado las tres situaciones: '+score[0]+' de 3 a la primera.'));ap(nr,'span','ph','⏮ REPITE CON OTRO ORDEN · «CLASIFICAR» VUELVE AL RECORRIDO');}
  $('dk-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 }else{ap(nr,'span','nk','PASO '+(i+1)+' / '+st.length+' · '+(S.all?'FINAL · RECORRIDO COMPLETO':'ZONA '+(S.lv+1)+' · '+LV[S.lv].n));if(S.all)ap(nr,'span','qq','De ninguna etiqueta a todas');nr.appendChild(document.createTextNode(S.t));if(S.all)ap(nr,'span','ph','⏮ VUELVE A EMPEZAR · «CLASIFICAR» PONE A PRUEBA LO APRENDIDO');}
 // tarjetas
 var ls=$('dk-lst');ls.textContent='';
 for(var k=0;k<3;k++){var s2=state(k,S),c=ap(ls,'div','lvc '+s2);ap(c,'b','',(k+1)+' · '+LV[k].n);ap(c,'span','ad',LV[k].a);
  var shown=cls?placed.indexOf(k)>=0:(S.all||k<=S.lv);ap(c,'span','fr',shown?'«'+SC[sc][k]+'»':'—');}
 // barra
 var sb=$('dk-sb');sb.max=st.length-1;sb.value=i;sb.style.setProperty('--pct',(i/(st.length-1)*100)+'%');
 var ct=$('dk-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(i+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+st.length));
 $('dk-bk').disabled=cls||i==0;$('dk-fw').disabled=cls||i==st.length-1;$('dk-pl').disabled=cls;sb.disabled=cls;
}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('dk-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function go(n){i=Math.max(0,Math.min(st.length-1,n));render();}
function next(){if(i>=st.length-1){stop();return;}go(i+1);}
function shuffle(){var a;do{a=[0,1,2];for(var k=2;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t;}}while(a.join('')=='012');return a;}
function startCls(){ord=shuffle();qi=0;tries=0;wrong=[];placed=[];fb=null;score=[0,0];}
function pick(k){if(!cls||qi>=3)return;var ans=ord[qi];
 if(k==ans){score[1]++;if(!tries)score[0]++;placed.push(k);popK=k;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:'«'+SC[sc][k]+'» es '+ART[k]+': '+WHY[k]+'.'};tries=0;wrong=[];qi++;render();}
 else{tries++;if(wrong.indexOf(k)<0)wrong.push(k);fb={ok:false,lab:'✕ NO',t:tries>=2?'Es '+ART[ans]+': '+WHY[ans]+'. Pulsa esa zona para seguir.':HINT[ans]};render();nudge();}}
$('dk-fw').onclick=function(){stop();next();};$('dk-bk').onclick=function(){stop();go(i-1);};
$('dk-rs').onclick=function(){stop();if(cls)startCls();go(0);};
$('dk-sb').oninput=function(){stop();go(+this.value);};
$('dk-pl').onclick=function(){var p=this;if(timer){stop();return;}if(i>=st.length-1)go(0);p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');timer=setInterval(next,2600);};
$('dk-sc').onchange=function(){sc=+this.value;stop();st=gen();if(cls)startCls();go(0);};
$('dk-pr').onclick=function(){cls=!cls;this.setAttribute('aria-pressed',String(cls));stop();if(cls)startCls();else fb=null;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(cls&&/^[1-3]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(cls)return;if(ev.key=='ArrowRight'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'){ev.preventDefault();stop();go(i-1);}});
st=gen();stop();go(0);
var rz_;window.addEventListener('resize',function(){clearTimeout(rz_);rz_=setTimeout(render,150);});if(MQ&&MQ.addEventListener)MQ.addEventListener('change',function(){render();});if(MQV&&MQV.addEventListener)MQV.addEventListener('change',function(){render();});
window.__dk={go:go,steps:function(){return st;},pick:pick,ord:function(){return ord;}};
}catch(e){var n=document.getElementById('dk-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
