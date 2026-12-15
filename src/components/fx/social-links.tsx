import type { CSSProperties } from 'react'
import Image from 'next/image'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@ui-sdk/react/hover-card'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon, GithubIcon, Linkedin01Icon, NewTwitterIcon } from '@hugeicons/core-free-icons'
import { githubCard } from '@/content/site'
import { staggerStyle } from '@/components/section'
import { getGithubActivity, getGithubProfile } from '@/lib/github'

type LinkProps = { text: string; href: string }

// Hover: the word gets a scribbled underline, the logo jumps out, and a profile card opens.
// The card is UI SDK's Hover Card, so it also opens on keyboard focus and closes with Escape.
export async function GithubLink({ text, href }: LinkProps) {
  const [activity, profile] = await Promise.all([
    getGithubActivity(githubCard.login, githubCard.weeksShown),
    getGithubProfile(githubCard.login),
  ])
  const stats = [
    { value: profile?.repositories ?? githubCard.fallback.repositories, label: 'Repositories' },
    { value: profile?.followers ?? githubCard.fallback.followers, label: 'Followers' },
  ]

  return (
    <HoverCard delay={120} closeDelay={160}>
      <HoverCardTrigger
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="fx fx-draw fx-link"
        data-sound-hover="pop"
      >
        {text}
        <svg className="fx-scribble" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden>
          <path pathLength={1} d="M2 6 C 18 1, 30 11, 48 6 S 80 2, 98 7 C 76 9, 40 13, 8 11" />
        </svg>
        <span className="fx-pop" aria-hidden>
          <HugeiconsIcon icon={GithubIcon} size={18} />
        </span>
      </HoverCardTrigger>
      <HoverCardContent
        side="bottom"
        align="start"
        sideOffset={12}
        className="profile-card w-80 rounded-2xl bg-page p-4 text-sm text-fg shadow-xl ring-1 ring-zinc-200 dark:ring-zinc-800"
      >
        <div className="card-row flex items-center gap-3" style={staggerStyle(0)}>
          <Image
            src={githubCard.avatar}
            alt=""
            width={48}
            height={48}
            className="card-avatar size-12 rounded-full object-cover grayscale"
          />
          <div className="min-w-0 flex-1">
            <div className="font-medium">{githubCard.name}</div>
            <div className="text-muted">{githubCard.handle}</div>
          </div>
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} aria-hidden className="self-start text-muted" />
        </div>
        <div className="card-row mt-3 text-pretty text-muted" style={staggerStyle(1)}>
          {githubCard.bio}
        </div>
        {activity && (
          <div className="card-row mt-4" style={staggerStyle(2)}>
            <div
              className="heat"
              role="img"
              aria-label={`Activity over the last ${activity.weeks.length} weeks`}
            >
              {activity.weeks.map((week, column) =>
                week.map((level, row) => (
                  <span
                    key={`${column}-${row}`}
                    className="heat-cell"
                    data-level={level}
                    style={{ '--c': column, '--r': row } as CSSProperties}
                  />
                )),
              )}
            </div>
            <div className="mt-2 text-xs text-muted">
              <span className="font-medium text-fg tabular-nums">{activity.total.toLocaleString('en-US')}</span>{' '}
              contributions in the last year, on{' '}
              <span className="font-medium text-fg tabular-nums">{activity.activeDays}</span> days
            </div>
          </div>
        )}
        <div className="card-row mt-3 flex gap-4 border-t border-line pt-3" style={staggerStyle(3)}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <span className="font-medium tabular-nums">{stat.value}</span>{' '}
              <span className="text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

// Hover: a hand-drawn circle goes round the word, and the logo jumps out.
export function LinkedinLink({ text, href }: LinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fx fx-draw fx-link"
      data-sound-hover="tick"
    >
      {text}
      <svg className="fx-circle" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden>
        <path
          pathLength={1}
          d="M52 4 C 80 2, 98 9, 96 21 C 94 34, 70 38, 46 37 C 20 36, 3 30, 4 19 C 5 8, 28 2, 62 6"
        />
      </svg>
      <span className="fx-pop" aria-hidden>
        <HugeiconsIcon icon={Linkedin01Icon} size={18} />
      </span>
    </a>
  )
}

// Hover: the old name gets crossed out by hand, and the new logo jumps out.
export function XLink({ text, href }: LinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fx fx-draw fx-link"
      data-sound-hover="scratch"
    >
      {text}
      <svg className="fx-strike" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden>
        <path pathLength={1} d="M3 20 L22 9 L30 22 L48 8 L57 23 L74 9 L82 21 L97 10" />
      </svg>
      <span className="fx-pop" aria-hidden>
        <HugeiconsIcon icon={NewTwitterIcon} size={18} />
      </span>
    </a>
  )
}
