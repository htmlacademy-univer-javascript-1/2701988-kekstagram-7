import { getPhotos } from './api.js';
import { initFilters } from './filters.js';
import { showLoadError } from './messages.js';
import { renderThumbnails } from './thumbnails.js';
import './form.js';

getPhotos()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos, renderThumbnails);
  })
  .catch(showLoadError);
