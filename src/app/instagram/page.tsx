import type { Metadata } from 'next'
import { InstagramSection } from '@/components/site-sections'

export const metadata: Metadata = {
  title: 'Instagram',
  description: 'Publicaciones del perfil de fotografía de Geovanny Rivas.',
}

export default function Page() {
  return <InstagramSection page />
}
