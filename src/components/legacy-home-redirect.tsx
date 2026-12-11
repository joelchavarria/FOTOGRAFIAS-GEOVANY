'use client'

import { useEffect } from 'react'

const oldSections = new Map([
  ['portafolio', '/portafolio'],
  ['paquetes', '/paquetes'],
  ['geovanny', '/sobre-mi'],
  ['instagram', '/instagram'],
])

export function LegacyHomeRedirect() {
  useEffect(() => {
    const target = oldSections.get(window.location.hash.slice(1))
    if (target) window.location.replace(target + window.location.search)
  }, [])

  return null
}
