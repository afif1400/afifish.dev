import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { workHistory } from '@/content/work'
import type { WorkItem as WorkItemData } from '@/content/work'
import { Section, staggerStyle } from '@/components/section'
import { TextLink } from '@/components/text-link'

export function WorkHistory() {
  return (
    <Section title="At work" order={7}>
      <ul className="divide-y divide-line">
        {workHistory.map((item) => (
          <WorkItem key={item.slug} item={item} />
        ))}
      </ul>
    </Section>
  )
}

function WorkItem({ item }: { item: WorkItemData }) {
  return (
    <li>
      <details name="work" className="accordion">
        <summary data-sound-click="tick" className="flex w-full items-center gap-3 rounded-lg py-3 text-left">
          <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
            <span className="text-sm font-medium text-muted">{item.company.charAt(0).toUpperCase()}</span>
          </span>
          <h3 className="min-w-0 flex-1 font-normal">
            <span className="block font-medium text-fg">{item.company}</span>
            <span className="block text-sm text-muted">{item.line}</span>
          </h3>
          <span className="whitespace-nowrap text-sm tabular-nums text-muted">
            {item.start}–{item.end}
          </span>
          <HugeiconsIcon
            icon={ArrowDown01Icon}
            size={16}
            aria-hidden
            className="accordion-chevron shrink-0 text-muted"
          />
        </summary>
        <div className="space-y-4 pt-1 pb-5 pl-[52px]">
          <div className="accordion-reveal space-y-2" style={staggerStyle(0)}>
            {item.highlights.map((highlight) => (
              <p key={highlight} className="text-sm text-pretty text-muted">
                {highlight}
              </p>
            ))}
          </div>
          <TextLink
            href={item.url}
            className="accordion-reveal inline-flex items-center gap-1 text-sm"
            style={staggerStyle(1)}
          >
            Visit site
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} aria-hidden />
          </TextLink>
        </div>
      </details>
    </li>
  )
}
