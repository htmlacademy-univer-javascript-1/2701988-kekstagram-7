const debounce = (callback, delay) => {
  let timeoutId;

  return () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(callback, delay);
  };
};

const isEscapeKey = (evt) => evt.key === 'Escape';

export { debounce, isEscapeKey };
