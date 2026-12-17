import { openBigPicture } from './big-picture.js';
import { thumbnailsList } from './page.js';

const thumbnailTemplate = document.querySelector('#picture').content
  .querySelector('.picture');

const createThumbnail = (picture) => {
  const { url, description, likes, comments } = picture;
  const pictureLink = thumbnailTemplate.cloneNode(true);
  const pictureImage = pictureLink.querySelector('img');

  pictureImage.src = url;
  pictureImage.alt = description;

  const pictureLikes = pictureLink.querySelector('.picture__likes');
  pictureLikes.textContent = likes;

  const pictureComments = pictureLink.querySelector('.picture__comments');
  pictureComments.textContent = comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    openBigPicture(picture);
  };
  pictureLink.addEventListener('click', onPictureClick);

  return pictureLink;
};

const renderThumbnails = (pictures) => {
  const fragment = document.createDocumentFragment();
  pictures.forEach((picture) => {
    fragment.append(createThumbnail(picture));
  });

  thumbnailsList.textContent = '';
  thumbnailsList.append(fragment);
};

export { renderThumbnails };
