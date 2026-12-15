import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { projects } from '@/content/projects'
import { ProjectMark } from '@/components/project-mark'
import { Section } from '@/components/section'
import { TextLink } from '@/components/text-link'

export function ProjectGrid() {
  return (
    <Section title="Things I've built" order={5}>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <div key={project.slug} className="space-y-2">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name}, open the site`}
              data-sound-hover="tick"
              data-sound-click="open"
              className="tile relative grid aspect-video place-items-center rounded-xl bg-surface ring-1 ring-zinc-200/60 dark:ring-zinc-800"
            >
              <span className="tile-icon grid size-[72px] place-items-center rounded-2xl bg-page text-fg ring-1 ring-zinc-200/70 dark:ring-zinc-700/70">
                <ProjectMark name={project.mark} />
              </span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={16}
                aria-hidden
                className="tile-arrow absolute top-3 right-3 text-muted"
              />
            </a>
            <h3 className="font-medium text-fg">
              <TextLink href={project.url}>{project.name}</TextLink>
            </h3>
            <p className="mt-0.5 text-sm text-pretty text-muted">{project.summary}</p>
            <p className="flex gap-3 text-sm text-muted">
              {project.links.map((link) => (
                <TextLink key={link.label} href={link.href}>
                  {link.label}
                </TextLink>
              ))}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
