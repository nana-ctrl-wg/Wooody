const menuButton = document.querySelector('.header__menu');
const navigation = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('nav--open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

navigation.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('nav--open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const newsletterForm = document.querySelector('.newsletter__form');
const newsletterMessage = document.querySelector('.newsletter__message');

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  newsletterMessage.textContent = 'Спасибо! Ты добавлен(а) в наш список хорошего настроения ♡';
  newsletterForm.reset();
});
