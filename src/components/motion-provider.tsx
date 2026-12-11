'use client'

import { domAnimation, LazyMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <button type="button" className="skip-link" onClick={() => document.getElementById('contenido')?.focus()}>
        Ir al contenido
      </button>
      <LazyMotion features={domAnimation} strict>{children}</LazyMotion>
    </>
  )
}
