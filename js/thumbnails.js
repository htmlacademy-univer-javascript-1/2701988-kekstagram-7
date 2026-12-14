import { openBigPicture } from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const thumbnailTemplate = document.querySelector('#picture').content
  .querySelector('.picture');

const createThumbnail = (picture) => {
  const { url, description, likes, comments } = picture;
  const pictureElement = thumbnailTemplate.cloneNode(true);
  const pictureImage = pictureElement.querySelector('img');

  pictureImage.src = url;
  pictureImage.alt = description;

  const pictureLikes = pictureElement.querySelector('.picture__likes');
  pictureLikes.textContent = likes;

  const pictureComments = pictureElement.querySelector('.picture__comments');
  pictureComments.textContent = comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    openBigPicture(picture);
  };
  pictureElement.addEventListener('click', onPictureClick);

  return pictureElement;
};

const renderThumbnails = (pictures) => {
  const fragment = document.createDocumentFragment();
  pictures.forEach((picture) => {
    fragment.append(createThumbnail(picture));
  });

  picturesContainer.querySelectorAll('.picture').forEach((thumbnail) => thumbnail.remove());
  picturesContainer.append(fragment);
};

export { renderThumbnails };
