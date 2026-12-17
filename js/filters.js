import { debounce } from './util.js';
import { filters } from './page.js';

const RANDOM_PHOTOS_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';

const randomButton = filters.querySelector('#filter-random');
const discussedButton = filters.querySelector('#filter-discussed');

const compareByComments = (firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length;

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();
  const count = Math.min(RANDOM_PHOTOS_COUNT, photos.length);

  for (let i = 0; i < count; i++) {
    const randomIndex = i + Math.floor(Math.random() * (photos.length - i));
    const photo = shuffledPhotos[i];
    shuffledPhotos[i] = shuffledPhotos[randomIndex];
    shuffledPhotos[randomIndex] = photo;
  }

  return shuffledPhotos.slice(0, count);
};

const initFilters = (photos, onFilterChange) => {
  const discussedPhotos = photos.slice().sort(compareByComments);
  let activeButton = filters.querySelector(`.${ACTIVE_BUTTON_CLASS}`);

  const getFilteredPhotos = () => {
    if (activeButton === randomButton) {
      return getRandomPhotos(photos);
    }
    return activeButton === discussedButton ? discussedPhotos : photos;
  };

  const updateGallery = debounce(() => onFilterChange(getFilteredPhotos()), RENDER_DELAY);

  const onFiltersClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    if (button !== activeButton) {
      activeButton.classList.remove(ACTIVE_BUTTON_CLASS);
      activeButton = button;
      activeButton.classList.add(ACTIVE_BUTTON_CLASS);
    } else if (button !== randomButton) {
      return;
    }

    updateGallery();
  };

  filters.addEventListener('click', onFiltersClick);
  filters.classList.remove('img-filters--inactive');
};

export { initFilters };
