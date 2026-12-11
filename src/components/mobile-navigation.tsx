'use client'

import { Menu, MessageCircle, X } from 'lucide-react'
import Link from 'next/link'
import { useRef, useState } from 'react'

export function MobileNavigation({ items, bookingUrl }: {
  items: { href: string; label: string }[]
  bookingUrl: string
}) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)

  return (
    <div className="mobile-nav" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }}>
      <button ref={trigger} className="mobile-toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-controls="mobile-menu" aria-expanded={open} onClick={() => setOpen(value => !value)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="mobile-menu" hidden={!open} className="mobile-menu" aria-label="Navegación móvil">
        {items.map(item => <Link key={item.href} href={item.href} prefetch={false} onClick={() => setOpen(false)}>{item.label}</Link>)}
        <a className="action action-dark" href={bookingUrl} target="_blank" rel="noopener noreferrer"
          onClick={() => setOpen(false)}><MessageCircle size={18} aria-hidden="true" /> Reservar por WhatsApp</a>
      </nav>
    </div>
  )
}
