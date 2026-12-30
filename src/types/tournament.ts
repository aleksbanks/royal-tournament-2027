export type GuildId = 'golden-sun' | 'silver-moon';

export type CharacterId =
  | 'sun-elf'
  | 'moon-elf'
  | 'jester'
  | 'monarch'
  | 'throne-keeper'
  | 'mage'
  | 'assassin'
  | 'alchemist';

export type Guild = {
  id: GuildId;
  name: string;
};

export type AssignedCharacter = {
  playerId: string;
  playerName: string;
  characterId: CharacterId;
  characterName: string;
  description: string;
  artifact: string;
  questTitle: string;
  questDescription: string;
  questConditions: string;
  imagePath: string | null;
  guildId: GuildId;
  guildName: string;
  alreadyAssigned: boolean;
};

export type AssignmentErrorCode =
  | 'invalid_name'
  | 'invalid_session'
  | 'tournament_full'
  | 'rate_limited'
  | 'unavailable';

export type AssignmentResult =
  | { ok: true; player: AssignedCharacter }
  | { ok: false; code: AssignmentErrorCode; message: string };

export type PlayerLookupResult =
  | { status: 'found'; player: AssignedCharacter }
  | { status: 'not_found' }
  | { status: 'error' };
