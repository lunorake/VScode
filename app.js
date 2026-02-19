'use strict';

const switcher = document.querySelector('.btn');

if (switcher) {
  // garante que o body comece com algum tema
  if (!document.body.classList.contains('light-theme') && !document.body.classList.contains('dark-theme')) {
    document.body.classList.add('light-theme');
  }

  // ajusta o texto inicial do botão
  switcher.textContent = document.body.classList.contains('light-theme') ? 'Dark' : 'Light';

  switcher.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');

    const isLight = document.body.classList.contains('light-theme');
    this.textContent = isLight ? 'Dark' : 'Light';
  });
} else {
  console.warn('Botão .btn não encontrado no HTML.');
}

