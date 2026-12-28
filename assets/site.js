(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
$$('[data-stagger]').forEach(c=>[...c.children].forEach((k,i)=>{k.classList.add('reveal');k.style.setProperty('--d',Math.min(i*60,300)+'ms')}));
$$('.reveal').forEach(el=>io?io.observe(el):el.classList.add('in'));
const mb=$('.mobile-menu'),nav=$('.main-nav');mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
$$('a',nav).forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}));
$$('.filter-chip').forEach(b=>b.addEventListener('click',()=>{$('.filter-chip.active')?.classList.remove('active');b.classList.add('active');const f=b.dataset.filter;$$('.product-card').forEach(c=>c.hidden=f!=='all'&&c.dataset.cat!==f)}));
const R=JSON.parse($('#result-data').textContent),img=$('#result-image');
$$('.result-tab').forEach(t=>t.addEventListener('click',()=>{$('.result-tab.active')?.classList.remove('active');t.classList.add('active');const d=R[t.dataset.result];img.style.opacity=0;setTimeout(()=>{img.src=d.image;img.alt=d.alt;img.style.opacity=1},120);$('.result-eyebrow').textContent=d.eyebrow;$('#result-title').textContent=d.title;$('#result-copy').textContent=d.copy}));
const tr=$('.testimonial-track');$('.slider-next').addEventListener('click',()=>tr.scrollBy({left:tr.clientWidth*.72,behavior:'smooth'}));$('.slider-prev').addEventListener('click',()=>tr.scrollBy({left:-tr.clientWidth*.72,behavior:'smooth'}));
const dlg=$('#site-dialog'),box=$('.dialog-content'),WA='https://wa.me/525531318012?text=';
$('.dialog-close').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
function quiz(step,ans){const o=['Inflamación, gases o gastritis','Cansancio o niebla mental','Bajar de peso y antojos','Colitis o colon irritable'];
box.innerHTML=step===1?`<span class="eyebrow">DESCUBRE POR DÓNDE EMPEZAR · 2 PREGUNTAS</span><h2>¿Qué te gustaría mejorar?</h2><p>Elige lo que más se parece a lo que buscas hoy.</p><div class="dialog-options">${o.map(x=>`<button data-a="${x}">${x} →</button>`).join('')}</div>`:`<span class="eyebrow">PRIMER PASO</span><h2>Una valoración es un buen inicio.</h2><p><strong>Tu interés:</strong> ${ans}</p><a class="button button-navy" target="_blank" rel="noopener" href="${WA+encodeURIComponent('Hola, hice el quiz en nuviota.mx y mi interés es: '+ans+'. Quiero agendar una valoración.')}">Hablar con un asesor ↗</a>`;
if(!dlg.open)dlg.showModal();$$('[data-a]',box).forEach(b=>b.addEventListener('click',()=>quiz(2,b.dataset.a)))}
$$('.quiz-open').forEach(b=>b.addEventListener('click',()=>quiz(1)))})();