// Public GitHub data for the profile card, fetched when the site is built.
// If GitHub can't be reached, the card falls back to the numbers in site.ts.

export type GithubActivity = {
  // One array per week, oldest first, Sunday to Saturday. Each day is a shade from 0 (nothing) to 4.
  weeks: number[][]
  total: number
  activeDays: number
}

export type GithubProfile = {
  repositories: number
  followers: number
}

type Day = { date: string; count: number }

// Shades by quartile of the active days shown, so one huge day doesn't wash out the rest.
function shade(days: Day[]) {
  const active = days.map((day) => day.count).filter((count) => count > 0).sort((a, b) => a - b)
  const quartile = (share: number) => active[Math.min(active.length - 1, Math.floor(active.length * share))]
  const cuts = [quartile(0.25), quartile(0.5), quartile(0.75)]
  return (count: number) => (count === 0 ? 0 : 1 + cuts.filter((cut) => count > cut).length)
}

// The same calendar anyone sees on the public profile page.
export async function getGithubActivity(login: string, weeksShown: number): Promise<GithubActivity | null> {
  try {
    const response = await fetch(`https://github.com/users/${login}/contributions`, {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    })
    if (!response.ok) return null
    const html = await response.text()

    // Each day is a table cell; its count is in a tooltip that points at the cell's id.
    const counts = new Map<string, number>()
    for (const match of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      const count = /^([\d,]+) contributions?/.exec(match[2].trim())
      counts.set(match[1], count ? Number(count[1].replace(/,/g, '')) : 0)
    }

    const days: Day[] = []
    for (const [cell] of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
      const date = /data-date="([^"]+)"/.exec(cell)?.[1]
      const id = /\sid="([^"]+)"/.exec(cell)?.[1]
      if (date && id) days.push({ date, count: counts.get(id) ?? 0 })
    }
    if (days.length === 0) return null
    days.sort((a, b) => a.date.localeCompare(b.date))

    const weeks: Day[][] = []
    for (const day of days) {
      const startsWeek = new Date(`${day.date}T00:00:00Z`).getUTCDay() === 0
      if (startsWeek || weeks.length === 0) weeks.push([])
      weeks[weeks.length - 1].push(day)
    }
    const shown = weeks.slice(-weeksShown)
    const toShade = shade(shown.flat())

    const yearTotal = /([\d,]+)\s+contributions?\s+in the last year/.exec(html)
    return {
      weeks: shown.map((week) => week.map((day) => toShade(day.count))),
      total: yearTotal
        ? Number(yearTotal[1].replace(/,/g, ''))
        : days.reduce((sum, day) => sum + day.count, 0),
      activeDays: days.filter((day) => day.count > 0).length,
    }
  } catch {
    return null
  }
}

export async function getGithubProfile(login: string): Promise<GithubProfile | null> {
  try {
    const response = await fetch(`https://api.github.com/users/${login}`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!response.ok) return null
    const user: { public_repos?: number; followers?: number } = await response.json()
    if (typeof user.public_repos !== 'number' || typeof user.followers !== 'number') return null
    return { repositories: user.public_repos, followers: user.followers }
  } catch {
    return null
  }
}
