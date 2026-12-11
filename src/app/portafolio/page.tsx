import type { Metadata } from 'next'
import { PortfolioSection } from '@/components/site-sections'

export const metadata: Metadata = {
  title: 'Portafolio',
  description: 'Mira las galerías de bodas, parejas y quinceañeras de Geovanny Rivas.',
}

export default function Page() {
  return <PortfolioSection page />
}
