const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

function createSnowflake() {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.textContent = Math.random() > 0.5 ? '✧' : '❄';
  flake.style.left = `${Math.random() * 100}vw`;
  flake.style.fontSize = `${8 + Math.random() * 12}px`;
  const duration = 7 + Math.random() * 8;
  flake.style.animationDuration = `${duration}s`;
  document.body.appendChild(flake);
  window.setTimeout(() => flake.remove(), duration * 1000);
}
let snowTimer = window.setInterval(createSnowflake, 500);
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  clearInterval(snowTimer);
}

const form = document.getElementById('giftForm');
const successMessage = document.getElementById('successMessage');

function setError(id, message) {
  document.getElementById(id).textContent = message;
}
function clearErrors() {
  ['nameError', 'emailError', 'consentError'].forEach(id => setError(id, ''));
  document.querySelectorAll('.gift-form input').forEach(input => input.classList.remove('invalid'));
}

form.addEventListener('submit', event => {
  event.preventDefault();
  clearErrors();
  successMessage.classList.remove('show');

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const consent = document.getElementById('consent');
  let valid = true;

  if (name.value.trim().length < 2) {
    setError('nameError', 'Укажи имя — минимум 2 символа.');
    name.classList.add('invalid');
    valid = false;
  } else if (!/^[\p{L}\s'-]+$/u.test(name.value.trim())) {
    setError('nameError', 'Используй буквы, пробел, дефис или апостроф.');
    name.classList.add('invalid');
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email.value.trim())) {
    setError('emailError', 'Введи корректный адрес электронной почты.');
    email.classList.add('invalid');
    valid = false;
  }

  if (!consent.checked) {
    setError('consentError', 'Необходимо подтвердить согласие на обработку данных.');
    valid = false;
  }

  if (!valid) return;

  successMessage.classList.add('show');
  successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  form.reset();
});

document.getElementById('privacyLink').addEventListener('click', event => {
  event.preventDefault();
  alert('Политика конфиденциальности: Ваши данные будут использоваться только для обработки заявки и не будут переданы третьим лицам.');
});
