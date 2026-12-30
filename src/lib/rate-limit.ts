type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 50;
const attempts = new Map<string, RateLimitEntry>();

/**
 * Basic in-memory rate limit for registration attempts.
 * Suitable as a first line of defence on a single instance.
 */
export function consumeRateLimit(key: string): boolean {
  const now = Date.now();
  const current = attempts.get(key);

  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (current.count >= MAX_ATTEMPTS) {
    return false;
  }

  current.count += 1;
  return true;
}

export function getRequestIp(headerList: Headers): string {
  const forwarded = headerList.get('x-forwarded-for');

  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) {
      return first;
    }
  }

  return headerList.get('x-real-ip') ?? 'unknown';
}
