'use client'

import { useEffect, useState } from 'react'
import { Clock, MapPin, Sparkles } from 'lucide-react'

export function AbujaStatus() {
  const [time, setTime] = useState<string>('')
  const [copied, setCopied] = useState(false)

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
        setTime(
          lagosTime.toTimeString().split(' ')[0]
        )
      }
    }

    updateAbujaTime()
    const interval = setInterval(updateAbujaTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-wrap items-center gap-3 text-xs tracking-wide">
      <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-950/20 px-3 py-1.5 backdrop-blur-md shadow-[0_0_15px_-3px_rgba(0,242,254,0.15)]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
        </span>
        <span className="text-zinc-300 font-medium flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-cyan-400" />
          Abuja, Nigeria
        </span>
        <span className="text-zinc-500">·</span>
        <span className="font-mono text-cyan-300 flex items-center gap-1">
          <Clock className="w-3 h-3 text-cyan-400/80" />
          {time || '14:49:00'} WAT
        </span>
      </div>

      <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 text-zinc-400 backdrop-blur-md">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>Open for high-impact security &amp; web projects</span>
      </div>
    </div>
  )
}
