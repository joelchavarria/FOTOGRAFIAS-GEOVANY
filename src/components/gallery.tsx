'use client'

import { m, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { photoUrl } from '@/lib/photos'
import { ResponsivePhoto } from './responsive-photo'

const pageSize = 9

export function Gallery({ title, photos }: { title: string; photos: string[] }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [limit, setLimit] = useState(pageSize)
  const dialog = useRef<HTMLDialogElement>(null)
  const lastTrigger = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()

  function move(delta: number) {
    setSelected(index => index === null ? null : (index + delta + photos.length) % photos.length)
  }

  return (
    <>
      <div className="photo-grid">
        {photos.slice(0, limit).map((path, index) => (
          <button key={path} type="button" className="photo-tile"
            aria-label={`Ampliar fotografía ${index + 1} de ${title.toLowerCase()}`}
            onClick={event => {
              lastTrigger.current = event.currentTarget
              setSelected(index)
              dialog.current?.showModal()
            }}>
            <ResponsivePhoto path={path} alt="" priority={index === 0}
              sizes="(max-width: 760px) 46vw, (max-width: 1600px) 30vw, 28rem" />
            <span aria-hidden="true"><Maximize2 size={18} /></span>
          </button>
        ))}
      </div>
      {limit < photos.length && (
        <div className="gallery-more">
          <button type="button" className="action action-outline" onClick={() => setLimit(value => value + pageSize)}>
            Ver más fotografías
          </button>
        </div>
      )}
      <dialog ref={dialog} className="lightbox" aria-label={`Galería de ${title.toLowerCase()}`}
        onClose={() => {
          setSelected(null)
          lastTrigger.current?.focus()
        }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}>
        <div className="lightbox-bar">
          <span>{title}</span>
          <button autoFocus type="button" aria-label="Cerrar galería" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        </div>
        {selected !== null && (
          <>
            <m.div key={selected} className="lightbox-photo"
              initial={reduced ? false : { opacity: 0.5 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>
              <Image src={photoUrl(photos[selected])} alt={`Fotografía ${selected + 1} de ${title.toLowerCase()}`}
                fill loading="eager" sizes="100vw" />
            </m.div>
            <div className="lightbox-controls">
              <button type="button" aria-label="Foto anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
              <span aria-live="polite">{selected + 1} / {photos.length}</span>
              <button type="button" aria-label="Foto siguiente" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
