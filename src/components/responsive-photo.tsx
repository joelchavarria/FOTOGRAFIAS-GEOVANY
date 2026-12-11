import Image from 'next/image'
import photoAssets from '@/lib/photo-assets.json'
import { photoUrl } from '@/lib/photos'

const assets: Record<string, { file: string; widths: number[] }> = photoAssets

export function ResponsivePhoto({ path, alt, sizes, className, priority = false }: {
  path: string
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  const asset = assets[path]
  const srcSet = asset?.widths.map(width => `/photos/${asset.file}-${width}.avif ${width}w`).join(', ')

  return (
    <picture className="responsive-photo">
      {srcSet && <source type="image/avif" srcSet={srcSet} sizes={sizes} />}
      <Image src={photoUrl(path)} alt={alt} fill className={className}
        loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} sizes={sizes} />
    </picture>
  )
}
