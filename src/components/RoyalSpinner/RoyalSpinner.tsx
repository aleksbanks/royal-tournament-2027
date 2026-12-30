import styles from './RoyalSpinner.module.css';

type RoyalSpinnerProps = {
  label?: string;
  size?: 'sm' | 'md';
};

/**
 * Soft gold ring used while destiny or the card is being prepared.
 */
export function RoyalSpinner({ label, size = 'md' }: RoyalSpinnerProps) {
  return (
    <span
      className={`${styles.spinner} ${styles[size]}`}
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className={styles.ring} />
      <span className={styles.core} />
    </span>
  );
}
