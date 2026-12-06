const MAX_HASHTAGS_COUNT = 5;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
}, false);

const splitHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtags = (value) => splitHashtags(value).every((hashtag) => HASHTAG_PATTERN.test(hashtag));

const validateHashtagsCount = (value) => splitHashtags(value).length <= MAX_HASHTAGS_COUNT;

const validateUniqueHashtags = (value) => {
  const hashtags = splitHashtags(value.toLowerCase());
  return new Set(hashtags).size === hashtags.length;
};

pristine.addValidator(hashtagsInput, validateHashtags, 'Хэш-тег должен начинаться с #, содержать буквы или цифры и быть не длиннее 20 символов.', 3, true);
pristine.addValidator(hashtagsInput, validateHashtagsCount, 'Можно указать не больше пяти хэш-тегов.', 2, true);
pristine.addValidator(hashtagsInput, validateUniqueHashtags, 'Хэш-теги не должны повторяться.', 1, true);

function onDocumentKeydown(evt) {
  const focusedElement = document.activeElement;
  if (evt.key === 'Escape' && focusedElement !== hashtagsInput && focusedElement !== descriptionInput) {
    uploadForm.reset();
  }
}

const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  pristine.reset();
  [uploadInput, hashtagsInput, descriptionInput].forEach((input) => {
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  });
};

uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length > 0) {
    openUploadForm();
  }
});

uploadForm.addEventListener('reset', closeUploadForm);

uploadForm.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});
