(function(){try{
var root=document.getElementById('sq');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var D={"cand":["C-17","C-08","C-30","F-1"],"ej":[{"c":"PESA MÁS DE 40","cols":[{"r":"ES UNA CAJA","v":["caja","caja","caja","carretilla"]},{"r":"TIENE PESO","v":["46 kg","3 kg","no consta","no consta"]},{"r":"PASA DE 40","v":["46, sí","3, no","",""]}],"vivos":[[0,1,2,3],[0,1,2],[0,1],[0]],"pasos":[{"h":"CUATRO CANDIDATOS","t":"Queremos las cajas de más de 40 kilos. Al empezar, cualquier cosa del grafo puede ser la respuesta.","k":0,"l":"","n":["C-17","C-08","C-30","F-1"]},{"h":"LÍNEA 1","t":"La variable ?caja solo puede valer algo que conste como caja. F-1 es una carretilla y se descarta.","k":1,"l":"?caja a alm:Caja","n":["C-17","C-08","C-30"]},{"h":"LÍNEA 2","t":"C-30 es una caja, pero no consta su peso. No hay ninguna tripleta que encaje, así que sale de la lista.","k":2,"l":"?caja alm:pesoKg ?kg","n":["C-17","C-08"]},{"h":"LÍNEA 3","t":"El filtro no busca tripletas: compara los valores ya encontrados.","k":3,"l":"FILTER (?kg > 40)","n":["C-17"]},{"h":"EL RESULTADO","t":"La respuesta es C-17, con 46 kilos.","k":3,"l":"","n":["C-17"]}],"qs":[{"k":2,"l":"?caja alm:pesoKg ?kg","q":"¿Qué candidatos siguen después de esta línea?","p":"Comprueba en la tabla quién cumple la línea marcada.","ops":["C-17","C-17, C-08 y C-30","C-17 y C-08"],"ans":2,"mal":"Cada línea tiene que encajar con una tripleta que exista. Mira si todas las cajas tienen peso.","sol":"Siguen: C-17 y C-08."}]},{"c":"CON OPTIONAL","cols":[{"r":"ES UNA CAJA","v":["caja","caja","caja","carretilla"]},{"r":"SU PESO, SI ESTÁ","v":["46 kg","3 kg","vacío","no consta"]}],"vivos":[[0,1,2,3],[0,1,2],[0,1,2]],"pasos":[{"h":"CUATRO CANDIDATOS","t":"Ahora queremos un listado de todas las cajas, con su peso si lo tienen.","k":0,"l":"","n":["C-17","C-08","C-30","F-1"]},{"h":"LÍNEA 1","t":"Igual que antes, quedan las tres cajas.","k":1,"l":"?caja a alm:Caja","n":["C-17","C-08","C-30"]},{"h":"LÍNEA 2","t":"OPTIONAL trae el peso cuando está. Si no está, deja el hueco vacío y no descarta a nadie.","k":2,"l":"OPTIONAL { ?caja alm:pesoKg ?kg }","n":["C-17","C-08","C-30"]},{"h":"EL RESULTADO","t":"Salen las tres cajas. La fila de C-30 lleva el peso vacío.","k":2,"l":"","n":["C-17","C-08","C-30"]}],"qs":[{"k":2,"l":"OPTIONAL { ?caja alm:pesoKg ?kg }","q":"¿Qué candidatos siguen después de esta línea?","p":"Comprueba en la tabla quién cumple la línea marcada.","ops":["C-17 y C-08","C-17, C-08 y C-30","C-30"],"ans":1,"mal":"OPTIONAL añade datos, pero no elimina filas.","sol":"Siguen: C-17, C-08 y C-30."}]},{"c":"SIN PESO","cols":[{"r":"ES UNA CAJA","v":["caja","caja","caja","carretilla"]},{"r":"NO TIENE PESO","v":["46 kg","3 kg","no consta",""]}],"vivos":[[0,1,2,3],[0,1,2],[2]],"pasos":[{"h":"CUATRO CANDIDATOS","t":"Por último, las cajas a las que les falta el peso.","k":0,"l":"","n":["C-17","C-08","C-30","F-1"]},{"h":"LÍNEA 1","t":"Quedan las tres cajas.","k":1,"l":"?caja a alm:Caja","n":["C-17","C-08","C-30"]},{"h":"LÍNEA 2","t":"Ahora se descarta a quien sí tiene el dato. Solo queda C-30.","k":2,"l":"FILTER NOT EXISTS { ?caja alm:pesoKg ?kg }","n":["C-30"]},{"h":"EL RESULTADO","t":"La respuesta es C-30, la que hay que llevar a la báscula.","k":2,"l":"","n":["C-30"]}],"qs":[{"k":2,"l":"FILTER NOT EXISTS { ?caja alm:pesoKg ?kg }","q":"¿Qué candidatos siguen después de esta línea?","p":"Comprueba en la tabla quién cumple la línea marcada.","ops":["C-30","C-17 y C-08","C-30 y F-1"],"ans":0,"mal":"F-1 tampoco tiene peso, pero ya se había descartado. ¿Y de las cajas?","sol":"Siguen: C-30."}]}]},E=D.ej,NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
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
function stage(svg,k,p,q,fin){var hz=k==='hz',e=E[ei],nc=e.cols.length,K=q?q.k:p.k,W=hz?520:340,x0=hz?72:50,cw=(W-x0-6)/nc,ch=hz?44:48,y0=40,H=y0+4*ch+8;svg.setAttribute('viewBox','0 0 '+W+' '+H);
 e.cols.forEach(function(c,j){svg.appendChild(tg('sq-h'+(j+1===K&&!fin?' on':''),x0+(j+.5)*cw,24,c.r));});
 D.cand.forEach(function(n,i){var y=y0+i*ch,m=q?K-1:K,vivo=e.vivos[m].indexOf(i)>=0;
  svg.appendChild(tg('sq-n'+(vivo?'':' off'),x0-10,y+ch/2+5,n));
  e.cols.forEach(function(c,j){var ver=j<K&&e.vivos[j].indexOf(i)>=0,ok=ver&&e.vivos[j+1].indexOf(i)>=0,duda=q&&j===K-1;if(!c.v[i])ver=false;
   svg.appendChild(el('rect',{class:'sq-c'+(ver?(duda?' d':ok?' s':' x'):''),x:x0+j*cw+3,y:y+3,width:cw-6,height:ch-6,rx:3}));
   if(ver)svg.appendChild(tg('sq-t'+(ok||duda?'':' x'),x0+(j+.5)*cw,y+ch/2+5,c.v[i]));});});}
function rows(rw,p,fin){var e=E[ei],q=waiting?Q():null,K=q?q.k:p.k;E[ei].pasos.slice(1,-1).forEach(function(s,j){row(rw,j+1===K&&!fin?'now':'',s.l,j<K&&!(q&&j===K-1)?'siguen '+s.n.length:'—');});
 if(!q)row(rw,'sep'+(fin?' now':''),fin?'RESULTADO':'CANDIDATOS',p.n.join(', '));}
function render(){var N=NN(),q=waiting?Q():null,fin=!waiting&&st===N-1,p=E[ei].pasos[st],svg=$('sq-svg'),k=lay();
 svg.textContent='';svg.classList.toggle('nr',k==='nr');svg.classList.toggle('hz',k==='hz');stage(svg,k,p,q,fin);
 var rw=$('sq-rows');rw.textContent='';rows(rw,p,fin);
 root.classList.toggle('pred',pred);root.classList.toggle('ask',waiting);root.classList.toggle('end',fin);
 Array.prototype.forEach.call($('sq-ex').children,function(b,j){b.setAttribute('aria-pressed',String(j===ei));});
 var nr=$('sq-narr');nr.textContent='';
 if(q){ap(nr,'span','nk','PASO '+(q.k+1)+' / '+N+' · PREDICE');ap(nr,'span','qq',q.q);nr.appendChild(document.createTextNode(q.p));
  if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
  var an=ap(nr,'div','pv-ans');q.ops.forEach(function(o,c){var b=ap(an,'button','btn',(c+1)+' · '+o);b.type='button';b.setAttribute('data-c',c);
   if(wrong.indexOf(c)>=0)b.classList.add('no');if(tries>=2&&c===q.ans)b.classList.add('hint');b.addEventListener('click',function(){pick(c);});});}
 else{ap(nr,'span','nk','PASO '+(st+1)+' / '+N+' · '+(fin?'FINAL · ':'')+p.h);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);nr.appendChild(document.createTextNode(p.t));
  if(pred)ap(nr,'span','ph',fin?'RESULTADO · '+score[0]+' DE '+score[1]+' A LA PRIMERA · ELIGE OTRO BOTÓN DE ARRIBA PARA MÁS PREGUNTAS':'PULSA ▶ PARA SEGUIR');}
 $('sq-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('sq-sb');sb.max=N-1;sb.value=st;sb.style.setProperty('--pct',(st/(N-1)*100)+'%');
 var ct=$('sq-ct');ct.textContent='';ap(ct,'b','',String(st+1));ct.appendChild(document.createTextNode('/'+N));
 $('sq-bk').disabled=st===0&&!waiting;$('sq-fw').disabled=st>=N-1;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('sq-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function ask(){var q=Q();if(!q)return;st=q.k-1;waiting=true;tries=0;wrong=[];fb=null;stop();render();}
function next(){if(st>=NN()-1){stop();return;}var q=Q();if(q&&st===q.k-1){if(!waiting)ask();else{stop();nudge();}return;}fb=null;st++;render();}
function pick(c){if(!waiting)return;var q=Q(),had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.pv-ans');
 if(c===q.ans){score[1]++;if(!tries)score[0]++;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:''};waiting=false;tries=0;wrong=[];st=q.k;qi++;render();if(had)$('sq-fw').focus();return;}
 tries++;if(wrong.indexOf(c)<0)wrong.push(c);
 fb={ok:false,lab:'✕ NO',t:tries>=2?q.sol+' Púlsalo para seguir.':q.mal};
 render();nudge();if(had){var b=root.querySelector('.pv-ans .btn[data-c="'+(tries>=2?q.ans:c)+'"]');if(b)b.focus();}}
function reset(){stop();waiting=false;qi=0;fb=null;st=0;render();}
E.forEach(function(x,j){var b=ap($('sq-ex'),'button','btn',x.c);b.type='button';b.addEventListener('click',function(){ei=j;reset();});});
$('sq-rs').onclick=reset;
$('sq-bk').onclick=function(){stop();if(waiting){waiting=false;fb=null;render();return;}if(st>0){fb=null;st--;render();}};
$('sq-fw').onclick=function(){stop();next();};
$('sq-sb').oninput=function(){stop();waiting=false;fb=null;st=Math.min(NN()-1,+this.value);var q=Q();if(q)st=Math.min(st,q.k-1);render();};
$('sq-pl').onclick=function(){var p=this;if(timer){stop();return;}if(st>=NN()-1){st=0;qi=0;fb=null;}p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');render();
 timer=setInterval(function(){if(st<NN()-1&&!waiting)next();else stop();},1500);};
$('sq-pr').onclick=function(){pred=!pred;this.setAttribute('aria-pressed',String(pred));stop();fb=null;waiting=false;qi=0;if(pred){score=[0,0];}st=0;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(waiting&&/^[1-4]$/.test(ev.key)){var q=Q();if(q&&+ev.key<=q.ops.length){ev.preventDefault();pick(+ev.key-1);}return;}
 if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();$('sq-bk').click();}});
stop();render();
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__sq={go:function(n){stop();waiting=false;fb=null;st=n;render();},ex:function(j){ei=j;reset();},pred:function(on){if(on!==pred)$('sq-pr').click();},next:next,pick:pick,ask:ask,state:function(){var q=Q();return {st:st,waiting:waiting,ei:ei,n:NN(),ne:E.length,qi:qi,score:score.slice(),ans:q?q.ans:null,k:q?q.k:null};}};
}catch(e){var n=document.getElementById('sq-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
