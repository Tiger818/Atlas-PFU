(function(){try{
var root=document.getElementById('jq');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"nom":["Frutería","Panadería","Bar","Taller","Cerrajero","Reformas","Obra"],"p":[[22,5],[24,6],[19,8],[12,1],[10,3],[6,19],[4,22]],"hoja":[1,0,2,3,4,5,6],"u":[[[0],[1],2.236],[[3],[4],2.828],[[5],[6],3.606],[[2],[0,1],4.814],[[3,4],[2,0,1],11.741],[[5,6],[3,4,2,0,1],20.925]],"ej":[{"c":"UNIR","pasos":[{"h":"ANTES DE EMPEZAR","t":"Siete negocios y siete grupos de uno. A la derecha, el árbol todavía está vacío.","n":0,"g":[[0],[1],[2],[3],[4],[5],[6]],"l":["Frutería","Panadería","Bar","Taller","Cerrajero","Reformas","Obra"],"c":null,"u":0,"d":"","cl":""},{"h":"UNIÓN 1","t":"Son los dos más cercanos del mapa. En el árbol se juntan a la altura de su distancia, 2,24.","n":1,"g":[[0,1],[2],[3],[4],[5],[6]],"l":["Frutería y Panadería","Bar","Taller","Cerrajero","Reformas","Obra"],"c":null,"u":1,"d":"2,24","cl":""},{"h":"UNIÓN 2","t":"Los dos siguientes. Ya quedan cinco grupos.","n":2,"g":[[0,1],[3,4],[2],[5],[6]],"l":["Frutería y Panadería","Taller y Cerrajero","Bar","Reformas","Obra"],"c":null,"u":1,"d":"2,83","cl":""},{"h":"UNIÓN 3","t":"Las dos obras, abajo del todo en pedidos y arriba en kilos.","n":3,"g":[[0,1],[3,4],[5,6],[2]],"l":["Frutería y Panadería","Taller y Cerrajero","Reformas y Obra","Bar"],"c":null,"u":1,"d":"3,61","cl":""},{"h":"UNIÓN 4","t":"El bar se une a un grupo que ya existía. La distancia es la media de las dos que lo separan de sus miembros.","n":4,"g":[[2,0,1],[3,4],[5,6]],"l":["Bar, Frutería y Panadería","Taller y Cerrajero","Reformas y Obra"],"c":null,"u":1,"d":"4,81","cl":""},{"h":"UNIÓN 5","t":"Aquí el salto es grande: de 4,81 a 11,74. Se empiezan a juntar negocios que no se parecen.","n":5,"g":[[3,4,2,0,1],[5,6]],"l":["Taller, Cerrajero, Bar, Frutería y Panadería","Reformas y Obra"],"c":null,"u":1,"d":"11,74","cl":""},{"h":"UNIÓN 6","t":"La última unión deja un solo grupo. El árbol está completo y guarda toda la historia.","n":6,"g":[[5,6,3,4,2,0,1]],"l":["Reformas, Obra, Taller, Cerrajero, Bar, Frutería y Panadería"],"c":null,"u":1,"d":"20,92","cl":""}],"qs":[{"k":1,"q":"¿Qué dos negocios se unen primero?","p":"Mira el mapa y busca la pareja más cercana.","ops":["PANADERÍA Y BAR","FRUTERÍA Y PANADERÍA","REFORMAS Y OBRA"],"ans":1,"mal":"Compara las distancias en el mapa: hay otra pareja más junta.","sol":"Frutería y Panadería son los dos puntos más cercanos."},{"k":4,"q":"Ahora le toca al Bar. ¿Con qué grupo se une?","p":"Cuenta la distancia media a todos los miembros de cada grupo.","ops":["CON FRUTERÍA Y PANADERÍA","CON TALLER Y CERRAJERO","CON REFORMAS Y OBRA"],"ans":0,"mal":"Hay un grupo bastante más cerca del bar.","sol":"Con Frutería y Panadería: está a 4,81 de media."},{"k":5,"q":"Quedan tres grupos: comida, talleres y obras. ¿Cuáles se unen ahora?","p":"Los más cercanos entre sí, aunque ya no se parezcan mucho.","ops":["LOS TALLERES CON LAS OBRAS","LA COMIDA CON LAS OBRAS","LOS TALLERES CON LA COMIDA"],"ans":2,"mal":"Fíjate en qué grupo está más aislado en el mapa. Ese espera.","sol":"Los talleres con la comida. Las obras están mucho más lejos de los dos."}]},{"c":"CORTAR","pasos":[{"h":"EL ÁRBOL COMPLETO","t":"Para sacar grupos hay que cortar el árbol con una raya. Todo lo que se unió antes de la raya queda junto.","n":6,"g":[[5,6,3,4,2,0,1]],"l":["Reformas, Obra, Taller, Cerrajero, Bar, Frutería y Panadería"],"c":null,"u":0,"d":"20,92","cl":""},{"h":"CORTE A DISTANCIA 3","t":"Un corte muy temprano. Solo se habían hecho dos uniones y quedan cinco grupos.","n":2,"g":[[0,1],[3,4],[2],[5],[6]],"l":["Frutería y Panadería","Taller y Cerrajero","Bar","Reformas","Obra"],"c":3,"u":0,"d":"2,83","cl":"3"},{"h":"CORTE A DISTANCIA 8","t":"En medio del salto más grande. Quedan tres grupos fáciles de explicar: comida, talleres y obras.","n":4,"g":[[2,0,1],[3,4],[5,6]],"l":["Bar, Frutería y Panadería","Taller y Cerrajero","Reformas y Obra"],"c":8,"u":0,"d":"4,81","cl":"8"},{"h":"CORTE A DISTANCIA 16","t":"Más tarde, solo dos grupos. Comida y talleres ya van juntos.","n":5,"g":[[3,4,2,0,1],[5,6]],"l":["Taller, Cerrajero, Bar, Frutería y Panadería","Reformas y Obra"],"c":16,"u":0,"d":"11,74","cl":"16"}],"qs":[{"k":2,"q":"Movemos el corte a distancia 8. ¿Cuántos grupos salen?","p":"Cada línea horizontal del árbol que cruza la raya es un grupo.","cq":8,"ops":["2","3","4"],"ans":1,"mal":"Cuenta cuántas ramas atraviesa la raya a esa altura.","sol":"La raya cruza tres ramas: salen tres grupos."},{"k":3,"q":"¿Y con el corte a distancia 16?","p":"Vuelve a contar las ramas que cruza la raya.","cq":16,"ops":["1","3","2"],"ans":2,"mal":"A esa distancia ya se ha hecho una unión más que antes, pero todavía falta la última.","sol":"Cruza dos ramas: salen dos grupos."}]}],"pos":[["d",-9,14],["m",8,-13],["d",-9,-6],["i",10,4],["d",-9,1],["i",10,5],["i",10,3]]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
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
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?548:360,H=hz?316:570;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var ax=34,aw=hz?206:314,ay=34,ah=hz?228:212,bx=hz?342:88,bw=hz?196:258,by=hz?46:350,rh=hz?31:25;
 var X=function(v){return ax+v/28*aw;},Y=function(v){return ay+ah-v/25*ah;},U=D.u.slice(0,p.c?6:p.n),DX=function(d){return bx+d/22*bw;};
 svg.appendChild(tx('jq-e b i',2,16,'Kilos por pedido'));svg.appendChild(tx('jq-e b i',hz?262:2,hz?16:by-22,'El árbol de las uniones'));
 [0,100,200].forEach(function(v){svg.appendChild(el('line',{class:'jq-g',x1:ax,y1:Y(v/10),x2:ax+aw,y2:Y(v/10)}));svg.appendChild(tx('jq-e d',ax-5,Y(v/10)+5,String(v)));});
 [5,10,15,20,25].forEach(function(v){svg.appendChild(tx('jq-e',X(v),ay+ah+18,String(v)));});svg.appendChild(tx('jq-e',ax+aw/2,ay+ah+38,'pedidos al mes'));
 var last=p.u?D.u[p.n-1][0].concat(D.u[p.n-1][1]):null;
 p.g.forEach(function(g){if(g.length<2)return;var now=last&&g.length===last.length&&g.every(function(i){return last.indexOf(i)>=0;});
  var c=[0,0];g.forEach(function(i){c[0]+=D.p[i][0]/g.length;c[1]+=D.p[i][1]/g.length;});
  var s=g.slice().sort(function(a,b){return Math.atan2(D.p[a][1]-c[1],D.p[a][0]-c[0])-Math.atan2(D.p[b][1]-c[1],D.p[b][0]-c[0]);});
  svg.appendChild(el('polygon',{class:'jq-z'+(now?' now':''),points:s.map(function(i){return X(D.p[i][0]).toFixed(1)+','+Y(D.p[i][1]).toFixed(1);}).join(' ')}));});
 D.p.forEach(function(c,i){svg.appendChild(el('circle',{class:'jq-p'+(last&&last.indexOf(i)>=0?' now':''),cx:X(c[0]).toFixed(1),cy:Y(c[1]).toFixed(1),r:5}));
  var s=D.pos[i];svg.appendChild(tx('jq-e n '+s[0],X(c[0])+s[1],Y(c[1])+s[2],D.nom[i]));});
 var at={};D.hoja.forEach(function(i,j){at[i]={x:bx,y:by+j*rh};svg.appendChild(tx('jq-e n d',bx-8,by+j*rh+5,D.nom[i]));});
 var bot=by+6*rh+14;
 svg.appendChild(el('line',{class:'jq-g',x1:bx,y1:bot,x2:bx+bw,y2:bot}));[0,5,10,15,20].forEach(function(v){svg.appendChild(tx('jq-e',DX(v),bot+18,String(v)));});svg.appendChild(tx('jq-e',bx+bw/2,bot+38,'distancia al unirse'));
 var dn={};U.forEach(function(u,j){var a=at[u[0][0]],b=at[u[1][0]],x=DX(u[2]),c='jq-r'+(p.u&&j===p.n-1?' now':'');
  svg.appendChild(el('path',{class:c,d:'M'+a.x.toFixed(1)+' '+a.y+'H'+x.toFixed(1)+'V'+b.y+'H'+b.x.toFixed(1)}));
  u[0].concat(u[1]).forEach(function(i){at[i]={x:x,y:(a.y+b.y)/2};dn[i]=1;});});
 D.nom.forEach(function(n,i){if(!dn[i])svg.appendChild(el('path',{class:'jq-r',d:'M'+bx+' '+at[i].y+'h10'}));});
 if(p.c||D.ej[ei].c==='CORTAR')svg.appendChild(el('path',{class:'jq-r',d:'M'+at[0].x.toFixed(1)+' '+at[0].y+'h6'}));
 var c=q&&q.cq?q.cq:p.c;if(c)svg.appendChild(el('line',{class:'jq-c',x1:DX(c),y1:by-16,x2:DX(c),y2:bot}));}
function rows(rw,p,fin){if(p.u)row(rw,'now','DISTANCIA DE ESTA UNIÓN',p.d);row(rw,'','GRUPOS',String(p.g.length));
 p.l.forEach(function(t,i){if(p.g[i].length>1)row(rw,'',t,p.g[i].length+' negocios');});}
function render(){var N=NN(),q=waiting?Q():null,fin=!waiting&&st===N-1,p=E[ei].pasos[st],svg=$('jq-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,q,fin);
 var rw=$('jq-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('jq-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('jq-narr');nr.textContent='';
 if(q){ap(nr,'span','nk','PASO '+(q.k+1)+' / '+N+' · PREDICE');ap(nr,'span','qq',q.q);nr.appendChild(document.createTextNode(q.p));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pv-ans');q.ops.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===q.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(p.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · ELIGE OTRO BOTÓN DE ARRIBA PARA MÁS PREGUNTAS':'PULSA ▶ PARA SEGUIR');}
 $('jq-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('jq-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('jq-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('jq-bk').disabled=st===0&&!waiting;$('jq-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('jq-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){var q=Q();if(!q)return;st=q.k-1;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}var q=Q();if(q&&st===q.k-1){if(!waiting)ask();else{stop();nudge();}return;}fb=null;st++;render();}
function pick(c){if(!waiting)return;var q=Q(),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pv-ans');
 if(c===q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:''};waiting=false;tries=0;wrong=[];st=q.k;qi++;render();if(had)$('jq-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?q.sol+' Púlsalo para seguir.':q.mal};
 render();nudge();if(had){var b=root.querySelector('.pv-ans .btn[data-c="'+(tries>=2?q.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;qi=0;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('jq-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('jq-rs').onclick=reset;
$('jq-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(st>0){fb=null;st--;render();}};
$('jq-fw').onclick=function(){stop();next();};
$('jq-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);var q=Q();if(q)st=Math.min(st,q.k-1);render();};
$('jq-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;qi=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1500);};
$('jq-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;qi=0;if(pred){score=[0,0];}st=0;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){var q=Q();if(q&&+ev.key<=q.ops.length){ev.preventDefault();pick(+ev.key-1);}return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('jq-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__jq={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('jq-pr').click();},next:next,pick:pick,ask:ask,state:function(){var q=Q();return {st:st,waiting:waiting,ei:ei,n:NN(),ne:E.length,qi:qi,score:score.slice(),ans:q?q.ans:null,k:q?q.k:null};}};
}catch(e){var n=document.getElementById('jq-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
