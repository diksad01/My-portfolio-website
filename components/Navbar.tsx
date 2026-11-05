'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MobileNav } from './MobileNav'

export function Navbar() {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Overview' },
    { href: '/work', label: 'Selected Work' },
    { href: '/firewall', label: 'AI Security Lab' },
    { href: '/about', label: 'About & Credentials' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Brand Mark */}
        <Link href="/" className="brand-mark group" aria-label="Saddiq Musa Adam Home">
          <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-cyan-500/30 bg-black/60 shadow-[0_0_12px_rgba(0,242,254,0.25)] group-hover:border-cyan-400 group-hover:shadow-[0_0_18px_rgba(0,242,254,0.45)] transition-all shrink-0">
            <img
              src="/logo-sma.jpg"
              alt="Saddiq Musa Adam Emblem"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <span className="tracking-tight text-white font-semibold flex items-center">
            SADDIQ
            <span className="text-cyan-400 font-mono text-[11px] ml-1.5 px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/20">
              SMA
            </span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex nav-links items-center gap-1" aria-label="Primary Navigation">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'text-cyan-300 bg-cyan-950/50 border border-cyan-500/30 shadow-[0_0_12px_-2px_rgba(0,242,254,0.2)]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right CTA & Mobile Drawer */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 text-xs font-mono rounded-full border border-cyan-500/30 bg-cyan-950/30 px-3.5 py-1.5 text-cyan-300 hover:bg-cyan-900/40 hover:border-cyan-400 transition-all shadow-[0_0_15px_-3px_rgba(0,242,254,0.2)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Let&apos;s Connect
          </Link>

          {/* Mobile Drawer */}
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
