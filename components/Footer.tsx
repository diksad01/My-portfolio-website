'use client'

import Link from 'next/link'
import { ArrowUpRight, Mail, Phone, Shield, MapPin } from 'lucide-react'

function GithubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  )
}

function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#03050a] py-12 sm:py-16 text-xs text-zinc-400">
      <div className="section-shell">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/5">
          {/* Identity Column */}
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white font-semibold text-base group">
              <div className="w-7 h-7 rounded-lg overflow-hidden border border-cyan-500/30 bg-black/60 shadow-[0_0_10px_rgba(0,242,254,0.2)] shrink-0">
                <img
                  src="/logo-sma.jpg"
                  alt="SMA Emblem"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span>Saddiq Musa Adam</span>
              <span className="text-cyan-400 font-mono text-[10px] px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/20">
                SMA
              </span>
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Director at Aquamy Integrated Solutions. Cybersecurity practitioner and software engineer specializing in resilient web platforms, API security, and AI defense architecture.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-zinc-400 pt-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>Abuja, Federal Capital Territory, Nigeria</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold mb-3">
              Navigation
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-cyan-300 transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-cyan-300 transition-colors">
                  Selected Work &amp; Case Studies
                </Link>
              </li>
              <li>
                <Link href="/firewall" className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <span>AI Security Lab</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">Thesis</span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-300 transition-colors">
                  About &amp; Credentials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-300 transition-colors">
                  Contact &amp; Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Profiles */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold mb-3">
              Direct Contact
            </div>
            <div className="space-y-2">
              <a
                href="mailto:musaadamsaddiq@gmail.com"
                className="flex items-center gap-2 text-zinc-300 hover:text-cyan-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>musaadamsaddiq@gmail.com</span>
              </a>
              <a
                href="https://wa.me/2348068258313"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-300 hover:text-emerald-400 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>+234 806 825 8313 (WhatsApp)</span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://github.com/diksad01"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="h-8 w-8 rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-center text-zinc-400 hover:border-cyan-400/40 hover:text-cyan-300 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/saddiq-musa-adam-a17a6121a"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="h-8 w-8 rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-center text-zinc-400 hover:border-cyan-400/40 hover:text-cyan-300 transition-all"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & domain verification */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-400 text-[11px]">
          <div>
            &copy; {new Date().getFullYear()} Saddiq Musa Adam. All rights reserved.
          </div>
          <div className="flex items-center gap-3 font-mono">
            <span className="text-zinc-400">saddiqmusa.tech</span>
            <span className="text-zinc-600">·</span>
            <span>B.Sc. Cybersecurity &amp; Computer Science</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
