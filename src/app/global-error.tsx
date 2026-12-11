'use client'

import './globals.css'
import RouteError from './error'

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="es-NI">
      <head><meta name="robots" content="noindex" /></head>
      <body>
        <title>Error inesperado | Geovanny Wedding</title>
        <main className="recovery-global">
          <RouteError retry={retry} />
        </main>
      </body>
    </html>
  )
}
