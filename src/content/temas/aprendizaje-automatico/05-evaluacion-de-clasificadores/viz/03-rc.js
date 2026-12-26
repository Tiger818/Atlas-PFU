(function(){try{
var root=document.getElementById('rc');if(!root)return;
var $=function(x){return document.getElementById(x)},ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"pr":[91,84,77,69,58,52,44,37,29,21,13,5],"ej":[{"c":"UN BUEN ORDEN","d":[1,1,0,1,0,1,0,0,1,0,0,0],"pasos":[{"h":"SIN AVISAR A NADIE","t":"Doce envíos, del más sospechoso al menos. La curva empieza abajo a la izquierda: ningún retraso detectado y ninguna falsa alarma.","n":0,"a":0,"r":["0 de 5","0 de 7","—"]},{"h":"SE AVISA A LOS 2 PRIMEROS","t":"Los dos llegaron tarde. Por cada retraso detectado, la curva sube un escalón.","n":2,"a":0,"r":["2 de 5","0 de 7","—"]},{"h":"SE AVISA A 3","t":"El tercero llegó a tiempo. Es una falsa alarma, y la curva avanza a la derecha.","n":3,"a":0,"r":["2 de 5","1 de 7","—"]},{"h":"SE AVISA A 6","t":"Con seis avisos se han detectado cuatro retrasos, a cambio de dos falsas alarmas.","n":6,"a":0,"r":["4 de 5","2 de 7","—"]},{"h":"SE AVISA A 9","t":"Para llegar al último retraso ha habido que aceptar dos falsas alarmas más.","n":9,"a":0,"r":["5 de 5","4 de 7","—"]},{"h":"SE AVISA A TODOS","t":"La curva termina siempre arriba a la derecha. Cada cuadro de debajo es una pareja de retraso y puntual bien ordenada: 28 de 35.","n":12,"a":1,"r":["5 de 5","7 de 7","28 de 35 cuadros · 0,80"]}],"pares":28},{"c":"EL ORDEN PERFECTO","d":[1,1,1,1,1,0,0,0,0,0,0,0],"pasos":[{"h":"SIN AVISAR A NADIE","t":"Los cinco retrasos están al principio de la lista.","n":0,"a":0,"r":["0 de 5","0 de 7","—"]},{"h":"SE AVISA A 5","t":"Se detectan los cinco sin ninguna falsa alarma. La curva toca la mejor esquina, arriba a la izquierda.","n":5,"a":0,"r":["5 de 5","0 de 7","—"]},{"h":"SE AVISA A TODOS","t":"El área es el cuadro entero. En un problema real, un resultado así pide buscar una fuga de datos.","n":12,"a":1,"r":["5 de 5","7 de 7","35 de 35 cuadros · 1,00"]}],"pares":35},{"c":"EL ORDEN AL REVÉS","d":[0,0,0,1,0,0,1,0,1,0,1,1],"pasos":[{"h":"SIN AVISAR A NADIE","t":"Los doce envíos del primer ejemplo, ordenados al revés: lo más tranquilo, delante.","n":0,"a":0,"r":["0 de 5","0 de 7","—"]},{"h":"SE AVISA A 6","t":"Cinco de los seis primeros avisos son falsas alarmas. La curva va por debajo de la diagonal.","n":6,"a":0,"r":["1 de 5","5 de 7","—"]},{"h":"SE AVISA A TODOS","t":"Quedan 7 cuadros de 35: 0,20. Son justo los que le faltaban al primer ejemplo. Dando la vuelta a la lista se recupera el 0,80.","n":12,"a":1,"r":["5 de 5","7 de 7","7 de 35 cuadros · 0,20"]}],"pares":7}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null;
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].pasos.length;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function tg(c,x,y,t){var g=el('g',{class:'pv-tg'});g.appendChild(tx(c,x,y,t));return g;}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function row(par,c,l,r){var d=ap(par,'div','pv-row'+(c?' '+c:''));ap(d,'span','',l);ap(d,'b','',r);return d;}
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?584:360,H=hz?344:640,e=E[ei],T=32,rh=hz?24:22;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var x0=hz?2:62;
 svg.appendChild(tx('rc-e b i',x0,16,'Riesgo y resultado'));
 e.d.forEach(function(r,i){var y=T+i*rh,av=i<p.n;
  if(av)svg.appendChild(el('rect',{class:'rc-a',x:x0,y:y,width:204,height:rh-3}));
  svg.appendChild(tx('rc-e d'+(av?' b':''),x0+48,y+rh/2+3,D.pr[i]+' %'));
  svg.appendChild(r?el('circle',{class:'rc-t',cx:x0+72,cy:y+rh/2-1.5,r:6}):el('rect',{class:'rc-b',x:x0+67,y:y+rh/2-6.5,width:10,height:10}));
  svg.appendChild(tx('rc-e i'+(av?' b':''),x0+90,y+rh/2+3,r?'llegó tarde':'llegó a tiempo'));});
 var L=hz?278:46,t=hz?32:T+12*rh+46,cw=287/7,ch=250/5,R=L+7*cw,B=t+5*ch;
 svg.appendChild(tx('rc-e b i',hz?L-36:10,t-16,'Retrasos detectados'));
 var h=0,x=0,P='M'+L+' '+B,sq=[];
 e.d.slice(0,p.n).forEach(function(r){if(r){h++;P+='V'+(B-h*ch).toFixed(1);}else{for(var j=0;j<h;j++)sq.push([x,j]);x++;P+='H'+(L+x*cw).toFixed(1);}});
 if(p.a)sq.forEach(function(s){svg.appendChild(el('rect',{class:'rc-q',x:(L+s[0]*cw+2).toFixed(1),y:(B-(s[1]+1)*ch+2).toFixed(1),width:(cw-4).toFixed(1),height:(ch-4).toFixed(1)}));});
 for(var i=0;i<=7;i++)svg.appendChild(el('line',{class:'rc-g',x1:(L+i*cw).toFixed(1),y1:t,x2:(L+i*cw).toFixed(1),y2:B}));
 for(i=0;i<=5;i++){svg.appendChild(el('line',{class:'rc-g',x1:L,y1:(B-i*ch).toFixed(1),x2:R.toFixed(1),y2:(B-i*ch).toFixed(1)}));if(i)svg.appendChild(tx('rc-e d',L-12,B-i*ch+4,String(i)));}
 for(i=0;i<=7;i++)svg.appendChild(tx('rc-e',L+i*cw-(i?0:9),B+22,String(i)));
 svg.appendChild(tx('rc-e b',(L+R)/2,B+44,'Falsas alarmas'));
 svg.appendChild(el('line',{class:'rc-z',x1:L,y1:B,x2:R.toFixed(1),y2:t}));
 if(p.n)svg.appendChild(el('path',{class:'rc-l',d:P}));
 svg.appendChild(el('circle',{class:'rc-p',cx:(L+x*cw).toFixed(1),cy:(B-h*ch).toFixed(1),r:7}));}
function rows(rw,p,fin){row(rw,'','RETRASOS DETECTADOS',p.r[0]);row(rw,'','FALSAS ALARMAS',p.r[1]);row(rw,p.a?'sep now':'sep','ÁREA DEBAJO DE LA CURVA',p.r[2]);}
function render(){var N=NN(),fin=st===N-1,p=E[ei].pasos[st],svg=$('rc-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,null,fin);
 var rw=$('rc-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('rc-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('rc-narr');nr.textContent='';
 ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);nr.appendChild(document.createTextNode(p.t));
 var sb=$('rc-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('rc-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('rc-bk').disabled=st===0;$('rc-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('rc-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function next(){if(st>=NN()-1){stop();return;}st++;render();}
function reset(){stop();st=0;render();}
E.forEach(function(x,j){var b=ap($('rc-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('rc-rs').onclick=reset;
$('rc-bk').onclick=function(){stop();if(st>0){st--;render();}};
$('rc-fw').onclick=function(){stop();next();};
$('rc-sb').oninput=function(){stop();st=Math.min(NN()-1,+this.value);render();};
$('rc-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1)next();else stop();},1500);};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('rc-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__rc={go:function(n){stop();st=n;render();},ex:function(j){ei=j;reset();},next:next,state:function(){return {st:st,ei:ei,n:NN(),ne:E.length};}};
}catch(e){var n=document.getElementById('rc-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
