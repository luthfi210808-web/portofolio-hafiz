(function(){
'use strict';
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var root=document.documentElement;
function icons(){if(window.lucide)lucide.createIcons()}
icons();

/* ganti email di sini */
var EMAIL='email@kamu.com';
$('#email').textContent=EMAIL;
$('#year').textContent=new Date().getFullYear();

/* loader */
var minTime=new Promise(function(r){setTimeout(r,1400)});
var loaded=new Promise(function(r){document.readyState==='complete'?r():window.addEventListener('load',r)});
Promise.all([minTime,loaded]).then(function(){$('#loader').classList.add('done')});

/* tema */
function setIcon(){var b=$('#theme');b.innerHTML='<i data-lucide="'+(root.dataset.theme==='dark'?'sun':'moon')+'"></i>';icons()}
setIcon();
$('#theme').addEventListener('click',function(){
  root.classList.add('theme-anim');
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}
  setIcon();setTimeout(function(){root.classList.remove('theme-anim')},500);
});

/* menu mobile */
var menu=$('#menu'),burger=$('#burger');
burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)})});

/* foto profil: jika file belum ada, tampilkan inisial */
var img=$('.photo img');img.addEventListener('error',function(){img.remove()});

/* scroll: progress, back-to-top, parallax */
var top=$('#top'),bar=$('#progress'),par=$$('[data-parallax]'),tick=false;
function onScroll(){
  var y=window.scrollY,h=document.body.scrollHeight-innerHeight;
  bar.style.width=(h>0?y/h*100:0)+'%';
  top.classList.toggle('show',y>600);
  if(y<innerHeight*1.2&&!matchMedia('(prefers-reduced-motion: reduce)').matches)par.forEach(function(el){el.style.transform='translateY('+(y*el.dataset.parallax)+'px)'});
  tick=false;
}
window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

/* reveal, skill bar, counter */
function count(el){
  var to=+el.dataset.count,t0=null;
  (function step(t){t0=t0||t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(performance.now());
}
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;
  e.target.classList.add('in');io.unobserve(e.target);
  $$('.bar',e.target).forEach(function(b){b.style.setProperty('--lv',b.dataset.level);b.classList.add('in')});
});},{threshold:.15});
$$('.reveal').forEach(function(el){io.observe(el)});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);io2.unobserve(e.target)}})});
$$('[data-count]').forEach(function(el){io2.observe(el)});

/* menu aktif */
var links=$$('#menu a'),spy=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)});
})},{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(function(s){spy.observe(s)});

/* filter proyek */
$$('.filters button').forEach(function(b){b.addEventListener('click',function(){
  $$('.filters button').forEach(function(x){x.classList.toggle('on',x===b)});
  $$('.card').forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f)});
})});

/* detail proyek */
var dlg=$('#dlg');
$$('[data-open]').forEach(function(b){b.addEventListener('click',function(){
  var c=b.closest('.card');
  $('h3',dlg).textContent=$('h3',c).textContent;$('p',dlg).textContent=$('p',c).textContent;$('small',dlg).textContent=$('small',c).textContent;
  dlg.showModal();
})});
$('#close').addEventListener('click',function(){dlg.close()});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});

/* toast */
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('show')},2500)}

/* salin email */
$('#copy').addEventListener('click',function(){
  var done=function(){toast('Email disalin')};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(EMAIL).then(done,function(){toast('Gagal menyalin')});
  else{var t=document.createElement('textarea');t.value=EMAIL;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){toast('Gagal menyalin')}t.remove()}
});

/* validasi form (membuka aplikasi email, tanpa backend) */
var form=$('#form');
function check(f){
  var v=f.value.trim(),m='';
  if(f.name==='name'&&v.length<2)m='Isi nama minimal 2 huruf.';
  if(f.name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))m='Isi email yang valid, contoh nama@email.com.';
  if(f.name==='msg'&&v.length<10)m='Isi pesan minimal 10 karakter.';
  f.parentNode.classList.toggle('err',!!m);$('small',f.parentNode).textContent=m;return!m;
}
$$('input,textarea',form).forEach(function(f){f.addEventListener('blur',function(){check(f)});f.addEventListener('input',function(){if(f.parentNode.classList.contains('err'))check(f)})});
form.addEventListener('submit',function(e){
  e.preventDefault();
  var ok=$$('input,textarea',form).map(check).every(Boolean);
  if(!ok)return;
  var d=form.elements;
  location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Pesan dari '+d.name.value.trim())+'&body='+encodeURIComponent(d.msg.value.trim()+'\n\n'+d.name.value.trim()+' ('+d.email.value.trim()+')');
  toast('Membuka aplikasi email');form.reset();
});

/* kursor kustom (desktop) */
var cur=$('#cursor');
if(matchMedia('(hover:hover) and (min-width:901px)').matches){
  window.addEventListener('mousemove',function(e){cur.style.opacity=1;cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
  document.addEventListener('mouseover',function(e){cur.classList.toggle('big',!!e.target.closest('a,button,.card,.chip'))});
}
})();
