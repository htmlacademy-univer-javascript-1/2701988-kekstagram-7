const checkStringLength = (string, maxLength) => string.length <= maxLength;

const isPalindrome = (string) => {
  const normalizedString = string.replaceAll(' ', '').toLowerCase();
  let reversedString = '';

  for (let i = normalizedString.length - 1; i >= 0; i--) {
    reversedString += normalizedString[i];
  }

  return normalizedString === reversedString;
};

const extractNumber = (value) => {
  const string = value.toString();
  let result = '';

  for (let i = 0; i < string.length; i++) {
    const char = parseInt(string[i], 10);
    if (!Number.isNaN(char)) {
      result += string[i];
    }
  }

  return result === '' ? NaN : parseInt(result, 10);
};

export { checkStringLength, isPalindrome, extractNumber };
