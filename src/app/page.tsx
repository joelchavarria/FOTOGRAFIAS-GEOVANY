import Link from 'next/link'
import { LegacyHomeRedirect } from '@/components/legacy-home-redirect'
import { ResponsivePhoto } from '@/components/responsive-photo'
import { Reveal } from '@/components/reveal'
import { BookingLink } from '@/components/site'
import { AboutSection, InstagramSection, PackagesSection, PortfolioSection } from '@/components/site-sections'
import { homePhotos } from '@/lib/photos'

export default function Home() {
  return (
    <>
      <LegacyHomeRedirect />
      <section className="hero" aria-labelledby="hero-title">
        <ResponsivePhoto className="hero-image" path={homePhotos.hero} alt="" priority sizes="100vw" />
        <div className="hero-shade" />
        <Reveal className="shell hero-content">
          <p className="eyebrow">Fotografía · Nicaragua</p>
          <h1 id="hero-title">El arte de<br /><em>recordar.</em></h1>
          <p className="hero-description">Bodas, sesiones de pareja y quinceañeras.</p>
          <div className="hero-actions">
            <Link className="action action-light" href="/portafolio" prefetch={false}>Ver portafolio</Link>
            <Link className="action action-ghost" href="/paquetes" prefetch={false}>Ver paquetes</Link>
          </div>
        </Reveal>
      </section>

      <PortfolioSection />

      <PackagesSection />

      <AboutSection />

      <InstagramSection />

      <section className="contact-banner" aria-labelledby="contact-title">
        <ResponsivePhoto path={homePhotos.contact} alt="" sizes="100vw" />
        <div className="contact-shade" />
        <Reveal className="shell contact-content">
          <p className="eyebrow">Reservas</p>
          <h2 id="contact-title">Cuéntame qué <em>vas a celebrar.</em></h2>
          <p>Envíame la fecha, la ubicación y el tipo de sesión o evento.</p>
          <BookingLink className="action-light">Consultar disponibilidad</BookingLink>
        </Reveal>
      </section>
    </>
  )
}
