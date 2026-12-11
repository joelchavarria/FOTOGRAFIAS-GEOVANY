import type { NextConfig } from 'next'
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants'

const config: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  images: { unoptimized: true },
  async headers() {
    return [{
      source: '/photos/:asset',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
    }]
  },
  async redirects() {
    return [
      { source: '/about', destination: '/sobre-mi', permanent: true },
      { source: '/portfolio', destination: '/portafolio', permanent: true },
      { source: '/wedding', destination: '/portafolio/bodas', permanent: true },
      { source: '/engagement', destination: '/portafolio/parejas', permanent: true },
      { source: '/investment', destination: '/paquetes/bodas', permanent: true },
      { source: '/xv-anos-copy', destination: '/paquetes/pre-xv', permanent: true },
      { source: '/xv-anos', destination: '/paquetes/xv-anos', permanent: true },
    ]
  },
}

export default function nextConfig(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return { ...config, assetPrefix: '/_geovanny-dev' }
  }

  return config
}
