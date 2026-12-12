const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error('Ошибка запроса');
  }
  return response;
};

const getPhotos = () => fetch(`${SERVER_URL}/data`)
  .then(checkResponse)
  .then((response) => response.json());

const sendPhoto = (body) => fetch(SERVER_URL, {
  method: 'POST',
  body,
}).then(checkResponse);

export { getPhotos, sendPhoto };
