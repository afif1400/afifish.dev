import type { Metadata } from 'next'
import { heroLine, site } from '@/content/site'

type MetadataOptions = {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  publishedTime?: string
  tags?: string[]
}

const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${site.name}. ${heroLine}`,
}

export function buildMetadata({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  tags,
}: MetadataOptions): Metadata {
  const isHome = path === '/'
  const fullTitle = isHome ? `${site.name} | ${site.role}` : `${title} | ${site.name}`

  const openGraph: NonNullable<Metadata['openGraph']> =
    type === 'article'
      ? {
          type: 'article',
          title: fullTitle,
          description,
          url: path,
          siteName: site.name,
          locale: 'en_US',
          publishedTime,
          authors: [site.url],
          tags,
          images: [OG_IMAGE],
        }
      : {
          type: 'website',
          title: fullTitle,
          description,
          url: path,
          siteName: site.name,
          locale: 'en_US',
          images: [OG_IMAGE],
        }

  return {
    title: isHome ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  }
}
