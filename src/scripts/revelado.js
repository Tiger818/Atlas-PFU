// Revelado al hacer scroll, barra de progreso y cambio Papel ↔ Tinta (recordado entre páginas).
(function(){
  try{
    var root=document.documentElement;
    root.classList.add('js');
    var els=document.querySelectorAll('.rev');
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}});},{threshold:0});
      els.forEach(function(el){io.observe(el);});
      setTimeout(function(){els.forEach(function(el){el.classList.add('visible');});},2500);
    }else{els.forEach(function(el){el.classList.add('visible');});}
    var tt=document.getElementById('tt');
    if(tt){
      tt.setAttribute('aria-pressed',String(root.dataset.theme==='paper'));
      tt.addEventListener('click',function(){
        var p=root.dataset.theme==='paper';
        root.dataset.theme=p?'ink':'paper';
        tt.setAttribute('aria-pressed',String(!p));
        try{localStorage.setItem('atlas-tema',root.dataset.theme);}catch(e){}
      });
    }
    if(!(window.CSS&&CSS.supports('animation-timeline','scroll()'))){
      var bar=document.getElementById('progress');
      if(bar)window.addEventListener('scroll',function(){
        bar.style.transform='scaleX('+(root.scrollTop/Math.max(1,root.scrollHeight-root.clientHeight))+')';
      },{passive:true});
    }
  }catch(e){
    document.querySelectorAll('.rev').forEach(function(el){el.classList.add('visible');});
  }
})();
