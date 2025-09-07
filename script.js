// --- Theme handling ---
(function initTheme() {
  const user = localStorage.getItem('theme');
  const isLight = user ? user === 'light' : window.matchMedia('(prefers-color-scheme: light)').matches;
  document.documentElement.classList.toggle('light', isLight);
})();

document.getElementById('themeToggle').addEventListener('click', function(e) {
  e.preventDefault();
  const el = document.documentElement;
  const light = !el.classList.contains('light');
  el.classList.toggle('light', light);
  localStorage.setItem('theme', light ? 'light' : 'dark');
});

// --- Mobile nav ---
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
menuBtn.addEventListener('click', () => {
  const open = !mainNav.classList.contains('open');
  mainNav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mainNav.classList.remove('open'))
);

// --- Active link on scroll ---
const links = Array.from(mainNav.querySelectorAll('a'));
const sectionIds = links.map(a => a.getAttribute('href')).filter(h => h.startsWith('#'));
const sections = sectionIds.map(id => document.querySelector(id));
const activate = (id) => {
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
};
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) activate('#' + entry.target.id);
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });
sections.forEach(s => s && observer.observe(s));

// --- Scroll reveal ---
const reveals = document.querySelectorAll('.reveal');
const revObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => revObs.observe(el));

// --- Contact form (mailto builder) ---
const contactForm = document.getElementById('contactForm');
const formHelp = document.getElementById('formHelp');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = data.get('name');
  const email = data.get('email');
  const subject = data.get('subject');
  const message = data.get('message');
  if (!name || !email || !subject || !message) {
    formHelp.textContent = 'Please fill in all fields.';
    return;
  }
  const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
  const mail = `mailto:archeetparikh@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  window.location.href = mail;
  formHelp.textContent = 'Opening your email client…';
});

document.getElementById('copyEmail').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('archeetparikh@gmail.com');
    formHelp.textContent = 'Email address copied to clipboard!';
  } catch {
    formHelp.textContent = 'Could not copy. Please copy manually.';
  }
});

// --- Year ---
document.getElementById('year').textContent = new Date().getFullYear();
