/**
 * formValidation.ts — small, composable validator functions for CMD Dashboard forms.
 *
 * Each validator accepts a value and returns an error string or null.
 * Use `validateFields` to run multiple validators against a single field value.
 */

export type Validator = (value: string) => string | null

/** Field must not be an empty string or whitespace-only. */
export function required(message = 'This field is required'): Validator {
  return (value) => value.trim().length === 0 ? message : null
}

/** Field must not be whitespace-only (empty string is allowed). */
export function noWhitespaceOnly(message = 'Value cannot be blank'): Validator {
  return (value) => value.length > 0 && value.trim().length === 0 ? message : null
}

/** Field value must be a finite number. */
export function isNumeric(message = 'Must be a valid number'): Validator {
  return (value) => {
    if (value.trim() === '') return null // rely on `required` for emptiness
    return isNaN(Number(value)) || !isFinite(Number(value)) ? message : null
  }
}

/** Field value must be a positive number (> 0). */
export function isPositiveNumber(message = 'Must be a positive number'): Validator {
  return (value) => {
    if (value.trim() === '') return null
    const n = Number(value)
    return isNaN(n) || !isFinite(n) || n <= 0 ? message : null
  }
}

/** Field value must be at least `min` characters long (after trimming). */
export function minLength(min: number, message?: string): Validator {
  return (value) =>
    value.trim().length > 0 && value.trim().length < min
      ? (message ?? `Must be at least ${min} characters`)
      : null
}

/** Field value must be no more than `max` characters long (after trimming). */
export function maxLength(max: number, message?: string): Validator {
  return (value) =>
    value.trim().length > max
      ? (message ?? `Must be ${max} characters or fewer`)
      : null
}

/**
 * Field value must be a valid calendar date.
 * Accepts full dates (YYYY-MM-DD) or 4-digit years.
 */
export function isValidDate(message = 'Must be a valid date or year'): Validator {
  return (value) => {
    if (value.trim() === '') return null
    // Accept a 4-digit year on its own (used by the Purchase Date field)
    if (/^\d{4}$/.test(value.trim())) {
      const year = Number(value.trim())
      return year >= 1900 && year <= new Date().getFullYear() + 10 ? null : message
    }
    // Otherwise try parsing as a date
    const d = new Date(value)
    return isNaN(d.getTime()) ? message : null
  }
}

/**
 * Field value must look like a phone number.
 * Accepts 7–15 digit strings with optional leading +, spaces, hyphens, and parentheses.
 */
export function isPhoneNumber(message = 'Must be a valid contact number'): Validator {
  return (value) => {
    if (value.trim() === '') return null
    return /^[+]?[\d\s\-().]{7,20}$/.test(value.trim()) ? null : message
  }
}

/**
 * Run `validators` against `value` and return the first error string, or null
 * if all validators pass.
 */
export function validateFields(value: string, validators: Validator[]): string | null {
  for (const validate of validators) {
    const error = validate(value)
    if (error !== null) return error
  }
  return null
}
