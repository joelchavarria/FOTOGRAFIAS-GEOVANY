import type { Metadata } from 'next'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/inter'
import { MotionProvider } from '@/components/motion-provider'
import { SiteFooter, SiteHeader } from '@/components/site'
import { SkipToContent } from '@/components/skip-to-content'
import { homePhotos, photoUrl } from '@/lib/photos'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Geovanny Wedding | Fotografía de bodas y XV años en Nicaragua', template: '%s | Geovanny Wedding' },
  description: 'Geovanny Rivas, fotógrafo en Nicaragua. Explora su portafolio de bodas, sesiones de pareja y quinceañeras. Consulta paquetes y reserva por WhatsApp.',
  openGraph: {
    type: 'website',
    locale: 'es_NI',
    siteName: 'Geovanny Wedding',
    images: [{
      url: photoUrl(homePhotos.hero),
      alt: 'Fotografía del portafolio de Geovanny Wedding',
    }],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-NI">
      <body>
        <SkipToContent />
        <SiteHeader />
        <main id="contenido" tabIndex={-1}><MotionProvider>{children}</MotionProvider></main>
        <SiteFooter />
      </body>
    </html>
  )
}
