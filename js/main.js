// Main interactions: preloader, hamburger, contact form, smooth scroll, scroll spy
(function(){
  // Preloader
  window.addEventListener('load', ()=>{ const p = document.getElementById('preloader'); p.classList.add('hidden'); setTimeout(()=>p.remove(), 600); });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('navList');
  hamburger.addEventListener('click', ()=>{
    const open = navList.style.display === 'block';
    navList.style.display = open ? '' : 'block';
    hamburger.setAttribute('aria-expanded', (!open).toString());
  });

  // Smooth scroll and scroll spy
  document.querySelectorAll('[data-link]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
      // close mobile menu after click
      if(window.innerWidth < 900) navList.style.display = '';
    });
  });

  // Scroll reveal for elements already present
  setTimeout(()=>document.querySelectorAll('.reveal').forEach((el,i)=>setTimeout(()=>el.classList.add('show'), i*80)), 200);

  // Contact form — try API (if you add one), otherwise fallback to FormSubmit
  const form = document.getElementById('contactForm');
  const contactNote = document.getElementById('contactNote');
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const json = Object.fromEntries(data.entries());

    // OPTIONAL: If you have a server endpoint, set `FORM_ENDPOINT` in window
    const FORM_ENDPOINT = window.FORM_ENDPOINT || ''; // e.g. 'https://yourapi.example.com/contact'
    if(FORM_ENDPOINT){
      try{
        const res = await fetch(FORM_ENDPOINT, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(json)});
        if(res.ok){ alert('Message sent — thanks!'); form.reset(); return; }
      }catch(err){ console.warn('Primary API failed, falling back', err); }
    }

    // Fallback using FormSubmit (direct email)
    const email = 'prem.wadekar2612@gmail.com';
    const subject = encodeURIComponent('Portfolio contact from ' + (json.name||''));
    const body = encodeURIComponent('Name: '+(json.name||'')+'\nEmail: '+(json.email||'')+'\n\n'+(json.message||''));
    // Open mail client as fallback
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    // Also try FormSubmit in a new tab (uncomment to enable)
    // window.open('https://formsubmit.co/' + email, '_blank');
  });

  // Clear form
  document.getElementById('clearForm').addEventListener('click', ()=>document.getElementById('contactForm').reset());

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

})();
