import type {
  AssignedCharacter,
  CharacterId,
  GuildId,
} from '@/types/tournament';

type AssignmentPayload = {
  player_id?: unknown;
  player_name?: unknown;
  character_id?: unknown;
  character_name?: unknown;
  description?: unknown;
  artifact?: unknown;
  quest_title?: unknown;
  quest_description?: unknown;
  quest_conditions?: unknown;
  image_path?: unknown;
  guild_id?: unknown;
  guild_name?: unknown;
  already_assigned?: unknown;
};

const CHARACTER_IDS: readonly CharacterId[] = [
  'sun-elf',
  'moon-elf',
  'jester',
  'monarch',
  'throne-keeper',
  'mage',
  'assassin',
  'alchemist',
];

const GUILD_IDS: readonly GuildId[] = ['golden-sun', 'silver-moon'];

function isCharacterId(value: unknown): value is CharacterId {
  return typeof value === 'string' && CHARACTER_IDS.includes(value as CharacterId);
}

function isGuildId(value: unknown): value is GuildId {
  return typeof value === 'string' && GUILD_IDS.includes(value as GuildId);
}

function asString(value: unknown): string | null {
  return typeof value === 'string' ? value : null;
}

/**
 * Maps a database assignment payload to the application type.
 */
export function mapAssignmentPayload(payload: unknown): AssignedCharacter | null {
  if (!payload || typeof payload !== 'object') {
    return null;
  }

  const data = payload as AssignmentPayload;
  const playerId = asString(data.player_id);
  const playerName = asString(data.player_name);
  const characterName = asString(data.character_name);
  const description = asString(data.description);
  const artifact = asString(data.artifact);
  const questTitle = asString(data.quest_title);
  const questDescription = asString(data.quest_description);
  const questConditions = asString(data.quest_conditions);
  const guildName = asString(data.guild_name);

  if (
    !playerId ||
    !playerName ||
    !isCharacterId(data.character_id) ||
    !characterName ||
    !description ||
    !artifact ||
    !questTitle ||
    !questDescription ||
    !questConditions ||
    !isGuildId(data.guild_id) ||
    !guildName
  ) {
    return null;
  }

  return {
    playerId,
    playerName,
    characterId: data.character_id,
    characterName,
    description,
    artifact,
    questTitle,
    questDescription,
    questConditions,
    imagePath: asString(data.image_path),
    guildId: data.guild_id,
    guildName,
    alreadyAssigned: data.already_assigned === true,
  };
}

export function assignmentErrorMessage(code: string): {
  code: 'invalid_name' | 'invalid_session' | 'tournament_full' | 'unavailable';
  message: string;
} {
  if (code.includes('invalid_name')) {
    return {
      code: 'invalid_name',
      message: 'Имя обязательно. Введите, как вас величать.',
    };
  }

  if (code.includes('invalid_session')) {
    return {
      code: 'invalid_session',
      message: 'Сессия не найдена. Обновите страницу и попробуйте снова.',
    };
  }

  if (code.includes('tournament_full') || code.includes('no_free_character')) {
    return {
      code: 'tournament_full',
      message: 'Все восемь судеб уже розданы. Турнир собрал полный круг.',
    };
  }

  return {
    code: 'unavailable',
    message: 'Судьба сейчас молчит. Попробуйте ещё раз чуть позже.',
  };
}
