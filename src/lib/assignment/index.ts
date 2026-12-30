import 'server-only';

import {
  assignmentErrorMessage,
  mapAssignmentPayload,
} from '@/lib/assignment/map-assignment';
import {
  assignMemoryCharacter,
  findMemoryPlayerByHash,
} from '@/lib/assignment/memory-store';
import { hashSessionToken } from '@/lib/session/token';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabase/server';
import type { AssignmentResult, PlayerLookupResult } from '@/types/tournament';

function shouldUseMemoryStore(): boolean {
  if (isSupabaseConfigured()) {
    return false;
  }

  if (process.env.NODE_ENV === 'production') {
    return false;
  }

  return true;
}

/**
 * Returns the player bound to the given session token.
 * Distinguishes a missing assignment from a failed lookup.
 */
export async function getPlayerBySessionToken(
  sessionToken: string,
): Promise<PlayerLookupResult> {
  const sessionTokenHash = hashSessionToken(sessionToken);

  try {
    if (shouldUseMemoryStore()) {
      const player = findMemoryPlayerByHash(sessionTokenHash);
      return player ? { status: 'found', player } : { status: 'not_found' };
    }

    if (!isSupabaseConfigured()) {
      return { status: 'error' };
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('players')
      .select(
        `
        id,
        name,
        characters (
          id,
          name,
          description,
          artifact,
          quest_title,
          quest_description,
          quest_conditions,
          image_path,
          guilds (
            id,
            name
          )
        )
      `,
      )
      .eq('session_token_hash', sessionTokenHash)
      .maybeSingle();

    if (error) {
      return { status: 'error' };
    }

    if (!data) {
      return { status: 'not_found' };
    }

    const character = Array.isArray(data.characters)
      ? data.characters[0]
      : data.characters;

    if (!character || typeof character !== 'object') {
      return { status: 'error' };
    }

    const guildValue = 'guilds' in character ? character.guilds : null;
    const guild = Array.isArray(guildValue) ? guildValue[0] : guildValue;

    if (!guild || typeof guild !== 'object') {
      return { status: 'error' };
    }

    const player = mapAssignmentPayload({
      player_id: data.id,
      player_name: data.name,
      character_id: 'id' in character ? character.id : null,
      character_name: 'name' in character ? character.name : null,
      description: 'description' in character ? character.description : null,
      artifact: 'artifact' in character ? character.artifact : null,
      quest_title: 'quest_title' in character ? character.quest_title : null,
      quest_description:
        'quest_description' in character ? character.quest_description : null,
      quest_conditions:
        'quest_conditions' in character ? character.quest_conditions : null,
      image_path: 'image_path' in character ? character.image_path : null,
      guild_id: 'id' in guild ? guild.id : null,
      guild_name: 'name' in guild ? guild.name : null,
      already_assigned: true,
    });

    if (!player) {
      return { status: 'error' };
    }

    return { status: 'found', player };
  } catch {
    return { status: 'error' };
  }
}

/**
 * Assigns a character atomically for the current session.
 * Repeated calls with the same session return the existing assignment.
 */
export async function assignCharacterForSession(
  playerName: string,
  sessionToken: string,
): Promise<AssignmentResult> {
  const sessionTokenHash = hashSessionToken(sessionToken);

  try {
    if (shouldUseMemoryStore()) {
      const player = await assignMemoryCharacter(playerName, sessionTokenHash);
      return { ok: true, player };
    }

    if (!isSupabaseConfigured()) {
      return {
        ok: false,
        ...assignmentErrorMessage('unavailable'),
      };
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.rpc('assign_character', {
      p_player_name: playerName,
      p_session_token_hash: sessionTokenHash,
    });

    if (error) {
      return {
        ok: false,
        ...assignmentErrorMessage(error.message),
      };
    }

    const player = mapAssignmentPayload(data);

    if (!player) {
      return {
        ok: false,
        ...assignmentErrorMessage('unavailable'),
      };
    }

    return { ok: true, player };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unavailable';
    return {
      ok: false,
      ...assignmentErrorMessage(message),
    };
  }
}
