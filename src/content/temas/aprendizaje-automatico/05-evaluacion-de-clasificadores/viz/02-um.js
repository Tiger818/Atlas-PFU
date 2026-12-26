(function(){try{
var root=document.getElementById('um');if(!root)return;
var $=function(x){return document.getElementById(x)},ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"ta":[86,72,55,44,37,26,22,9],"bi":[66,42,32,29,24,17,14,12,10,8,2,1],"ej":[{"c":"NO AVISAR CUESTA 15 €","pasos":[{"h":"AVISAR DESDE EL 50 %","t":"Cada punto es un envío, colocado según el riesgo que le da el modelo. A la derecha de la raya se avisa. Se escapan cinco de los ocho retrasos, y a 15 € cada uno.","u":50,"vp":"3 de 8","fp":"1","av":"4 · cuestan 12 €","fn":"5 · cuestan 75 €","c":"87 €"},{"h":"AVISAR DESDE EL 35 %","t":"La raya se mueve a la izquierda. Entran dos retrasos más y una falsa alarma. El gasto baja.","u":35,"vp":"5 de 8","fp":"2","av":"7 · cuestan 21 €","fn":"3 · cuestan 45 €","c":"66 €"},{"h":"AVISAR DESDE EL 20 %","t":"Es el umbral que sale de los precios: 3 entre 15. Otros dos retrasos detectados a cambio de tres falsas alarmas. Es el gasto más bajo.","u":20,"vp":"7 de 8","fp":"5","av":"12 · cuestan 36 €","fn":"1 · cuestan 15 €","c":"51 €"},{"h":"AVISAR DESDE EL 5 %","t":"Ya no se escapa ninguno. Pero para encontrar el último retraso, que valía 15 €, se han pagado seis avisos, 18 €.","u":5,"vp":"8 de 8","fp":"10","av":"18 · cuestan 54 €","fn":"0 · cuestan 0 €","c":"54 €"}]},{"c":"NO AVISAR CUESTA 5 €","pasos":[{"h":"AVISAR DESDE EL 20 %","t":"Los mismos envíos y el mismo modelo. Solo ha cambiado un precio: ahora un retraso sin avisar cuesta 5 €.","u":20,"vp":"7 de 8","fp":"5","av":"12 · cuestan 36 €","fn":"1 · cuestan 5 €","c":"41 €"},{"h":"AVISAR DESDE EL 40 %","t":"Al subir la raya se escapan más retrasos, y aun así se gasta menos. Los avisos sobrantes pesaban más.","u":40,"vp":"4 de 8","fp":"2","av":"6 · cuestan 18 €","fn":"4 · cuestan 20 €","c":"38 €"},{"h":"AVISAR DESDE EL 60 %","t":"Es el umbral que sale de estos precios: 3 entre 5. Aquí gasta casi lo mismo que el del 40 %. Con veinte envíos, un caso basta para mover la cuenta.","u":60,"vp":"2 de 8","fp":"1","av":"3 · cuestan 9 €","fn":"6 · cuestan 30 €","c":"39 €"}]}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null;
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].pasos.length;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function tg(c,x,y,t){var g=el('g',{class:'pv-tg'});g.appendChild(tx(c,x,y,t));return g;}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function row(par,c,l,r){var d=ap(par,'div','pv-row'+(c?' '+c:''));ap(d,'span','',l);ap(d,'b','',r);return d;}
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?584:360,H=270,L=14,R=W-14,T=40,B=H-46;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var X=function(v){return L+v/100*(R-L);},m=(T+B)/2;
 svg.appendChild(el('rect',{class:'um-z',x:X(p.u).toFixed(1),y:T-6,width:(R-X(p.u)).toFixed(1),height:B-T+6}));
 svg.appendChild(tx('um-e b i',L,18,'NO SE AVISA'));svg.appendChild(tx('um-e b d',R,18,'SE AVISA'));
 var fila=function(L0,y,late){L0.forEach(function(v,i){var av=v>=p.u,er=late?!av:av,cy=y+(i%2?11:-11);
  if(er)svg.appendChild(el('circle',{class:'um-r',cx:X(v).toFixed(1),cy:cy,r:hz?9.5:8}));
  svg.appendChild(late?el('circle',{class:'um-t',cx:X(v).toFixed(1),cy:cy,r:5.5}):el('rect',{class:'um-b',x:(X(v)-4.5).toFixed(1),y:cy-4.5,width:9,height:9}));});};
 svg.appendChild(tx('um-e d',R-6,T+12,'Llegaron tarde'));fila(D.ta,T+48,true);
 svg.appendChild(el('line',{class:'um-g',x1:L,y1:m,x2:R,y2:m}));
 svg.appendChild(tx('um-e d',R-6,m+19,'Llegaron a tiempo'));fila(D.bi,m+56,false);
 svg.appendChild(el('line',{class:'um-l',x1:X(p.u),y1:T-6,x2:X(p.u),y2:B-1}));
 svg.appendChild(el('line',{class:'um-g',x1:L,y1:B,x2:R,y2:B}));
 [0,25,50,75,100].forEach(function(v){svg.appendChild(tx('um-e'+(v===0?' i':v===100?' d':''),X(v),B+20,v+' %'));});
 svg.appendChild(tx('um-e',W/2,H-6,'Riesgo de retraso según el modelo'));}
function rows(rw,p,fin){row(rw,'','RETRASOS DETECTADOS',p.vp);row(rw,'','FALSAS ALARMAS',p.fp);row(rw,'','AVISOS, A 3 €',p.av);row(rw,'','RETRASOS QUE SE ESCAPAN',p.fn);row(rw,'sep now','GASTO TOTAL',p.c);}
function render(){var N=NN(),fin=st===N-1,p=E[ei].pasos[st],svg=$('um-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,null,fin);
 var rw=$('um-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('um-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('um-narr');nr.textContent='';
 ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);nr.appendChild(document.createTextNode(p.t));
 var sb=$('um-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('um-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('um-bk').disabled=st===0;$('um-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('um-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function next(){if(st>=NN()-1){stop();return;}st++;render();}
function reset(){stop();st=0;render();}
E.forEach(function(x,j){var b=ap($('um-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('um-rs').onclick=reset;
$('um-bk').onclick=function(){stop();if(st>0){st--;render();}};
$('um-fw').onclick=function(){stop();next();};
$('um-sb').oninput=function(){stop();st=Math.min(NN()-1,+this.value);render();};
$('um-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1)next();else stop();},1500);};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('um-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__um={go:function(n){stop();st=n;render();},ex:function(j){ei=j;reset();},next:next,state:function(){return {st:st,ei:ei,n:NN(),ne:E.length};}};
}catch(e){var n=document.getElementById('um-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
