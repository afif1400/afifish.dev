import Link from 'next/link'
import { site } from '@/content/site'
import { SoundToggle } from '@/components/sound-toggle'
import { ThemeToggle } from '@/components/theme-toggle'

export function SiteHeader() {
  return (
    <header className="mb-6 flex items-start justify-between gap-4">
      <div>
        <Link href="/" className="font-medium text-fg">
          {site.name}
        </Link>
        <p className="text-muted">{site.role}</p>
      </div>
      <div className="flex items-center gap-1">
        <SoundToggle />
        <ThemeToggle />
      </div>
    </header>
  )
}
