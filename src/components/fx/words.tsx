import { Fragment } from 'react'
import type { CSSProperties } from 'react'

// Small tilts so the bars look hand-placed. Picked by word position, so server and browser agree.
const BAR_ANGLES = [-1.5, 1, -0.5, 1.5, -1]

// Hover: a black bar slides over each word, one after another.
export function Redact({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <span className="fx fx-redact" data-sound-hover="scratch" data-sound-repeat={words.length}>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span
            className="fx-word"
            style={{ '--i': index, '--r': `${BAR_ANGLES[index % BAR_ANGLES.length]}deg` } as CSSProperties}
          >
            {word}
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </span>
  )
}

// Hover: every letter fidgets, out of step with its neighbours.
export function Restless({ text }: { text: string }) {
  const words = text.split(' ')
  let letterIndex = 0
  const letters = words.map((word) => Array.from(word).map((letter) => ({ letter, index: letterIndex++ })))

  return (
    <span className="fx fx-restless" data-sound-hover="wobble">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {letters.map((word, wordIndex) => (
          <Fragment key={wordIndex}>
            <span className="fx-letters">
              {word.map(({ letter, index }) => (
                <span key={index} className="fx-letter" style={{ '--i': index } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
            {wordIndex < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </span>
  )
}

// Hover: a heartbeat line draws itself under the word, and the word beats.
export function Pulse({ text }: { text: string }) {
  return (
    <span className="fx fx-draw fx-pulse" data-sound-hover="thump">
      {text}
      <svg className="fx-ecg" viewBox="0 0 260 20" preserveAspectRatio="none" aria-hidden>
        <path
          pathLength={1}
          d="M2 12 H92 L100 12 L106 3 L114 19 L121 7 L126 12 H168 L174 8 L180 12 H258"
        />
      </svg>
    </span>
  )
}
