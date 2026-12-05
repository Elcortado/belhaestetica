(function () {
  const data = window.BELHA_DATA;
  const phone = '543731539435';
  const baseMessage = 'Hola Belha Estética, quiero hacer una consulta.';
  const path = location.pathname.split('/').pop() || 'index.html';

  function waLink(message = baseMessage) { return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`; }
  function treatmentCard(item) {
    return `<article class="service-card reveal"><span class="icon-bubble ${item.category === 'corporal' ? 'icon-bubble--lilac' : ''}">${item.icon}</span><h3>${item.name}</h3><p>${item.description}</p><a class="text-link" href="${waLink(`Hola, quiero consultar por el tratamiento ${item.name}.`)}" target="_blank" rel="noopener">Consultar <span>→</span></a></article>`;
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
    const footer = document.querySelector('[data-site-footer]');
    if (footer) footer.innerHTML = `<div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><img class="brand-logo" src="assets/logo.png" alt="" onerror="this.hidden=true"><span class="brand-mark">BE</span><span class="brand-text"><span class="brand-name">Belha Estética</span><span class="brand-tag">Un lugar, tu lugar</span></span></a><p class="footer-about">Estética, bienestar y formación profesional en Las Breñas. Un espacio para cuidar tu piel, tu cuerpo y tus proyectos.</p><div class="socials"><a class="social" href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noopener">◎</a><a class="social" href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noopener">f</a><a class="social" href="${waLink()}" aria-label="WhatsApp" target="_blank" rel="noopener">◔</a></div></div><div><h3>Explorá</h3><div class="footer-links"><a href="index.html">Inicio</a><a href="nosotras.html">Nosotras</a><a href="index.html#testimonios">Testimonios</a><a href="index.html#contacto">Contacto</a></div></div><div><h3>Servicios</h3><div class="footer-links"><a href="tratamientos.html">Tratamientos</a><a href="productos.html">Productos</a><a href="cursos.html">Cursos</a></div></div><div><h3>Encontranos</h3><div class="footer-contact"><span>Fte. Esperanza 741, Las Breñas, Chaco</span><a href="tel:+543731539435">3731 539435</a><a href="tel:+543731502169">3731 502169</a><a href="mailto:belhaestetica@gmail.com">belhaestetica@gmail.com</a><span>Lun a sáb · 8:00 a 20:00</span><span>Matrículas: Laura Tirado M.P. 19701 · Mara Tirado M.P. 8606</span></div></div></div><div class="footer-bottom"><span>© 2026 Belha Estética. Todos los derechos reservados.</span><span>Las Breñas, Chaco · Argentina</span></div></div>`;
    const float = document.querySelector('[data-whatsapp-float]');
    if (float) float.href = waLink();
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
  function initCounters() { document.querySelectorAll('[data-counter]').forEach(el => { const target = Number(el.dataset.counter); let value = 0; const step = Math.max(1, Math.ceil(target / 35)); const tick = () => { value = Math.min(target, value + step); el.textContent = `+${value}`; if (value < target) requestAnimationFrame(tick); }; tick(); }); }
  function initHome() {
    const treatmentGrid = document.querySelector('#featured-treatments'); if (treatmentGrid) { const featured = data.treatments.slice(0, 5).concat(data.treatments.filter(item => item.category === 'depilacion').slice(0, 1)); treatmentGrid.innerHTML = featured.map(treatmentCard).join(''); }
    const productTrack = document.querySelector('#featured-products'); if (productTrack) { productTrack.innerHTML = data.products.slice(0, 6).map(productCard).join(''); initCarousel(productTrack); }
    const courseGrid = document.querySelector('#featured-courses'); if (courseGrid) courseGrid.innerHTML = data.courses.map(courseCard).join('');
    const testimonial = document.querySelector('#testimonial-content'); if (testimonial) { let index = 0; const render = () => { const t = data.testimonials[index]; testimonial.innerHTML = `<div class="testimonial-card"><div class="stars" aria-label="${t.stars} de 5 estrellas">★★★★★</div><blockquote>“${t.text}”</blockquote><cite>${t.name}</cite></div>`; }; render(); document.querySelector('[data-testimonial-prev]')?.addEventListener('click', () => { index = (index - 1 + data.testimonials.length) % data.testimonials.length; render(); }); document.querySelector('[data-testimonial-next]')?.addEventListener('click', () => { index = (index + 1) % data.testimonials.length; render(); }); }
    const faq = document.querySelector('#faq-list'); if (faq) faq.innerHTML = data.faqs.map((f, i) => `<div class="faq-item ${i === 0 ? 'open' : ''}"><button class="faq-question" aria-expanded="${i === 0}">${f[0]}</button><div class="faq-answer"><div><p>${f[1]}</p></div></div></div>`).join('');
  }
  function initCarousel(track) { const prev = document.querySelector('[data-carousel-prev]'); const next = document.querySelector('[data-carousel-next]'); const dots = document.querySelector('[data-carousel-dots]'); const amount = () => track.clientWidth; prev?.addEventListener('click', () => track.scrollBy({ left: -amount(), behavior: 'smooth' })); next?.addEventListener('click', () => track.scrollBy({ left: amount(), behavior: 'smooth' })); if (dots) dots.innerHTML = '<button class="carousel-dot active" aria-label="Ir al grupo 1"></button><button class="carousel-dot" aria-label="Ir al grupo 2"></button>'; dots?.querySelectorAll('button').forEach((dot, i) => dot.addEventListener('click', () => { track.scrollTo({ left: i * amount(), behavior: 'smooth' }); dots.querySelectorAll('button').forEach(d => d.classList.remove('active')); dot.classList.add('active'); })); }
  renderShell(); initNavigation(); initHome(); initFaq(); initForm(); initAppointment(); initReveal(); initCounters();
  window.Belha = { data, waLink, productCard, phone };
})();
