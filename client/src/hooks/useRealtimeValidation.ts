import { useState, useCallback, useEffect } from 'react';
import { ValidationStatus, ValidationResult } from '@/lib/validation';

/**
 * Custom hook for real-time field validation with debouncing
 * Provides instant feedback as user types
 */
export function useRealtimeValidation(
  validationFn: (value: string) => ValidationResult,
  debounceMs: number = 300
) {
  const [value, setValue] = useState('');
  const [validation, setValidation] = useState<ValidationResult>({
    status: 'idle',
    message: '',
    isValid: false,
  });
  const [isValidating, setIsValidating] = useState(false);

  // Debounce validation
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (value) {
        setIsValidating(true);
        const result = validationFn(value);
        setValidation(result);
        setIsValidating(false);
      } else {
        setValidation({
          status: 'idle',
          message: '',
          isValid: false,
        });
      }
    }, debounceMs);

    return () => clearTimeout(timeoutId);
  }, [value, validationFn, debounceMs]);

  const handleChange = useCallback((newValue: string) => {
    setValue(newValue);
  }, []);

  const reset = useCallback(() => {
    setValue('');
    setValidation({
      status: 'idle',
      message: '',
      isValid: false,
    });
  }, []);

  return {
    value,
    setValue,
    handleChange,
    validation,
    isValidating,
    isValid: validation.isValid,
    status: validation.status,
    message: validation.message,
    reset,
  };
}

/**
 * Custom hook for managing multiple field validations
 * Useful for form-level validation
 */
export function useFormValidation(
  validationFns: Record<string, (value: string) => ValidationResult>,
  debounceMs: number = 300
) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [validations, setValidations] = useState<Record<string, ValidationResult>>({});
  const [isValidating, setIsValidating] = useState(false);

  // Initialize validations
  useEffect(() => {
    const initialValidations: Record<string, ValidationResult> = {};
    Object.keys(validationFns).forEach(field => {
      initialValidations[field] = {
        status: 'idle',
        message: '',
        isValid: false,
      };
    });
    setValidations(initialValidations);
  }, [validationFns]);

  // Debounce validation for all fields
  useEffect(() => {
    const timeoutIds: Record<string, NodeJS.Timeout> = {};

    Object.entries(values).forEach(([field, value]) => {
      const validationFn = validationFns[field];
      if (!validationFn) return;

      timeoutIds[field] = setTimeout(() => {
        if (value) {
          setIsValidating(true);
          const result = validationFn(value);
          setValidations(prev => ({
            ...prev,
            [field]: result,
          }));
          setIsValidating(false);
        } else {
          setValidations(prev => ({
            ...prev,
            [field]: {
              status: 'idle',
              message: '',
              isValid: false,
            },
          }));
        }
      }, debounceMs);
    });

    return () => {
      Object.values(timeoutIds).forEach(id => clearTimeout(id));
    };
  }, [values, validationFns, debounceMs]);

  const handleFieldChange = useCallback((field: string, value: string) => {
    setValues(prev => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const reset = useCallback(() => {
    setValues({});
    const resetValidations: Record<string, ValidationResult> = {};
    Object.keys(validationFns).forEach(field => {
      resetValidations[field] = {
        status: 'idle',
        message: '',
        isValid: false,
      };
    });
    setValidations(resetValidations);
  }, [validationFns]);

  const isFormValid = Object.values(validations).every(v => v.isValid);

  return {
    values,
    setValues,
    handleFieldChange,
    validations,
    isValidating,
    isFormValid,
    reset,
  };
}

/**
 * Custom hook for email validation specifically
 */
export function useEmailValidation(debounceMs: number = 300) {
  const { validateEmailRealTime } = require('@/lib/validation');
  return useRealtimeValidation(validateEmailRealTime, debounceMs);
}

/**
 * Custom hook for phone validation specifically
 */
export function usePhoneValidation(debounceMs: number = 300) {
  const { validatePhoneRealTime } = require('@/lib/validation');
  return useRealtimeValidation(validatePhoneRealTime, debounceMs);
}
