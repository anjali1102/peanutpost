const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 8

export function validateAuthPayload(requestBody) {
  if (!requestBody || typeof requestBody !== 'object') {
    return {
      data: null,
      error: 'Request body must be a JSON object.',
    }
  }

  const { email, password } = requestBody

  const normalizedEmail =
    typeof email === 'string' ? email.trim().toLowerCase() : ''
  const submittedPassword = typeof password === 'string' ? password : ''

  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    return {
      data: null,
      error: 'Please provide a valid email address.',
    }
  }

  if (submittedPassword.length < MIN_PASSWORD_LENGTH) {
    return {
      data: null,
      error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
    }
  }

  return {
    data: { email: normalizedEmail, password: submittedPassword },
    error: null,
  }
}
