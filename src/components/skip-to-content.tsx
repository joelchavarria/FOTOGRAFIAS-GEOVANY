'use client'

export function SkipToContent() {
  return (
    <button type="button" className="skip-link" onClick={() => document.getElementById('contenido')?.focus()}>
      Ir al contenido
    </button>
  )
}
