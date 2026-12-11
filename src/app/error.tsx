'use client'

import { RecoveryScreen } from '@/components/recovery-screen'

export default function RouteError({ retry }: { retry: () => void }) {
  return (
    <RecoveryScreen label="Error inesperado"
      title="No pudimos cargar esta página."
      description="Puedes volver al inicio o intentar cargar esta página de nuevo."
      retry={retry} />
  )
}
