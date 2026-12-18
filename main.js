(function(){var t=document.getElementById('top'),bg=document.getElementById('bg'),nv=document.getElementById('nv');
function sc(){t.classList.toggle('sm',window.scrollY>40)}sc();addEventListener('scroll',sc,{passive:true});
bg.addEventListener('click',function(){var o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(h&&h.indexOf('.html')>-1&&h.indexOf('http')!==0){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('out');setTimeout(function(){location.href=h},230)})}else if(h&&h[0]==='#'&&nv.classList.contains('open')){}});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
var list=document.getElementById('list');if(list){var q=document.getElementById('q'),ch=document.getElementById('chips'),cat='All',cs=['All','Diplomacy','Politics','Historical Context','International Relations','International Law'];
function dr(){ch.innerHTML=cs.map(function(c){return '<button type="button" aria-pressed="'+(c===cat)+'" data-c="'+c+'">'+c+'</button>'}).join('')}
function f(){var n=0;list.querySelectorAll('.card').forEach(function(c){var ok=(cat==='All'||c.dataset.cat===cat)&&c.textContent.toLowerCase().indexOf(q.value.toLowerCase())>-1;c.style.display=ok?'':'none';if(ok)n++});document.getElementById('none').hidden=n>0}
ch.addEventListener('click',function(e){var c=e.target.dataset.c;if(c){cat=c;dr();f()}});q.addEventListener('input',f);dr()}
var tr=document.getElementById('trk');if(tr){var pn=document.getElementById('pn');function sel(b){tr.querySelectorAll('.tl').forEach(function(x){x.classList.toggle('on',x===b)});pn.querySelector('h3').textContent=b.querySelector('b').textContent+' · '+b.querySelector('span').textContent;pn.style.animation='none';pn.offsetHeight;pn.style.animation=''}
tr.addEventListener('click',function(e){var b=e.target.closest('.tl');if(b)sel(b)});sel(tr.querySelector('.tl'))}
})();
