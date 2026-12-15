'use client'

import { useEffect } from 'react'
import type { SoundName } from '@/lib/sounds'
import { play, unlockSound } from '@/lib/sounds'

// Plays the sounds named in the markup, so any element can make a sound without being a client component:
//   data-sound-hover="tick"    when the pointer enters it
//   data-sound-click="open"    when it is clicked
//   data-sound-repeat="4"      play the hover sound this many times, a beat apart
export function SoundEffects() {
  useEffect(() => {
    let hovered: Element | null = null
    const timers = new Set<ReturnType<typeof setTimeout>>()

    function onPointerOver(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return
      const element = event.target.closest('[data-sound-hover]')
      if (element === hovered) return
      hovered = element
      if (!(element instanceof HTMLElement)) return

      const name = element.dataset.soundHover as SoundName
      const repeat = Number(element.dataset.soundRepeat ?? 1)
      play(name)
      for (let i = 1; i < repeat; i++) {
        const timer = setTimeout(() => {
          timers.delete(timer)
          play(name, { pitch: 1 + i * 0.06 })
        }, i * 60)
        timers.add(timer)
      }
    }

    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const element = event.target.closest('[data-sound-click]')
      if (element instanceof HTMLElement) play(element.dataset.soundClick as SoundName)
    }

    // Capture phase, so the audio is created and resumed before any click handler asks for a sound.
    document.addEventListener('pointerdown', unlockSound, true)
    document.addEventListener('click', unlockSound, true)
    document.addEventListener('touchstart', unlockSound, true)
    document.addEventListener('keydown', unlockSound, true)
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('pointerdown', unlockSound, true)
      document.removeEventListener('click', unlockSound, true)
      document.removeEventListener('touchstart', unlockSound, true)
      document.removeEventListener('keydown', unlockSound, true)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('click', onClick)
      timers.forEach(clearTimeout)
    }
  }, [])

  return null
}
