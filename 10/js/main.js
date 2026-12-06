import { createPhotos } from './data.js';
import { renderThumbnails } from './thumbnails.js';
import './form.js';
import './image-editor.js';
const photos = createPhotos();
renderThumbnails(photos);
