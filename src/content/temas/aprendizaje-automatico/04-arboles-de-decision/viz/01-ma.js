(function(){try{
var root=document.getElementById('ma');if(!root)return;
var $=function(x){return document.getElementById(x)},ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"ej":[{"c":"PESADO Y LEJOS","p":[[50.0,345,1],[52.0,30,0],[45.0,95,0],[5.0,295,0],[6.0,370,0],[21.0,255,0],[51.0,270,1],[55.0,225,1],[32.0,160,1],[46.0,325,1],[21.0,70,0],[48.0,355,1],[48.0,50,0],[7.0,50,0],[56.0,25,0],[22.0,240,0],[13.0,205,0],[32.0,155,1],[37.0,235,1],[4.0,300,0],[11.0,230,0],[22.0,300,0],[15.0,155,0],[36.0,350,1],[8.0,230,0],[43.0,70,0],[29.0,185,0],[19.0,280,0],[56.0,305,1],[57.0,55,0],[53.0,295,1],[56.0,255,1],[8.0,250,0],[22.0,350,0],[11.0,125,0],[29.0,130,0],[54.0,280,1],[32.0,325,1],[55.0,205,1],[40.0,55,0],[10.0,105,0],[56.0,135,0],[39.0,195,1],[34.0,300,1],[14.0,125,0],[51.0,340,1],[50.0,185,1],[48.0,280,0],[7.0,340,0],[41.0,80,0],[56.0,55,0],[36.0,350,1],[32.0,35,1],[58.0,220,1],[55.0,135,0],[51.0,25,0],[57.0,230,1],[26.0,30,0],[20.0,390,0],[14.0,290,0],[32.0,310,1],[56.0,270,1],[40.0,160,1],[48.0,280,1],[42.0,320,1],[52.0,385,0],[14.0,100,0],[11.0,335,0],[45.0,370,1],[24.0,125,0]],"pasos":[{"h":"SIN PREGUNTAS","t":"Setenta envíos y ninguna pregunta. La mayoría salió a tiempo, así que el árbol responde siempre «a tiempo» y falla los 29 que se retrasaron.","r":[[0,60,0,400,0,70,29,45.0,230.0]],"n":[[0.5,0,"",1,0,-1]],"a":"41 de 70"},{"h":"PRIMERA PREGUNTA","t":"La primera pregunta es por el peso y parte el mapa con una línea vertical. A la izquierda, los 27 ligeros llegaron a tiempo: esa parte ya está resuelta.","r":[[0,30.5,0,400,0,27,0,6.86,170.0],[30.5,60,0,400,1,43,29,45.25,230.0]],"n":[[0.5,0,"peso ≤ 30,5",0,0,-1],[0.25,1,"",1,0,0],[0.75,1,"",2,1,0]],"a":"56 de 70"},{"h":"SEGUNDA PREGUNTA","t":"Solo se corta el lado derecho, ahora por la distancia, con una línea horizontal. Casi todos los retrasos quedan arriba.","r":[[0,30.5,0,400,0,27,0,6.86,170.0],[30.5,60,0,145.0,0,13,1,51.89,90.62],[30.5,60,145.0,400,1,30,28,45.25,227.88]],"n":[[0.4167,0,"peso ≤ 30,5",0,0,-1],[0.1667,1,"",1,0,0],[0.6667,1,"km ≤ 145",0,0,0],[0.5,2,"",2,0,2],[0.8333,2,"",3,1,2]],"a":"67 de 70"},{"h":"TERCERA PREGUNTA","t":"Acierta uno más, y a qué precio: la región 2 contiene un solo envío. El árbol ha escrito una regla para una casualidad.","r":[[0,30.5,0,400,0,27,0,6.86,170.0],[30.5,36.0,0,145.0,1,1,1,33.25,61.62],[36.0,60,0,145.0,0,12,0,52.2,94.25],[30.5,60,145.0,400,1,30,28,45.25,227.88]],"n":[[0.4062,0,"peso ≤ 30,5",0,0,-1],[0.125,1,"",1,0,0],[0.6875,1,"km ≤ 145",0,0,0],[0.5,2,"peso ≤ 36",0,0,2],[0.375,3,"",2,1,3],[0.625,3,"",3,0,3],[0.875,2,"",4,1,2]],"a":"68 de 70"}]},{"c":"FRONTERA INCLINADA","p":[[51.0,60,0],[19.0,355,1],[36.0,240,1],[46.0,310,1],[42.0,240,1],[53.0,225,1],[50.0,310,1],[54.0,245,1],[4.0,205,0],[27.0,220,0],[30.0,225,1],[7.0,140,0],[3.0,265,0],[49.0,165,1],[57.0,260,1],[46.0,195,1],[20.0,295,1],[42.0,275,1],[19.0,25,0],[44.0,305,1],[18.0,350,1],[46.0,135,1],[57.0,290,1],[57.0,330,1],[52.0,200,1],[53.0,60,1],[42.0,290,1],[33.0,330,1],[54.0,130,1],[8.0,95,0],[23.0,300,1],[36.0,205,1],[29.0,15,0],[47.0,85,0],[14.0,95,0],[6.0,230,0],[10.0,220,0],[56.0,205,1],[10.0,140,0],[15.0,160,0],[24.0,200,0],[37.0,225,1],[46.0,225,1],[7.0,280,0],[54.0,390,1],[45.0,295,1],[21.0,195,0],[13.0,380,1],[36.0,60,0],[36.0,370,1],[18.0,200,0],[12.0,195,0],[45.0,335,1],[40.0,240,1],[47.0,320,1],[15.0,150,0],[43.0,220,1],[7.0,255,0],[3.0,100,0],[13.0,300,0],[46.0,70,0],[33.0,60,0],[37.0,110,0],[36.0,320,1],[38.0,190,1],[21.0,25,0],[43.0,85,0],[4.0,225,0],[24.0,35,0],[6.0,130,0]],"pasos":[{"h":"LA REGLA VERDADERA","t":"Otros setenta envíos. Aquí hay retraso cuando el peso y la distancia, sumados, pasan de un límite: es la línea inclinada.","r":[[0,60,0,400,1,70,38,25.5,120.0]],"n":[[0.5,0,"",1,1,-1]],"a":"38 de 70"},{"h":"UN CORTE","t":"El árbol no puede trazar esa línea. Su primer corte es vertical, por el peso.","r":[[0,29.5,0,400,0,30,5,22.12,120.0],[29.5,60,0,400,1,40,33,34.84,150.0]],"n":[[0.5,0,"peso ≤ 29,5",0,0,-1],[0.25,1,"",1,0,0],[0.75,1,"",2,1,0]],"a":"58 de 70"},{"h":"DOS CORTES","t":"El segundo es horizontal: entre los pesados, aparta los que van cerca.","r":[[0,29.5,0,400,0,30,5,22.12,120.0],[29.5,60,0,120.0,0,8,1,41.7,36.0],[29.5,60,120.0,400,1,32,32,51.61,351.0]],"n":[[0.4167,0,"peso ≤ 29,5",0,0,-1],[0.1667,1,"",1,0,0],[0.6667,1,"km ≤ 120",0,0,0],[0.5,2,"",2,0,2],[0.8333,2,"",3,1,2]],"a":"64 de 70"},{"h":"TRES CORTES","t":"El tercero corta el lado de los ligeros, para apartar los que van muy lejos. La frontera empieza a parecer una escalera.","r":[[0,29.5,0,287.5,0,24,0,22.12,115.0],[0,29.5,287.5,400,1,6,5,7.38,340.94],[29.5,60,0,120.0,0,8,1,41.7,36.0],[29.5,60,120.0,400,1,32,32,51.61,351.0]],"n":[[0.5,0,"peso ≤ 29,5",0,0,-1],[0.25,1,"km ≤ 287,5",0,0,0],[0.125,2,"",1,0,1],[0.375,2,"",2,1,1],[0.75,1,"km ≤ 120",0,0,0],[0.625,2,"",3,0,4],[0.875,2,"",4,1,4]],"a":"68 de 70"},{"h":"CUATRO CORTES","t":"Cuatro cortes para imitar una sola recta, y todavía falla uno. Con fronteras inclinadas, el árbol gasta muchas preguntas.","r":[[0,29.5,0,287.5,0,24,0,22.12,115.0],[0,29.5,287.5,400,1,6,5,7.38,340.94],[29.5,52.0,0,120.0,0,7,0,41.88,36.0],[52.0,60,0,120.0,1,1,1,56.0,27.0],[29.5,60,120.0,400,1,32,32,51.61,351.0]],"n":[[0.475,0,"peso ≤ 29,5",0,0,-1],[0.2,1,"km ≤ 287,5",0,0,0],[0.1,2,"",1,0,1],[0.3,2,"",2,1,1],[0.75,1,"km ≤ 120",0,0,0],[0.6,2,"peso ≤ 52",0,0,4],[0.5,3,"",3,0,5],[0.7,3,"",4,1,5],[0.9,2,"",5,1,4]],"a":"69 de 70"}],"d":1}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null;
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].pasos.length;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function tg(c,x,y,t){var g=el('g',{class:'pv-tg'});g.appendChild(tx(c,x,y,t));return g;}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function row(par,c,l,r){var d=ap(par,'div','pv-row'+(c?' '+c:''));ap(d,'span','',l);ap(d,'b','',r);return d;}
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?584:360,H=hz?352:560,e=E[ei],L=30,R=hz?300:W-8,T=26,B=hz?H-34:290;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var X=function(v){return L+v/60*(R-L);},Y=function(v){return B-v/400*(B-T);};
 svg.appendChild(tx('ma-e b i',L,16,'El mapa'));
 p.r.forEach(function(r,i){svg.appendChild(el('rect',{class:'ma-r'+(r[4]?' t':''),x:X(r[0]).toFixed(1),y:Y(r[3]).toFixed(1),width:(X(r[1])-X(r[0])).toFixed(1),height:(Y(r[2])-Y(r[3])).toFixed(1)}));});
 if(e.d)svg.appendChild(el('line',{class:'ma-d',x1:X(0),y1:Y(400),x2:X(60),y2:Y(0)}));
 e.p.forEach(function(d){var x=X(d[0]),y=Y(d[1]);svg.appendChild(d[2]?el('path',{class:'ma-x',d:'M'+(x-4).toFixed(1)+' '+(y-4).toFixed(1)+'l8 8m0 -8l-8 8'}):el('circle',{class:'ma-o',cx:x.toFixed(1),cy:y.toFixed(1),r:3.8}));});
 if(p.r.length>1)p.r.forEach(function(r,i){var x=X(r[7]),y=Y(r[8]);svg.appendChild(el('rect',{class:'ma-n',x:(x-10).toFixed(1),y:(y-11).toFixed(1),width:20,height:22,rx:2}));svg.appendChild(tx('ma-e b',x,y+5,String(i+1)));});
 [0,15,30,45,60].forEach(function(v){svg.appendChild(tx('ma-e',X(v),B+16,String(v)));});svg.appendChild(tx('ma-e',(L+R)/2,B+31,'Peso (kg)'));
 var g=el('text',{class:'ma-e',transform:'translate(18 '+(T+B)/2+') rotate(-90)'});g.textContent='Distancia (km)';svg.appendChild(g);
 var l=hz?322:14,r=W-6,t=hz?26:352,n=p.n,dep=Math.max.apply(null,e.pasos[e.pasos.length-1].n.map(function(z){return z[1];})),dy=Math.min(74,((hz?B+14:H-22)-t-34)/Math.max(dep,1)),
 NX=function(z){return l+z[0]*(r-l);},NY=function(z){return t+26+z[1]*dy;};
 svg.appendChild(tx('ma-e b i',l,t-10,'El árbol'));
 n.forEach(function(z){if(z[5]<0)return;var a=n[z[5]];svg.appendChild(el('line',{class:'ma-l',x1:NX(a).toFixed(1),y1:(NY(a)+12).toFixed(1),x2:NX(z).toFixed(1),y2:(NY(z)-13).toFixed(1)}));});
 n.forEach(function(z){if(z[5]!==0)return;var a=n[0],iz=z[0]<a[0];svg.appendChild(tx('ma-e '+(iz?'d':'i'),(NX(a)+NX(z))/2+(iz?-8:8),(NY(a)+NY(z))/2-2,iz?'sí':'no'));});
 n.forEach(function(z){var x=NX(z),y=NY(z),w=z[2]?z[2].length*6.6+12:p.r.length>1?24:86;svg.appendChild(el('rect',{class:'ma-b'+(z[2]?'':z[4]?' h t':' h'),x:(x-w/2).toFixed(1),y:(y-13).toFixed(1),width:w,height:26,rx:2}));
  svg.appendChild(tx('ma-e s',x,y+5,z[2]||(p.r.length>1?String(z[3]):z[4]?'retraso':'a tiempo')));});}
function rows(rw,p,fin){p.r.forEach(function(r,i){row(rw,'',p.r.length>1?'REGIÓN '+(i+1)+' · '+(r[4]?'RETRASO':'A TIEMPO'):'TODO EL MAPA · '+(r[4]?'RETRASO':'A TIEMPO'),r[6]+' de '+r[5]+' con retraso');});for(var i=p.r.length;i<E[ei].pasos[E[ei].pasos.length-1].r.length;i++)row(rw,'','REGIÓN '+(i+1),'—');row(rw,'sep now','ACIERTA',p.a);}
function render(){var N=NN(),fin=st===N-1,p=E[ei].pasos[st],svg=$('ma-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,null,fin);
 var rw=$('ma-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('ma-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('ma-narr');nr.textContent='';
 ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);nr.appendChild(document.createTextNode(p.t));
 var sb=$('ma-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('ma-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('ma-bk').disabled=st===0;$('ma-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('ma-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function next(){if(st>=NN()-1){stop();return;}st++;render();}
function reset(){stop();st=0;render();}
E.forEach(function(x,j){var b=ap($('ma-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('ma-rs').onclick=reset;
$('ma-bk').onclick=function(){stop();if(st>0){st--;render();}};
$('ma-fw').onclick=function(){stop();next();};
$('ma-sb').oninput=function(){stop();st=Math.min(NN()-1,+this.value);render();};
$('ma-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1)next();else stop();},1500);};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('ma-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__ma={go:function(n){stop();st=n;render();},ex:function(j){ei=j;reset();},next:next,state:function(){return {st:st,ei:ei,n:NN(),ne:E.length};}};
}catch(e){var n=document.getElementById('ma-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
