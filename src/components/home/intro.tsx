import { hero } from '@/content/site'
import type { HeroPiece } from '@/content/site'
import { staggerStyle } from '@/components/section'
import { Pulse, Redact, Restless } from '@/components/fx/words'
import { ScrambleLink } from '@/components/fx/scramble-link'
import { GithubLink, LinkedinLink, XLink } from '@/components/fx/social-links'

function Piece({ piece }: { piece: HeroPiece }) {
  if (typeof piece === 'string') return piece
  switch (piece.fx) {
    case 'redact':
      return <Redact text={piece.text} />
    case 'restless':
      return <Restless text={piece.text} />
    case 'github':
      return <GithubLink text={piece.text} href={piece.href} />
    case 'linkedin':
      return <LinkedinLink text={piece.text} href={piece.href} />
    case 'x':
      return <XLink text={piece.text} href={piece.href} />
    case 'email':
      return <ScrambleLink text={piece.text} href={piece.href} />
  }
}

export function Intro() {
  const leadWords = hero.headline.lead.split(' ')

  return (
    <section>
      <div>
        <p className="text-3xl leading-[1.15] font-medium tracking-tight text-fg">
          {leadWords.map((word, index) => (
            <span key={index} className="word-in inline-block whitespace-pre" style={staggerStyle(index)}>
              {`${word} `}
            </span>
          ))}
          <span className="word-in inline-block" style={staggerStyle(leadWords.length)}>
            <Pulse text={hero.headline.pulse} />
          </span>
        </p>
        {/* Blocks, not <p>: the GitHub card renders next to its link, and a card can't sit inside a <p>. */}
        <div className="mt-5 space-y-3 text-muted">
          {hero.body.map((paragraph, index) => (
            <div key={index} role="paragraph" className="fade-up text-pretty" style={staggerStyle(4 + index)}>
              {paragraph.map((piece, pieceIndex) => (
                <Piece key={pieceIndex} piece={piece} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
