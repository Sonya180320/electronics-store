class User {
  constructor(id, email, passwordHash, fullName, role = 'customer') {
    this.id = id;
    this.email = email;
    this.passwordHash = passwordHash;
    this.fullName = fullName;
    this.role = role;
    this.createdAt = new Date();
  }
}

module.exports = User;
