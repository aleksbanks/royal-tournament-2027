'use server';

import { headers } from 'next/headers';
import { assignCharacterForSession } from '@/lib/assignment';
import { consumeRateLimit, getRequestIp } from '@/lib/rate-limit';
import { readSessionToken, writeSessionToken } from '@/lib/session/cookie';
import { createSessionToken } from '@/lib/session/token';
import { validatePlayerName } from '@/lib/validation';
import type { AssignedCharacter } from '@/types/tournament';

export type RegisterState =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'success'; player: AssignedCharacter };

/**
 * Registers the current visitor and assigns a unique character.
 */
export async function registerPlayer(
  _previousState: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const headerList = await headers();
  const ip = getRequestIp(headerList);

  if (!consumeRateLimit(`register:${ip}`)) {
    return {
      status: 'error',
      message: 'Слишком много попыток. Подождите немного и попробуйте снова.',
    };
  }

  const validation = validatePlayerName(formData.get('name'));

  if (!validation.ok) {
    return { status: 'error', message: validation.message };
  }

  let sessionToken = await readSessionToken();

  if (!sessionToken) {
    sessionToken = createSessionToken();
    await writeSessionToken(sessionToken);
  }

  const result = await assignCharacterForSession(validation.name, sessionToken);

  if (!result.ok) {
    return { status: 'error', message: result.message };
  }

  return { status: 'success', player: result.player };
}
