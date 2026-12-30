import { PLAYER_NAME_MAX_LENGTH } from '@/lib/session/constants';

export type NameValidationResult =
  | { ok: true; name: string }
  | { ok: false; message: string };

/**
 * Trims and validates a player name on the server.
 */
export function validatePlayerName(rawName: unknown): NameValidationResult {
  if (typeof rawName !== 'string') {
    return { ok: false, message: 'Укажите имя, чтобы узнать свою судьбу.' };
  }

  const name = rawName.trim();

  if (name.length === 0) {
    return { ok: false, message: 'Имя обязательно. Введите, как вас величать.' };
  }

  if (name.length > PLAYER_NAME_MAX_LENGTH) {
    return {
      ok: false,
      message: `Имя не должно быть длиннее ${PLAYER_NAME_MAX_LENGTH} знаков.`,
    };
  }

  return { ok: true, name };
}
