(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const D=JSON.parse($('#store-data').textContent),by=Object.fromEntries(D.map(p=>[p.id,p])),money=n=>'$'+n.toLocaleString('es-MX');
let cart=[];try{cart=JSON.parse(localStorage.getItem('nv-cart')||'[]').filter(c=>by[c.id])}catch(e){}
const save=()=>{try{localStorage.setItem('nv-cart',JSON.stringify(cart))}catch(e){}},N=()=>cart.reduce((a,c)=>a+c.q,0);
const V={inicio:['.hero','#inicio','#video-nuviota','#blog'],servicios:['#servicios','.app-features'],tienda:['#tienda'],proceso:['#proceso','#fases','.transform-section','.app-section'],sintomas:['#sintomas','#origen-malestar','.gut-section'],equipo:['#respaldo','#equipo','#opiniones'],sedes:['#sedes','#faq']},A={top:'inicio',blog:'inicio',opiniones:'equipo',faq:'sedes',contacto:'sedes'};
function view(){let v=(location.hash||'#inicio').slice(1);v=A[v]||v;if(!V[v])v='inicio';const keep=new Set(V[v].flatMap(s=>$$(s)));
$$('main>section').forEach(s=>{if(s.classList.contains('closing-cta'))return;const on=keep.has(s);s.hidden=!on;if(on){s.classList.remove('view-in');void s.offsetWidth;s.classList.add('view-in')}});
$$('.main-nav a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',view);view();
const dr=$('.cart-drawer'),list=$('.cd-list'),badge=$('.cart-n'),pd=$('#product-dialog'),pb=$('.pd',pd);
const stepper=q=>`<div class="qty"><button data-m aria-label="Menos">−</button><output>${q}</output><button data-p aria-label="Más">+</button></div>`;
function wa(){return 'https://wa.me/525531318012?text='+encodeURIComponent('Hola NUVIOTA, quiero reservar/cotizar:\n'+cart.map(c=>`• ${c.q} × ${by[c.id].name}`).join('\n')+'\n\n¿Me ayudan con disponibilidad y siguiente paso?')}
function draw(){badge.textContent=N();badge.dataset.n=N();
list.innerHTML=cart.length?cart.map(c=>{const p=by[c.id];return `<div class="cd-item" data-id="${c.id}"><img src="${p.img}" alt=""><div><b>${p.name}</b>${stepper(c.q)}</div><button class="cd-rm" data-rm>Quitar</button></div>`}).join(''):'<div class="cd-empty"><p>Tu carrito está vacío.</p><button class="button button-navy" data-go>Ver la tienda</button></div>';
const priced=cart.every(c=>by[c.id].price);$('.cd-total strong').textContent=cart.length?(priced?money(cart.reduce((a,c)=>a+by[c.id].price*c.q,0)):'Por cotizar'):'—';
const k=$('.cd-checkout');k.hidden=!cart.length;k.href=wa()}
function setCart(o){document.body.classList.toggle('cart-open',o);dr.setAttribute('aria-hidden',!o);if(o)$('.cd-close').focus()}
let tt;function toast(m){let e=$('.notice-toast');if(!e){e=document.createElement('div');e.className='notice-toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=m;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2000)}
function add(id,q){const c=cart.find(x=>x.id===id);c?c.q=Math.min(20,c.q+q):cart.push({id,q});save();draw();badge.animate([{transform:'scale(1.4)'},{transform:'scale(1)'}],{duration:260,easing:'cubic-bezier(.23,1,.32,1)'});toast(`${q} × ${by[id].name} agregado`)}
function detail(id){const p=by[id];pb.innerHTML=`<div class="pd-media"><img class="main" src="${p.gallery[0]}" alt="${p.name}"><div class="pd-thumbs">${p.gallery.map((g,i)=>`<button data-g="${g}" class="${i?'':'on'}" aria-label="Imagen ${i+1}"><img src="${g}" alt=""></button>`).join('')}</div></div><div class="pd-info"><span class="eyebrow">${p.cat.toUpperCase()}</span><h2>${p.name}</h2><p>${p.desc}</p>${p.items?`<ul>${p.items.map(i=>`<li>${i}</li>`).join('')}</ul>`:''}<p><strong>${p.price?money(p.price):'Cotiza por WhatsApp'}</strong></p><div class="buy">${stepper(1)}<button class="add-btn" data-id="${id}">Agregar al carrito</button></div></div>`;pd.showModal()}
const q=$('#store-q'),sort=$('#store-sort');
function apply(){const f=$('.filter-chip.active')?.dataset.filter||'all',t=q.value.trim().toLowerCase(),cards=$$('.product-card');let n=0;
const ord=sort.value==='az'?[...cards].sort((a,b)=>by[a.dataset.id].name.localeCompare(by[b.dataset.id].name,'es')):cards;ord.forEach((c,i)=>c.style.order=i);
cards.forEach(c=>{const p=by[c.dataset.id],ok=(f==='all'||p.cat===f)&&(!t||(p.name+' '+p.desc).toLowerCase().includes(t));c.hidden=!ok;if(ok)n++});
$('.store-count').textContent=n+(n===1?' resultado':' resultados');$('.empty').hidden=!!n}
q.addEventListener('input',apply);sort.addEventListener('change',apply);$$('.filter-chip').forEach(b=>b.addEventListener('click',apply));
document.addEventListener('click',e=>{if(e.target.matches('.cart-backdrop'))return setCart(false);if(e.target===pd)return pd.close();
const t=e.target.closest('button,a');if(!t)return;const qt=t.closest('.qty');
if(qt&&(t.matches('[data-m]')||t.matches('[data-p]'))){const o=$('output',qt),v=+o.textContent+(t.matches('[data-p]')?1:-1),it=t.closest('.cd-item');
if(it){const c=cart.find(x=>x.id===it.dataset.id);c.q=Math.min(20,v);if(c.q<1)cart=cart.filter(x=>x!==c);save();draw()}else o.textContent=Math.max(1,Math.min(20,v));return}
if(t.matches('[data-rm]')){cart=cart.filter(x=>x.id!==t.closest('.cd-item').dataset.id);save();draw()}
else if(t.matches('.add-btn')){const o=$('output',t.parentElement);add(t.dataset.id,+o.textContent||1);o.textContent=1;
if(t.closest('#product-dialog')){pd.close();setCart(true)}else{t.classList.add('ok');t.textContent='✓ Agregado';setTimeout(()=>{t.classList.remove('ok');t.textContent='Agregar'},1200)}}
else if(t.matches('.open'))detail(t.dataset.id);
else if(t.matches('[data-g]')){$('img.main',pd).src=t.dataset.g;$$('[data-g]',pd).forEach(x=>x.classList.toggle('on',x===t))}
else if(t.matches('.cart-btn'))setCart(true);else if(t.matches('.cd-close'))setCart(false);else if(t.matches('.pd-close'))pd.close();
else if(t.matches('[data-go]')){setCart(false);location.hash='#tienda'}});
addEventListener('keydown',e=>{if(e.key==='Escape')setCart(false)});draw();apply()})();
