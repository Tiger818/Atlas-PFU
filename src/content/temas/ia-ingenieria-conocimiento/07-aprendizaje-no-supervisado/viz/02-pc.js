(function(){try{
var root=document.getElementById('pc');if(!root)return;
var $=function(x){return document.getElementById(x)},ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"ej":[{"c":"KILOS Y LITROS","ejes":["más kilos →","más litros ↑"],"z":[[-1.521,-1.598],[-1.217,-0.949],[-0.761,-1.099],[-0.609,-0.3],[-0.152,-0.2],[0.152,-0.1],[0.304,0.699],[0.913,0.599],[1.217,1.398],[1.674,1.548]],"pasos":[{"h":"RECTA HORIZONTAL","t":"Cada caja cae en vertical sobre la recta. Es como quedarse solo con los kilos: los litros se pierden.","g":0,"c":"50 %","f":"50 %"},{"h":"UN POCO INCLINADA","t":"Al girar, la sombra se estira. Ahora mezcla kilos y litros.","g":20,"c":"81 %","f":"19 %"},{"h":"LA MEJOR DIRECCIÓN","t":"La recta sigue a la nube y la sombra es la más larga posible. Este es el primer componente: lo grande que es la caja.","g":45,"c":"98 %","f":"2 %"},{"h":"RECTA VERTICAL","t":"Nos pasamos. Ahora solo quedan los litros y la sombra vuelve a encoger.","g":90,"c":"50 %","f":"50 %"},{"h":"LA PEOR DIRECCIÓN","t":"Perpendicular a la mejor. Las diez cajas caen casi en el mismo sitio y no se distinguen.","g":135,"c":"2 %","f":"98 %"}]},{"c":"KILOS Y DISTANCIA","ejes":["más kilos →","más lejos ↑"],"z":[[-1.521,1.4],[-1.217,-0.881],[-0.761,0.052],[-0.609,-1.4],[-0.152,0.881],[0.152,-0.57],[0.304,1.607],[0.913,-1.192],[1.217,0.363],[1.674,-0.259]],"pasos":[{"h":"RECTA HORIZONTAL","t":"Ahora las columnas son los kilos y la distancia hasta el cliente. No tienen relación: la nube no tiene forma.","g":0,"c":"50 %","f":"50 %"},{"h":"INCLINADA","t":"Girar casi no cambia nada.","g":45,"c":"45 %","f":"55 %"},{"h":"RECTA VERTICAL","t":"Otra vez la mitad.","g":90,"c":"50 %","f":"50 %"},{"h":"HACIA EL OTRO LADO","t":"Ninguna recta conserva mucho más de la mitad. Si las columnas no se repiten, no se puede ahorrar ninguna.","g":135,"c":"55 %","f":"45 %"}]}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null;
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].pasos.length;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function tg(c,x,y,t){var g=el('g',{class:'pv-tg'});g.appendChild(tx(c,x,y,t));return g;}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function row(par,c,l,r){var d=ap(par,'div','pv-row'+(c?' '+c:''));ap(d,'span','',l);ap(d,'b','',r);return d;}
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?540:360,H=hz?322:448,cx=hz?144:180,cy=hz?160:170,u=hz?60:64,e=D.ej[ei],r=p.g*Math.PI/180,c=Math.cos(r),s=-Math.sin(r);
 svg.setAttribute('viewBox','0 0 '+W+' '+H);var M=2.25*u;
 svg.appendChild(el('rect',{class:'pc-m',x:cx-M,y:cy-M,width:2*M,height:2*M}));
 svg.appendChild(el('line',{class:'pc-g',x1:cx-M,y1:cy,x2:cx+M,y2:cy}));svg.appendChild(el('line',{class:'pc-g',x1:cx,y1:cy-M,x2:cx,y2:cy+M}));
 svg.appendChild(tx('pc-e d',cx+M,cy+M+18,e.ejes[0]));svg.appendChild(tx('pc-e i',cx-M,cy-M-8,e.ejes[1]));
 var t=(Math.abs(c)>Math.abs(s)?M/Math.abs(c):M/Math.abs(s));
 svg.appendChild(el('line',{class:'pc-l',x1:(cx-t*c).toFixed(1),y1:(cy-t*s).toFixed(1),x2:(cx+t*c).toFixed(1),y2:(cy+t*s).toFixed(1)}));
 var S=[];e.z.forEach(function(z){var x=cx+z[0]*u,y=cy-z[1]*u,d=z[0]*Math.cos(r)+z[1]*Math.sin(r);S.push(d);
  svg.appendChild(el('line',{class:'pc-d',x1:x.toFixed(1),y1:y.toFixed(1),x2:(cx+d*u*c).toFixed(1),y2:(cy+d*u*s).toFixed(1)}));});
 S.forEach(function(d){svg.appendChild(el('circle',{class:'pc-s',cx:(cx+d*u*c).toFixed(1),cy:(cy+d*u*s).toFixed(1),r:4.5}));});
 e.z.forEach(function(z){svg.appendChild(el('circle',{class:'pc-p',cx:(cx+z[0]*u).toFixed(1),cy:(cy-z[1]*u).toFixed(1),r:5}));});
 var sx=hz?408:180,sy=hz?150:410,v=hz?48:60;
 svg.appendChild(tx('pc-e b',sx,sy-44,'La sombra, vista de frente'));
 var a=Math.min.apply(null,S),b=Math.max.apply(null,S);
 svg.appendChild(el('line',{class:'pc-l',x1:sx-2.55*v,y1:sy,x2:sx+2.55*v,y2:sy}));
 svg.appendChild(el('path',{class:'pc-k',d:'M'+(sx+a*v).toFixed(1)+' '+(sy-14)+'v-8H'+(sx+b*v).toFixed(1)+'v8'}));
 S.forEach(function(d){svg.appendChild(el('circle',{class:'pc-s',cx:(sx+d*v).toFixed(1),cy:sy,r:6}));});
 svg.appendChild(tx('pc-e',sx,sy+30,'conserva el '+p.c.replace(' %',' %')));}
function rows(rw,p,fin){row(rw,'now','SE CONSERVA',p.c);row(rw,'','SE PIERDE',p.f);}
function render(){var N=NN(),fin=st===N-1,p=E[ei].pasos[st],svg=$('pc-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,null,fin);
 var rw=$('pc-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('pc-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('pc-narr');nr.textContent='';
 ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);nr.appendChild(document.createTextNode(p.t));
 var sb=$('pc-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('pc-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('pc-bk').disabled=st===0;$('pc-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('pc-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function next(){if(st>=NN()-1){stop();return;}st++;render();}
function reset(){stop();st=0;render();}
E.forEach(function(x,j){var b=ap($('pc-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('pc-rs').onclick=reset;
$('pc-bk').onclick=function(){stop();if(st>0){st--;render();}};
$('pc-fw').onclick=function(){stop();next();};
$('pc-sb').oninput=function(){stop();st=Math.min(NN()-1,+this.value);render();};
$('pc-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1)next();else stop();},1500);};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('pc-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__pc={go:function(n){stop();st=n;render();},ex:function(j){ei=j;reset();},next:next,state:function(){return {st:st,ei:ei,n:NN(),ne:E.length};}};
}catch(e){var n=document.getElementById('pc-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
