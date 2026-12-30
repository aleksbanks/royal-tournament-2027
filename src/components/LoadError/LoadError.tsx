import styles from './LoadError.module.css';

type LoadErrorProps = {
  retryHref: string;
};

/**
 * Shown when the assigned character cannot be loaded.
 */
export function LoadError({ retryHref }: LoadErrorProps) {
  return (
    <main className={styles.page}>
      <p className={styles.script}>Свиток не раскрылся</p>
      <h1 className={styles.title}>Не удалось загрузить карточку</h1>
      <p className={styles.lead}>
        Судьба на миг скрылась из виду. Попробуйте повторить загрузку.
      </p>
      <a className={styles.button} href={retryHref}>
        Повторить загрузку
      </a>
    </main>
  );
}
