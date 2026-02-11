const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}

export function isValidIsoDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(date);
  return !Number.isNaN(d.getTime());
}

export function createValidationError(message: string) {
  const err = new Error(message);
  (err as any).statusCode = 400;
  (err as any).isOperational = true;
  return err;
}

export function requireNumber(value: unknown, fieldName: string): number {
  if (typeof value !== "number" || Number.isNaN(value)) {
    throw createValidationError(`${fieldName} must be a valid number.`);
  }
  return value;
}

export function requireString(value: unknown, fieldName: string): string {
  if (!isNonEmptyString(value)) {
    throw createValidationError(`${fieldName} is required and must be a non-empty string.`);
  }
  return value.trim();
}

export function assertRange(value: number, fieldName: string, min: number, max: number) {
  if (value < min || value > max) {
    throw createValidationError(`${fieldName} must be between ${min} and ${max}.`);
  }
}

export function assertMin(value: number, fieldName: string, min: number) {
  if (value < min) {
    throw createValidationError(`${fieldName} must be greater than or equal to ${min}.`);
  }
}
