import { heroLine, site } from '@/content/site'
import { JsonLd } from '@/components/json-ld'
import { Intro } from '@/components/home/intro'
import { ProjectGrid } from '@/components/home/project-grid'
import { OpenSource } from '@/components/home/open-source'
import { WorkHistory } from '@/components/home/work-history'
import { Elsewhere } from '@/components/home/elsewhere'

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: site.name,
          jobTitle: site.role,
          url: site.url,
          email: `mailto:${site.email}`,
          sameAs: site.links.map((link) => link.href),
        }}
      />
      <main id="main" tabIndex={-1} className="space-y-16 outline-none">
        <h1 className="sr-only">
          {site.name}. {heroLine}
        </h1>
        <Intro />
        <ProjectGrid />
        <OpenSource />
        <WorkHistory />
        <Elsewhere />
      </main>
    </>
  )
}
