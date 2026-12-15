import type { MarkName } from '@/components/project-mark'

type ProjectLink = { label: string; href: string }

export type Project = {
  slug: string
  name: string
  summary: string
  url: string
  links: ProjectLink[]
  mark: MarkName
}

// Facts come from each project's own README.
export const projects: Project[] = [
  {
    slug: 'litevm',
    name: 'LiteVM',
    summary:
      'Disposable Linux microVMs for coding agents on Apple Silicon. Hand an agent one commit and get back a patch the host has already checked.',
    url: 'https://litevm.pages.dev',
    links: [
      { label: 'Site', href: 'https://litevm.pages.dev' },
      { label: 'GitHub', href: 'https://github.com/afif1400/litevm' },
    ],
    mark: 'litevm',
  },
  {
    slug: 'fader-ui',
    name: 'Fader UI',
    summary:
      'Animated React UI for people and agents. 66 components, 20 micro-interactions and 28 sounds made with no audio files.',
    url: 'https://faderui.pages.dev',
    links: [
      { label: 'Docs', href: 'https://faderui.pages.dev' },
      { label: 'GitHub', href: 'https://github.com/afif1400/faderui' },
    ],
    mark: 'fader-ui',
  },
]

export type SmallProject = {
  name: string
  language: string
  summary: string
  url: string
}

// Not shown on the page for now. Render this list in project-grid.tsx to bring it back.
export const smallProjects: SmallProject[] = [
  {
    name: 'arc',
    language: 'Rust',
    summary: 'A small language for architecture diagrams, made for LLMs to write.',
    url: 'https://github.com/afif1400/arc',
  },
  {
    name: 'redmirror',
    language: 'Go',
    summary: 'A minimal Redis server that ordinary Redis clients can talk to.',
    url: 'https://github.com/afif1400/redmirror',
  },
  {
    name: 'hindsight-lens',
    language: 'Python, TypeScript',
    summary:
      'A read-only history of what Hindsight memory believes about each user: every rewrite, its reason, every recall.',
    url: 'https://github.com/afif1400/hindsight-lens',
  },
]

export type Contribution = {
  title: string
  repo: string
  number: number
  url: string
}

// Only pull requests that were merged.
export const contributions: Contribution[] = [
  {
    title: 'Better Stack Telemetry integration for logs',
    repo: 'Tracer-Cloud/opensre',
    number: 692,
    url: 'https://github.com/Tracer-Cloud/opensre/pull/692',
  },
  {
    title: 'Docs page for the Better Stack integration',
    repo: 'Tracer-Cloud/opensre',
    number: 713,
    url: 'https://github.com/Tracer-Cloud/opensre/pull/713',
  },
]
