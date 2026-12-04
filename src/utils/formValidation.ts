/**
 * formValidation.ts — small, composable validator functions for CMD Dashboard forms.
 *
 * Each validator accepts a value and returns an error string or null.
 * Use `validateFields` to run multiple validators against a single field value.
 */

type Validator = (value: string) => string | null

/** Field must not be an empty string or whitespace-only. */
export function required(message = 'This field is required'): Validator {
  return (value) => (value.trim().length === 0 ? message : null)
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
