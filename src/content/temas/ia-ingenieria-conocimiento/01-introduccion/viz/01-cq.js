(function(){try{
var root=document.getElementById('cq');if(!root)return;
var $=function(x){return document.getElementById(x)},RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches),ICP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.5v11L13 8z"/></svg>',ICA='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="3" width="3" height="10"/><rect x="9.5" y="3" width="3" height="10"/></svg>';
var Q=[{"n": "MODELADO COGNITIVO", "s": "Modelado cognitivo", "l": "el modelado cognitivo", "c": "¿piensa como una persona?", "t": "ciencia cognitiva", "ax": "pensar como las personas", "nn": ["MODELADO", "COGNITIVO"], "nc": ["¿piensa como", "una persona?"]}, {"n": "LEYES DEL PENSAMIENTO", "s": "Leyes del pensamiento", "l": "las leyes del pensamiento", "c": "¿razona sin errores?", "t": "la lógica, desde Aristóteles", "ax": "pensar racionalmente", "nn": ["LEYES DEL", "PENSAMIENTO"], "nc": ["¿razona sin", "errores?"]}, {"n": "PRUEBA DE TURING", "s": "Prueba de Turing", "l": "la prueba de Turing", "c": "¿actúa como una persona?", "t": "Turing, 1950", "ax": "actuar como las personas", "nn": ["PRUEBA DE", "TURING"], "nc": ["¿actúa como", "una persona?"]}, {"n": "AGENTE RACIONAL", "s": "Agente racional", "l": "el agente racional", "c": "¿hace lo mejor posible?", "t": "Russell y Norvig", "ax": "actuar racionalmente", "nn": ["AGENTE", "RACIONAL"], "nc": ["¿hace lo mejor", "posible?"]}],ST=[{"q": -1, "h": "LOS DOS EJES", "t": "Las definiciones de IA se pueden ordenar con dos preguntas. ¿Qué se mira: cómo piensa el sistema o cómo actúa? ¿Con qué se compara: con lo que haría una persona o con un ideal de racionalidad? Las dos respuestas dan cuatro enfoques."}, {"q": 2, "h": "ACTUAR COMO LAS PERSONAS", "t": "Turing (1950) propuso una prueba: si en una conversación por escrito el interrogador no distingue la máquina de una persona, la máquina se comporta de forma inteligente. Solo se mira la conducta, desde fuera."}, {"q": 0, "h": "PENSAR COMO LAS PERSONAS", "t": "Aquí importa el proceso: el programa tiene que resolver el problema con los mismos pasos que una persona. El General Problem Solver de Newell y Simon se comparó con lo que decían en voz alta personas que resolvían los mismos problemas. Es el terreno de la ciencia cognitiva."}, {"q": 1, "h": "PENSAR RACIONALMENTE", "t": "Desde los silogismos de Aristóteles, la lógica dice qué conclusiones se siguen de unas premisas. Este enfoque busca programas que razonen así, sin errores. Su límite: casi nada se sabe con certeza, y razonar bien no basta para saber qué hacer."}, {"q": 3, "h": "ACTUAR RACIONALMENTE", "t": "Un agente racional hace lo que se espera que le dé el mejor resultado con lo que sabe. Razona bien cuando le ayuda, pero también puede reaccionar rápido sin razonar. Es el enfoque de Russell y Norvig y el del tema 1 de Sistemas Inteligentes."}, {"q": 3, "fin": 1, "h": "EL PROGRAMA DEL ALMACÉN", "t": "El programa de ubicación de este tema está aquí: se juzga por si coloca bien las cajas, no por si piensa como la experta. Sus decisiones nos sirven de vara de medir porque son la mejor referencia que tenemos de lo que es colocar bien."}],CS=[{"t": "Un asistente atiende a los clientes por chat y ninguno nota que no es una persona.", "s": "El asistente del chat", "a": 2, "w": "se juzga solo por su conducta, comparada con la de una persona: es la idea de la prueba de Turing"}, {"t": "Un programa reproduce los errores y los tiempos de reacción de las personas en una tarea de memoria.", "s": "La tarea de memoria", "a": 0, "w": "lo que se busca es que el proceso se parezca al humano, errores incluidos: es modelado cognitivo"}, {"t": "Un sistema obtiene conclusiones nuevas aplicando las reglas de la lógica de primer orden, sin un solo error.", "s": "La deducción lógica", "a": 1, "w": "el criterio es razonar de forma correcta según la lógica, no parecerse a nadie ni actuar en el mundo"}, {"t": "Un planificador elige, para cada pedido, la ruta con menor coste esperado.", "s": "El planificador de rutas", "a": 3, "w": "se juzga por lo que consigue al actuar, frente a lo mejor que podría hacer con lo que sabe"}, {"t": "Se comparan los pasos del General Problem Solver con lo que dicen en voz alta personas que resuelven el mismo problema.", "s": "El General Problem Solver", "a": 0, "w": "importa que los pasos del programa coincidan con los de las personas, no solo que llegue a la solución"}, {"t": "Un coche autónomo decide cuándo frenar para que el riesgo sea el menor posible, aunque un conductor lo haría de otra forma.", "s": "El coche autónomo", "a": 3, "w": "busca la mejor acción según una medida de rendimiento, aunque no imite a un conductor"}],HINT=["Pista: aquí importa cómo llega a la respuesta, y que se parezca a cómo lo hacemos las personas.", "Pista: el criterio es razonar sin errores según unas reglas, no imitar a nadie ni actuar en el mundo.", "Pista: solo se mira lo que hace, desde fuera, y se compara con lo que haría una persona.", "Pista: se juzga por lo que consigue al actuar, frente a lo mejor que podría hacer."],NS='http://www.w3.org/2000/svg',MQ=window.matchMedia?matchMedia('(max-width:540px)'):null;
var COL=[['COMO LAS PERSONAS','se compara con nosotros'],['RACIONALMENTE','se compara con un ideal']],ROW=[['PENSAR','el proceso'],['ACTUAR','la conducta']],ORD=[2,0,1,3];
var i=0,timer=null,cls=false,qi=0,tries=0,fb=null,wrong=[],placed=[],score=[0,0],popJ=-1;
// lienzo fijo por modo: no cambia entre pasos ni al clasificar
var L={hz:{W:520,H:294,X:[92,308],Y:[46,172],CW:208,CH:118,MY:92,cy:15,sy:35},
       nr:{W:360,H:388,X:[4,186],Y:[72,246],CW:172,CH:136,MY:108,cy:15,sy:37}};
function lay(){return (MQ&&MQ.matches)?'nr':'hz';}
function el(n,a){var e=document.createElementNS(NS,n);for(var q in a)e.setAttribute(q,a[q]);return e;}
function tx(par,c,x,y,t){var e=el('text',{class:c,x:x,y:y});e.textContent=t;par.appendChild(e);return e;}
function seen(k){for(var j=0;j<i;j++)if(ST[j].q===k)return true;return false;}
function cst(k){if(cls){var last=popJ>=0?placed[popJ]:-1;return k===last?'c':'d';}var S=ST[i];if(S.fin)return k===3?'e':'d';if(k===S.q)return 'c';return seen(k)?'d':'n';}
function stage(){var svg=$('cq-svg');svg.textContent='';var k=lay(),G=L[k],nr=k==='nr',S=ST[i],asking=cls&&qi<CS.length;
 svg.setAttribute('viewBox','0 0 '+G.W+' '+G.H);svg.classList.toggle('nr',nr);svg.classList.toggle('hz',!nr);
 var axOn=!cls&&i===0?' on':'';
 for(var c=0;c<2;c++){var xm=G.X[c]+G.CW/2;tx(svg,'cq-ax mid'+axOn,xm,G.cy,COL[c][0]);tx(svg,'cq-ax s mid'+axOn,xm,G.sy,COL[c][1]);}
 for(var r=0;r<2;r++){if(nr){tx(svg,'cq-ax'+axOn,G.X[0],G.Y[r]-10,ROW[r][0]+' · '+ROW[r][1].toUpperCase());}
  else{var ym=G.Y[r]+G.CH/2;tx(svg,'cq-ax'+axOn,4,ym-6,ROW[r][0]);tx(svg,'cq-ax s'+axOn,4,ym+16,ROW[r][1]);}}
 for(var q=0;q<4;q++){(function(q){var x=G.X[q%2],y=G.Y[q>>1],s=cst(q),cl='cq-cell '+s;
  if(asking){if(wrong.indexOf(q)>=0)cl+=' no';if(tries>=2&&q===CS[qi].a)cl+=' hint';}
  var g=el('g',{class:cl});g.appendChild(el('rect',{class:'cb',x:x,y:y,width:G.CW,height:G.CH,rx:3}));
  var t=Q[q];
  if(nr){tx(g,'cqt h',x+12,y+22,t.nn[0]);tx(g,'cqt h',x+12,y+39,t.nn[1]);tx(g,'cqt',x+12,y+62,t.nc[0]);tx(g,'cqt',x+12,y+79,t.nc[1]);}
  else{tx(g,'cqt h',x+12,y+22,t.n);tx(g,'cqt',x+12,y+42,t.c);tx(g,'cqt f',x+12,y+60,t.t);}
  g.appendChild(el('rect',{class:'cq-bd',x:x+G.CW-30,y:y+8,width:20,height:20,rx:2}));tx(g,'cqt h mid',x+G.CW-20,y+22,String(q+1));
  if(cls){var m=0;for(var j=0;j<CS.length;j++){if(placed[j]!==q)continue;var cx=x+24+m*30,cy=y+G.MY;m++;
    g.appendChild(el('circle',{class:'cq-mk'+(j===popJ?' pop':''),cx:cx,cy:cy,r:11}));tx(g,'cq-mt',cx,cy+4.5,String(j+1));}}
  else if(S.fin&&q===3){var lab=nr?'EL ALMACÉN':'PROGRAMA DEL ALMACÉN',w=nr?102:176;g.appendChild(el('rect',{class:'cq-pl',x:x+12,y:y+G.MY-12,width:w,height:24,rx:12}));tx(g,'cq-pt',x+22,y+G.MY+4.5,lab);}
  g.setAttribute('role','button');g.setAttribute('tabindex',cls?'0':'-1');g.setAttribute('aria-label',(q+1)+': '+t.n.toLowerCase()+', '+t.ax);
  g.addEventListener('click',function(){pick(q);});
  g.addEventListener('keydown',function(ev){if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();pick(q);}});
  svg.appendChild(g);})(q);}}
function ap(par,tag,c,t){var e=document.createElement(tag);if(c)e.className=c;if(t!==undefined)e.textContent=t;par.appendChild(e);return e;}
function fbk(par,c,lab,t){var f=ap(par,'span','fbk '+c),bb=document.createElement('b');bb.textContent=lab;f.appendChild(bb);f.appendChild(document.createTextNode(t));return f;}
function rows(){var rw=$('cq-rows');rw.textContent='';
 if(cls){$('cq-lt').textContent='— LOS SEIS SISTEMAS';CS.forEach(function(x,j){var d=ap(rw,'div','cq-row'+(j===qi?' now':''));ap(d,'span','',(j+1)+' · '+x.s);ap(d,'b','',placed[j]!==undefined?Q[placed[j]].n:'—');});return;}
 $('cq-lt').textContent='— LOS CUATRO ENFOQUES';var S=ST[i];
 ORD.forEach(function(q){var on=S.fin?q===3:q===S.q,vis=S.fin||on||seen(q),d=ap(rw,'div','cq-row'+(on?' now':''));ap(d,'span','',Q[q].n);ap(d,'b','',vis?Q[q].ax:'—');});}
function render(){var S=ST[i],N=ST.length,fin=!cls&&!!S.fin,asking=cls&&qi<CS.length;
 stage();rows();popJ=-1;
 root.classList.toggle('pred',cls);root.classList.toggle('ask',asking);root.classList.toggle('end',fin);
 var nr=$('cq-narr');nr.textContent='';
 if(cls){
  if(asking){ap(nr,'span','nk','CLASIFICAR · CASO '+(qi+1)+' DE '+CS.length);if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
   ap(nr,'span','qq','«'+CS[qi].t+'»');nr.appendChild(document.createTextNode('¿En qué enfoque encaja? Pulsa su casilla, uno de los botones o escribe su número (1 a 4).'));
   if(fb&&!fb.ok)fbk(nr,'no',fb.lab,fb.t).style.margin='10px 0 0';
   var an=ap(nr,'div','cq-ans');Q.forEach(function(x,q){var b=ap(an,'button','btn',(q+1)+' · '+x.n);b.type='button';b.setAttribute('data-c',q);
    if(wrong.indexOf(q)>=0)b.classList.add('no');if(tries>=2&&q===CS[qi].a)b.classList.add('hint');b.addEventListener('click',function(){pick(q);});});}
  else{ap(nr,'span','nk','CLASIFICAR · RESULTADO');if(fb&&fb.ok)fbk(nr,'ok',fb.lab,fb.t);
   nr.appendChild(document.createTextNode('Has clasificado los seis sistemas: '+score[0]+' de '+CS.length+' a la primera.'));ap(nr,'span','ph','⏮ REPITE · «PASO A PASO» VUELVE AL RECORRIDO');}}
 else{ap(nr,'span','nk','PASO '+(i+1)+' / '+N+' · '+(fin?'FINAL · ':'')+S.h);if(fin)ap(nr,'span','qq','Un agente racional');nr.appendChild(document.createTextNode(S.t));
  if(fin)ap(nr,'span','ph','⏮ VUELVE A EMPEZAR · «CLASIFICAR» PONE A PRUEBA LO APRENDIDO');}
 $('cq-score').textContent=score[1]?score[0]+' / '+score[1]:'—';
 var sb=$('cq-sb');sb.max=N-1;sb.value=i;sb.style.setProperty('--pct',(i/(N-1)*100)+'%');
 var ct=$('cq-ct');ct.textContent='';var cb=document.createElement('b');cb.textContent=String(i+1);ct.appendChild(cb);ct.appendChild(document.createTextNode('/'+N));
 $('cq-bk').disabled=cls||i===0;$('cq-fw').disabled=cls||i===N-1;$('cq-pl').disabled=cls;sb.disabled=cls;}
function stop(){if(timer){clearInterval(timer);timer=null;}var p=$('cq-pl');p.innerHTML=ICP;p.setAttribute('aria-pressed','false');p.setAttribute('aria-label','Reproducir');}
function go(n){i=Math.max(0,Math.min(ST.length-1,n));fb=null;render();}
function next(){if(i>=ST.length-1){stop();return;}go(i+1);}
function nudge(){if(RM)return;root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');setTimeout(function(){root.classList.remove('nudge');},600);}
function startCls(){qi=0;tries=0;wrong=[];placed=[];fb=null;score=[0,0];}
function refocus(q){var b=root.querySelector('.cq-ans .btn[data-c="'+q+'"]');if(b)b.focus();}
function pick(q){if(!cls||qi>=CS.length)return;var x=CS[qi],ans=x.a,had=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.cq-ans');
 if(q===ans){score[1]++;if(!tries)score[0]++;placed[qi]=q;fb={ok:true,lab:tries?'✓ AHORA SÍ':'✓ CORRECTO',t:Q[q].s+', '+Q[q].ax+': '+x.w+'. '};popJ=qi;tries=0;wrong=[];qi++;render();if(had&&qi<CS.length)refocus(0);return;}
 tries++;if(wrong.indexOf(q)<0)wrong.push(q);
 fb={ok:false,lab:'✕ NO',t:tries>=2?'Es '+Q[ans].l+' ('+Q[ans].ax+'): '+x.w+'. Pulsa esa casilla para seguir.':HINT[ans]};render();nudge();if(had)refocus(ans);}
$('cq-fw').onclick=function(){stop();next();};$('cq-bk').onclick=function(){stop();go(i-1);};
$('cq-rs').onclick=function(){stop();if(cls)startCls();go(0);};
$('cq-sb').oninput=function(){stop();go(+this.value);};
$('cq-pl').onclick=function(){var p=this;if(timer){stop();return;}if(i>=ST.length-1)go(0);p.innerHTML=ICA;p.setAttribute('aria-pressed','true');p.setAttribute('aria-label','Pausar');timer=setInterval(next,2800);};
$('cq-pr').onclick=function(){cls=!cls;this.setAttribute('aria-pressed',String(cls));stop();if(cls)startCls();else fb=null;render();};
root.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t=='SELECT'||t=='INPUT')return;
 if(cls&&/^[1-4]$/.test(ev.key)){ev.preventDefault();pick(+ev.key-1);return;}
 if(cls)return;if(ev.key=='ArrowRight'&&t!='BUTTON'){ev.preventDefault();stop();next();}else if(ev.key=='ArrowLeft'&&t!='BUTTON'){ev.preventDefault();stop();go(i-1);}});
stop();go(0);
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',render);
window.__cq={go:function(n){stop();go(n);},cls:function(on){if(on!==cls)$('cq-pr').click();},pick:pick,next:next,state:function(){return {i:i,cls:cls,qi:qi,score:score.slice(),ans:qi<CS.length?CS[qi].a:-1};}};
}catch(e){var n=document.getElementById('cq-narr');if(n)n.textContent='No se pudo iniciar la visualización.';}
})();
