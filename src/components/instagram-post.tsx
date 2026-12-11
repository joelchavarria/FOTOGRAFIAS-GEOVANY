'use client'

import { Camera } from 'lucide-react'
import { useState } from 'react'

export function InstagramPost({ id, title }: { id: string; title: string }) {
  const [expanded, setExpanded] = useState(false)
  const url = `https://www.instagram.com/p/${id}/`
  const panelId = `post-${id}`

  return (
    <article className="instagram-post">
      <div className="instagram-post-summary">
        <Camera size={21} strokeWidth={1.5} aria-hidden="true" />
        <h3>{title}</h3>
        <button type="button" className="action action-outline" aria-expanded={expanded} aria-controls={panelId}
          onClick={() => setExpanded(value => !value)}>
          {expanded ? 'Ocultar publicación' : 'Ver publicación'}
        </button>
      </div>
      <div id={panelId} hidden={!expanded}>
        {expanded && (
          <iframe title={title} src={url + 'embed/'} allowFullScreen
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="strict-origin-when-cross-origin" />
        )}
      </div>
      <p className="instagram-post-link"><a href={url} target="_blank" rel="noopener noreferrer"
        aria-label={`Abrir en Instagram: ${title}`}>Abrir en Instagram</a></p>
    </article>
  )
}
