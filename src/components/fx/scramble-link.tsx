'use client'

import { useEffect, useRef, useState } from 'react'
import { play } from '@/lib/sounds'

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789'
const DURATION_MS = 700

// Hover: the text turns to noise and settles back, left to right. Punctuation stays put.
export function ScrambleLink({ text, href }: { text: string; href: string }) {
  const [shown, setShown] = useState(text)
  const frameRef = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  function scramble() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    cancelAnimationFrame(frameRef.current)
    const start = performance.now()
    let frames = 0

    function tick(now: number) {
      const settled = Math.floor(((now - start) / DURATION_MS) * text.length)
      if (settled >= text.length) {
        setShown(text)
        return
      }
      const noise = Array.from(text.slice(settled), (character) =>
        /[a-z0-9]/i.test(character) ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : character,
      ).join('')
      setShown(text.slice(0, settled) + noise)
      // A quiet blip every few frames, climbing in pitch as the text settles.
      if (frames++ % 4 === 0) play('blip', { pitch: 0.8 + (settled / text.length) * 0.6 })
      frameRef.current = requestAnimationFrame(tick)
    }

    frameRef.current = requestAnimationFrame(tick)
  }

  return (
    <a
      href={href}
      aria-label={text}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') scramble()
      }}
      onFocus={scramble}
      className="fx fx-link font-mono text-[0.9em] whitespace-nowrap"
    >
      <span aria-hidden>{shown}</span>
    </a>
  )
}
