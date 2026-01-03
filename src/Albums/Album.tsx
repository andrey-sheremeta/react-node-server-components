import { use } from 'react';
import { getAlbums } from './data.ts';

export function Albums( ) {
  const albums = use(getAlbums());
  return (
    <ul>
      {albums.map((album) => (
        <li key={album.id}>
          {album.title} ({album.year})
        </li>
      ))}
    </ul>
  );
}
