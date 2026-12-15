'use client'

import { useSyncExternalStore } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { VolumeHighIcon, VolumeOffIcon } from '@hugeicons/core-free-icons'
import { isSoundOn, onSoundChange, play, setSoundOn, unlockSound } from '@/lib/sounds'

const ICON_TRANSITION =
  'transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none'

export function SoundToggle() {
  // The server can't know the saved choice, so it renders "on" and the browser corrects it.
  const on = useSyncExternalStore(onSoundChange, isSoundOn, () => true)

  function toggle() {
    unlockSound()
    setSoundOn(!on)
    // Plays only when sound was just turned on; play() is silent while it is off.
    play('toggle')
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label="Sound effects"
      className="relative grid size-8 place-items-center rounded-xl [corner-shape:squircle] text-muted transition-colors duration-150 after:absolute after:-inset-1.5 after:content-[''] hover:bg-zinc-100 hover:text-fg dark:hover:bg-zinc-800"
    >
      <HugeiconsIcon
        icon={VolumeHighIcon}
        size={16}
        aria-hidden
        className={`[grid-area:1/1] ${ICON_TRANSITION} ${on ? '' : 'scale-50 opacity-0'}`}
      />
      <HugeiconsIcon
        icon={VolumeOffIcon}
        size={16}
        aria-hidden
        className={`[grid-area:1/1] ${ICON_TRANSITION} ${on ? 'scale-50 opacity-0' : ''}`}
      />
    </button>
  )
}
