import { main, footer, blockSections, unblockSections } from './page.js';
import { isEscapeKey } from './util.js';

const messages = {
  success: document.querySelector('#success').content.querySelector('.success').cloneNode(true),
  error: document.querySelector('#error').content.querySelector('.error').cloneNode(true),
};

const showLoadError = () => {
  const message = document.createElement('p');
  message.classList.add('data-error');
  message.setAttribute('role', 'alert');
  message.textContent = 'Не удалось загрузить фотографии. Обновите страницу.';
  main.append(message);
};

const isErrorMessageOpen = () => document.body.contains(messages.error);

const showMessage = (type) => {
  const message = messages[type];
  const backgroundSections = document.body.classList.contains('modal-open') ? [main] : [main, footer];

  const closeMessage = () => {
    message.removeEventListener('click', onMessageClick);
    document.removeEventListener('keydown', onDocumentKeydown);
    message.remove();
    unblockSections(backgroundSections);
  };

  function onMessageClick(evt) {
    if (evt.target === message || evt.target.matches('button')) {
      closeMessage();
    }
  }

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      closeMessage();
    }
  }

  blockSections(backgroundSections);
  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.body.append(message);
};

export { showLoadError, showMessage, isErrorMessageOpen };
