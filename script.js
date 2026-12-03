// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

function applyTheme(theme) {
  body.setAttribute('data-theme', theme);
  toggleButton.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('theme', theme);
}

applyTheme(localStorage.getItem('theme') || 'dark');

toggleButton.addEventListener('click', () => {
  const current = body.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ===== ПОЯВЛЕНИЕ СЕКЦИЙ ПРИ СКРОЛЛЕ =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ===== ЭФФЕКТ ПЕЧАТНОЙ МАШИНКИ =====
const typingText = document.body.getAttribute('data-page-title') || 'Это мой первый сайт';
const typingTarget = document.getElementById('typing');
let charIndex = 0;

function type() {
  if (!typingTarget) return;
  if (charIndex <= typingText.length) {
    typingTarget.textContent = typingText.slice(0, charIndex);
    charIndex++;
    setTimeout(type, 90);
  }
}
type();

// ===== КНОПКА "НАВЕРХ" =====
const toTop = document.getElementById('to-top');

window.addEventListener('scroll', () => {
  toTop.classList.toggle('shown', window.scrollY > 400);
});

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== ДЕМО-ОТПРАВКА ФОРМЫ =====
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('form-msg').classList.add('shown');
    form.reset();
  });
}
