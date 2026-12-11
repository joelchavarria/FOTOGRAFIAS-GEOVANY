import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, Clock3, Plus } from 'lucide-react'
import { notFound } from 'next/navigation'
import { BookingLink } from '@/components/site'
import { ResponsivePhoto } from '@/components/responsive-photo'
import { isServiceSlug, priceText, serviceSlugs, services } from '@/lib/services'

type PageProps = { params: Promise<{ categoria: string }> }

export function generateStaticParams() {
  return serviceSlugs.map(categoria => ({ categoria }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categoria } = await params
  if (!isServiceSlug(categoria)) notFound()
  const service = services[categoria]
  return { title: service.title, description: service.intro }
}

export default async function ServicePage({ params }: PageProps) {
  const { categoria } = await params
  if (!isServiceSlug(categoria)) notFound()
  const service = services[categoria]
  const message = `Hola, Geovanny. Me gustaría consultar disponibilidad y paquetes de ${service.label}.`

  return (
    <>
      <section className="section shell detail-hero">
        <div className="detail-copy">
          <Link href="/paquetes" className="back-link">Todos los servicios</Link>
          <p className="eyebrow">{service.subtitle}</p>
          <h1>{service.title}</h1>
          <p>{service.intro}</p>
          <BookingLink className="action-dark" message={message}>Consultar disponibilidad</BookingLink>
        </div>
        <div className="detail-image"><ResponsivePhoto path={service.cover} alt="" priority
          sizes="(max-width: 760px) 90vw, (max-width: 1600px) 46vw, 44rem" /></div>
      </section>
      <section className="pricing-section">
        <div className="section shell">
          <nav aria-label="Tipos de paquetes" className="service-tabs">
            {serviceSlugs.map(slug => (
              <Link key={slug} className="action action-outline" href={`/paquetes/${slug}`} prefetch={false}
                aria-current={slug === categoria ? 'page' : undefined}>{services[slug].label}</Link>
            ))}
          </nav>
          <div className="pricing-heading">
            <h2>Paquetes {service.year ?? 'de sesión'}</h2>
            <p>Elige un paquete para consultar la disponibilidad de tu fecha.</p>
          </div>
          <div className="pricing-grid">
            {service.packages.map(plan => (
              <article key={plan.name} className="price-card">
                <header>
                  <h3>{plan.name}</h3>
                  <p className="package-price">{priceText(plan.price, service.currency)}</p>
                  <p className="package-duration"><Clock3 size={16} aria-hidden="true" /> {plan.duration}</p>
                </header>
                <ul>
                  {plan.includes.map(feature => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}
                </ul>
                {'note' in plan && <p className="package-note">{plan.note}</p>}
                <BookingLink className="action-outline package-booking"
                  message={`Hola, Geovanny. Me interesa el paquete ${plan.name} de ${service.label}. ¿Tienes disponibilidad para mi fecha?`}>
                  Consultar {plan.name}
                </BookingLink>
              </article>
            ))}
          </div>
        </div>
      </section>
      {service.questions.length > 0 && (
        <section className="section shell faq">
          <h2>Preguntas <em>frecuentes.</em></h2>
          <div>
            {/* El navegador puede abrir una pregunta antes de que React hidrate la página. */}
            {service.questions.map(({ question, answer }) => (
              <details key={question} suppressHydrationWarning>
                <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
