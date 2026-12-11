const { registerUser, hashPassword } = require('../src/services/authService');

describe('AuthService', () => {
  // 1. Happy Path
  test('should_register_user_and_hash_password_when_data_is_valid', () => {
    // Arrange
    const mockRepo = [];
    const email = 'test@store.ua';
    const password = 'StrongPassword1';
    const fullName = 'Іван Петренко';

    // Act
    const createdUser = registerUser(email, password, fullName, mockRepo);

    // Assert
    expect(createdUser.id).toBe(1);
    expect(createdUser.email).toBe('test@store.ua');
    expect(createdUser.fullName).toBe('Іван Петренко');
    expect(mockRepo.length).toBe(1);
    expect(mockRepo[0].passwordHash).not.toBe(password);
  });

  // 2. Error Handling (дублікат email)
  test('should_throw_error_when_email_already_exists', () => {
    // Arrange
    const mockRepo = [];
    registerUser('test@store.ua', 'StrongPassword1', 'Іван', mockRepo);

    // Act & Assert
    expect(() => {
      registerUser('TEST@store.ua', 'AnotherPass123', 'Петро', mockRepo);
    }).toThrow('Користувач з таким email вже існує');
  });

  // 3. Edge Case (нормалізація пробілів та великих літер)
  test('should_normalize_email_and_trim_name_when_registering', () => {
    // Arrange
    const mockRepo = [];

    // Act
    const createdUser = registerUser('  Admin@Store.UA  ', 'StrongPass1', '  Софія  ', mockRepo);

    // Assert
    expect(createdUser.email).toBe('admin@store.ua');
    expect(createdUser.fullName).toBe('Софія');
  });

  // 4. Security check (унікальна сіль для однакових паролів)
  test('should_generate_different_hashes_for_identical_passwords', () => {
    // Arrange
    const password = 'SamePassword123';

    // Act
    const hash1 = hashPassword(password);
    const hash2 = hashPassword(password);

    // Assert
    expect(hash1).not.toBe(hash2);
    expect(hash1).toContain(':');
  });
});
