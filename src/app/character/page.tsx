import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { CharacterCard } from '@/components/CharacterCard/CharacterCard';
import { LoadError } from '@/components/LoadError/LoadError';
import { ManuscriptFallback } from '@/components/ManuscriptFallback/ManuscriptFallback';
import { getCurrentPlayer } from '@/lib/session/current-player';
import styles from './page.module.css';

async function CharacterGate() {
  const lookup = await getCurrentPlayer();

  if (lookup.status === 'error') {
    return <LoadError retryHref="/character" />;
  }

  if (lookup.status !== 'found') {
    redirect('/');
  }

  return (
    <main className={styles.page}>
      <p className={styles.script}>Твоя судьба уже записана</p>
      <CharacterCard player={lookup.player} />
    </main>
  );
}

export default function CharacterPage() {
  return (
    <Suspense fallback={<ManuscriptFallback />}>
      <CharacterGate />
    </Suspense>
  );
}
