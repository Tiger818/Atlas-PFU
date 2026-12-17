(function(){try{
var root=document.getElementById('dk');if(!root)return;
var NS='http://www.w3.org/2000/svg',$=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var LV=[{n:'INDIVIDUO',a:'la entidad concreta'},{n:'AFIRMADA',a:'la clase que alguien escribió'},{n:'INFERIDA',a:'un nivel arriba, por subclase'},{n:'GENERAL',a:'dos niveles arriba, por subclase'}];
var ART=['el individuo','la clase afirmada','una superclase inferida','la clase más general'],WHY=['es la entidad concreta de la que se habla, no un conjunto','es la clase más específica, la única que se afirmó','se deduce subiendo un nivel con un axioma de subclase','es el conjunto más amplio de la cadena: contiene a todos los anteriores'];
var HINT=['Pista: ¿nombra una cosa concreta o dice a qué conjunto pertenece?','Pista: busca la clase más específica de las tres; es la que alguien escribió.','Pista: es un conjunto intermedio, más general que la clase afirmada pero no el más amplio.','Pista: busca el conjunto que incluye a todos los demás de la cadena.'];
var SC=[['C-17','C-17 es una CajaPesada','C-17 es una Caja','C-17 es un ObjetoFisico'],['F-1','F-1 es una Carretilla','F-1 es un Vehiculo','F-1 es un ObjetoFisico'],['Leo','Leo es un AyudanteDocente','Leo es un Docente','Leo es una Persona']];
var CL=[['C-17','CajaPesada','Caja','ObjetoFisico'],['F-1','Carretilla','Vehiculo','ObjetoFisico'],['Leo','AyudanteDocente','Docente','Persona']];
var SK=1,MQ=window.matchMedia?matchMedia('(max-width:780px)'):null,MQV=window.matchMedia?matchMedia('(max-width:540px)'):null,G=null;
var TA=[['ObjetoFisico',''],['Caja','ObjetoFisico'],['CajaPesada','Caja'],['CajaFragil','Caja'],['Vehiculo','ObjetoFisico'],['Carretilla','Vehiculo']];
var TR=[TA,TA,[['Persona',''],['Docente','Persona'],['AyudanteDocente','Docente'],['Estudiante','Persona']]];
// lienzo fijo por modo: ancho (de arriba abajo) o estrecho (sangrado); no cambia al avanzar ni en Clasificar
function lay(){var n=!!(MQV&&MQV.matches),W=n?360:520,m=n?10:14,T=TR[sc],c=CL[sc],N={},root='';
 T.forEach(function(r){N[r[0]]={p:r[1],ch:[],i:false};if(!r[1])root=r[0];});
 T.forEach(function(r){if(r[1])N[r[1]].ch.push(r[0]);});
 N[c[0]]={p:c[1],ch:[],i:true};N[c[1]].ch.push(c[0]);
 function dep(k){return N[k].p?dep(N[k].p)+1:0;}
 function cc(k){return N[k].ch.filter(function(x){return !N[x].i;});}
 var G={n:n,W:W,m:m,N:N,root:root,h:n?32:34,B:{}};
 if(!n){var lv=[];(function f(k){if(!cc(k).length)lv.push(k);cc(k).forEach(f);})(root);
  lv.forEach(function(k,j){N[k].x=m+(W-2*m)*(j+.5)/lv.length;});
  (function f(k){var q=cc(k);q.forEach(f);if(q.length)N[k].x=q.reduce(function(a,x){return a+N[x].x;},0)/q.length;})(root);
  N[c[0]].x=N[c[1]].x;Object.keys(N).forEach(function(k){N[k].y=66+dep(k)*68;});G.H=348;G.ky=334;}
 else{var r=0;(function f(k){N[k].y=44+r*44;N[k].x=m+dep(k)*26;r++;N[k].ch.forEach(f);})(root);G.H=434;G.ky=366;}
 return G;}
function lvOf(k){return CL[sc].indexOf(k);}
var sc=0,st=[],i=0,timer=null,cls=false,ord=[],qi=0,tries=0,fb=null,wrong=[],placed=[],score=[0,0],bandKey='',bandRaf=null,popK=-1,endKey='';
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function pts(a){return a.map(function(p){return (+p[0]).toFixed(1)+','+(+p[1]).toFixed(1);}).join(' ');}
function poly(par,cl,a){par.appendChild(el('polygon',{class:cl,points:pts(a)}));}
function gen(){var x=SC[sc],c=CL[sc];return [
 {lv:0,t:'Partimos del individuo '+c[0]+': una entidad concreta, no un conjunto. Todavía no sabemos a qué clases pertenece.'},
 {lv:1,fr:0,t:'Alguien afirma su pertenencia: «'+x[1]+'». Es lo único que se ha escrito sobre '+c[0]+'.'},
 {lv:2,fr:1,t:'Como '+c[1]+' ⊑ '+c[2]+', todo miembro de '+c[1]+' lo es también de '+c[2]+'. El razonador infiere: «'+x[2]+'».'},
 {lv:3,fr:2,t:'Como '+c[2]+' ⊑ '+c[3]+', sube un nivel más: «'+x[3]+'». Nadie lo escribió: se deduce.'},
 {lv:4,all:1,t:'Una afirmación y dos axiomas de subclase dan tres pertenencias. La herencia solo sube: saber que '+c[0]+' es '+c[3]+' no permitiría bajar a '+c[1]+'.'}];}
function node(par,k,cl){var nd=G.N[k],g=el('g',{class:cl}),h=G.h,t=tx(G.n?'ndt':'ndt mid',G.n?nd.x+10:nd.x,nd.y+h/2+(G.n?5:4.5),k);g.appendChild(t);par.appendChild(g);
 var w=Math.max(G.n?52:60,t.getBBox().width+(G.n?20:24)),x0=G.n?nd.x:nd.x-w/2,y0=nd.y,sh;
 if(nd.i){var r=h/2;sh=el('path',{class:cl.indexOf('sib')<0?'tp':'sbp',d:'M'+(x0+r)+' '+y0+'h'+(w-2*r)+'a'+r+' '+r+' 0 0 1 0 '+h+'h'+(-(w-2*r))+'a'+r+' '+r+' 0 0 1 0 '+(-h)+'z'});}
 else sh=el('polygon',{class:cl.indexOf('sib')<0?'tp':'sbp',points:pts([[x0,y0],[x0+w,y0],[x0+w,y0+h],[x0,y0+h]])});
 g.insertBefore(sh,t);G.B[k]={x0:x0,y:y0,w:w,cx:x0+w/2};return g;}
function dd(q){return q.filter(function(p,j){return !j||Math.hypot(p[0]-q[j-1][0],p[1]-q[j-1][1])>0.5;});}
function dpath(q){return q.map(function(p,j){return (j?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' ');}
// arista de k a su padre: hacia abajo para dibujarla (g = margen) y hacia arriba para la flecha (inv)
function epts(k,gp,inv){var p=G.N[k].p,a=G.B[p],b=G.B[k],h=G.h,q;
 if(!G.n){var ym=(a.y+h+b.y)/2;q=[[a.cx,a.y+h+gp],[a.cx,ym],[b.cx,ym],[b.cx,b.y-gp]];}
 else{var sp=a.x0+12,cy=b.y+h/2;q=[[sp,a.y+h+gp],[sp,cy],[b.x0-gp,cy]];}
 q=dd(q);return inv?q.reverse():q;}
function edges(eg){Object.keys(G.N).forEach(function(k){if(!G.N[k].p)return;eg.appendChild(el('path',{class:G.N[k].i?'ed in':'ed',d:dpath(epts(k,3))}));});}
function head(par){var g=el('g',{class:'sph','aria-hidden':'true'});g.appendChild(tx('',G.m,G.n?24:22,'LA HERENCIA SOLO SUBE POR EL ÁRBOL'));par.appendChild(g);}
function key(par){var g=el('g',{class:'spk','aria-hidden':'true'}),x=G.m,y=G.ky,LH=G.n?24:0,it=[['ln','es subclase de'],['ln in','es instancia de'],['ch','otra clase del árbol']];par.appendChild(g);
 it.forEach(function(q,j){if(G.n&&j==2){x=G.m;y+=LH;}
  if(q[0]=='ch')g.appendChild(el('path',{class:'kch',d:'M'+x+' '+(y-6)+'h18v12h-18z'}));else g.appendChild(el('line',{class:'k'+q[0].replace(' ',' k'),x1:x,y1:y,x2:x+22,y2:y}));
  var t=tx('',x+30,y+(G.n?5:4.5),q[1]);g.appendChild(t);x+=30+t.getBBox().width+20;});}
function banner(par){var g=el('g',{class:'spb','aria-hidden':'true'});if(G.n)g.appendChild(tx('b1',G.m,G.H-14,'RECORRIDO COMPLETO'));else{var x=G.W-G.m;g.appendChild(tx('b1 ra',x,22,'RECORRIDO COMPLETO'));g.appendChild(tx('b2 ra',x,42,'individuo → … → general'));}par.appendChild(g);}
function badge(par,k,lab,bc){var gb=el('g',{class:bc,'aria-hidden':'true'}),t=tx('',0,0,lab);gb.appendChild(t);par.appendChild(gb);var bb=t.getBBox(),wd=Math.max(24,bb.width+14),hh=Math.max(21,bb.height+6),b=G.B[CL[sc][k]],y=b.y+G.h/2,x0;
 if(G.n)x0=Math.min(b.x0+b.w+10,G.W-8-wd);else x0=b.cx<G.W/2?b.x0+b.w+8:b.x0-8-wd;
 t.setAttribute('x',x0+wd/2);t.setAttribute('y',y+hh*0.21);gb.insertBefore(el('rect',{x:x0,y:y-hh/2,width:wd,height:hh,rx:3}),t);}
function apath(k){return epts(CL[sc][k],4,true);}
function state(k,S){if(cls)return placed.indexOf(k)>=0?'d':'n';if(S.all)return 'e';return k<S.lv?'d':(k==S.lv?'c':'n');}
function band(svg,from,to,fixed){var Q=apath(from),seg=[],tot=0;for(var j=1;j<Q.length;j++){var l=Math.hypot(Q[j][0]-Q[j-1][0],Q[j][1]-Q[j-1][1]);seg.push(l);tot+=l;}
 var cs=el('path',{class:'bcase'}),bd=el('path',{class:'band'}),ar=el('polygon',{class:'arw'});svg.appendChild(cs);svg.appendChild(bd);svg.appendChild(ar);
 function at(d){for(var j=0;j<seg.length;j++){if(d<=seg[j]||j==seg.length-1){var a=Q[j],b=Q[j+1],u=d/seg[j];return {p:[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],j:j,ax:(b[0]-a[0])/seg[j],ay:(b[1]-a[1])/seg[j]};}d-=seg[j];}}
 function fr(s){var AL=11*SK,AW=6*SK,e=at(tot*s),tx_=e.p[0],ty_=e.p[1],ax=e.ax,ay=e.ay,d='M'+Q[0][0].toFixed(1)+' '+Q[0][1].toFixed(1);
  for(var j=1;j<=e.j;j++)d+=' L'+Q[j][0].toFixed(1)+' '+Q[j][1].toFixed(1);
  d+=' L'+(tx_-ax*AL*.7).toFixed(1)+' '+(ty_-ay*AL*.7).toFixed(1);
  bd.setAttribute('d',d);var w_=SK*Math.max(1.8,3.4-14*Math.max(0,s-1));bd.style.strokeWidth=w_.toFixed(2);cs.setAttribute('d',d);cs.style.strokeWidth=(w_+3).toFixed(2);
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
 var S=st[i],svg=$('dk-svg'),asking=cls&&qi<4;svg.textContent='';G=lay();svg.setAttribute('viewBox','0 0 '+G.W+' '+G.H);svg.setAttribute('class',G.n?'nr':'hz');
 var sw_=svg.getBoundingClientRect().width||G.W;SK=Math.max(1,Math.min(1.8,0.9*G.W/sw_));
 var isEnd=!cls&&!!S.all,enter=isEnd&&endKey!==sc+'|'+i;endKey=isEnd?sc+'|'+i:'';
 root.classList.toggle('pred',cls);root.classList.toggle('ask',asking);root.classList.toggle('end',isEnd);
 head(svg);var eg=el('g',{class:'eds','aria-hidden':'true'});svg.appendChild(eg);var BD=[];
 Object.keys(G.N).forEach(function(nm){if(lvOf(nm)<0)node(svg,nm,'sib');});
 for(var k=0;k<4;k++){(function(k){var s=state(k,S),cl='cu '+s;
  if(asking){if(placed.indexOf(k)<0)cl+=' cand';if(wrong.indexOf(k)>=0)cl+=' no';if(tries>=2&&k==ord[qi])cl+=' hint';}
  if(k===popK)cl+=' pop';if(enter&&!RM)cl+=' rise';
  var g=node(svg,CL[sc][k],cl);if(cl.indexOf(' rise')>=0)g.style.animationDelay=(k*0.09)+'s';
  g.setAttribute('role','button');g.setAttribute('tabindex',cls?'0':'-1');g.setAttribute('aria-label','Nivel '+(k+1)+': '+CL[sc][k]+', '+LV[k].n.toLowerCase());
  g.addEventListener('click',function(){pick(k);});
  g.addEventListener('keydown',function(ev){if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();pick(k);}});
  var lab=null,bc='bdg';
  if(asking&&wrong.indexOf(k)>=0){lab='✕';bc='bdg no';}
  else if(s=='c'){lab='AQUÍ';bc='bdg c';}else if(s=='e'){lab='✓';bc='bdg c';}else if(s=='d'){lab='✓';}
  if(lab)BD.push([k,lab,bc]);
 })(k);}
 edges(eg);
 for(var k=0;k<3;k++){if(!cls&&S.fr===k)band(svg,k,k+1);else if(isEnd)band(svg,k,k+1,true);}
 BD.forEach(function(d){badge(svg,d[0],d[1],d[2]);});
 key(svg);if(isEnd)banner(svg);
 popK=-1;
 // narración
 var nr=$('dk-narr');nr.textContent='';
 if(cls){
  if(qi<4){var k0=ord[qi];ap(nr,'span','nk','CLASIFICAR · FRASE '+(qi+1)+' DE 4');
   if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
   ap(nr,'span','qq','«'+SC[sc][k0]+'»');nr.appendChild(document.createTextNode('¿En qué nivel va? Pulsa su nodo en el árbol o escribe su número (1–4).'));
   if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';}
  else{ap(nr,'span','nk','CLASIFICAR · RESULTADO');if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
   nr.appendChild(document.createTextNode('Has clasificado las cuatro frases: '+score[0]+' de 4 a la primera.'));ap(nr,'span','ph','⏮ REPITE CON OTRO ORDEN · «CLASIFICAR» VUELVE AL RECORRIDO');}
  $('dk-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 }else{ap(nr,'span','nk','PASO '+(i+1)+' / '+st.length+' · '+(S.all?'FINAL · RECORRIDO COMPLETO':'NIVEL '+(S.lv+1)+' · '+LV[S.lv].n));if(S.all)ap(nr,'span','qq','Del individuo a la clase más general');nr.appendChild(document.createTextNode(S.t));if(S.all)ap(nr,'span','ph','⏮ VUELVE A EMPEZAR · «CLASIFICAR» PONE A PRUEBA LO APRENDIDO');}
 // tarjetas
 var ls=$('dk-lst');ls.textContent='';
 for(var k=0;k<4;k++){var s2=state(k,S),c=ap(ls,'div','lvc '+s2);ap(c,'b','',(k+1)+' · '+LV[k].n);ap(c,'span','ad',LV[k].a);
  var shown=cls?placed.indexOf(k)>=0:(S.all||k<=S.lv);ap(c,'span','fr',shown?'«'+SC[sc][k]+'»':'—');}
 // barra
 var sb=$('dk-sb');sb.max=st.length-1;sb.value=i;sb.style.setProperty('--pct',(i/(st.length-1)*100)+'%');
 var ct=$('dk-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(i+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+st.length));
 $('dk-bk').disabled=cls||i==0;$('dk-fw').disabled=cls||i==st.length-1;$('dk-pl').disabled=cls;sb.disabled=cls;
}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('dk-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function go(n){i=Math.max(0,Math.min(st.length-1,n));render();}
function next(){if(i>=st.length-1){stop();return;}go(i+1);}
function shuffle(){var a;do{a=[0,1,2,3];for(var k=3;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t;}}while(a.join('')=='0123');return a;}
function startCls(){ord=shuffle();qi=0;tries=0;wrong=[];placed=[];fb=null;score=[0,0];}
function pick(k){if(!cls||qi>=4)return;var ans=ord[qi];
 if(k==ans){score[1]++;if(!tries)score[0]++;placed.push(k);popK=k;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:'«'+SC[sc][k]+'» es '+ART[k]+', porque '+WHY[k]+'.'};tries=0;wrong=[];qi++;render();}
 else{tries++;if(wrong.indexOf(k)<0)wrong.push(k);fb={ok:false,lab:'✕ NO',t:tries>=2?'Es '+ART[ans]+', porque '+WHY[ans]+'. Pulsa ese nodo para seguir.':HINT[ans]};render();nudge();}}
$('dk-fw').onclick=function(){stop();next();};$('dk-bk').onclick=function(){stop();go(i-1);};
$('dk-rs').onclick=function(){stop();if(cls)startCls();go(0);};
$('dk-sb').oninput=function(){stop();go(+this.value);};
$('dk-pl').onclick=function(){var p=this;if(timer){stop();return;}if(i>=st.length-1)go(0);p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');timer=setInterval(next,2600);};
$('dk-sc').onchange=function(){sc=+this.value;stop();st=gen();if(cls)startCls();go(0);};
$('dk-pr').onclick=function(){cls=!cls;this.setAttribute('aria-pressed',String(cls));stop();if(cls)startCls();else fb=null;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(cls&&/^[1-4]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(cls)return;if(ev.key=='ArrowRight'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'){ev.preventDefault();stop();go(i-1);}});
st=gen();stop();go(0);
var rz_;window.addEventListener('resize',function(){clearTimeout(rz_);rz_=setTimeout(render,150);});if(MQ&&MQ.addEventListener)MQ.addEventListener('change',function(){render();});if(MQV&&MQV.addEventListener)MQV.addEventListener('change',function(){render();});
window.__dk={go:go,steps:function(){return st;},pick:pick,ord:function(){return ord;}};
}catch(e){var n=document.getElementById('dk-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
