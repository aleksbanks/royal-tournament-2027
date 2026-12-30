import 'server-only';

import { getPlayerBySessionToken } from '@/lib/assignment';
import { readSessionToken } from '@/lib/session/cookie';
import type { PlayerLookupResult } from '@/types/tournament';

/**
 * Resolves the registered player for the current request session.
 */
export async function getCurrentPlayer(): Promise<PlayerLookupResult> {
  const sessionToken = await readSessionToken();

  if (!sessionToken) {
    return { status: 'not_found' };
  }

  return getPlayerBySessionToken(sessionToken);
}
