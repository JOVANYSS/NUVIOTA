(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// menú móvil en subpáginas (en inicio lo maneja site.js)
if(!$('#result-data')){const mb=$('.mobile-menu'),nav=$('.main-nav');if(mb&&nav){mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)})}}
// formulario "Agenda tu cita" → WhatsApp
const dlg=$('#cita-dialog'),form=$('#cita-form');
if(dlg&&form){
 const open=e=>{if(e)e.preventDefault();if(!dlg.open)dlg.showModal()};
 $$('[data-cita]').forEach(b=>b.addEventListener('click',open));
 $$('.nav-actions .button-navy').forEach(b=>b.addEventListener('click',open));
 $('[data-cita-close]',dlg).addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
 form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),g=k=>String(d.get(k)||'');
  const m='Hola, quiero agendar una cita en NUVIOTA.\n\nNombre: '+g('nombre')+'\nEdad: '+g('edad')+'\n¿De qué ciudad, colonia o zona nos contacta?: '+g('contacto')+'\n¿Cómo se enteró de nosotros?: '+g('origen');
  window.open('https://wa.me/525531318012?text='+encodeURIComponent(m),'_blank');dlg.close()});
}
// música de fondo (opcional, solo si la persona la activa)
const mt=$('.music-toggle');
if(mt){let au=null,on=false;mt.addEventListener('click',()=>{if(!au){au=new Audio('https://files.catbox.moe/3q1srp.mp3');au.loop=true;au.volume=.5}
 on=!on;if(on){au.play().catch(()=>{on=false})}else au.pause();mt.textContent=on?'🔊 Música: activada':'🔇 Música'})}
})();

// Servicios: muestra solo el programa elegido (/servicios/#microbiota-360)
(()=>{const cards=[...document.querySelectorAll('.svc-card[id]')];if(!cards.length)return;
const all=document.createElement('a');all.className='svc-all';all.href='#';all.textContent='← Ver todos los servicios';cards[0].before(all);
const show=()=>{const pick=cards.find(c=>c.id===location.hash.slice(1));cards.forEach(c=>c.hidden=!!pick&&c!==pick);all.hidden=!pick;if(pick)requestAnimationFrame(()=>(all).scrollIntoView())};
all.addEventListener('click',e=>{e.preventDefault();history.pushState(null,'',location.pathname);show();window.scrollTo(0,0)});addEventListener('popstate',show);addEventListener('hashchange',show);addEventListener('load',show);show()})();
