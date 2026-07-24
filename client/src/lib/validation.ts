/**
 * Real-time validation utilities for email and phone fields
 * Provides instant feedback as users type
 */

export type ValidationStatus = 'idle' | 'validating' | 'valid' | 'invalid';

export interface ValidationResult {
  status: ValidationStatus;
  message: string;
  isValid: boolean;
}

/**
 * Email validation patterns and rules
 */
export const EMAIL_PATTERNS = {
  // Basic email format: something@domain.extension
  basic: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  // RFC 5322 simplified (allows most valid emails)
  rfc5322: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  // Check for common email providers
  hasProvider: /@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
};

/**
 * Phone validation patterns and rules
 */
export const PHONE_PATTERNS = {
  // 10-15 digits
  digits: /^\d{10,15}$/,
  // International format with optional +
  international: /^\+?[\d\s\-()]{10,}$/,
};

/**
 * Validate email in real-time with progressive feedback
 * Returns different messages based on validation stage
 */
export function validateEmailRealTime(email: string): ValidationResult {
  // Empty input
  if (!email) {
    return {
      status: 'idle',
      message: '',
      isValid: false,
    };
  }

  // Check for @ symbol
  if (!email.includes('@')) {
    return {
      status: 'invalid',
      message: 'Email must contain @ symbol',
      isValid: false,
    };
  }

  // Check for domain after @
  const parts = email.split('@');
  if (parts.length !== 2) {
    return {
      status: 'invalid',
      message: 'Email format is incorrect',
      isValid: false,
    };
  }

  const [localPart, domain] = parts;

  // Check local part (before @)
  if (!localPart || localPart.length < 1) {
    return {
      status: 'invalid',
      message: 'Email must have text before @',
      isValid: false,
    };
  }

  // Check for spaces
  if (email.includes(' ')) {
    return {
      status: 'invalid',
      message: 'Email cannot contain spaces',
      isValid: false,
    };
  }

  // Check domain part
  if (!domain || domain.length < 3) {
    return {
      status: 'invalid',
      message: 'Domain must be at least 3 characters',
      isValid: false,
    };
  }

  // Check for dot in domain
  if (!domain.includes('.')) {
    return {
      status: 'invalid',
      message: 'Domain must contain a dot (e.g., example.com)',
      isValid: false,
    };
  }

  // Check extension after dot
  const domainParts = domain.split('.');
  const extension = domainParts[domainParts.length - 1];
  if (!extension || extension.length < 2) {
    return {
      status: 'invalid',
      message: 'Domain extension must be at least 2 characters',
      isValid: false,
    };
  }

  // Full validation
  if (EMAIL_PATTERNS.rfc5322.test(email)) {
    return {
      status: 'valid',
      message: 'Email format is valid',
      isValid: true,
    };
  }

  return {
    status: 'invalid',
    message: 'Email format is invalid',
    isValid: false,
  };
}

/**
 * Validate phone number in real-time with progressive feedback
 * Returns different messages based on validation stage
 */
export function validatePhoneRealTime(phone: string): ValidationResult {
  // Empty input
  if (!phone) {
    return {
      status: 'idle',
      message: '',
      isValid: false,
    };
  }

  // Extract only digits
  const digitsOnly = phone.replace(/\D/g, '');

  // Check minimum length
  if (digitsOnly.length < 10) {
    const remaining = 10 - digitsOnly.length;
    return {
      status: 'invalid',
      message: `Phone number needs ${remaining} more digit${remaining > 1 ? 's' : ''}`,
      isValid: false,
    };
  }

  // Check maximum length
  if (digitsOnly.length > 15) {
    const extra = digitsOnly.length - 15;
    return {
      status: 'invalid',
      message: `Phone number has ${extra} too many digit${extra > 1 ? 's' : ''}`,
      isValid: false,
    };
  }

  // Valid length
  if (PHONE_PATTERNS.digits.test(digitsOnly)) {
    return {
      status: 'valid',
      message: 'Phone number is valid',
      isValid: true,
    };
  }

  return {
    status: 'invalid',
    message: 'Phone number format is invalid',
    isValid: false,
  };
}

/**
 * Get validation status color for UI feedback
 */
export function getValidationColor(status: ValidationStatus): string {
  switch (status) {
    case 'valid':
      return 'text-green-600';
    case 'invalid':
      return 'text-red-600';
    case 'validating':
      return 'text-blue-600';
    case 'idle':
    default:
      return 'text-muted-foreground';
  }
}

/**
 * Get validation status icon name
 */
export function getValidationIcon(status: ValidationStatus): 'check' | 'x' | 'loader' | null {
  switch (status) {
    case 'valid':
      return 'check';
    case 'invalid':
      return 'x';
    case 'validating':
      return 'loader';
    case 'idle':
    default:
      return null;
  }
}

/**
 * Format phone number for display
 * Converts raw digits to formatted phone number
 */
export function formatPhoneNumber(phone: string): string {
  const digitsOnly = phone.replace(/\D/g, '');

  // If it's an Indian number (starts with 91 or 10-15 digits)
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    // +91 98765 43210
    return `+${digitsOnly.slice(0, 2)} ${digitsOnly.slice(2, 7)} ${digitsOnly.slice(7)}`;
  }

  // Standard 10-digit format
  if (digitsOnly.length === 10) {
    // 98765 43210
    return `${digitsOnly.slice(0, 5)} ${digitsOnly.slice(5)}`;
  }

  // For other formats, just add spaces every 5 digits
  let formatted = '';
  for (let i = 0; i < digitsOnly.length; i++) {
    if (i > 0 && i % 5 === 0) {
      formatted += ' ';
    }
    formatted += digitsOnly[i];
  }
  return formatted;
}

/**
 * Debounce validation to avoid excessive re-renders
 * Useful for expensive validation operations
 */
export function createValidationDebounce(
  validationFn: (value: string) => ValidationResult,
  delayMs: number = 300
) {
  let timeoutId: NodeJS.Timeout | null = null;

  return (value: string, callback: (result: ValidationResult) => void) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      const result = validationFn(value);
      callback(result);
    }, delayMs);
  };
}

/**
 * Check if email is from a known provider (optional feature)
 */
export function isKnownEmailProvider(email: string): boolean {
  const knownProviders = [
    'gmail.com',
    'yahoo.com',
    'outlook.com',
    'hotmail.com',
    'aol.com',
    'mail.com',
    'protonmail.com',
    'icloud.com',
  ];

  const domain = email.split('@')[1]?.toLowerCase();
  return knownProviders.includes(domain || '');
}

/**
 * Validate both email and phone together
 */
export function validateAuthFields(email: string, phone: string) {
  const emailValidation = validateEmailRealTime(email);
  const phoneValidation = validatePhoneRealTime(phone);

  return {
    email: emailValidation,
    phone: phoneValidation,
    isFormValid: emailValidation.isValid && phoneValidation.isValid,
  };
}
