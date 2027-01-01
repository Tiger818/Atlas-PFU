(function(){try{
var root=document.getElementById('gd');if(!root)return;
var $=function(x){return document.getElementById(x)},ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"k":[2,5,8,11,14,17,20,23],"m":[2.1,2.4,3.9,4.2,5.6,5.5,7.4,7.9],"mk":12.5,"mm":4.875,"v":[[-0.22,12.17],[-0.2,11.234],[-0.18,10.337],[-0.16,9.477],[-0.14,8.655],[-0.12,7.871],[-0.1,7.124],[-0.08,6.416],[-0.06,5.745],[-0.04,5.112],[-0.02,4.517],[0.0,3.959],[0.02,3.44],[0.04,2.958],[0.06,2.514],[0.08,2.108],[0.1,1.739],[0.12,1.409],[0.14,1.116],[0.16,0.861],[0.18,0.644],[0.2,0.464],[0.22,0.323],[0.24,0.219],[0.26,0.153],[0.28,0.125],[0.3,0.134],[0.32,0.182],[0.34,0.267],[0.36,0.39],[0.38,0.551],[0.4,0.749],[0.42,0.986],[0.44,1.26],[0.46,1.572],[0.48,1.922],[0.5,2.309],[0.52,2.735],[0.54,3.198],[0.56,3.699],[0.58,4.238],[0.6,4.814],[0.62,5.429],[0.64,6.081],[0.66,6.771],[0.68,7.499],[0.7,8.264],[0.72,9.068],[0.74,9.909],[0.76,10.788],[0.78,11.705],[0.8,12.659]],"ej":[{"c":"PASO ADECUADO","pasos":[{"h":"VUELTA 0","t":"Se empieza con una recta plana: todas las cajas tardarían lo mismo. En el valle de al lado, la bola está en la ladera.","r":0.0,"e":3.959,"a":[],"f":["0,00 min por kilo","3,96"],"v":"0"},{"h":"VUELTA 1","t":"La ladera baja hacia la derecha: hay que subir el ritmo. Un paso, y la recta se inclina.","r":0.057,"e":2.579,"a":[0.0],"f":["0,06 min por kilo","2,58"],"v":"1"},{"h":"VUELTA 2","t":"Otra vuelta. El paso es más corto porque la ladera ya es menos empinada.","r":0.1026,"e":1.695,"a":[0.0,0.057],"f":["0,10 min por kilo","1,69"],"v":"2"},{"h":"VUELTA 5","t":"En cinco vueltas se ha bajado casi todo el valle.","r":0.1916,"e":0.535,"a":[0.0,0.057,0.1026],"f":["0,19 min por kilo","0,54"],"v":"5"},{"h":"VUELTA 10","t":"En la vuelta 10 apenas queda nada que bajar.","r":0.2543,"e":0.168,"a":[0.0,0.057,0.1026,0.1916],"f":["0,25 min por kilo","0,17"],"v":"10"},{"h":"VUELTA 20","t":"En el fondo la pendiente es cero y la bola se para sola. El error no llega a cero, porque ninguna recta pasa por las ocho cajas.","r":0.2816,"e":0.124,"a":[0.0,0.057,0.1026,0.1916,0.2543],"f":["0,28 min por kilo","0,12"],"v":"20"}]},{"c":"PASO DEMASIADO CORTO","pasos":[{"h":"VUELTA 0","t":"La misma recta plana, con un paso diez veces más corto.","r":0.0,"e":3.959,"a":[],"f":["0,00 min por kilo","3,96"],"v":"0"},{"h":"VUELTA 1","t":"La recta casi no se mueve.","r":0.0057,"e":3.807,"a":[0.0],"f":["0,01 min por kilo","3,81"],"v":"1"},{"h":"VUELTA 5","t":"Cinco vueltas, y sigue cerca del principio.","r":0.0274,"e":3.258,"a":[0.0,0.0057],"f":["0,03 min por kilo","3,26"],"v":"5"},{"h":"VUELTA 20","t":"A las veinte vueltas, el otro paso ya había terminado. Este va por un tercio del camino.","r":0.0947,"e":1.833,"a":[0.0,0.0057,0.0274],"f":["0,09 min por kilo","1,83"],"v":"20"},{"h":"VUELTA 60","t":"Baja, pero gasta muchas vueltas.","r":0.2001,"e":0.463,"a":[0.0,0.0057,0.0274,0.0947],"f":["0,20 min por kilo","0,46"],"v":"60"},{"h":"VUELTA 200","t":"Llega al mismo sitio en la vuelta 200. No está mal, solo es lento.","r":0.2799,"e":0.125,"a":[0.0,0.0057,0.0274,0.0947,0.2001],"f":["0,28 min por kilo","0,12"],"v":"200"}]},{"c":"PASO DEMASIADO LARGO","pasos":[{"h":"VUELTA 0","t":"La misma recta plana, con un paso mucho más largo.","r":0.0,"e":3.959,"a":[],"f":["0,00 min por kilo","3,96"],"v":"0"},{"h":"VUELTA 1","t":"Se pasa de largo: la bola cruza el valle y acaba más arriba, en la otra ladera.","r":0.5983,"e":4.765,"a":[0.0],"f":["0,60 min por kilo","4,76"],"v":"1"},{"h":"VUELTA 2","t":"Vuelve a cruzar. Cada salto la deja un poco más alta.","r":-0.0598,"e":5.74,"a":[0.0,0.5983],"f":["−0,06 min por kilo","5,74"],"v":"2"},{"h":"VUELTA 3","t":"El error no para de crecer.","r":0.6641,"e":6.919,"a":[0.0,0.5983,-0.0598],"f":["0,66 min por kilo","6,92"],"v":"3"},{"h":"VUELTA 4","t":"Nunca llegará al fondo. Si al entrenar ves que el error sube, prueba primero con un paso más corto.","r":-0.1322,"e":8.346,"a":[0.0,0.5983,-0.0598,0.6641],"f":["−0,13 min por kilo","8,35"],"v":"4"}]}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null;
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].pasos.length;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function tg(c,x,y,t){var g=el('g',{class:'pv-tg'});g.appendChild(tx(c,x,y,t));return g;}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function row(par,c,l,r){var d=ap(par,'div','pv-row'+(c?' '+c:''));ap(d,'span','',l);ap(d,'b','',r);return d;}
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?572:360,H=hz?292:538;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var ax=34,aw=hz?238:312,ay=40,ah=hz?196:186,bx=hz?322:34,bw=hz?240:312,by=hz?40:324,bh=hz?196:160;
 var X=function(v){return ax+v/25*aw;},Y=function(v){return ay+ah-v/10*ah;},RX=function(r){return bx+(r+.25)/1.08*bw;},RY=function(e){return by+bh-8-e/13*(bh-8);};
 var rl=function(r,c){return el('line',{class:c,x1:X(0).toFixed(1),y1:Y(D.mm-r*D.mk).toFixed(1),x2:X(25).toFixed(1),y2:Y(D.mm+r*(25-D.mk)).toFixed(1)});};
 var cl=el('clipPath',{id:'gd-cl'});cl.appendChild(el('rect',{x:ax,y:ay-6,width:aw,height:ah+6}));svg.appendChild(cl);var G=el('g',{'clip-path':'url(#gd-cl)'});
 svg.appendChild(tx('gd-e b i',ax-24,18,'La recta, entre las cajas'));svg.appendChild(tx('gd-e b i',bx-(hz?0:24),by-22,'El valle del error'));
 [0,5,10].forEach(function(v){svg.appendChild(el('line',{class:'gd-g',x1:ax,y1:Y(v),x2:ax+aw,y2:Y(v)}));svg.appendChild(tx('gd-e d',ax-7,Y(v)+5,String(v)));});
 [5,10,15,20].forEach(function(v){svg.appendChild(tx('gd-e',X(v),ay+ah+18,String(v)));});svg.appendChild(tx('gd-e',ax+aw/2,ay+ah+38,'kilos (en vertical, minutos)'));
 svg.appendChild(G);p.a.slice(-2).forEach(function(r){G.appendChild(rl(r,'gd-o'));});G.appendChild(rl(p.r,'gd-l'));
 D.k.forEach(function(v,i){svg.appendChild(el('circle',{class:'gd-p',cx:X(v).toFixed(1),cy:Y(D.m[i]).toFixed(1),r:5}));});
 svg.appendChild(el('polyline',{class:'gd-v',points:D.v.filter(function(c){return c[1]<=13;}).map(function(c){return RX(c[0]).toFixed(1)+','+RY(c[1]).toFixed(1);}).join(' ')}));
 var L=p.a.concat([p.r]),er=function(r){var s=0;D.k.forEach(function(v,i){var d=(v-D.mk)*r+D.mm-D.m[i];s+=d*d;});return s/D.k.length;};
 if(L.length>1)svg.appendChild(el('polyline',{class:'gd-t',points:L.map(function(r){return RX(r).toFixed(1)+','+RY(er(r)).toFixed(1);}).join(' ')}));
 p.a.forEach(function(r){svg.appendChild(el('circle',{class:'gd-h',cx:RX(r).toFixed(1),cy:RY(er(r)).toFixed(1),r:4}));});
 svg.appendChild(el('circle',{class:'gd-b',cx:RX(p.r).toFixed(1),cy:RY(er(p.r)).toFixed(1),r:8}));
 svg.appendChild(el('line',{class:'gd-g',x1:bx,y1:by+bh,x2:bx+bw,y2:by+bh}));
 [[0,'0'],[.285,'0,285'],[.6,'0,6']].forEach(function(v){svg.appendChild(tx('gd-e',RX(v[0]),by+bh+18,v[1]));});svg.appendChild(tx('gd-e',bx+bw/2,by+bh+38,'ritmo: minutos por kilo'));}
function rows(rw,p,fin){row(rw,'','VUELTA',p.v);row(rw,'','RITMO DE LA RECTA',p.f[0]);row(rw,'now','ERROR MEDIO AL CUADRADO',p.f[1]);}
function render(){var N=NN(),fin=st===N-1,p=E[ei].pasos[st],svg=$('gd-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,null,fin);
 var rw=$('gd-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('gd-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('gd-narr');nr.textContent='';
 ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);nr.appendChild(document.createTextNode(p.t));
 var sb=$('gd-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('gd-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('gd-bk').disabled=st===0;$('gd-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('gd-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function next(){if(st>=NN()-1){stop();return;}st++;render();}
function reset(){stop();st=0;render();}
E.forEach(function(x,j){var b=ap($('gd-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('gd-rs').onclick=reset;
$('gd-bk').onclick=function(){stop();if(st>0){st--;render();}};
$('gd-fw').onclick=function(){stop();next();};
$('gd-sb').oninput=function(){stop();st=Math.min(NN()-1,+this.value);render();};
$('gd-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1)next();else stop();},1500);};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('gd-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__gd={go:function(n){stop();st=n;render();},ex:function(j){ei=j;reset();},next:next,state:function(){return {st:st,ei:ei,n:NN(),ne:E.length};}};
}catch(e){var n=document.getElementById('gd-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
