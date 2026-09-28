'use client'

import { useEffect, useState } from 'react'
import { Clock, MapPin, Sparkles } from 'lucide-react'

export function AbujaStatus() {
  const [time, setTime] = useState<string>('')

  useEffect(() => {
    function updateAbujaTime() {
      try {
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
        setTime(formatter.format(new Date()))
      } catch {
        // Fallback to UTC+1
        const now = new Date()
        const utc = now.getTime() + now.getTimezoneOffset() * 60000
        const lagosTime = new Date(utc + 3600000)
        setTime(lagosTime.toTimeString().split(' ')[0])
      }
    }

    updateAbujaTime()
    const interval = setInterval(updateAbujaTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs tracking-wide max-w-full">
      <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 sm:gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/30 px-3 py-1 sm:py-1.5 backdrop-blur-md shadow-[0_0_15px_-3px_rgba(0,242,254,0.1)]">
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] shrink-0" />
        <span className="text-zinc-300 font-medium flex items-center gap-1 shrink-0">
          <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
          Abuja, Nigeria
        </span>
        <span className="text-zinc-600 hidden xs:inline">·</span>
        <span className="font-mono text-cyan-300 flex items-center gap-1 shrink-0">
          <Clock className="w-3 h-3 text-cyan-400/80 shrink-0" />
          {time || '18:45:00'} WAT
        </span>
      </div>

      <div className="hidden lg:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-zinc-400 backdrop-blur-md text-xs">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>Available for select engineering &amp; security advisory</span>
      </div>
    </div>
  )
}
