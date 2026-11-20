/**
 * FieldError — renders an inline validation message beneath a form field.
 * Renders nothing when `message` is falsy.
 */

interface FieldErrorProps {
  message?: string | null
}

export function FieldError({ message }: FieldErrorProps) {
  if (!message) return null
  return (
    <p
      role="alert"
      aria-live="polite"
      className="text-red-500 text-xs mt-1"
    >
      {message}
    </p>
  )
}
