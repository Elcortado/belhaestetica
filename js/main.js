(function () {
  const data = window.BELHA_DATA;
  const phone = '5493731502169';
  const baseMessage = 'Hola Belha Estética, quiero hacer una consulta.';
  const path = location.pathname.split('/').pop() || 'index.html';

  function waLink(message = baseMessage) { return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`; }
  function whatsappIcon() { return '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="12.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M11.1 9.8c-.4.4-1.1 1.3-1.1 2.6 0 2.2 1.8 5.1 4.4 7.5 2.7 2.4 5.6 3.7 7.2 3.7 1.1 0 2-.7 2.4-1.3.3-.5.3-1.2 0-1.5l-1.8-1.4c-.3-.3-.8-.3-1.1 0l-.9 1c-.2.2-.5.2-.8.1-1-.4-2.2-1.1-3.4-2.2-1.1-1-2-2.2-2.4-3.1-.1-.3-.1-.6.1-.8l.8-.9c.3-.3.3-.8.1-1.1l-1.6-2.3c-.4-.5-1.4-.6-1.9-.3Z" fill="currentColor"/></svg><span class="sr-only">WhatsApp</span>'; }
  function instagramIcon() { return '<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.7" r="1.1" fill="currentColor"/></svg>'; }
  function facebookIcon() { return '<svg class="social-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.8 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a22 22 0 0 0-2.5-.2c-2.5 0-4.2 1.5-4.2 4.3V10H7.6v3h2.8v8h3.4Z"/></svg>'; }
  function bookingLink(item) { return `index.html?categoria=${encodeURIComponent(item.category)}&tratamiento=${encodeURIComponent(item.name)}#turnero`; }
  function treatmentCard(item, index = 0) {
    const isDepilation = item.category === 'depilacion';
    const iconClass = item.category === 'corporal' ? 'icon-bubble--lilac' : isDepilation ? 'icon-bubble--pink' : '';
    return `<article class="service-card ${isDepilation ? 'service-card--depilacion' : ''} reveal" data-category="${item.category}" style="--card-index:${index}">${isDepilation ? '<span class="service-badge">Destacado</span>' : ''}<span class="icon-bubble ${iconClass}">${item.icon}</span><h3>${item.name}</h3><p>${item.description}</p><a class="text-link" href="${bookingLink(item)}">Solicitar turno <span>→</span></a></article>`;
  }
  function productCard(item) {
    return `<article class="product-card"><img loading="lazy" src="${item.image}" alt="${item.name}"><div class="product-info"><span class="product-category">${item.category}</span><h3>${item.name}</h3><p>${item.description}</p><a class="btn btn--small" href="${waLink(`Hola, quiero consultar por el producto ${item.name}.`)}" target="_blank" rel="noopener">Consultar por WhatsApp</a></div></article>`;
  }
  function courseCard(item) {
    return `<article class="course-card reveal"><span class="eyebrow">Formación</span><h3>${item.name}</h3><div class="course-meta"><span class="pill">${item.modality}</span><span class="pill">${item.duration}</span><span class="pill">${item.start}</span></div><p>${item.description}</p><a class="btn btn--outline btn--small" href="${waLink(`Hola, quiero inscribirme al curso ${item.name}.`)}" target="_blank" rel="noopener">Quiero inscribirme</a></article>`;
  }
  function renderShell() {
    const header = document.querySelector('[data-site-header]');
    if (header) header.innerHTML = `<div class="container nav-wrap"><a class="brand" href="index.html" aria-label="Belha Estética, inicio"><img class="brand-logo" src="assets/logo.png" alt="" onerror="this.hidden=true"><span class="brand-mark">BE</span><span class="brand-text"><span class="brand-name">Belha Estética</span><span class="brand-tag">Un lugar, tu lugar</span></span></a><button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span><span></span></button><nav class="nav-menu" aria-label="Navegación principal"><a href="index.html" data-page="index.html">Inicio</a><a href="tratamientos.html" data-page="tratamientos.html">Tratamientos</a><a href="productos.html" data-page="productos.html">Productos</a><a href="cursos.html" data-page="cursos.html">Cursos</a><a href="nosotras.html" data-page="nosotras.html">Nosotras</a><a href="index.html#contacto">Contacto</a><a class="btn btn--small" href="${waLink('Hola Belha Estética, quiero reservar un turno.') }" target="_blank" rel="noopener">Reservá tu turno</a></nav></div>`;
    if (header) {
      const navBooking = header.querySelector('.nav-menu .btn');
      if (navBooking) { navBooking.href = 'index.html#turnero'; navBooking.removeAttribute('target'); navBooking.removeAttribute('rel'); }
    }
    const footer = document.querySelector('[data-site-footer]');
    if (footer) footer.innerHTML = `<div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><img class="brand-logo" src="assets/logo.png" alt="" onerror="this.hidden=true"><span class="brand-mark">BE</span><span class="brand-text"><span class="brand-name">Belha Estética</span><span class="brand-tag">Un lugar, tu lugar</span></span></a><p class="footer-about">Estética, bienestar y formación profesional en Las Breñas. Un espacio para cuidar tu piel, tu cuerpo y tus proyectos.</p><div class="socials"><a class="social" href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener">◎</a><a class="social" href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener">f</a><a class="social" href="${waLink()}" aria-label="WhatsApp" target="_blank" rel="noopener">◔</a></div></div><div><h3>Explorá</h3><div class="footer-links"><a href="index.html">Inicio</a><a href="nosotras.html">Nosotras</a><a href="index.html#testimonios">Testimonios</a><a href="index.html#contacto">Contacto</a></div></div><div><h3>Servicios</h3><div class="footer-links"><a href="tratamientos.html">Tratamientos</a><a href="productos.html">Productos</a><a href="cursos.html">Cursos</a></div></div><div><h3>Encontranos</h3><div class="footer-contact"><span>Fte. Esperanza 741, Las Breñas, Chaco</span><a href="tel:+543731539435">3731 539435</a><a href="tel:+543731502169">3731 502169</a><a href="mailto:belhaestetica@gmail.com">belhaestetica@gmail.com</a><span>Lun a sáb · 8:00 a 20:00</span><span>Matrículas: Laura Tirado M.P. 19701 · Mara Tirado M.P. 8606</span></div></div></div><div class="footer-bottom"><span>© 2026 Belha Estética. Todos los derechos reservados.</span><span>Las Breñas, Chaco · Argentina</span></div></div>`;
    if (footer) {
      const socials = footer.querySelectorAll('.social');
      if (socials[0]) { socials[0].href = 'https://www.instagram.com/belha_estetica/'; socials[0].classList.add('social--instagram'); socials[0].innerHTML = instagramIcon(); }
      if (socials[1]) { socials[1].href = 'https://www.facebook.com/p/BelhaEstetica-100063150852824/'; socials[1].classList.add('social--facebook'); socials[1].innerHTML = facebookIcon(); }
      if (socials[2]) socials[2].remove();
    }
    const float = document.querySelector('[data-whatsapp-float]');
    if (float) { float.href = waLink(); float.innerHTML = whatsappIcon(); }
    document.querySelectorAll('[data-page]').forEach(a => { if (a.dataset.page === path) a.setAttribute('aria-current', 'page'); });
  }
  function initNavigation() {
    const header = document.querySelector('.site-header'); const toggle = document.querySelector('.nav-toggle'); const menu = document.querySelector('.nav-menu');
    window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), { passive: true });
    toggle?.addEventListener('click', () => { const open = menu.classList.toggle('open'); document.body.classList.toggle('menu-open', open); toggle.setAttribute('aria-expanded', open); });
    menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.classList.remove('open'); document.body.classList.remove('menu-open'); toggle?.setAttribute('aria-expanded', 'false'); }));
  }
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
    els.forEach(el => observer.observe(el));
  }
  function initFaq() { document.querySelectorAll('.faq-question').forEach(button => button.addEventListener('click', () => { const item = button.closest('.faq-item'); document.querySelectorAll('.faq-item.open').forEach(open => { if (open !== item) open.classList.remove('open'); }); item.classList.toggle('open'); button.setAttribute('aria-expanded', item.classList.contains('open')); })); }
  function initForm() { const form = document.querySelector('#contact-form'); const status = document.querySelector('.form-status'); form?.addEventListener('submit', e => { e.preventDefault(); if (!form.checkValidity()) { form.reportValidity(); return; } const values = new FormData(form); const message = `Hola Belha Estética, soy ${values.get('name')}. Mi teléfono es ${values.get('phone')}. Me interesa: ${values.get('interest')}. ${values.get('message')}`; status.textContent = '¡Gracias! Estamos abriendo WhatsApp para continuar tu consulta.'; window.open(waLink(message), '_blank', 'noopener'); form.reset(); }); }
  function initAppointment() {
    const form = document.querySelector('#appointment-form');
    if (!form) return;
    const dateInput = document.querySelector('#appointment-date');
    const timeSelect = document.querySelector('#appointment-time');
    const categorySelect = document.querySelector('#appointment-category');
    const treatmentSelect = document.querySelector('#appointment-treatment');
    const preview = document.querySelector('#appointment-preview');
    const previewMessage = document.querySelector('#appointment-message-preview');
    const whatsappButton = document.querySelector('#appointment-whatsapp');
    const status = document.querySelector('#appointment-status');
    const categoryLabels = { facial: 'Facial', corporal: 'Corporal', depilacion: 'Depilación' };

    const todayParts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).map(part => [part.type, part.value]));
    dateInput.min = `${todayParts.year}-${todayParts.month}-${todayParts.day}`;
    timeSelect.innerHTML += Array.from({ length: 12 }, (_, index) => {
      const hour = String(index + 8).padStart(2, '0');
      return `<option value="${hour}:00">${hour}:00 hs</option>`;
    }).join('');

    categorySelect.addEventListener('change', () => {
      const category = categorySelect.value;
      const treatments = data.treatments.filter(item => item.category === category);
      treatmentSelect.disabled = !category;
      treatmentSelect.innerHTML = category
        ? `<option value="">Elegí un tratamiento</option>${treatments.map(item => `<option value="${item.name}">${item.name}</option>`).join('')}`
        : '<option value="">Primero elegí una categoría</option>';
    });

    const requestedCategory = new URLSearchParams(window.location.search).get('categoria');
    const requestedTreatment = new URLSearchParams(window.location.search).get('tratamiento');
    if (requestedCategory && categorySelect.querySelector(`option[value="${requestedCategory}"]`)) {
      categorySelect.value = requestedCategory;
      categorySelect.dispatchEvent(new Event('change'));
      if (requestedTreatment && treatmentSelect.querySelector(`option[value="${requestedTreatment}"]`)) treatmentSelect.value = requestedTreatment;
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const values = new FormData(form);
      const dateValue = String(values.get('appointmentDate'));
      const dateLabel = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${dateValue}T12:00:00`));
      const clarification = String(values.get('appointmentMessage') || '').trim();
      const message = [
        'Hola Belha Estética, quiero solicitar un turno:',
        '',
        `• Fecha: ${dateLabel}`,
        `• Horario: ${values.get('appointmentTime')} hs`,
        `• Tipo: ${categoryLabels[values.get('appointmentCategory')]}`,
        `• Tratamiento: ${values.get('appointmentTreatment')}`,
        `• Nombre y apellido: ${values.get('appointmentName')}`,
        `• Teléfono: ${values.get('appointmentPhone')}`,
        clarification ? `• Aclaración: ${clarification}` : ''
      ].filter(Boolean).join('\n');
      previewMessage.textContent = message;
      preview.hidden = false;
      preview.classList.remove('appointment-preview--ready');
      void preview.offsetWidth;
      preview.classList.add('appointment-preview--ready', 'is-visible');
      whatsappButton.href = waLink(message);
      whatsappButton.removeAttribute('aria-disabled');
      whatsappButton.removeAttribute('tabindex');
      status.textContent = 'Revisá tu solicitud y enviala por WhatsApp para confirmar disponibilidad.';
      preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    const numberFormat = new Intl.NumberFormat('es-AR');
    const animate = element => {
      if (element.dataset.counted) return;
      element.dataset.counted = 'true';
      const target = Number(element.dataset.counter);
      const duration = 1500;
      const start = performance.now();
      element.classList.add('is-counting');
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `+${numberFormat.format(Math.floor(target * eased))}`;
        if (progress < 1) requestAnimationFrame(tick);
        else element.textContent = `+${numberFormat.format(target)}`;
      };
      requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) { counters.forEach(animate); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { animate(entry.target); observer.unobserve(entry.target); } }), { threshold: .35 });
    counters.forEach(counter => observer.observe(counter));
  }
  function initHome() {
    const treatmentGrid = document.querySelector('#featured-treatments'); if (treatmentGrid) { const featured = data.treatments.filter(item => item.category === 'depilacion').slice(0, 1).concat(data.treatments.filter(item => item.category !== 'depilacion').slice(0, 5)); treatmentGrid.innerHTML = featured.map((item, index) => treatmentCard(item, index)).join(''); }
    const productTrack = document.querySelector('#featured-products'); if (productTrack) { productTrack.innerHTML = data.products.slice(0, 6).map(productCard).join(''); initCarousel(productTrack); }
    const courseGrid = document.querySelector('#featured-courses'); if (courseGrid) courseGrid.innerHTML = data.courses.map(courseCard).join('');
    const testimonial = document.querySelector('#testimonial-content'); if (testimonial) { let index = 0; const wrap = testimonial.closest('.testimonial-wrap'); const render = () => { const t = data.testimonials[index]; testimonial.innerHTML = `<div class="testimonial-card"><div class="stars" aria-label="${t.stars} de 5 estrellas">★★★★★</div><blockquote>“${t.text}”</blockquote><cite>${t.name}</cite></div>`; }; const nextTestimonial = () => { index = (index + 1) % data.testimonials.length; render(); }; const previousTestimonial = () => { index = (index - 1 + data.testimonials.length) % data.testimonials.length; render(); }; let timer; const start = () => { if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return; clearInterval(timer); timer = setInterval(nextTestimonial, 6500); }; const pause = () => clearInterval(timer); render(); testimonial.setAttribute('aria-live', 'polite'); document.querySelector('[data-testimonial-prev]')?.addEventListener('click', () => { previousTestimonial(); start(); }); document.querySelector('[data-testimonial-next]')?.addEventListener('click', () => { nextTestimonial(); start(); }); wrap?.addEventListener('mouseenter', pause); wrap?.addEventListener('mouseleave', start); wrap?.addEventListener('focusin', pause); wrap?.addEventListener('focusout', event => { if (!wrap.contains(event.relatedTarget)) start(); }); start(); }
    const faq = document.querySelector('#faq-list'); if (faq) faq.innerHTML = data.faqs.map((f, i) => `<div class="faq-item ${i === 0 ? 'open' : ''}"><button class="faq-question" aria-expanded="${i === 0}">${f[0]}</button><div class="faq-answer"><div><p>${f[1]}</p></div></div></div>`).join('');
  }
  function initCarousel(track) { const prev = document.querySelector('[data-carousel-prev]'); const next = document.querySelector('[data-carousel-next]'); const dots = document.querySelector('[data-carousel-dots]'); const amount = () => track.clientWidth; const moveNext = () => { const end = track.scrollWidth - track.clientWidth; if (track.scrollLeft >= end - 8) track.scrollTo({ left: 0, behavior: 'smooth' }); else track.scrollBy({ left: amount(), behavior: 'smooth' }); }; const movePrevious = () => { if (track.scrollLeft <= 8) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' }); else track.scrollBy({ left: -amount(), behavior: 'smooth' }); }; prev?.addEventListener('click', () => { movePrevious(); startAuto(); }); next?.addEventListener('click', () => { moveNext(); startAuto(); }); if (dots) dots.innerHTML = '<button class="carousel-dot active" aria-label="Ir al grupo 1"></button><button class="carousel-dot" aria-label="Ir al grupo 2"></button>'; dots?.querySelectorAll('button').forEach((dot, i) => dot.addEventListener('click', () => { track.scrollTo({ left: i * amount(), behavior: 'smooth' }); dots.querySelectorAll('button').forEach(d => d.classList.remove('active')); dot.classList.add('active'); startAuto(); })); let timer; const stopAuto = () => clearInterval(timer); const startAuto = () => { if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return; stopAuto(); timer = setInterval(moveNext, 5200); }; const wrap = track.closest('.carousel-wrap'); wrap?.addEventListener('mouseenter', stopAuto); wrap?.addEventListener('mouseleave', startAuto); wrap?.addEventListener('focusin', stopAuto); wrap?.addEventListener('focusout', event => { if (!wrap.contains(event.relatedTarget)) startAuto(); }); document.addEventListener('visibilitychange', () => { if (document.hidden) stopAuto(); else startAuto(); }); startAuto(); }
  function loadChatWidget() {
    if (document.querySelector('[data-belha-chat]') || document.querySelector('script[src="js/chat-widget.js"]')) return;
    const script = document.createElement('script');
    script.src = 'js/chat-widget.js';
    document.body.appendChild(script);
  }
  renderShell(); initNavigation(); initHome(); initFaq(); initForm(); initAppointment(); initReveal(); initCounters(); loadChatWidget();
  window.Belha = { data, waLink, bookingLink, productCard, phone };
})();
