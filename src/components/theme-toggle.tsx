'use client'

import type { MouseEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { play } from '@/lib/sounds'
import { THEME_COLOR_DARK, THEME_COLOR_LIGHT, THEME_STORAGE_KEY } from '@/lib/theme-script'

const ICON_TRANSITION =
  'transition-[opacity,scale,rotate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none'

let activeTransitions = 0

export function ThemeToggle() {
  function applyTheme() {
    const isDark = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
      meta.content = isDark ? THEME_COLOR_DARK : THEME_COLOR_LIGHT
    })
  }

  // The new theme expands as a smooth circle from the toggle button.
  // Where View Transitions aren't supported, colours ease over instead.
  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    play('toggle')
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme()
    } else if (document.startViewTransition) {
      const rect = event.currentTarget.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      activeTransitions += 1
      root.classList.add('theme-switching')
      const transition = document.startViewTransition(applyTheme)

      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 560,
              easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
              fill: 'both',
              pseudoElement: '::view-transition-new(root)',
            },
          )
        })
        .catch(() => {})

      transition.finished.finally(() => {
        activeTransitions = Math.max(0, activeTransitions - 1)
        if (activeTransitions === 0) {
          root.classList.remove('theme-switching')
        }
      })
    } else {
      root.classList.add('theme-fade')
      applyTheme()
      setTimeout(() => root.classList.remove('theme-fade'), 500)
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="relative grid size-8 place-items-center rounded-xl [corner-shape:squircle] text-muted transition-colors duration-150 after:absolute after:-inset-1.5 after:content-[''] hover:bg-zinc-100 hover:text-fg dark:hover:bg-zinc-800"
    >
      <HugeiconsIcon
        icon={Moon02Icon}
        size={16}
        aria-hidden
        className={`[grid-area:1/1] ${ICON_TRANSITION} dark:scale-50 dark:rotate-45 dark:opacity-0`}
      />
      <HugeiconsIcon
        icon={Sun03Icon}
        size={16}
        aria-hidden
        className={`[grid-area:1/1] ${ICON_TRANSITION} -rotate-45 scale-50 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100`}
      />
    </button>
  )
}
