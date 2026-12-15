import { Fragment } from 'react'
import { site } from '@/content/site'
import { staggerStyle } from '@/components/section'
import { CopyEmail } from '@/components/copy-email'
import { LocalTime } from '@/components/local-time'
import { TextLink } from '@/components/text-link'

export function Elsewhere() {
  return (
    <section className="fade-up" style={staggerStyle(8)} aria-labelledby="elsewhere">
      <h2 id="elsewhere" className="text-sm text-muted">
        Say hello
      </h2>
      <p className="mt-1 text-fg">
        <CopyEmail email={site.email} />
      </p>
      <ul className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-fg">
        {site.links.map((link, index) => (
          <Fragment key={link.label}>
            {index > 0 && (
              <li aria-hidden className="text-zinc-400 dark:text-zinc-600">
                ·
              </li>
            )}
            <li>
              <TextLink href={link.href}>{link.label}</TextLink>
            </li>
          </Fragment>
        ))}
      </ul>
      <p className="mt-10 font-mono text-[11px] text-muted">
        India, <LocalTime />
      </p>
    </section>
  )
}
