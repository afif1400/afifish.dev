import type { CSSProperties } from 'react'

export type MarkName = 'litevm' | 'fader-ui'

const part = (index: number) => ({ '--i': index }) as CSSProperties

// Each project's own logo, redrawn in one colour so it follows the theme.
// The parts move on hover: see "Project tiles" in globals.css.
export function ProjectMark({ name }: { name: MarkName }) {
  if (name === 'litevm') {
    return (
      <svg viewBox="0 0 32 32" className="mark mark-litevm size-9" fill="currentColor" aria-hidden>
        <rect x="2" y="2" width="8" height="8" rx="1.5" style={part(0)} />
        <rect x="12" y="2" width="8" height="8" rx="1.5" opacity=".45" style={part(1)} />
        <rect x="2" y="12" width="8" height="8" rx="1.5" style={part(1)} />
        <rect x="12" y="12" width="8" height="8" rx="1.5" style={part(2)} />
        <rect x="23.5" y="13.5" width="5" height="5" rx="1" opacity=".25" style={part(3)} />
        <rect x="2" y="22" width="8" height="8" rx="1.5" style={part(2)} />
        <rect x="12" y="22" width="8" height="8" rx="1.5" style={part(3)} />
        <rect x="22" y="22" width="8" height="8" rx="1.5" style={part(4)} />
        <g transform="rotate(12 27 5)">
          <rect className="mark-loose" x="23" y="1" width="8" height="8" rx="1.5" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 512 512" className="mark mark-fader size-10" fill="currentColor" aria-hidden>
      <rect x="62" y="180" width="153" height="257" rx="76.5" opacity=".35" />
      <rect x="180" y="128" width="153" height="260" rx="76.5" opacity=".6" />
      <rect x="297" y="75" width="153" height="272" rx="76.5" />
    </svg>
  )
}
