import 'server-only';

import { randomUUID } from 'node:crypto';
import { CHARACTER_CATALOG } from '@/lib/assignment/catalog';
import type { AssignedCharacter, GuildId } from '@/types/tournament';

type MemoryPlayer = {
  id: string;
  name: string;
  characterId: AssignedCharacter['characterId'];
  sessionTokenHash: string;
};

const players: MemoryPlayer[] = [];
let assignmentQueue: Promise<void> = Promise.resolve();

function withAssignmentLock<T>(task: () => T): Promise<T> {
  const run = assignmentQueue.then(task, task);
  assignmentQueue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function toAssignedCharacter(
  player: MemoryPlayer,
  alreadyAssigned: boolean,
): AssignedCharacter | null {
  const character = CHARACTER_CATALOG.find((item) => item.id === player.characterId);

  if (!character) {
    return null;
  }

  return {
    playerId: player.id,
    playerName: player.name,
    characterId: character.id,
    characterName: character.name,
    description: character.description,
    artifact: character.artifact,
    questTitle: character.questTitle,
    questDescription: character.questDescription,
    questConditions: character.questConditions,
    imagePath: character.imagePath,
    guildId: character.guildId,
    guildName: character.guildName,
    alreadyAssigned,
  };
}

function countGuild(guildId: GuildId): number {
  return players.filter((player) => {
    const character = CHARACTER_CATALOG.find((item) => item.id === player.characterId);
    return character?.guildId === guildId;
  }).length;
}

function pickFreeCharacter(guildId: GuildId) {
  const taken = new Set(players.map((player) => player.characterId));
  const free = CHARACTER_CATALOG.filter(
    (character) => character.guildId === guildId && !taken.has(character.id),
  );

  if (free.length === 0) {
    return null;
  }

  const index = Math.floor(Math.random() * free.length);
  return free[index] ?? null;
}

/**
 * Looks up a player in the local development store.
 */
export function findMemoryPlayerByHash(
  sessionTokenHash: string,
): AssignedCharacter | null {
  const player = players.find((item) => item.sessionTokenHash === sessionTokenHash);

  if (!player) {
    return null;
  }

  return toAssignedCharacter(player, true);
}

/**
 * Assigns a character in the local development store using the same rules as the SQL RPC.
 */
export async function assignMemoryCharacter(
  playerName: string,
  sessionTokenHash: string,
): Promise<AssignedCharacter> {
  return withAssignmentLock(() => {
    const existing = players.find(
      (player) => player.sessionTokenHash === sessionTokenHash,
    );

    if (existing) {
      const mapped = toAssignedCharacter(existing, true);
      if (!mapped) {
        throw new Error('unavailable');
      }
      return mapped;
    }

    if (players.length >= 8) {
      throw new Error('tournament_full');
    }

    const sunCount = countGuild('golden-sun');
    const moonCount = countGuild('silver-moon');

    let guildId: GuildId;

    if (sunCount < moonCount && sunCount < 4) {
      guildId = 'golden-sun';
    } else if (moonCount < sunCount && moonCount < 4) {
      guildId = 'silver-moon';
    } else if (sunCount < 4 && moonCount < 4) {
      guildId = Math.random() < 0.5 ? 'golden-sun' : 'silver-moon';
    } else if (sunCount < 4) {
      guildId = 'golden-sun';
    } else {
      guildId = 'silver-moon';
    }

    const character = pickFreeCharacter(guildId);

    if (!character) {
      throw new Error('no_free_character');
    }

    const player: MemoryPlayer = {
      id: randomUUID(),
      name: playerName,
      characterId: character.id,
      sessionTokenHash,
    };

    players.push(player);

    const mapped = toAssignedCharacter(player, false);

    if (!mapped) {
      throw new Error('unavailable');
    }

    return mapped;
  });
}
