import { RoyalSpinner } from '@/components/RoyalSpinner/RoyalSpinner';
import styles from './ManuscriptFallback.module.css';

/**
 * Quiet loading state while the session is resolved.
 */
export function ManuscriptFallback() {
  return (
    <div className={styles.fallback} role="status">
      <RoyalSpinner />
      <p className={styles.label}>Свиток раскрывается…</p>
    </div>
  );
}
