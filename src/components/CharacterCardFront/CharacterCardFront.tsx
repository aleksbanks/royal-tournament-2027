import { GuildEmblem } from '@/components/GuildEmblem/GuildEmblem';
import { ImagePlaceholder } from '@/components/ImagePlaceholder/ImagePlaceholder';
import { getCharacterImagePath } from '@/lib/images';
import type { AssignedCharacter } from '@/types/tournament';
import styles from './CharacterCardFront.module.css';

type CharacterCardFrontProps = {
  player: AssignedCharacter;
};

/**
 * Front face of the collectible character card.
 */
export function CharacterCardFront({ player }: CharacterCardFrontProps) {
  return (
    <article className={styles.front} data-guild={player.guildId}>
      <div className={styles.portrait}>
        <ImagePlaceholder
          src={getCharacterImagePath(player.characterId, player.imagePath)}
          alt={`Портрет: ${player.characterName}`}
          label="Портрет"
          fill
        />
      </div>
      <div className={styles.banner}>
        <h1 className={styles.characterName}>{player.characterName}</h1>
        <p className={styles.playerName}>{player.playerName}</p>
      </div>
      <div className={styles.meta}>
        <GuildEmblem
          guildId={player.guildId}
          guildName={player.guildName}
          size="sm"
          variant="plain"
        />
        <p className={styles.guildName}>{player.guildName}</p>
      </div>
      <div className={styles.panel}>
        <p className={styles.description}>{player.description}</p>
        <p className={styles.artifact}>
          <span>Артефакт</span>
          {player.artifact}
        </p>
      </div>
    </article>
  );
}
