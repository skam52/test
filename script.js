// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

function applyTheme(theme) {
  body.setAttribute('data-theme', theme);
  if (toggleButton) toggleButton.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('theme', theme);
}

applyTheme(localStorage.getItem('theme') || 'dark');

if (toggleButton) {
  toggleButton.addEventListener('click', () => {
    const current = body.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// ===== АКТИВНЫЙ ПУНКТ МЕНЮ =====
const currentFile = location.pathname.split('/').pop();
document.querySelectorAll('.menu a').forEach((link) => {
  if (link.getAttribute('href') === currentFile) link.classList.add('active');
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

// ===== КНОПКА "НАВЕРХ" (с проверкой: есть не на всех страницах) =====
const toTop = document.getElementById('to-top');

if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('shown', window.scrollY > 400);
  });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== ДЕМО-ОТПРАВКА ФОРМЫ =====
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('form-msg').classList.add('shown');
    form.reset();
  });
}

// ===== ЛАЙТБОКС ДЛЯ СКРИНШОТОВ =====
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<img alt=""><p class="lightbox-caption"></p>';
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');

document.querySelectorAll('.screenshot img').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxCaption.textContent = img.closest('.screenshot').dataset.caption || '';
    lightbox.classList.add('open');
  });
});

lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') lightbox.classList.remove('open');
});

// ===== СЛУЧАЙНЫЙ ФАКТ ОБО МНЕ =====
const factBtn = document.getElementById('fact-btn');
const factText = document.getElementById('fact-text');

const facts = [
  'Я играю в Roblox — гоняю на Skyline по хайвею 🏁',
  'Мой любимый цвет — тот самый фиолетовый, как глаза моего аватара 💜',
  'Я сделал этот сайт сам, от и до 🛠️',
  'Зимой я больше сижу дома и играю, чем гуляю ❄️',
  'Я умею переключать темы — тыкни на кнопку темы в шапке!',
  'Мечтаю однажды собрать свою игру в Roblox Studio 🎮'
];

if (factBtn) {
  factBtn.addEventListener('click', () => {
    let next;
    do {
      next = facts[Math.floor(Math.random() * facts.length)];
    } while (next === factText.textContent);
    factText.textContent = next;
  });
}

// ===== ПАСХАЛКА: 5 КЛИКОВ ПО ЛОГО = КОНФЕТТИ =====
const logo = document.querySelector('.logo');
let logoClicks = 0, logoTimer;

if (logo) {
  logo.addEventListener('click', (e) => {
    e.preventDefault();
    clearTimeout(logoTimer);
    logoTimer = setTimeout(() => (logoClicks = 0), 1500);
    if (++logoClicks === 5) {
      logoClicks = 0;
      confettiBurst();
    }
  });
}

function confettiBurst() {
  const colors = ['#4f8cff', '#9b5cff', '#38d9f5', '#ffd166', '#ff6b8a'];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 2 + Math.random() * 2 + 's';
    piece.style.animationDelay = Math.random() * 0.5 + 's';
    piece.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}

// ===== СНЕГ НА ГЛАВНОЙ =====
const hero = document.querySelector('.hero');

if (hero) {
  for (let i = 0; i < 40; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.textContent = '❄';
    flake.style.left = Math.random() * 100 + '%';
    flake.style.animationDuration = 6 + Math.random() * 8 + 's';
    flake.style.animationDelay = Math.random() * 10 + 's';
    flake.style.fontSize = 10 + Math.random() * 14 + 'px';
    flake.style.opacity = 0.4 + Math.random() * 0.6;
    hero.appendChild(flake);
  }
}
