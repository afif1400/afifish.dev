import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { contributions } from '@/content/projects'
import { Section } from '@/components/section'

export function OpenSource() {
  return (
    <Section title="Open source" order={6}>
      <p className="-mt-3 mb-3 text-sm text-muted">Pull requests merged into other people&rsquo;s projects.</p>
      <ul className="row-list">
        {contributions.map((item) => (
          <li key={item.url}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              data-sound-hover="tick"
              className="row group -mx-3 flex flex-col gap-0.5 rounded-xl px-3 py-2.5 sm:flex-row sm:items-baseline sm:gap-4"
            >
              <span className="min-w-0 flex-1 text-fg">{item.title}</span>
              <span className="shrink-0 font-mono text-[11px] text-muted">
                {item.repo} #{item.number}
              </span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={14}
                aria-hidden
                className="row-arrow hidden shrink-0 self-center text-muted sm:block"
              />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
