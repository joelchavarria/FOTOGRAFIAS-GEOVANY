import type { Metadata } from 'next'
import { AboutSection } from '@/components/site-sections'

export const metadata: Metadata = {
  title: 'Sobre Geovanny',
  description: 'Conoce a Geovanny Rivas, fotógrafo de bodas y quinceañeras en Nicaragua.',
}

export default function Page() {
  return <AboutSection page />
}
