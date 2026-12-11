'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

const redirectSeconds = 8

function subscribeToHistory(onChange: () => void) {
  window.addEventListener('popstate', onChange)
  return () => window.removeEventListener('popstate', onChange)
}

function isAwayFromHome() {
  return window.location.pathname !== '/'
}

function serverSnapshot() {
  return false
}

export function RecoveryScreen({ label, title, description, retry }: {
  label: string
  title: string
  description: string
  retry?: () => void
}) {
  const awayFromHome = useSyncExternalStore(subscribeToHistory, isAwayFromHome, serverSnapshot)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!awayFromHome || paused) return

    const timer = window.setTimeout(() => {
      if (isAwayFromHome()) window.location.replace('/')
    }, redirectSeconds * 1000)

    return () => window.clearTimeout(timer)
  }, [awayFromHome, paused])

  return (
    <section className="section shell recovery-screen" aria-labelledby="recovery-title">
      <div className="recovery-panel">
        <p className="eyebrow">{label}</p>
        <h1 id="recovery-title">{title}</h1>
        <p className="recovery-description">{description}</p>
        <div className="recovery-actions">
          <a className="action action-dark" href="/">Volver al inicio</a>
          {retry && (
            <button className="action action-outline" type="button" onClick={() => {
              setPaused(true)
              retry()
            }}>Intentar de nuevo</button>
          )}
        </div>
        {awayFromHome && (
          <div className="recovery-redirect">
            <p role="status">{paused ? 'Redirección pausada.' : `Volverás al inicio en ${redirectSeconds} segundos.`}</p>
            <button type="button" onClick={() => setPaused(value => !value)}>
              {paused ? 'Reanudar redirección' : 'Pausar redirección'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
