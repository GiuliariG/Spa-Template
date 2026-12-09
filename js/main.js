document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  // Menú móvil
  const toggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => navLinks.classList.remove('open'))
    );
  }

  // Header compacto
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.padding = window.scrollY > 50 ? '10px 0' : '18px 0';
    });
  }

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Formulario de contacto
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('formMessage');
      if (msg) {
        msg.textContent = '¡Gracias! Tu mensaje fue enviado. Te contactaremos a la brevedad.';
        msg.classList.add('success');
        form.reset();
        setTimeout(() => { msg.classList.remove('success'); msg.textContent = ''; }, 6000);
      }
    });
  }
});