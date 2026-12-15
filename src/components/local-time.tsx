'use client'

import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

// The time where I am. Filled in after load, so the server never bakes a stale time into the page.
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()))
    tick()
    const interval = setInterval(tick, 10_000)
    return () => clearInterval(interval)
  }, [])

  const [hours, minutes] = (time ?? '--:--').split(':')

  return (
    <span className="tabular-nums">
      {hours}
      <span className="time-colon">:</span>
      {minutes} IST
    </span>
  )
}
