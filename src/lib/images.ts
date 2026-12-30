import type { CharacterId, GuildId } from '@/types/tournament';

/**
 * Image paths relative to `public/`.
 * Replace files later without changing components or layout.
 */
export const IMAGE_PATHS = {
  chest: '/images/decorations/chest.svg',
  parchment: '/images/decorations/parchment.svg',
  ornament: '/images/decorations/ornament.svg',
  guilds: {
    'golden-sun': '/images/guilds/golden-sun.svg',
    'silver-moon': '/images/guilds/silver-moon.svg',
  } satisfies Record<GuildId, string>,
  characters: {
    'sun-elf': '/images/characters/sun-elf.svg',
    'moon-elf': '/images/characters/moon-elf.svg',
    jester: '/images/characters/jester.svg',
    monarch: '/images/characters/monarch.svg',
    'throne-keeper': '/images/characters/throne-keeper.svg',
    mage: '/images/characters/mage.svg',
    assassin: '/images/characters/assassin.svg',
    alchemist: '/images/characters/alchemist.svg',
  } satisfies Record<CharacterId, string>,
} as const;

/**
 * Quest illustration path. File names match existing character IDs.
 */
export function getQuestImagePath(characterId: CharacterId): string {
  return `/images/quests/${characterId}.png`;
}

export function getCharacterImagePath(
  characterId: CharacterId,
  imagePath: string | null,
): string {
  if (imagePath && imagePath.length > 0) {
    return imagePath.startsWith('/') ? imagePath : `/images/${imagePath}`;
  }

  return IMAGE_PATHS.characters[characterId];
}
