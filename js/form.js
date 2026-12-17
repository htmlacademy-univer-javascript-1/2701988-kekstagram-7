import { sendPhoto } from './api.js';
import { getHashtagsError } from './hashtags.js';
import { initImageEditor, resetImageEditor } from './image-editor.js';
import { showMessage, isErrorMessageOpen } from './messages.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const formInputs = [uploadInput, hashtagsInput, descriptionInput];

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
}, false);

let hashtagError = '';
let currentRequest = null;

const validateHashtags = (value) => {
  hashtagError = getHashtagsError(value);
  return !hashtagError;
};

pristine.addValidator(hashtagsInput, validateHashtags, () => hashtagError);

const setSending = (isSending) => {
  submitButton.disabled = isSending;
  submitButton.textContent = isSending ? 'Публикую...' : 'Опубликовать';
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  uploadInput.removeAttribute('inert');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  uploadForm.removeEventListener('reset', onUploadFormReset);
  uploadForm.removeEventListener('submit', onUploadFormSubmit);

  currentRequest = null;
  setSending(false);
  resetImageEditor(onPreviewImageError);
  pristine.reset();
  formInputs.forEach((input) => {
    input.value = '';
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  });
};

function onPreviewImageError() {
  closeUploadForm();
  showMessage('error');
}

function onDocumentKeydown(evt) {
  const isTextField = evt.target === hashtagsInput || evt.target === descriptionInput;
  if (evt.key === 'Escape' && !isTextField && !isErrorMessageOpen()) {
    closeUploadForm();
  }
}

function onUploadFormReset(evt) {
  evt.preventDefault();
  closeUploadForm();
}

function onUploadFormSubmit(evt) {
  evt.preventDefault();
  if (submitButton.disabled || !pristine.validate()) {
    return;
  }

  setSending(true);
  const request = sendPhoto(new FormData(uploadForm));
  currentRequest = request;

  // После закрытия формы ответ старого запроса уже не нужен.
  request
    .then(() => {
      if (currentRequest === request) {
        closeUploadForm();
        showMessage('success');
      }
    })
    .catch(() => {
      if (currentRequest === request) {
        currentRequest = null;
        setSending(false);
        showMessage('error');
      }
    });
}

const openUploadForm = (file) => {
  initImageEditor(file, onPreviewImageError);
  uploadInput.setAttribute('inert', '');
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  uploadForm.addEventListener('reset', onUploadFormReset);
  uploadForm.addEventListener('submit', onUploadFormSubmit);
};

const onUploadInputChange = () => {
  const file = uploadInput.files[0];
  if (file && uploadOverlay.classList.contains('hidden')) {
    openUploadForm(file);
  }
};

uploadInput.addEventListener('change', onUploadInputChange);
