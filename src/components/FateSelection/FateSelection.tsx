'use client';

import { useActionState } from 'react';
import { registerPlayer, type RegisterState } from '@/app/actions';
import { FateReveal } from '@/components/FateReveal/FateReveal';
import { ImagePlaceholder } from '@/components/ImagePlaceholder/ImagePlaceholder';
import { RoyalSpinner } from '@/components/RoyalSpinner/RoyalSpinner';
import { IMAGE_PATHS } from '@/lib/images';
import { PLAYER_NAME_MAX_LENGTH } from '@/lib/session/constants';
import styles from './FateSelection.module.css';

const INITIAL_STATE: RegisterState = { status: 'idle' };

/**
 * First-visit destiny screen with the registration form.
 */
export function FateSelection() {
  const [state, formAction, isPending] = useActionState(
    registerPlayer,
    INITIAL_STATE,
  );

  if (state.status === 'success') {
    return <FateReveal player={state.player} />;
  }

  const isSubmitLocked = isPending;

  return (
    <main className={styles.page}>
      <section className={styles.charter}>
        <span className={`${styles.corner} ${styles.cornerTl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.cornerTr}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.cornerBl}`} aria-hidden="true" />
        <span className={`${styles.corner} ${styles.cornerBr}`} aria-hidden="true" />

        <p className={styles.script}>Да свершится предначертанное</p>
        <h1 className={styles.title}>Королевский турнир 2027</h1>

        <div
          className={`${styles.chest} ${isPending ? styles.chestAwakened : ''}`}
        >
          <ImagePlaceholder
            src={IMAGE_PATHS.chest}
            alt="Зачарованный сундук"
            aspectRatio="4 / 3"
            label="Сундук"
            variant="plain"
          />
        </div>

        <div className={styles.ornament} aria-hidden="true">
          {/* Native img keeps the decoration file replaceable. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGE_PATHS.ornament} alt="" />
        </div>

        <p className={styles.lead}>
          Прежде чем вступить в турнир, каждый путник должен узнать свою судьбу
        </p>
        <p className={styles.hint}>Назови себя — и сундук откроет гильдию</p>

        <form className={styles.form} action={formAction}>
          <label className={styles.label} htmlFor="player-name">
            Имя путника
          </label>
          <input
            id="player-name"
            className={styles.input}
            type="text"
            name="name"
            autoComplete="nickname"
            maxLength={PLAYER_NAME_MAX_LENGTH}
            placeholder="Как тебя величать?"
            required
            disabled={isSubmitLocked}
          />
          {state.status === 'error' ? (
            <p className={styles.error} role="alert">
              {state.message}
            </p>
          ) : null}
          <button
            className={styles.button}
            type="submit"
            disabled={isSubmitLocked}
          >
            {isPending ? (
              <span className={styles.buttonPending}>
                <RoyalSpinner size="sm" />
                Судьба решается…
              </span>
            ) : (
              'Узнать свою судьбу'
            )}
          </button>
        </form>
      </section>
    </main>
  );
}
