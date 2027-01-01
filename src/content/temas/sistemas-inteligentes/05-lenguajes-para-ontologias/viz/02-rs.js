(function(){try{
var root=document.getElementById('rs');if(!root)return;
var $=function(x){return document.getElementById(x)},ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"L":[["alm:CajaPesada","el nombre de la clase",0],["owl:equivalentClass [","es lo mismo que…",1],["owl:intersectionOf (","cumplir todo esto a la vez",2],["alm:Caja","ser una caja",3],["[ a owl:Restriction ;","y estar entre lo que…",4],["owl:onProperty alm:pesoKg ;","en la propiedad «peso»",4],["owl:someValuesFrom","tiene algún valor que es…",4],["owl:onDatatype xsd:decimal","un número",5],["xsd:minExclusive 40","mayor que 40",5]],"ej":[{"c":"CAJA PESADA","pasos":[{"h":"EL NOMBRE","t":"Empezamos por la palabra que queremos definir: «caja pesada».","i":0},{"h":"ES LO MISMO QUE","t":"La equivalencia vale en los dos sentidos. Toda caja pesada cumple lo de dentro, y todo lo que lo cumpla es una caja pesada.","i":1},{"h":"LAS DOS COSAS A LA VEZ","t":"Dentro hay una lista de condiciones, y hay que cumplirlas todas. Turtle escribe las listas entre paréntesis.","i":2},{"h":"PRIMERA CONDICIÓN","t":"Ser una caja. Una carretilla de 900 kilos no es una caja pesada.","i":3},{"h":"SEGUNDA CONDICIÓN","t":"Es una restricción: el conjunto de todo lo que tiene algún peso de cierto tipo. No tiene nombre, y por eso va entre corchetes.","i":4},{"h":"DE QUÉ TIPO","t":"El peso tiene que ser un número mayor que 40. «Mayor» es estricto: una caja de 40 kilos justos no entra.","i":5},{"h":"LA DEFINICIÓN COMPLETA","t":"De fuera adentro: caja pesada es lo mismo que una caja que tiene algún peso mayor que 40.","i":9}]}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var ei=0,st=0,timer=null;
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function NN(){return E[ei].pasos.length;}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;return e;}
function tg(c,x,y,t){var g=el('g',{class:'pv-tg'});g.appendChild(tx(c,x,y,t));return g;}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function row(par,c,l,r){var d=ap(par,'div','pv-row'+(c?' '+c:''));ap(d,'span','',l);ap(d,'b','',r);return d;}
function bx(svg,c,x,y,w,h,t,ty,on,past){var g=el('g',{class:'rs-g'+(on?' on':past?' ya':'')});g.appendChild(el('rect',{class:'rs-b',x:x,y:y,width:w,height:h,rx:4}));svg.appendChild(g);svg.appendChild(tg('rs-t'+(on?' on':''),x+w/2,ty,t));}
function stage(svg,k,p,q,fin){var hz=k==='hz',W=hz?520:340,H=hz?250:366,i=p.i,f=i===9,o=function(n){return f||i===n;},y=function(n){return i>=n;};svg.setAttribute('viewBox','0 0 '+W+' '+H);
 if(hz){bx(svg,'',6,86,112,78,'Caja pesada',131,o(0),y(0));svg.appendChild(tg('rs-t'+(o(1)?' on':''),159,120,'es lo'));svg.appendChild(tg('rs-t'+(o(1)?' on':''),159,140,'mismo que'));
  bx(svg,'',200,10,314,230,'todo esto a la vez',36,o(2),y(2));bx(svg,'',210,52,100,172,'ser una caja',143,o(3),y(3));bx(svg,'',320,52,184,172,'tener algún peso que sea',80,o(4),y(4));bx(svg,'',328,104,168,104,'un número mayor que 40',161,o(5),y(5));}
 else{bx(svg,'',80,8,180,46,'Caja pesada',37,o(0),y(0));svg.appendChild(tg('rs-t'+(o(1)?' on':''),170,80,'es lo mismo que'));
  bx(svg,'',10,98,320,260,'todo esto a la vez',124,o(2),y(2));bx(svg,'',26,140,288,48,'ser una caja',170,o(3),y(3));bx(svg,'',26,202,288,142,'tener algún peso que sea',230,o(4),y(4));bx(svg,'',46,248,248,78,'un número mayor que 40',292,o(5),y(5));}}
function rows(rw,p,fin){D.L.forEach(function(x){row(rw,p.i===9||x[2]===p.i?'now':'',x[0],x[1]);});}
function render(){var N=NN(),fin=st===N-1,p=E[ei].pasos[st],svg=$('rs-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,null,fin);
 var rw=$('rs-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('rs-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('rs-narr');nr.textContent='';
 ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);nr.appendChild(document.createTextNode(p.t));
 var sb=$('rs-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('rs-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('rs-bk').disabled=st===0;$('rs-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('rs-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function next(){if(st>=NN()-1){stop();return;}st++;render();}
function reset(){stop();st=0;render();}
E.forEach(function(x,j){var b=ap($('rs-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('rs-rs').onclick=reset;
$('rs-bk').onclick=function(){stop();if(st>0){st--;render();}};
$('rs-fw').onclick=function(){stop();next();};
$('rs-sb').oninput=function(){stop();st=Math.min(NN()-1,+this.value);render();};
$('rs-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1)next();else stop();},1500);};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('rs-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__rs={go:function(n){stop();st=n;render();},ex:function(j){ei=j;reset();},next:next,state:function(){return {st:st,ei:ei,n:NN(),ne:E.length};}};
}catch(e){var n=document.getElementById('rs-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
