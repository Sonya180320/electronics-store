function validateEmail(email) {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password) {
  if (!password) return false;
  if (password.length < 8) {
    return false;
  }
  return true;
}

module.exports = {
  validateEmail,
  validatePassword
};
