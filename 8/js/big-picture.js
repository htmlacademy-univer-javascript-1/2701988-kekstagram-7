const COMMENTS_PER_BATCH = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const shownCommentsCount = bigPicture.querySelector('.comments-shown-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const commentsList = bigPicture.querySelector('.social__comments');
const commentTemplate = commentsList.querySelector('.social__comment');
const pictureCaption = bigPicture.querySelector('.social__caption');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let pictureComments = [];
let renderedCommentsCount = 0;

const createComment = (comment) => {
  const { avatar, name, message } = comment;
  const commentElement = commentTemplate.cloneNode(true);
  const commentImage = commentElement.querySelector('.social__picture');

  commentImage.src = avatar;
  commentImage.alt = name;

  const commentText = commentElement.querySelector('.social__text');
  commentText.textContent = message;

  return commentElement;
};

const renderComments = () => {
  const comments = pictureComments.slice(renderedCommentsCount, renderedCommentsCount + COMMENTS_PER_BATCH);
  const fragment = document.createDocumentFragment();
  comments.forEach((comment) => {
    fragment.append(createComment(comment));
  });
  commentsList.append(fragment);

  renderedCommentsCount += comments.length;
  shownCommentsCount.textContent = renderedCommentsCount;
  commentsLoader.classList.toggle('hidden', renderedCommentsCount === pictureComments.length);
};

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closeBigPicture();
  }
}

const openBigPicture = (picture) => {
  const { url, description, likes, comments } = picture;

  bigPictureImage.src = url;
  bigPictureImage.alt = description;
  likesCount.textContent = likes;
  commentsCount.textContent = comments.length;
  pictureCaption.textContent = description;

  pictureComments = comments;
  renderedCommentsCount = 0;
  commentsList.replaceChildren();
  renderComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

closeButton.addEventListener('click', closeBigPicture);
commentsLoader.addEventListener('click', renderComments);

export { openBigPicture };
