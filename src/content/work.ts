export type WorkItem = {
  slug: string
  company: string
  line: string
  start: string
  end: string
  url: string
  highlights: string[]
}

export const workHistory: WorkItem[] = [
  {
    slug: 'tap-health',
    company: 'Tap Health',
    line: 'AI agents for diabetes care',
    start: '2024',
    end: 'Now',
    url: 'https://tap.health',
    highlights: [
      'I built a coaching agent from scratch. People with diabetes chat with it on WhatsApp, Telegram and in the app.',
      'Most of the work is the checks around it: simulated patients, LLM judges, safety checks that run before the model, and a trace for every turn. They decide what is safe to ship.',
    ],
  },
  {
    slug: 'zee5',
    company: 'Zee5',
    line: 'Backends for video streaming',
    start: '2022',
    end: '2024',
    url: 'https://www.zee5.com',
    highlights: [
      'Backend services for video streaming in Go and Java, and a move from AWS to GCP with almost no downtime.',
    ],
  },
]
