const main = document.querySelector('main');
const footer = document.querySelector('.page-footer');
const filters = main.querySelector('.img-filters');
const uploadForm = main.querySelector('.img-upload__form');
const uploadStart = uploadForm.querySelector('.img-upload__start');
const thumbnailsList = main.querySelector('.pictures__list');
const backgroundSections = [filters, uploadStart, thumbnailsList, footer];

const blockSections = (sections) => {
  sections.forEach((section) => section.setAttribute('inert', ''));
};

const unblockSections = (sections) => {
  sections.forEach((section) => section.removeAttribute('inert'));
};

const openModal = (modal) => {
  blockSections(backgroundSections);
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const closeModal = (modal) => {
  modal.classList.add('hidden');
  document.body.classList.remove('modal-open');
  unblockSections(backgroundSections);
};

export { main, footer, filters, uploadForm, thumbnailsList, blockSections, unblockSections, openModal, closeModal };
