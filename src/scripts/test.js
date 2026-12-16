
(function(){
  try{
    var sec=document.querySelector('[data-quiz]');if(!sec)return;
    var Q=[];
    sec.querySelectorAll('details').forEach(function(d){
      var q=d.querySelector('summary').textContent.replace(/^\d+\.\s*/,'');
      var o=[].map.call(d.querySelectorAll('li'),function(li){return li.textContent;});
      var m=d.querySelector('.ans').textContent.match(/RESPUESTA:\s*([A-D])/);
      var ex=d.querySelector('.exp');if(m&&o.length)Q.push({q:q,o:o,a:'ABCD'.indexOf(m[1]),e:ex?ex.textContent:''});
    });
    if(!Q.length)return;
    sec.classList.add('quiz-on');
    var root=document.createElement('div');root.className='qwrap';sec.appendChild(root);
    var i=0,ok=0;
    function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;}
    function show(){
      root.textContent='';
      if(i>=Q.length){
        var pc=ok/Q.length;
        root.appendChild(el('span','label','— RESULTADO'));
        root.appendChild(el('div','qscore',ok+' / '+Q.length));
        root.appendChild(el('p','',pc>=.8?'Dominas el tema.':pc>=.5?'Vas bien; repasa las secciones donde fallaste.':'Conviene releer el tema antes de repetir el test.'));
        var r=el('button','qnext','REPETIR TEST');
        r.onclick=function(){i=0;ok=0;show();};
        root.appendChild(r);return;
      }
      var cur=Q[i];
      var h=el('div','qhead');
      h.appendChild(el('span','','PREGUNTA '+(i+1)+' / '+Q.length));
      h.appendChild(el('span','','ACIERTOS '+ok));
      root.appendChild(h);
      var bar=el('div','qbar');var bi=el('i');bi.style.width=(i/Q.length*100)+'%';bar.appendChild(bi);root.appendChild(bar);
      root.appendChild(el('p','qtext',cur.q));
      var foot=el('div','qfoot');var fb=el('span','qfb');fb.setAttribute('aria-live','polite');foot.appendChild(fb);
      var btns=[];
      cur.o.forEach(function(t,k){
        var b=el('button','opt');b.type='button';
        b.appendChild(el('b','','ABCD'.charAt(k)));b.appendChild(el('span','',t));
        b.onclick=function(){
          btns.forEach(function(x){x.disabled=true;});
          btns[cur.a].classList.add('ok');
          if(k===cur.a){ok++;fb.className='qfb ok';fb.textContent='CORRECTO';}
          else{b.classList.add('bad');fb.className='qfb bad';fb.textContent='INCORRECTO · CORRECTA: '+'ABCD'.charAt(cur.a);}
          if(cur.e){root.insertBefore(el('p','qexp',cur.e),foot);}
          var n=el('button','qnext',i===Q.length-1?'VER RESULTADO':'SIGUIENTE →');
          n.onclick=function(){i++;show();root.scrollIntoView({block:'nearest',behavior:'smooth'});};
          foot.appendChild(n);n.focus({preventScroll:true});
        };
        btns.push(b);root.appendChild(b);
      });
      root.appendChild(foot);
    }
    show();
  }catch(e){}
})();
