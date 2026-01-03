import { ArtistPage } from './Albums/Artist.tsx';

export default function App() {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>My app</title>
      </head>
      <body>
        <h1>Hello from SSR world!</h1>
        <ArtistPage />
      </body>
    </html>
  );
}
