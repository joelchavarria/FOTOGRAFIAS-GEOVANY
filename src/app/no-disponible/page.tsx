import type { Metadata } from 'next'
import { RecoveryScreen } from '@/components/recovery-screen'

export const metadata: Metadata = {
  title: 'Página no disponible',
  robots: { index: false },
}

export default function UnavailablePage() {
  return (
    <RecoveryScreen label="Disponibilidad"
      title="Página no disponible."
      description="Esta sección no está disponible por el momento. Puedes volver al inicio o intentarlo más tarde." />
  )
}
