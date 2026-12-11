import type { Metadata } from 'next'
import { PackagesSection } from '@/components/site-sections'

export const metadata: Metadata = {
  title: 'Paquetes de fotografía',
  description: 'Compara coberturas, precios y entregas de bodas, Pre XV y fiestas de XV años.',
}

export default function Page() {
  return <PackagesSection page />
}
