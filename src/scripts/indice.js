
(function(){try{
var root=document.documentElement,btn=document.getElementById('toc-btn'),nav=document.getElementById('toc'),list=document.getElementById('toc-list'),scr=document.getElementById('toc-scrim'),cnt=document.getElementById('toc-n');
var secs=[].slice.call(document.querySelectorAll('section.section-block[id]')),links=[];
secs.forEach(function(s){var lab=s.querySelector('.label'),tit=s.querySelector('.section-title'),m=lab?lab.textContent.match(/§\s*\d+/):null;
 var li=document.createElement('li'),a=document.createElement('a'),b=document.createElement('b'),sp=document.createElement('span');
 a.href='#'+s.id;b.textContent=m?m[0].replace(/\s/g,''):'·';
 sp.textContent=tit?tit.textContent.replace(/\s+/g,' ').trim():(lab?lab.textContent.replace(/^[—\s]+/,''):s.id);
 var c=s.getAttribute('data-c');if(c)a.style.setProperty('--tc','var(--a'+c+')');
 a.appendChild(b);a.appendChild(sp);li.appendChild(a);list.appendChild(li);links.push(a);
 });
function open(){root.classList.add('toc-open');nav.inert=false;btn.setAttribute('aria-expanded','true');nav.setAttribute('aria-hidden','false');var cur=list.querySelector('[aria-current=true]')||links[0];if(cur)cur.focus();}
function close(f){root.classList.remove('toc-open');nav.inert=true;btn.setAttribute('aria-expanded','false');nav.setAttribute('aria-hidden','true');if(f!==false)btn.focus();}
btn.addEventListener('click',function(){root.classList.contains('toc-open')?close():open();});
document.getElementById('toc-x').addEventListener('click',function(){close();});scr.addEventListener('click',function(){close();});
document.addEventListener('keydown',function(e){var t=(e.target.tagName||'');if(e.key=='Escape'&&root.classList.contains('toc-open')){e.preventDefault();close();}
 else if((e.key=='i'||e.key=='I')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|SELECT|TEXTAREA/.test(t)&&!(e.target.isContentEditable)){e.preventDefault();root.classList.contains('toc-open')?close():open();}});
function mark(){var y=window.innerHeight*0.3,idx=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<=y)idx=i;});
 links.forEach(function(a,i){a.setAttribute('aria-current',String(i===idx));});var b=links[idx]&&links[idx].firstChild;cnt.textContent=b?b.textContent:'';}
nav.inert=true;var tk=false;window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;mark();});}},{passive:true});mark();
}catch(e){}})();
