import { uploadForm } from './page.js';

const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const PERCENT_BASE = 100;

const effectSettings = {
  none: { min: 0, max: 100, step: 1 },
  chrome: { min: 0, max: 1, step: 0.1, filter: 'grayscale', unit: '' },
  sepia: { min: 0, max: 1, step: 0.1, filter: 'sepia', unit: '' },
  marvin: { min: 0, max: 100, step: 1, filter: 'invert', unit: '%' },
  phobos: { min: 0, max: 3, step: 0.1, filter: 'blur', unit: 'px' },
  heat: { min: 1, max: 3, step: 0.1, filter: 'brightness', unit: '' },
};

const previewImage = uploadForm.querySelector('.img-upload__preview img');
const defaultPreviewUrl = previewImage.src;
const smallerButton = uploadForm.querySelector('.scale__control--smaller');
const biggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleInput = uploadForm.querySelector('.scale__control--value');
const effectsList = uploadForm.querySelector('.effects__list');
const effectPreviews = effectsList.querySelectorAll('.effects__preview');
const originalEffect = effectsList.querySelector('#effect-none');
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelInput = effectLevel.querySelector('.effect-level__value');
const effectSlider = effectLevel.querySelector('.effect-level__slider');

let currentEffect = effectSettings.none;

const setPreview = (url) => {
  previewImage.src = url || defaultPreviewUrl;
  const backgroundImage = url ? `url("${url}")` : '';
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = backgroundImage;
  });
};

const setScale = (value) => {
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleInput.value = `${scale}%`;
  previewImage.style.transform = `scale(${scale / PERCENT_BASE})`;
};

const getSliderOptions = ({ min, max, step }) => ({
  range: { min, max },
  start: max,
  step,
  connect: 'lower',
});

const onEffectsListChange = (evt) => {
  currentEffect = effectSettings[evt.target.value];
  if (currentEffect.filter) {
    effectLevel.classList.remove('hidden');
  } else {
    effectLevel.classList.add('hidden');
  }
  effectSlider.noUiSlider.updateOptions(getSliderOptions(currentEffect));
};

const onSmallerButtonClick = () => {
  setScale(parseInt(scaleInput.value, 10) - SCALE_STEP);
};

const onBiggerButtonClick = () => {
  setScale(parseInt(scaleInput.value, 10) + SCALE_STEP);
};

const onSliderUpdate = ([value]) => {
  const { filter, unit } = currentEffect;
  const intensity = Number(value);
  effectLevelInput.value = filter ? intensity : '';
  previewImage.style.filter = filter ? `${filter}(${intensity}${unit})` : '';
};

const initImageEditor = (file, onPreviewError) => {
  previewImage.addEventListener('error', onPreviewError);
  setPreview(URL.createObjectURL(file));

  const slider = noUiSlider.create(effectSlider, getSliderOptions(currentEffect));
  slider.on('update', onSliderUpdate);
  smallerButton.addEventListener('click', onSmallerButtonClick);
  biggerButton.addEventListener('click', onBiggerButtonClick);
  effectsList.addEventListener('change', onEffectsListChange);
};

const resetImageEditor = (onPreviewError) => {
  previewImage.removeEventListener('error', onPreviewError);
  smallerButton.removeEventListener('click', onSmallerButtonClick);
  biggerButton.removeEventListener('click', onBiggerButtonClick);
  effectsList.removeEventListener('change', onEffectsListChange);
  effectSlider.noUiSlider.destroy();

  const previewUrl = previewImage.src;
  setPreview();
  URL.revokeObjectURL(previewUrl);

  setScale(MAX_SCALE);
  currentEffect = effectSettings.none;
  originalEffect.checked = true;
  effectLevel.classList.add('hidden');
  effectLevelInput.value = '';
  previewImage.style.filter = '';
};

export { initImageEditor, resetImageEditor };
