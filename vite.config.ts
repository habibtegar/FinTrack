import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const DEFAULT_FALLBACK_SITE_URL = 'https://fintrack.vercel.app'

const resolveSiteUrl = (): string => {
  const explicit = process.env.VITE_SITE_URL?.trim()
  if (explicit) return explicit.replace(/\/+$/, '')

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (process.env.VERCEL_ENV === 'production' && vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`
  }

  const vercelUrl = process.env.VERCEL_URL?.trim()
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`
  }

  return ''
}

/** Injects Vercel/production site URL into HTML meta tags, robots.txt, and sitemap.xml during build. */
const fintrackSeoPlugin = (): Plugin => {
  const siteUrl = resolveSiteUrl()

  return {
    name: 'fintrack-seo-meta',
    transformIndexHtml(html) {
      const ogImageUrl = siteUrl ? `${siteUrl}/og-image.jpg` : '/og-image.jpg'
      const canonicalBlock = siteUrl
        ? `<link rel="canonical" href="${siteUrl}/" />\n  <meta property="og:url" content="${siteUrl}/" />`
        : ''

      return html
        .replace(/__OG_IMAGE_URL__/g, ogImageUrl)
        .replace(/\s*<!-- __DYNAMIC_CANONICAL__ -->/, canonicalBlock ? `\n  ${canonicalBlock}` : '')
    },
    writeBundle(outputOptions) {
      if (!siteUrl || !outputOptions.dir) return

      for (const filename of ['robots.txt', 'sitemap.xml']) {
        const targetPath = path.join(outputOptions.dir, filename)
        if (!fs.existsSync(targetPath)) continue
        const raw = fs.readFileSync(targetPath, 'utf-8')
        fs.writeFileSync(targetPath, raw.replaceAll(DEFAULT_FALLBACK_SITE_URL, siteUrl), 'utf-8')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), fintrackSeoPlugin()],
  server: {
    watch: {
      usePolling: true,
      interval: 1000,
    },
  },
})
