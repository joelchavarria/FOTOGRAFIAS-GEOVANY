import { Camera } from 'lucide-react'
import Link from 'next/link'
import { InstagramPost } from './instagram-post'
import { ResponsivePhoto } from './responsive-photo'
import { Reveal } from './reveal'
import { BookingLink } from './site'
import { collections, homePhotos, instagramPosts } from '@/lib/photos'
import { instagramProfile, priceText, serviceSlugs, services } from '@/lib/services'

export function PortfolioSection({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2'

  return (
    <section className="section shell" aria-labelledby="portfolio-title">
      <Reveal className="section-heading">
        <div><p className="eyebrow">Portafolio</p><Heading id="portfolio-title">Historias en <em>imágenes.</em></Heading></div>
        <p>Una selección de bodas, compromisos, sesiones preboda y retratos de quinceañeras.</p>
      </Reveal>
      <div className="portfolio-grid">
        {collections.map(collection => (
          <Link key={collection.key} href={`/portafolio/${collection.key}`} prefetch={false} className="portfolio-link">
            <div className="portfolio-media">
              <ResponsivePhoto path={collection.cover} alt={collection.coverAlt}
                sizes="(max-width: 760px) 90vw, (max-width: 1600px) 35vw, 35rem" />
            </div>
            <div className="portfolio-label">
              <p>{collection.caption}</p>
              <h3>{collection.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function PackagesSection({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2'

  return (
    <section className="section services-section" aria-labelledby="services-title">
      <div className="shell">
        <Reveal className="section-heading">
          <div><p className="eyebrow">Servicios</p><Heading id="services-title">Paquetes de <em>fotografía.</em></Heading></div>
          <p>Compara precios, tiempo de cobertura y lo que recibes en cada paquete.</p>
        </Reveal>
        <div className="service-grid">
          {serviceSlugs.map(slug => {
            const service = services[slug]
            return (
              <article key={slug} className="service-card">
                <div className="service-photo"><ResponsivePhoto path={service.cover} alt="" sizes="(max-width: 760px) 90vw, (max-width: 1600px) 30vw, 29rem" /></div>
                <div className="service-copy">
                  <div><p className="eyebrow">{service.subtitle}</p><h3>{service.label}</h3></div>
                  <p className="service-price">Desde <strong>{priceText(service.packages[0].price, service.currency)}</strong></p>
                  <Link className="action action-outline" href={`/paquetes/${slug}`} prefetch={false} aria-label={`Ver paquetes de ${service.label}`}>Ver paquetes</Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function AboutSection({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2'

  return (
    <section className="section shell about-section" aria-labelledby="about-title">
      <div className="about-photo">
        <ResponsivePhoto path={homePhotos.about} alt="Fotografía que acompaña la presentación de Geovanny Wedding"
          sizes="(max-width: 760px) 90vw, (max-width: 1600px) 43vw, 41rem" />
        <p>Geovanny Wedding · Nicaragua</p>
      </div>
      <Reveal className="about-copy">
        <p className="eyebrow">Sobre mí</p>
        <Heading id="about-title">Soy Geovanny <em>Rivas.</em></Heading>
        <p>Me dedico a la fotografía de bodas. Me gusta contar lo que pasó a través de las miradas, las risas y los detalles que a veces se pierden en medio de la celebración.</p>
        <p>Antes del evento, conversamos para entender qué esperan de sus fotografías. Durante la cobertura, cuido los detalles y busco que se sientan cómodos frente a la cámara. Así puedo documentar el día desde los preparativos hasta el último baile, con espacio para que los momentos surjan de forma natural.</p>
        <BookingLink className="action-dark">Hablemos por WhatsApp</BookingLink>
      </Reveal>
    </section>
  )
}

export function InstagramSection({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2'

  return (
    <section className="section instagram-section" aria-labelledby="instagram-title">
      <div className="shell">
        <Reveal className="section-heading">
          <div><p className="eyebrow">Instagram</p><Heading id="instagram-title">Detrás del <em>lente.</em></Heading></div>
          <a className="action action-outline" href={instagramProfile} target="_blank" rel="noopener noreferrer">
            <Camera size={18} aria-hidden="true" /> @geovanny_fotografia
          </a>
        </Reveal>
        <div className="instagram-grid">
          {instagramPosts.map(post => <InstagramPost key={post.id} {...post} />)}
        </div>
      </div>
    </section>
  )
}
