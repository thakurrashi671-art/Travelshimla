import { describe, it, expect } from 'vitest';
import {
  validateEmailRealTime,
  validatePhoneRealTime,
  getValidationColor,
  getValidationIcon,
  formatPhoneNumber,
  isKnownEmailProvider,
  validateAuthFields,
} from './validation';

describe('Email Validation - Real-Time', () => {
  it('should return idle status for empty email', () => {
    const result = validateEmailRealTime('');
    expect(result.status).toBe('idle');
    expect(result.isValid).toBe(false);
  });

  it('should detect missing @ symbol', () => {
    const result = validateEmailRealTime('userexample.com');
    expect(result.status).toBe('invalid');
    expect(result.message).toContain('@');
  });

  it('should detect multiple @ symbols', () => {
    const result = validateEmailRealTime('user@@example.com');
    expect(result.status).toBe('invalid');
  });

  it('should detect missing local part', () => {
    const result = validateEmailRealTime('@example.com');
    expect(result.status).toBe('invalid');
    expect(result.message).toContain('before @');
  });

  it('should detect spaces in email', () => {
    const result = validateEmailRealTime('user @example.com');
    expect(result.status).toBe('invalid');
    expect(result.message).toContain('spaces');
  });

  it('should detect missing domain', () => {
    const result = validateEmailRealTime('user@');
    expect(result.status).toBe('invalid');
    expect(result.message).toContain('Domain');
  });

  it('should detect missing dot in domain', () => {
    const result = validateEmailRealTime('user@example');
    expect(result.status).toBe('invalid');
    expect(result.message).toContain('dot');
  });

  it('should detect short domain extension', () => {
    const result = validateEmailRealTime('user@example.c');
    expect(result.status).toBe('invalid');
    expect(result.message).toContain('extension');
  });

  it('should validate correct email format', () => {
    const result = validateEmailRealTime('user@example.com');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });

  it('should validate email with subdomain', () => {
    const result = validateEmailRealTime('user@mail.example.com');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });

  it('should validate email with numbers', () => {
    const result = validateEmailRealTime('user123@example.com');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });

  it('should validate email with dots in local part', () => {
    const result = validateEmailRealTime('user.name@example.com');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });

  it('should validate email with hyphens in domain', () => {
    const result = validateEmailRealTime('user@my-example.com');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });
});

describe('Phone Validation - Real-Time', () => {
  it('should return idle status for empty phone', () => {
    const result = validatePhoneRealTime('');
    expect(result.status).toBe('idle');
    expect(result.isValid).toBe(false);
  });

  it('should detect phone number too short', () => {
    const result = validatePhoneRealTime('12345');
    expect(result.status).toBe('invalid');
    expect(result.message).toContain('more digit');
  });

  it('should show remaining digits needed', () => {
    const result = validatePhoneRealTime('123456789');
    expect(result.message).toContain('1');
  });

  it('should detect phone number too long', () => {
    const result = validatePhoneRealTime('12345678901234567890');
    expect(result.status).toBe('invalid');
    expect(result.message).toContain('too many');
  });

  it('should validate 10-digit phone number', () => {
    const result = validatePhoneRealTime('9876543210');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });

  it('should validate 15-digit phone number', () => {
    const result = validatePhoneRealTime('987654321098765');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });

  it('should extract digits from formatted phone', () => {
    const result = validatePhoneRealTime('+91 98765 43210');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });

  it('should extract digits from phone with hyphens', () => {
    const result = validatePhoneRealTime('98765-43210');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });

  it('should extract digits from phone with parentheses', () => {
    const result = validatePhoneRealTime('(987) 654-3210');
    expect(result.status).toBe('valid');
    expect(result.isValid).toBe(true);
  });
});

describe('Validation Color and Icon', () => {
  it('should return green color for valid status', () => {
    const color = getValidationColor('valid');
    expect(color).toContain('green');
  });

  it('should return red color for invalid status', () => {
    const color = getValidationColor('invalid');
    expect(color).toContain('red');
  });

  it('should return blue color for validating status', () => {
    const color = getValidationColor('validating');
    expect(color).toContain('blue');
  });

  it('should return check icon for valid status', () => {
    const icon = getValidationIcon('valid');
    expect(icon).toBe('check');
  });

  it('should return x icon for invalid status', () => {
    const icon = getValidationIcon('invalid');
    expect(icon).toBe('x');
  });

  it('should return loader icon for validating status', () => {
    const icon = getValidationIcon('validating');
    expect(icon).toBe('loader');
  });

  it('should return null icon for idle status', () => {
    const icon = getValidationIcon('idle');
    expect(icon).toBeNull();
  });
});

describe('Phone Number Formatting', () => {
  it('should format 10-digit phone number', () => {
    const formatted = formatPhoneNumber('9876543210');
    expect(formatted).toBe('98765 43210');
  });

  it('should format Indian phone number with country code', () => {
    const formatted = formatPhoneNumber('919876543210');
    expect(formatted).toBe('+91 98765 43210');
  });

  it('should handle phone with existing formatting', () => {
    const formatted = formatPhoneNumber('+91 98765 43210');
    expect(formatted).toContain('91');
    expect(formatted).toContain('98765');
  });

  it('should format phone with hyphens', () => {
    const formatted = formatPhoneNumber('98765-43210');
    expect(formatted).toBe('98765 43210');
  });

  it('should format phone with parentheses', () => {
    const formatted = formatPhoneNumber('(987) 654-3210');
    expect(formatted).toContain('98765');
  });
});

describe('Known Email Providers', () => {
  it('should identify Gmail as known provider', () => {
    const isKnown = isKnownEmailProvider('user@gmail.com');
    expect(isKnown).toBe(true);
  });

  it('should identify Yahoo as known provider', () => {
    const isKnown = isKnownEmailProvider('user@yahoo.com');
    expect(isKnown).toBe(true);
  });

  it('should identify Outlook as known provider', () => {
    const isKnown = isKnownEmailProvider('user@outlook.com');
    expect(isKnown).toBe(true);
  });

  it('should identify ProtonMail as known provider', () => {
    const isKnown = isKnownEmailProvider('user@protonmail.com');
    expect(isKnown).toBe(true);
  });

  it('should not identify custom domain as known provider', () => {
    const isKnown = isKnownEmailProvider('user@mycompany.com');
    expect(isKnown).toBe(false);
  });

  it('should be case-insensitive', () => {
    const isKnown = isKnownEmailProvider('user@GMAIL.COM');
    expect(isKnown).toBe(true);
  });
});

describe('Combined Field Validation', () => {
  it('should validate both fields correctly', () => {
    const result = validateAuthFields('user@example.com', '9876543210');
    expect(result.email.isValid).toBe(true);
    expect(result.phone.isValid).toBe(true);
    expect(result.isFormValid).toBe(true);
  });

  it('should detect invalid email', () => {
    const result = validateAuthFields('invalid-email', '9876543210');
    expect(result.email.isValid).toBe(false);
    expect(result.phone.isValid).toBe(true);
    expect(result.isFormValid).toBe(false);
  });

  it('should detect invalid phone', () => {
    const result = validateAuthFields('user@example.com', '12345');
    expect(result.email.isValid).toBe(true);
    expect(result.phone.isValid).toBe(false);
    expect(result.isFormValid).toBe(false);
  });

  it('should detect both fields invalid', () => {
    const result = validateAuthFields('invalid-email', '12345');
    expect(result.email.isValid).toBe(false);
    expect(result.phone.isValid).toBe(false);
    expect(result.isFormValid).toBe(false);
  });

  it('should validate empty fields as invalid', () => {
    const result = validateAuthFields('', '');
    expect(result.email.isValid).toBe(false);
    expect(result.phone.isValid).toBe(false);
    expect(result.isFormValid).toBe(false);
  });
});

describe('Validation Messages', () => {
  it('should provide helpful email error messages', () => {
    const tests = [
      { input: 'userexample.com', shouldContain: '@' },
      { input: '@example.com', shouldContain: 'before' },
      { input: 'user @example.com', shouldContain: 'spaces' },
      { input: 'user@example', shouldContain: 'dot' },
    ];

    tests.forEach(({ input, shouldContain }) => {
      const result = validateEmailRealTime(input);
      expect(result.message.toLowerCase()).toContain(shouldContain.toLowerCase());
    });
  });

  it('should provide helpful phone error messages', () => {
    const tests = [
      { input: '12345', shouldContain: 'more' },
      { input: '12345678901234567890', shouldContain: 'many' },
    ];

    tests.forEach(({ input, shouldContain }) => {
      const result = validatePhoneRealTime(input);
      expect(result.message.toLowerCase()).toContain(shouldContain.toLowerCase());
    });
  });

  it('should provide success messages', () => {
    const emailResult = validateEmailRealTime('user@example.com');
    expect(emailResult.message).toContain('valid');

    const phoneResult = validatePhoneRealTime('9876543210');
    expect(phoneResult.message).toContain('valid');
  });
});
