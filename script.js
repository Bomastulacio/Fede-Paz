/* Menu toggle for mobile */
document.addEventListener('DOMContentLoaded', function(){
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn = document.getElementById('nav-toggle');
  const mobile = document.getElementById('mobile-nav');
  btn && btn.addEventListener('click', ()=> mobile.classList.toggle('hidden'));

  // Smooth scroll for internal links (respect reduced motion)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(!href || href === '#') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        if(prefersReduced) target.scrollIntoView({block:'start'});
        else target.scrollIntoView({behavior:'smooth', block:'start'});
        mobile && mobile.classList.add('hidden');
      }
    }, {passive:true})
  })

  // Reveal on scroll
  if(!prefersReduced){
    const reveals = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting) entry.target.classList.add('show');
      })
    }, {threshold:0.12});
    reveals.forEach(r=>io.observe(r));
  }

  // Contact form handling with honeypot and timeout
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  form && form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const hp = form.querySelector('[name="hp_email"]');
    if(hp && hp.value){
      // Bot detected
      statusEl.textContent = 'Envio detectado como spam.';
      return;
    }
    const url = form.dataset.webhook;
    if(!url || url.includes('example.com')){
      statusEl.textContent = 'Configura la URL de webhook antes de enviar (archivo README).';
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    statusEl.textContent = 'Enviando...';

    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(), 8000);
    try{
      const res = await fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data), signal:controller.signal});
      clearTimeout(timeout);
      if(res.ok){
        statusEl.textContent = 'Mensaje enviado. Gracias — Federico revisará su consulta pronto.';
        form.reset();
      }else{
        statusEl.textContent = 'Error en el envío. Intente por correo: contacto@federicopaz.legal';
      }
    }catch(err){
      clearTimeout(timeout);
      console.warn('Webhook failed', err);
      statusEl.textContent = 'No se pudo enviar automáticamente. Por favor, escriba a contacto@federicopaz.legal';
    }
  }, {passive:false});

  // Calendly button: open inline or new tab securely
  const calBtn = document.getElementById('calendly-btn');
  calBtn && calBtn.addEventListener('click', ()=> window.open('https://calendly.com/federico-paz/30min','_blank','noopener'));
});
