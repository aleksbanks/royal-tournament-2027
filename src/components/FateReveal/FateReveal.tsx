'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CharacterCardFront } from '@/components/CharacterCardFront/CharacterCardFront';
import { GuildEmblem } from '@/components/GuildEmblem/GuildEmblem';
import { ImagePlaceholder } from '@/components/ImagePlaceholder/ImagePlaceholder';
import { RoyalSpinner } from '@/components/RoyalSpinner/RoyalSpinner';
import { getCharacterImagePath, IMAGE_PATHS } from '@/lib/images';
import type { AssignedCharacter } from '@/types/tournament';
import styles from './FateReveal.module.css';

type FateRevealProps = {
  player: AssignedCharacter;
};

type RevealStep = 'waiting' | 'emblem' | 'guild' | 'card' | 'flip' | 'expand';

const STEP_TIMINGS: { step: RevealStep; at: number }[] = [
  { step: 'emblem', at: 1400 },
  { step: 'guild', at: 2500 },
  { step: 'card', at: 3700 },
  { step: 'expand', at: 6100 },
  { step: 'flip', at: 7600 },
];

/**
 * Soft destiny reveal: waiting, guild, card from the chest, full screen, then flip.
 */
export function FateReveal({ player }: FateRevealProps) {
  const router = useRouter();
  const [step, setStep] = useState<RevealStep>('waiting');
  const isCardScene = step === 'card' || step === 'flip' || step === 'expand';
  const isCardExpanded = step === 'expand' || step === 'flip';
  const isCardSettled = isCardExpanded;
  const isCardFlipped = step === 'flip';

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      const showCardId = window.setTimeout(() => {
        setStep('flip');
      }, 0);
      const timeoutId = window.setTimeout(() => {
        router.replace('/character');
      }, 500);
      return () => {
        window.clearTimeout(showCardId);
        window.clearTimeout(timeoutId);
      };
    }

    const timeouts = STEP_TIMINGS.map(({ step: nextStep, at }) =>
      window.setTimeout(() => {
        setStep(nextStep);
      }, at),
    );

    const finishId = window.setTimeout(() => {
      router.replace('/character');
    }, 9200);

    return () => {
      timeouts.forEach((timeoutId) => window.clearTimeout(timeoutId));
      window.clearTimeout(finishId);
    };
  }, [router]);

  return (
    <section className={styles.reveal} aria-live="polite">
      <div
        className={`${styles.stage} ${step === 'waiting' ? styles.stageActive : ''}`}
        aria-hidden={step !== 'waiting'}
      >
        <RoyalSpinner label="Судьба плетёт свой узор" />
        <p className={styles.waiting}>Судьба плетёт свой узор…</p>
      </div>

      <div
        className={`${styles.stage} ${step === 'emblem' || step === 'guild' ? styles.stageActive : ''}`}
        aria-hidden={step !== 'emblem' && step !== 'guild'}
      >
        <GuildEmblem
          guildId={player.guildId}
          guildName={player.guildName}
          size="lg"
        />
        <h2
          className={`${styles.guildName} ${step === 'guild' ? styles.guildNameVisible : ''}`}
        >
          {player.guildName}
        </h2>
      </div>

      <div
        className={`${styles.stage} ${styles.chestStage} ${isCardScene ? styles.stageActive : ''} ${isCardExpanded ? styles.chestStageExpand : ''}`}
        aria-hidden={!isCardScene}
        data-guild={player.guildId}
      >
        <p className={styles.expandScript}>Твоя судьба уже записана</p>
        <div className={styles.chestScene}>
          <div
            className={`${styles.drawnCard} ${isCardSettled ? styles.drawnCardSettled : ''}`}
          >
            <div
              className={`${styles.drawnCardSpin} ${isCardFlipped ? styles.drawnCardSpinFlipped : ''}`}
            >
              <div className={`${styles.face} ${styles.faceBack}`} aria-hidden="true">
                <span className={`${styles.stud} ${styles.studTl}`} />
                <span className={`${styles.stud} ${styles.studTr}`} />
                <span className={`${styles.stud} ${styles.studBl}`} />
                <span className={`${styles.stud} ${styles.studBr}`} />
                <div className={styles.cardInner}>
                  <GuildEmblem
                    guildId={player.guildId}
                    guildName={player.guildName}
                    size="sm"
                    variant="plain"
                  />
                </div>
              </div>
              <div
                className={`${styles.face} ${styles.faceFront}`}
                aria-hidden={!isCardFlipped}
              >
                <span className={`${styles.stud} ${styles.studTl}`} aria-hidden="true" />
                <span className={`${styles.stud} ${styles.studTr}`} aria-hidden="true" />
                <span className={`${styles.stud} ${styles.studBl}`} aria-hidden="true" />
                <span className={`${styles.stud} ${styles.studBr}`} aria-hidden="true" />
                <div className={styles.compactFront}>
                  {/* Native img keeps the portrait replaceable, matching the card. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={styles.compactPortrait}
                    src={getCharacterImagePath(player.characterId, player.imagePath)}
                    alt=""
                  />
                  <p className={styles.compactName}>{player.characterName}</p>
                </div>
                <div className={styles.fullFront} aria-hidden={!isCardExpanded}>
                  <CharacterCardFront player={player} />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.chest}>
            <ImagePlaceholder
              src={IMAGE_PATHS.chest}
              alt="Зачарованный сундук"
              aspectRatio="4 / 3"
              label="Сундук"
              variant="plain"
            />
          </div>
        </div>
        <p className={styles.waiting}>Сундук отдаёт карточку…</p>
        <p className={styles.expandHint}>Коснись карточки, чтобы раскрыть тайну</p>
      </div>
    </section>
  );
}
