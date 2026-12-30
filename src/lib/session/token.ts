import { createHash, randomBytes } from 'node:crypto';

/**
 * Creates a cryptographically random session token.
 */
export function createSessionToken(): string {
  return randomBytes(32).toString('hex');
}

/**
 * Returns a SHA-256 hex digest of the session token.
 * Only the hash is stored in the database.
 */
export function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

/**
 * Validates the cookie token format before hashing.
 */
export function isSessionToken(value: string | undefined): value is string {
  return typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
}
