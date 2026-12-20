(function(){
var hdr=document.getElementById('hdr'),burger=document.getElementById('burger'),nav=document.getElementById('nav');
function onS(){hdr.classList.toggle('solid',window.scrollY>40)}onS();window.addEventListener('scroll',onS,{passive:true});
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Tutup menu':'Buka menu')});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false')})});
var els=document.querySelectorAll('.rv-up');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -30px 0px'});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false')});document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('on')});t.classList.add('on');t.setAttribute('aria-selected','true');var p=document.getElementById(t.dataset.t);p.classList.add('on');p.querySelectorAll('.rv-up').forEach(function(e){e.classList.add('in')})})});
function wib(){var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());var h=0,m=0;p.forEach(function(x){if(x.type==='hour')h=+x.value%24;if(x.type==='minute')m=+x.value});return h*60+m}
function status(){var t=wib(),open=(t>=600&&t<1260);var s=document.getElementById('status'),s2=document.getElementById('status2');
 var txt=open?'Buka sekarang · tutup pukul 21.00':(t<600?'Tutup · buka pukul 10.00':'Tutup · buka lagi besok pukul 10.00');
 if(s){s.setAttribute('data-state',open?'open':'closed');s.querySelector('span').textContent=txt}
 if(s2){s2.textContent=txt;s2.className='status2 '+(open?'open':'closed')}}
try{status()}catch(e){}
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
