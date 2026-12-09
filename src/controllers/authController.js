const { validateEmail, validatePassword } = require('../utils/validation');
const { registerUser } = require('../services/authService');

function register(req, res) {
  try {
    const { email, password, fullName } = req.body;

    if (!email || !validateEmail(email.trim())) {
      return res.status(400).json({ message: 'Некоректний формат email' });
    }

    if (!validatePassword(password)) {
      return res.status(400).json({ message: 'Пароль має містити мінімум 8 символів' });
    }

    if (!fullName || fullName.trim().length < 2) {
      return res.status(400).json({ message: 'Вкажіть коректне ім’я користувача' });
    }

    const user = registerUser(email, password, fullName);
    return res.status(201).json({
      message: 'Реєстрація успішна',
      user
    });
  } catch (error) {
    return res.status(409).json({ message: error.message });
  }
}

module.exports = {
  register
};
