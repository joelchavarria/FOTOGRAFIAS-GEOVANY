'use client'

import { m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()

  return (
    <m.div className={className}
      initial={reduced ? false : { y: 13, opacity: 0.85 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  )
}
