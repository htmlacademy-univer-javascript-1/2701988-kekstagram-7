import { getPhotos } from './api.js';
import { showLoadError } from './messages.js';
import { renderThumbnails } from './thumbnails.js';
import './form.js';

getPhotos()
  .then(renderThumbnails)
  .catch(showLoadError);
