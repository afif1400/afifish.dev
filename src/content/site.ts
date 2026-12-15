export const site = {
  name: 'Afif Ahmed',
  role: 'Senior Software Engineer',
  url: 'https://afifish.dev',
  description:
    'Afif Ahmed builds AI agents for healthcare. This is where his side projects live: LiteVM and Fader UI.',
  email: 'afifahmed456123@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/afif1400' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/afif-ahmed' },
    { label: 'X', href: 'https://x.com/afif1400' },
  ],
} as const

// A piece of hero text. Plain strings are plain text; the rest react to hover.
//   redact    black bars slide over the words
//   restless  the letters can't sit still
//   github    scribbled underline, and a profile card opens
//   linkedin  a hand-drawn circle
//   x         the old name gets crossed out, and the new logo jumps out
//   email     the address scrambles and settles
export type HeroPiece =
  | string
  | { text: string; fx: 'redact' | 'restless' }
  | { text: string; fx: 'github' | 'linkedin' | 'x' | 'email'; href: string }

/* ==========================================================================
   THE HERO. Edit the opening lines here and nowhere else.
   ========================================================================== */
export const hero = {
  // The last word gets a heartbeat line on hover.
  headline: { lead: 'I build AI agents for', pulse: 'healthcare.' },
  body: [
    [
      'They talk to real patients every day, so I spend my days on the systems, memory, and guardrails that keep them from ',
      { text: "saying something they shouldn't", fx: 'redact' },
      '.',
    ],
    [
      'The rest of the time I build ',
      { text: "whatever I can't stop thinking about", fx: 'restless' },
      '.',
    ],
    [
      'Find me on ',
      { text: 'GitHub', fx: 'github', href: 'https://github.com/afif1400' },
      ', say hi on ',
      { text: 'LinkedIn', fx: 'linkedin', href: 'https://linkedin.com/in/afif-ahmed' },
      ' or ',
      { text: 'Twitter', fx: 'x', href: 'https://x.com/afif1400' },
      ', or email me at ',
      { text: 'afifahmed456123@gmail.com', fx: 'email', href: 'mailto:afifahmed456123@gmail.com' },
      '.',
    ],
  ] satisfies HeroPiece[][],
}

// The headline as one line, for the page title, share image and screen readers.
export const heroLine = `${hero.headline.lead} ${hero.headline.pulse}`

// The card that opens over the GitHub link. The activity grid and the counts are read from
// GitHub when the site is built (see src/lib/github.ts). `fallback` is used if GitHub can't be reached;
// its numbers were read from the GitHub API on 2026-12-15.
export const githubCard = {
  login: 'afif1400',
  name: 'Afif Ahmed',
  handle: '@afif1400',
  avatar: '/avatar.jpg',
  bio: 'AI agents for healthcare by day. Too many side projects by night.',
  weeksShown: 26,
  fallback: { repositories: 111, followers: 24 },
} as const
