const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const Effects = {
  none: { min: 0, max: 100, step: 1 },
  chrome: { min: 0, max: 1, step: 0.1, filter: 'grayscale', unit: '' },
  sepia: { min: 0, max: 1, step: 0.1, filter: 'sepia', unit: '' },
  marvin: { min: 0, max: 100, step: 1, filter: 'invert', unit: '%' },
  phobos: { min: 0, max: 3, step: 0.1, filter: 'blur', unit: 'px' },
  heat: { min: 1, max: 3, step: 0.1, filter: 'brightness', unit: '' },
};

const uploadForm = document.querySelector('.img-upload__form');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const smallerButton = uploadForm.querySelector('.scale__control--smaller');
const biggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleInput = uploadForm.querySelector('.scale__control--value');
const effectsList = uploadForm.querySelector('.effects__list');
const effectLevel = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelInput = effectLevel.querySelector('.effect-level__value');
const sliderElement = effectLevel.querySelector('.effect-level__slider');

let currentEffect = Effects.none;

const setScale = (value) => {
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleInput.value = `${scale}%`;
  previewImage.style.transform = `scale(${scale / 100})`;
};

const getSliderOptions = ({ min, max, step }) => ({
  range: { min, max },
  start: max,
  step,
});

const slider = noUiSlider.create(sliderElement, {
  ...getSliderOptions(currentEffect),
  connect: 'lower',
});

const changeEffect = (effect) => {
  currentEffect = Effects[effect];
  effectLevel.classList.toggle('hidden', !currentEffect.filter);
  slider.updateOptions(getSliderOptions(currentEffect));
};

smallerButton.addEventListener('click', () => {
  setScale(parseInt(scaleInput.value, 10) - SCALE_STEP);
});

biggerButton.addEventListener('click', () => {
  setScale(parseInt(scaleInput.value, 10) + SCALE_STEP);
});

effectsList.addEventListener('change', (evt) => {
  changeEffect(evt.target.value);
});

slider.on('update', ([value]) => {
  const { filter, unit } = currentEffect;
  if (!filter) {
    effectLevelInput.value = '';
    previewImage.style.removeProperty('filter');
    return;
  }

  const intensity = Number(value);
  effectLevelInput.value = intensity;
  previewImage.style.filter = `${filter}(${intensity}${unit})`;
});

uploadForm.addEventListener('reset', () => {
  setScale(MAX_SCALE);
  changeEffect('none');
});

setScale(MAX_SCALE);
