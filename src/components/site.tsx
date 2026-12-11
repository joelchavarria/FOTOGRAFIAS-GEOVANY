import { Camera, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { instagramProfile, serviceSlugs, services, whatsapp } from '@/lib/services'
import { MobileNavigation } from './mobile-navigation'

const navigation = [
  { href: '/portafolio', label: 'Portafolio' },
  { href: '/paquetes', label: 'Paquetes' },
  { href: '/sobre-mi', label: 'Sobre mí' },
  { href: '/instagram', label: 'Instagram' },
]

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Geovanny Wedding, inicio">
      <span>Geovanny</span>
      <small>WEDDING PHOTOGRAPHY</small>
    </Link>
  )
}

export function BookingLink({ children, className = '', message }: {
  children: ReactNode
  className?: string
  message?: string
}) {
  return (
    <a className={`action ${className}`} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
      <MessageCircle size={18} strokeWidth={1.65} aria-hidden="true" />
      {children}
    </a>
  )
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-shell">
        <Brand />
        <nav aria-label="Navegación principal" className="desktop-nav">
          {navigation.map(item => <Link key={item.href} href={item.href} prefetch={false}>{item.label}</Link>)}
        </nav>
        <div className="header-booking"><BookingLink className="action-header">Reservar</BookingLink></div>
        <MobileNavigation items={navigation} bookingUrl={whatsapp()} />
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div>
          <Brand />
          <p>Fotografía de bodas y quinceañeras en Nicaragua.</p>
        </div>
        <nav aria-label="Servicios">
          <h2>Paquetes</h2>
          {serviceSlugs.map(slug => <Link href={`/paquetes/${slug}`} prefetch={false} key={slug}>{services[slug].label}</Link>)}
        </nav>
        <div className="footer-contact">
          <h2>Contacto</h2>
          <a href={whatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp +505 8802 4793</a>
          <a href={instagramProfile} target="_blank" rel="noopener noreferrer"><Camera size={15} aria-hidden="true" /> @geovanny_fotografia</a>
        </div>
      </div>
      <div className="shell footer-bottom">© {new Date().getFullYear()} Geovanny Wedding. Todos los derechos reservados.</div>
    </footer>
  )
}
