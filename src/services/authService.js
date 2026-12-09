const crypto = require('crypto');
const User = require('../models/User');

const usersDatabase = [];

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function registerUser(email, password, fullName) {
  const existingUser = usersDatabase.find(u => u.email === email);
  if (existingUser) {
    throw new Error('Користувач з таким email вже існує');
  }

  const passwordHash = hashPassword(password);
  const newUser = new User(usersDatabase.length + 1, email, passwordHash, fullName);
  usersDatabase.push(newUser);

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
  usersDatabase
};
