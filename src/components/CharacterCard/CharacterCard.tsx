'use client';

import { useCallback, useId, useState, type KeyboardEvent } from 'react';
import { CharacterCardBack } from '@/components/CharacterCardBack/CharacterCardBack';
import { CharacterCardFront } from '@/components/CharacterCardFront/CharacterCardFront';
import type { AssignedCharacter } from '@/types/tournament';
import styles from './CharacterCard.module.css';

type CharacterCardProps = {
  player: AssignedCharacter;
};

/**
 * Two-sided character card. The whole surface flips on click or keyboard.
 */
export function CharacterCard({ player }: CharacterCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const hintId = useId();

  const handleFlip = useCallback(() => {
    setIsFlipped((current) => !current);
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleFlip();
      }
    },
    [handleFlip],
  );

  return (
    <div className={styles.wrap} data-guild={player.guildId}>
      <div className={styles.scene}>
        <div
          className={`${styles.card} ${isFlipped ? styles.flipped : ''}`}
          data-guild={player.guildId}
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-describedby={hintId}
          aria-label={
            isFlipped
              ? 'Обратная сторона карточки. Нажмите, чтобы вернуться к портрету.'
              : 'Лицевая сторона карточки. Нажмите, чтобы раскрыть тайное поручение.'
          }
          onClick={handleFlip}
          onKeyDown={handleKeyDown}
        >
          <div
            className={styles.face}
            aria-hidden={isFlipped}
            inert={isFlipped ? true : undefined}
          >
            <span className={`${styles.stud} ${styles.studTl}`} aria-hidden="true" />
            <span className={`${styles.stud} ${styles.studTr}`} aria-hidden="true" />
            <span className={`${styles.stud} ${styles.studBl}`} aria-hidden="true" />
            <span className={`${styles.stud} ${styles.studBr}`} aria-hidden="true" />
            <CharacterCardFront player={player} />
          </div>
          <div
            className={`${styles.face} ${styles.back}`}
            aria-hidden={!isFlipped}
            inert={!isFlipped ? true : undefined}
          >
            <span className={`${styles.stud} ${styles.studTl}`} aria-hidden="true" />
            <span className={`${styles.stud} ${styles.studTr}`} aria-hidden="true" />
            <span className={`${styles.stud} ${styles.studBl}`} aria-hidden="true" />
            <span className={`${styles.stud} ${styles.studBr}`} aria-hidden="true" />
            <CharacterCardBack player={player} />
          </div>
        </div>
      </div>
      <p id={hintId} className={styles.hint}>
        {isFlipped
          ? 'Коснись карточки, чтобы вернуться к персонажу'
          : 'Коснись карточки, чтобы раскрыть тайну'}
      </p>
    </div>
  );
}
