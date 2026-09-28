'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowUpRight, Shield, Award, Cpu, Mail, Phone, Home } from 'lucide-react'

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

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const navItems = [
    { label: 'Overview', href: '/', icon: Home },
    { label: 'Selected Work', href: '/work', icon: Cpu },
    { label: 'AI Security Lab', href: '/firewall', icon: Shield },
    { label: 'About & Credentials', href: '/about', icon: Award },
    { label: 'Contact', href: '/contact', icon: Mail },
  ]

  return (
    <div className="lg:hidden">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Navigation Menu"
        aria-expanded={isOpen}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-cyan-400/40 hover:text-cyan-300 transition-all focus:outline-none focus:ring-1 focus:ring-cyan-400"
      >
        {isOpen ? <X className="h-5 w-5 text-cyan-400" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Backdrop & Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-[65px] z-50 flex flex-col justify-between bg-[#05070d]/95 backdrop-blur-2xl p-5 overflow-y-auto border-t border-white/10 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="space-y-6 pt-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-cyan-400/80">
              Site Navigation
            </div>

            <nav className="grid gap-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between rounded-xl border p-3.5 text-sm font-medium transition-all ${
                      isActive
                        ? 'border-cyan-400/60 bg-cyan-950/40 text-cyan-200'
                        : 'border-white/5 bg-white/[0.02] text-zinc-200 hover:border-cyan-400/40 hover:bg-cyan-950/20 hover:text-cyan-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-cyan-400" />
                      <span>{item.label}</span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Quick Actions at bottom */}
          <div className="pt-6 mt-6 border-t border-white/10 space-y-3 font-mono text-xs">
            <a
              href="mailto:musaadamsaddiq@gmail.com"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 p-3 font-semibold text-black shadow-lg shadow-cyan-500/20"
            >
              <Mail className="h-4 w-4" />
              <span>musaadamsaddiq@gmail.com</span>
            </a>

            <div className="grid grid-cols-2 gap-2 text-center">
              <a
                href="https://wa.me/2348068258313"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href="https://github.com/diksad01"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-zinc-300 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
              >
                <GithubIcon className="h-3.5 w-3.5 text-cyan-400" />
                <span>GitHub</span>
              </a>
            </div>

            <div className="text-center text-[10px] text-zinc-500 pt-2">
              Saddiq Musa Adam · Director, Aquamy Integrated Solutions
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
