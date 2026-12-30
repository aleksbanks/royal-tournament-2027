import { IMAGE_PATHS, getQuestImagePath } from '@/lib/images';
import type { AssignedCharacter } from '@/types/tournament';
import styles from './CharacterCardBack.module.css';

type CharacterCardBackProps = {
  player: AssignedCharacter;
};

/**
 * Back face of the card, styled as a secret royal decree.
 */
export function CharacterCardBack({ player }: CharacterCardBackProps) {
  return (
    <article className={styles.back} data-guild={player.guildId}>
      <div className={styles.banner}>
        <p className={styles.kicker}>Тайное поручение</p>
        <h2 className={styles.title}>{player.questTitle}</h2>
      </div>
      <div className={styles.decree}>
        {/* Native img keeps the quest file replaceable and unframed. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.illustration}
          src={getQuestImagePath(player.characterId)}
          alt={`Иллюстрация поручения: ${player.questTitle}`}
        />
        <div className={styles.ornament} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGE_PATHS.ornament} alt="" />
        </div>
        <p className={styles.description}>{player.questDescription}</p>
        <div className={styles.block}>
          <h3>Условия выполнения</h3>
          <p>{player.questConditions}</p>
        </div>
        <div className={styles.ornament} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGE_PATHS.ornament} alt="" />
        </div>
        <p className={styles.reward}>
          <span className={styles.rewardValue}>+3 балла</span>
          гильдии
        </p>
        <p className={styles.reminder}>
          Не раскрывай своё поручение до окончания турнира
        </p>
      </div>
    </article>
  );
}
