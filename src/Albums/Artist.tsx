import { Suspense } from 'react';
import { Albums } from './Album.tsx';

const artist = {
  id: 2,
  name: 'The Beatles',
}

export function ArtistPage() {
  return (
    <>
      <h1>{artist.name}</h1>
      <Suspense fallback={<Loading />}>
        <Albums />
      </Suspense>
    </>
  );
}

function Loading() {
  return <h2>🌀 Loading...</h2>;
}
