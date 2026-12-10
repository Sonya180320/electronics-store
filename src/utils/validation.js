const MIN_PASSWORD_LENGTH = 8;
const MIN_NAME_LENGTH = 2;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim());
}

function validatePassword(password) {
  if (!password || typeof password !== 'string') return false;
  return password.length >= MIN_PASSWORD_LENGTH;
}

function validateFullName(fullName) {
  if (!fullName || typeof fullName !== 'string') return false;
  return fullName.trim().length >= MIN_NAME_LENGTH;
}

function validateRegistrationInput({ email, password, fullName }) {
  if (!validateEmail(email)) {
    return { isValid: false, message: 'Некоректний формат email' };
  }
  if (!validatePassword(password)) {
    return {
      isValid: false,
      message: `Пароль має містити мінімум ${MIN_PASSWORD_LENGTH} символів`
    };
  }
  if (!validateFullName(fullName)) {
    return { isValid: false, message: 'Вкажіть коректне ім’я користувача' };
  }
  return { isValid: true };
}

module.exports = {
  MIN_PASSWORD_LENGTH,
  MIN_NAME_LENGTH,
  validateEmail,
  validatePassword,
  validateFullName,
  validateRegistrationInput
};
