const MAX_HASHTAGS_COUNT = 5;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

const getHashtagsError = (value) => {
  const hashtags = [];
  let hashtag = '';

  // Пробел в конце позволяет проверить последний тег так же, как остальные.
  for (const symbol of `${value} `) {
    if (symbol !== ' ') {
      hashtag += symbol;
    } else if (hashtag) {
      if (!HASHTAG_PATTERN.test(hashtag)) {
        return 'Хештег должен начинаться с # и содержать от 1 до 19 букв или цифр.';
      }
      if (hashtags.length === MAX_HASHTAGS_COUNT) {
        return 'Можно указать не больше пяти хештегов.';
      }
      const normalizedHashtag = hashtag.toLowerCase();
      if (hashtags.includes(normalizedHashtag)) {
        return 'Хештеги не должны повторяться.';
      }
      hashtags.push(normalizedHashtag);
      hashtag = '';
    }
  }
  return '';
};

export { getHashtagsError };
