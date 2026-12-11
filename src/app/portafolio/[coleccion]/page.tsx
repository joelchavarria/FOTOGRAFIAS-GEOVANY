import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Gallery } from '@/components/gallery'
import { BookingLink } from '@/components/site'
import { collections } from '@/lib/photos'

type PageProps = { params: Promise<{ coleccion: string }> }

export function generateStaticParams() {
  return collections.map(collection => ({ coleccion: collection.key }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { coleccion } = await params
  const collection = collections.find(item => item.key === coleccion)
  if (!collection) notFound()
  return { title: `${collection.title} · Portafolio`, description: `${collection.caption} fotografiadas por Geovanny Rivas.` }
}

export default async function PortfolioPage({ params }: PageProps) {
  const { coleccion } = await params
  const collection = collections.find(item => item.key === coleccion)
  if (!collection) notFound()

  return (
    <section className="section shell gallery-page">
      <Link href="/portafolio" className="back-link">Volver al portafolio</Link>
      <div className="section-heading">
        <div><p className="eyebrow">{collection.caption}</p><h1>{collection.title}</h1></div>
        <BookingLink className="action-outline">Consultar por WhatsApp</BookingLink>
      </div>
      <nav aria-label="Colecciones del portafolio" className="service-tabs">
        {collections.map(item => (
          <Link key={item.key} className="action action-outline" href={`/portafolio/${item.key}`} prefetch={false}
            aria-current={item.key === coleccion ? 'page' : undefined}>{item.title}</Link>
        ))}
      </nav>
      <Gallery key={coleccion} title={collection.title} photos={collection.photos} />
    </section>
  )
}
