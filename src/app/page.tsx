import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { FateSelection } from '@/components/FateSelection/FateSelection';
import { LoadError } from '@/components/LoadError/LoadError';
import { ManuscriptFallback } from '@/components/ManuscriptFallback/ManuscriptFallback';
import { getCurrentPlayer } from '@/lib/session/current-player';

async function HomeGate() {
  const lookup = await getCurrentPlayer();

  if (lookup.status === 'error') {
    return <LoadError retryHref="/" />;
  }

  if (lookup.status === 'found') {
    redirect('/character');
  }

  return <FateSelection />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<ManuscriptFallback />}>
      <HomeGate />
    </Suspense>
  );
}
