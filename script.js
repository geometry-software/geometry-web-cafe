// script.js
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const revealItems = document.querySelectorAll('.reveal');
const currentYear = document.getElementById('current-year');
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

const menuTabs = document.querySelectorAll('.menu-tab');
const menuLists = document.querySelectorAll('.menu-list');

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const handleHeader = () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 14);
};

handleHeader();
window.addEventListener('scroll', handleHeader);

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (event) => {
    const insideNav = siteNav.contains(event.target);
    const insideToggle = menuToggle.contains(event.target);

    if (!insideNav && !insideToggle) {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const activateNav = () => {
  let currentId = 'hero';

  sections.forEach((section) => {
    const top = window.scrollY;
    const offset = section.offsetTop - 140;
    const height = section.offsetHeight;

    if (top >= offset && top < offset + height) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
};

activateNav();
window.addEventListener('scroll', activateNav);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 40, 220)}ms`;
  revealObserver.observe(item);
});

if (menuTabs.length && menuLists.length) {
  menuTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      menuTabs.forEach((button) => button.classList.remove('is-active'));
      tab.classList.add('is-active');

      menuLists.forEach((list) => {
        list.classList.toggle('is-visible', list.dataset.list === category);
      });
    });
  });
}

const validators = {
  nome: (value) => value.trim().length >= 3,
  telefone: (value) => /^[\d\s()+-]{10,}$/.test(value.trim()),
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
  assunto: (value) => value.trim() !== '',
  mensagem: (value) => value.trim().length === 0 || value.trim().length >= 8
};

const messages = {
  nome: 'Informe um nome válido.',
  telefone: 'Informe um telefone válido.',
  email: 'Informe um e-mail válido.',
  assunto: 'Selecione uma opção.',
  mensagem: 'Use pelo menos 8 caracteres ou deixe em branco.'
};

const setFieldState = (field, valid) => {
  const wrapper = field.closest('.field');
  const error = wrapper?.querySelector('.error-message');

  if (!wrapper || !error) return;

  if (valid) {
    wrapper.classList.remove('error');
    error.textContent = '';
  } else {
    wrapper.classList.add('error');
    error.textContent = messages[field.name];
  }
};

if (contactForm) {
  const fields = contactForm.querySelectorAll('input, select, textarea');

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (!validators[field.name]) return;
      setFieldState(field, validators[field.name](field.value));
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    let validForm = true;

    fields.forEach((field) => {
      if (!validators[field.name]) return;
      const valid = validators[field.name](field.value);
      setFieldState(field, valid);
      if (!valid) validForm = false;
    });

    if (!validForm) {
      formStatus.textContent = 'Revise os campos destacados e tente novamente.';
      formStatus.style.color = '#b45e4d';
      return;
    }

    formStatus.textContent = 'Mensagem enviada com sucesso. Nossa equipe responderá em breve.';
    formStatus.style.color = '#678255';
    contactForm.reset();

    fields.forEach((field) => {
      const wrapper = field.closest('.field');
      const error = wrapper?.querySelector('.error-message');
      wrapper?.classList.remove('error');
      if (error) error.textContent = '';
    });
  });
}