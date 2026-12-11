const {
  validateEmail,
  validatePassword,
  validateFullName
} = require('../src/utils/validation');

describe('Validation Utils', () => {
  // 1. Happy Path
  test('should_return_true_when_email_is_valid', () => {
    // Arrange
    const validEmail = 'user@example.com';

    // Act
    const result = validateEmail(validEmail);

    // Assert
    expect(result).toBe(true);
  });

  // 2. Negative Case
  test('should_return_false_when_email_has_no_at_symbol', () => {
    // Arrange
    const invalidEmail = 'userexample.com';

    // Act
    const result = validateEmail(invalidEmail);

    // Assert
    expect(result).toBe(false);
  });

  // 3. Edge Case (пробіли на краях)
  test('should_return_true_when_email_has_leading_and_trailing_spaces', () => {
    // Arrange
    const spacedEmail = '  user@mail.com  ';

    // Act
    const result = validateEmail(spacedEmail);

    // Assert
    expect(result).toBe(true);
  });

  // 4. Happy Path (пароль)
  test('should_return_true_when_password_meets_min_length', () => {
    // Arrange
    const validPassword = 'SecurePass123';

    // Act
    const result = validatePassword(validPassword);

    // Assert
    expect(result).toBe(true);
  });

  // 5. Boundary Case (рівно 7 символів — на 1 менше мінімуму)
  test('should_return_false_when_password_is_shorter_than_8_chars', () => {
    // Arrange
    const shortPassword = 'Pass123';

    // Act
    const result = validatePassword(shortPassword);

    // Assert
    expect(result).toBe(false);
  });

  // 6. Error Handling (null та порожній рядок)
  test('should_return_false_when_inputs_are_null_or_empty', () => {
    // Arrange & Act & Assert
    expect(validateEmail(null)).toBe(false);
    expect(validatePassword('')).toBe(false);
    expect(validateFullName(undefined)).toBe(false);
  });
});
