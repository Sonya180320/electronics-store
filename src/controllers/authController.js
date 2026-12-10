const { validateRegistrationInput } = require('../utils/validation');
const { registerUser } = require('../services/authService');

function register(req, res) {
  try {
    const validation = validateRegistrationInput(req.body || {});
    if (!validation.isValid) {
      return res.status(400).json({ message: validation.message });
    }

    const { email, password, fullName } = req.body;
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
