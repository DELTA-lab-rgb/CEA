const toggleButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');
const yearElement = document.getElementById('year');
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (toggleButton && navLinks) {
  toggleButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}

if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

function setLanguageContent() {
  const userLang = navigator.language || navigator.userLanguage || 'es';
  const isSpanish = /^es(-|$)/i.test(userLang) || /^es-/.test(userLang);
  document.querySelectorAll('.lang-content').forEach((block) => {
    block.classList.toggle('active', block.classList.contains(isSpanish ? 'lang-es' : 'lang-en'));
  });
  document.querySelectorAll('.lang-es, .lang-en').forEach((element) => {
    const show = element.classList.contains(isSpanish ? 'lang-es' : 'lang-en');
    element.style.display = show ? '' : 'none';
  });
}

setLanguageContent();

if (form && formMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const isSpanish = document.querySelector('.lang-content.lang-es.active') !== null;
    formMessage.textContent = isSpanish ? 'Gracias por tu mensaje. Te responderemos pronto.' : 'Thanks for your message. We will reply soon.';
    form.reset();
  });
}
