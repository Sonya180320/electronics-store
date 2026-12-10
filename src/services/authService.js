const crypto = require('crypto');
const User = require('../models/User');

const defaultUsersDatabase = [];

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function registerUser(email, password, fullName, repository = defaultUsersDatabase) {
  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = repository.find(u => u.email === normalizedEmail);

  if (existingUser) {
    throw new Error('Користувач з таким email вже існує');
  }

  const passwordHash = hashPassword(password);
  const newUser = new User(repository.length + 1, normalizedEmail, passwordHash, fullName.trim());
  repository.push(newUser);

  return {
    id: newUser.id,
    email: newUser.email,
    fullName: newUser.fullName,
    role: newUser.role
  };
}

module.exports = {
  registerUser,
  hashPassword,
  usersDatabase: defaultUsersDatabase
};
