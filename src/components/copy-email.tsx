'use client'

import { useEffect, useState } from 'react'
import { play } from '@/lib/sounds'

// Copies the address on click. If the clipboard is blocked, it falls back to opening the mail app.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(timeout)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      play('copy')
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="swap-label cursor-pointer underline decoration-zinc-400 decoration-dotted underline-offset-4 transition-colors duration-150 hover:decoration-zinc-900 dark:decoration-zinc-600 dark:hover:decoration-zinc-100"
      data-swapped={copied || undefined}
    >
      <span className="swap-from">{email}</span>
      <span className="swap-to" aria-hidden={!copied}>
        Copied
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied' : ''}
      </span>
    </button>
  )
}
