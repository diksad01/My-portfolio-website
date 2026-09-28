import type { ReactNode } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Flame,
  Globe,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'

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

function LinkedinIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

import { AbujaStatus } from '@/components/AbujaStatus'
import { SecurityConsole } from '@/components/SecurityConsole'
import { CustomCursor } from '@/components/CustomCursor'
import { MobileNav } from '@/components/MobileNav'

interface Project {
  number: string
  name: string
  tagline: string
  role: string
  description: string
  impact?: string
  stack: string[]
  links: { label: string; href: string; primary?: boolean }[]
}

const projects: Project[] = [
  {
    number: '01',
    name: 'GateMate',
    tagline: 'Physical Estate Security & QR Visitor Management SaaS',
    role: 'Founder & Lead Developer',
    description:
      'Proprietary QR-based visitor authentication platform engineered specifically for Nigerian gated estates. Eliminates access gate bottlenecks with a dedicated mobile guards module, centralized super admin portal, and WhatsApp QR guest pass integrations.',
    impact: 'Live in production, protecting physical estate access and resident security in Abuja.',
    stack: ['Next.js', 'Express', 'Firebase Auth', 'Cloud Firestore', 'QR Security Engine'],
    links: [
      { label: 'Visit Official Site', href: 'https://gatemate.com.ng', primary: true },
    ],
  },
  {
    number: '02',
    name: 'PaidSafe',
    tagline: 'AI-Powered Cross-Border Escrow Platform',
    role: 'Crew Lead · Crew Meridian',
    description:
      'Milestone contract and AI-mediated escrow platform designed to solve trust and payment friction for African freelancers. Led a distributed engineering team across Nigeria, Kenya, and Ethiopia from blank page to production build in six weeks.',
    impact: 'Ranked 5th out of 43 African engineering teams at The Build 2026 hackathon.',
    stack: ['React', 'Vite', 'TypeScript', 'Node.js', 'Express', 'Firebase', 'Flutterwave', 'OpenRouter'],
    links: [
      { label: 'The Build 2026 Finalist', href: 'https://github.com/diksad01', primary: true },
    ],
  },
  {
    number: '03',
    name: 'Asiwaju Tsunami',
    tagline: 'High-Traffic Grassroots Advocacy & Digital Campaign Platform',
    role: 'Lead Architect & Engineer',
    description:
      'Engineered a high-concurrency digital advocacy, civic mobilization, and news dissemination platform built to handle substantial concurrent traffic spikes, structured media pipelines, and robust content distribution.',
    impact: 'High-throughput public web platform serving active grassroots media campaigns.',
    stack: ['Next.js', 'React', 'TailwindCSS', 'Node.js', 'Cloud Hosting', 'SEO Optimization'],
    links: [
      { label: 'Visit Live Platform', href: 'https://asiwajutsunami.com', primary: true },
    ],
  },
  {
    number: '04',
    name: 'Prince Paul Ikonne',
    tagline: 'Official Leadership, Public Policy & Executive Web Portal',
    role: 'Digital Strategist & Web Architect',
    description:
      'Designed and deployed the official executive web portal, media archive, and public communications infrastructure for Prince Paul Ikonne, integrating institutional branding, high-grade security, and fast media delivery.',
    impact: 'Executive digital presence delivering institutional thought leadership and initiatives.',
    stack: ['Modern Web Architecture', 'Responsive UI', 'Media Optimization', 'Cloud Infrastructure'],
    links: [
      { label: 'Visit Official Portal', href: 'https://princepaulikonne.com', primary: true },
    ],
  },
]

const smallerBuilds = [
  { name: 'ForgeIDE', tag: 'Developer Tools' },
  { name: 'VaultKit', tag: 'Encrypted Storage' },
  { name: 'SomniWatch', tag: 'Telemetry & Health' },
  { name: 'After Dark', tag: 'Creative Interface' },
  { name: 'QR Meal Verification', tag: 'Identity / Auth' },
]

export default function Page() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Saddiq Musa Adam',
    alternateName: 'diksad01',
    url: 'https://saddiqmusa.tech',
    jobTitle: 'Cybersecurity Practitioner and Full-Stack Software Engineer',
    worksFor: {
      '@type': 'Organization',
      name: 'Aquamy Integrated Solutions Ltd',
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Miva Open University',
        description: 'B.Sc. (Hons) in Cybersecurity and Computer Science degree',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Abuja',
      addressCountry: 'NG',
    },
    knowsAbout: [
      'Cybersecurity',
      'Computer Science',
      'Penetration Testing (VAPT)',
      'Prompt Injection Defense',
      'API Security',
      'PCI DSS & ISO 27001 Compliance',
      'Full-Stack Web Development',
      'React & Next.js',
      'TypeScript & Node.js',
      'Python & Flask',
      'Firebase & Cloud Architecture',
      'Multi-Agent AI Systems',
    ],
    sameAs: [
      'https://github.com/diksad01',
      'https://www.linkedin.com/in/saddiq-musa-adam-a17a6121a',
      'https://www.instagram.com/diksad01',
      'https://saddiqmusa.tech',
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Desktop Custom Magnetic Cursor */}
      <CustomCursor />

      <main id="top" className="min-h-screen w-full overflow-x-hidden">
        {/* Navigation Bar */}
        <header className="site-header">
          <div className="header-container">
            <a href="#top" className="brand-mark group" aria-label="Saddiq Musa Adam Home">
              <span className="brand-dot group-hover:scale-125 transition-transform" />
              <span className="tracking-tight text-white font-semibold">
                SADDIQ
                <span className="text-cyan-400 font-mono text-[11px] ml-1.5 px-1.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/20">
                  SMA
                </span>
              </span>
            </a>

            {/* Desktop Navigation Links (strictly hidden on mobile, foldables, and tablets) */}
            <nav className="hidden lg:flex nav-links" aria-label="Primary Navigation">
              <a href="#work">Selected Work</a>
              <a href="#mindset">Firewall &amp; Research</a>
              <a href="#credentials">Credentials</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-2 text-xs font-mono rounded-full border border-cyan-500/30 bg-cyan-950/30 px-3 py-1.5 text-cyan-300 hover:bg-cyan-900/40 hover:border-cyan-400 transition-all shadow-[0_0_15px_-3px_rgba(0,242,254,0.2)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Let&apos;s Connect
              </a>

              {/* Mobile Drawer Menu for Phones, Foldables & Tablets */}
              <MobileNav />
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="section-shell hero-wrapper">
          {/* Top Status Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 pb-5 sm:pb-8 border-b border-white/5">
            <AbujaStatus />
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-zinc-400">
              <span className="text-cyan-400/80">saddiqmusa.tech</span>
              <span className="text-zinc-600 hidden xs:inline">•</span>
              <span className="hidden xs:inline">Director at Aquamy</span>
            </div>
          </div>

          {/* Main Hero Content Grid */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-center pt-6 sm:pt-12 pb-12 sm:pb-16">
            {/* Copy Column */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full border border-cyan-400/30 bg-cyan-950/40 text-cyan-300 text-[10px] sm:text-xs font-mono tracking-wider uppercase">
                <Shield className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 shrink-0" />
                <span>Cybersecurity Practitioner</span>
                <span className="text-cyan-600">•</span>
                <span>Computer Scientist</span>
              </div>

              <h1 className="text-[1.65rem] xs:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.12] break-words">
                Engineering software{' '}
                <span className="font-serif italic font-normal text-cyan-gradient">resilient enough</span>{' '}
                for the real world.
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-zinc-300 leading-relaxed font-normal">
                I am a computer scientist and cybersecurity practitioner who builds software people can trust — from enterprise web platforms and physical estate gate security to AI middleware engineered to intercept adversarial prompt-injection attacks. Based in Abuja, directing Aquamy.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a href="#work" className="btn-primary">
                  <span>Explore Selected Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a href="#mindset" className="btn-secondary">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>Test Thesis Prompt Firewall</span>
                </a>
              </div>

              {/* Social / Direct Channels */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-5 pt-3 text-zinc-400 text-xs font-mono">
                <a
                  href="https://github.com/diksad01"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>github/diksad01</span>
                </a>
                <span className="text-zinc-700 hidden sm:inline">/</span>
                <a
                  href="https://www.linkedin.com/in/saddiq-musa-adam-a17a6121a"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <span className="text-zinc-700 hidden sm:inline">/</span>
                <a
                  href="https://wa.me/2348068258313"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Portrait Column */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <div className="w-full max-w-[280px] xs:max-w-xs sm:max-w-sm lg:max-w-md hero-portrait-container">
                <div className="hero-portrait-glow" />
                <div className="portrait-card">
                  <img
                    src="/profile-saddiq.jpg"
                    alt="Saddiq Musa Adam - Cybersecurity Practitioner and Computer Scientist in Abuja"
                    className="w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/85 to-transparent p-4 sm:p-5 pt-10 sm:pt-12">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-300 gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold text-white text-sm truncate">Saddiq Musa Adam</div>
                        <div className="text-cyan-400 text-[10px] sm:text-[11px] truncate">
                          Director · Aquamy Integrated Solutions
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-[10px]">
                          Abuja, NG
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Proof Grid Highlights */}
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-8 sm:pt-10 border-t border-white/5">
            <div className="glass-card p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-serif text-white font-medium">02</div>
              <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1 mb-0">Dual Academic Stacks</p>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                Degrees in Computer Science &amp; Cybersecurity (B.Sc. Hons) at Miva Open University.
              </p>
            </div>

            <div className="glass-card p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-serif text-cyan-300 font-medium">91.7%</div>
              <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1 mb-0">Firewall Detection</p>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                Thesis defense: Calibrated prompt firewall with 0.0% false positives.
              </p>
            </div>

            <div className="glass-card p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-serif text-white font-medium">
                05<span className="text-cyan-400 text-base sm:text-lg font-mono"> / 43</span>
              </div>
              <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1 mb-0">The Build 2026</p>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                Led Crew Meridian to 5th place across 43 African engineering teams.
              </p>
            </div>

            <div className="glass-card p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-serif text-cyan-300 font-medium">
                04<span className="text-cyan-400 text-base sm:text-lg font-mono">+</span>
              </div>
              <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1 mb-0">Certifications</p>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                Cisco, APIsec University &amp; Qualys PCI accredited credentials.
              </p>
            </div>
          </div>
        </section>

        {/* Section 02: Flagship Work */}
        <section id="work" className="section-shell py-16 sm:py-24 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-12 sm:mb-16">
            <div>
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2 sm:mb-3">
                <span>02 // SELECTED WORK &amp; CLIENT BUILDS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Built to hold up under pressure.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
              Real software operating against real-world friction: physical estate access, escrow payments, high-traffic advocacy platforms, and executive portals.
            </p>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {projects.map((project) => (
              <article
                key={project.name}
                className="glass-card p-5 sm:p-8 lg:p-10 border border-white/5 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  <div className="lg:col-span-4">
                    <div className="font-mono text-cyan-400 text-xs sm:text-sm font-semibold tracking-wider mb-1.5 sm:mb-2">
                      {project.number} // PLATFORM
                    </div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight break-words">
                      {project.name}
                    </h3>
                    <div className="text-xs text-zinc-400 font-mono mt-1 mb-2.5 sm:mb-3">{project.role}</div>
                    <div className="text-xs text-cyan-300/90 font-medium bg-cyan-950/40 border border-cyan-500/20 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg inline-block break-words max-w-full">
                      {project.tagline}
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-4 sm:space-y-5">
                    <p className="text-zinc-300 text-xs sm:text-sm lg:text-base leading-relaxed">
                      {project.description}
                    </p>

                    {project.impact && (
                      <div className="flex items-start gap-2.5 text-xs sm:text-sm text-cyan-200/90 bg-cyan-950/20 border-l-2 border-cyan-400 p-2.5 sm:p-3 rounded-r-lg">
                        <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span><strong>Outcome:</strong> {project.impact}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] sm:text-[11px] text-zinc-300 bg-white/5 border border-white/10 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.links.length > 0 && (
                      <div className="flex flex-wrap items-center gap-3 pt-2 sm:pt-3">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className={
                              link.primary
                                ? 'btn-primary w-full sm:w-auto text-xs py-2 px-4'
                                : 'btn-secondary w-full sm:w-auto text-xs py-2 px-4'
                            }
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Innovation Lab & Rapid Builds */}
          <div className="mt-8 sm:mt-12 glass-card p-5 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
              <div>
                <span className="font-mono text-cyan-400 text-xs uppercase tracking-wider">The Innovation Lab</span>
                <h4 className="text-lg sm:text-xl font-bold text-white mt-1">Smaller Builds &amp; Explorations</h4>
              </div>
              <p className="text-xs text-zinc-400 max-w-sm">
                Internal utilities, encrypted tools, and experimental prototypes engineered at Aquamy and in personal research.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
              {smallerBuilds.map((build) => (
                <div
                  key={build.name}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5 sm:p-3 hover:border-cyan-400/40 hover:bg-cyan-950/20 transition-all text-center group"
                >
                  <div className="font-semibold text-xs sm:text-sm text-zinc-200 group-hover:text-cyan-300 transition-colors">
                    {build.name}
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500 mt-0.5 sm:mt-1">{build.tag}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03: Philosophy & Thesis Implementation */}
        <section id="mindset" className="section-shell py-16 sm:py-24 border-t border-white/5">
          <div className="mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2 sm:mb-3">
              <span>03 // DEFENSE ARCHITECTURE &amp; RESEARCH</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Prompt Injection Firewall: The Thesis
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-2 sm:mt-3 leading-relaxed">
              Large Language Models cannot reliably distinguish between data and instructions embedded in natural language. Below is the interactive demonstration of my undergraduate thesis at Miva Open University, evaluating prompts against 24 calibrated detection rules.
            </p>
          </div>

          {/* Interactive Security Console */}
          <div className="mb-12 sm:mb-16">
            <SecurityConsole />
          </div>

          {/* Three Pillars */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="glass-card p-5 sm:p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">Defense in Depth</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Security is never a single bolt-on check. By combining an ingress prompt inspection middleware (Layer 1) with an egress response filtering module (Layer 2), applications prevent catastrophic system prompt disclosure.
              </p>
            </div>

            <div className="glass-card p-5 sm:p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">Empirical Calibration</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Theoretical rules must survive empirical sweep testing. Sweeping thresholds across 144 test prompts raised detection from 2.8% to 91.7% while keeping false positives at 0.0% with zero external API latency.
              </p>
            </div>

            <div className="glass-card p-5 sm:p-6 space-y-3 sm:col-span-2 lg:col-span-1">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">Tested in African Reality</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                From intermittent estate gate networks for GateMate to cross-border escrow in PaidSafe, software must be built to function resiliently despite unexpected network drops and infrastructure realities.
              </p>
            </div>
          </div>
        </section>

        {/* Section 04: Credentials & Certifications */}
        <section id="credentials" className="section-shell py-16 sm:py-24 border-t border-white/5">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
                <span>04 // CREDENTIALS &amp; DEGREES</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Trust is verified, not assumed.
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Dual background spanning academic Computer Science and practical B.Sc. (Hons) Cybersecurity, validated with recognized industry accreditations.
              </p>

              <div className="pt-2 sm:pt-4">
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                  In Progress &amp; Target Certifications:
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs font-mono px-2.5 sm:px-3 py-1 rounded-md border border-cyan-500/30 bg-cyan-950/30 text-cyan-300">
                    CompTIA Security+
                  </span>
                  <span className="text-xs font-mono px-2.5 sm:px-3 py-1 rounded-md border border-zinc-800 bg-zinc-900/60 text-zinc-300">
                    Microsoft SC-900
                  </span>
                  <span className="text-xs font-mono px-2.5 sm:px-3 py-1 rounded-md border border-zinc-800 bg-zinc-900/60 text-zinc-300">
                    eJPT (Junior Penetration Tester)
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5 sm:space-y-6">
              {/* Education & Experience Rows */}
              <div className="glass-card p-5 sm:p-8 space-y-5 sm:space-y-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between text-xs font-mono text-cyan-400 mb-1 gap-1">
                    <span>ACADEMIC DEGREES</span>
                    <span>MIVA OPEN UNIVERSITY</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    B.Sc. (Hons) in Cybersecurity &amp; Computer Science Degree
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
                    Undergraduate thesis: <em>Design and Implementation of a Prompt Injection Firewall for Securing Large Language Model Applications</em> (Supervised by Dr. Martha Ozohu Musa, Department of Cybersecurity, School of Computing). Evaluated across 144 prompts, demonstrating 91.7% detection with 0% false positives.
                  </p>
                </div>

                <div className="border-t border-white/5 pt-5 sm:pt-6">
                  <div className="flex flex-wrap items-center justify-between text-xs font-mono text-cyan-400 mb-1 gap-1">
                    <span>PRACTICE &amp; LEADERSHIP</span>
                    <span>2024 — PRESENT</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Director · Aquamy Integrated Solutions Ltd
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
                    Directing technical strategy, secure web application development, cybersecurity advisory, and training programs based in Abuja.
                  </p>
                </div>

                <div className="border-t border-white/5 pt-5 sm:pt-6">
                  <div className="flex flex-wrap items-center justify-between text-xs font-mono text-cyan-400 mb-1 gap-1">
                    <span>ENTERPRISE GRC &amp; VAPT</span>
                    <span>LAGOS / REMOTE</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    SIWES · Digital Encode Limited
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
                    Hands-on Governance, Risk and Compliance (GRC) engagements covering PCI DSS, ISO 27001 standard audits, vulnerability assessment and penetration testing (VAPT), and API security reviews.
                  </p>
                </div>

                <div className="border-t border-white/5 pt-5 sm:pt-6">
                  <div className="flex flex-wrap items-center justify-between text-xs font-mono text-cyan-400 mb-1 gap-1">
                    <span>RECOGNITION</span>
                    <span>JULY 2026</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    The Udara Project · Crew Meridian
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
                    Certificate of participation in Africa&apos;s largest virtual AI class, issued July 13, 2026 by NSK AI. Commended for active collaboration and engineering agentic AI solutions.
                  </p>
                </div>
              </div>

              {/* Accreditations List */}
              <div className="glass-card p-5 sm:p-6 space-y-3">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block mb-2 sm:mb-3">
                  Verified Industry Certifications:
                </span>

                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-cyan-500/20 transition-all gap-2">
                    <div>
                      <div className="font-semibold text-xs sm:text-sm text-white">API Security Fundamentals &apos;25</div>
                      <div className="text-[11px] text-zinc-400">APIsec University · Verified Credential</div>
                    </div>
                    <a
                      href="https://www.credly.com/badges/31309eaa-1815-4c66-87b2-5ceca8019905"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-mono"
                    >
                      <span>Verify on Credly</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 gap-2">
                    <div>
                      <div className="font-semibold text-xs sm:text-sm text-white">Introduction to Cybersecurity</div>
                      <div className="text-[11px] text-zinc-400">Cisco Networking Academy · Jul 4 2026</div>
                    </div>
                    <span className="text-xs font-mono text-zinc-400">Accredited</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 gap-2">
                    <div>
                      <div className="font-semibold text-xs sm:text-sm text-white">Operating Systems Basics</div>
                      <div className="text-[11px] text-zinc-400">Cisco Networking Academy via Miva · Nov 22 2025</div>
                    </div>
                    <span className="text-xs font-mono text-zinc-400">Accredited</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 gap-2">
                    <div>
                      <div className="font-semibold text-xs sm:text-sm text-white">PCI Compliance (Foundation)</div>
                      <div className="text-[11px] text-zinc-400">Qualys · Jun 26 2025</div>
                    </div>
                    <span className="text-xs font-mono text-zinc-400">Accredited</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05: Capabilities */}
        <section id="capabilities" className="section-shell py-16 sm:py-24 border-t border-white/5">
          <div className="mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-2 sm:mb-3">
              <span>05 // CAPABILITIES &amp; WEAPONS OF CHOICE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              One brain. Three edges.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="glass-card p-5 sm:p-8 space-y-4">
              <div className="h-11 sm:h-12 w-11 sm:w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <Shield className="w-5 sm:w-6 h-5 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">Defensive Cybersecurity</h3>
              <ul className="text-xs sm:text-sm text-zinc-300 space-y-2 font-mono">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  Penetration Testing &amp; VAPT
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  API Security &amp; Auth Auditing
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  Prompt-Injection Defense
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  PCI DSS &amp; ISO 27001 Controls
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  Kali Linux &amp; Network Hardening
                </li>
              </ul>
            </div>

            <div className="glass-card p-5 sm:p-8 space-y-4">
              <div className="h-11 sm:h-12 w-11 sm:w-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Code2 className="w-5 sm:w-6 h-5 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">Full-Stack Systems</h3>
              <ul className="text-xs sm:text-sm text-zinc-300 space-y-2 font-mono">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  React · Next.js · TypeScript
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Node.js · Express · REST APIs
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Python · Flask · Backend Services
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Firebase · Firestore · Cloud Rules
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Vite · TailwindCSS · Electron
                </li>
              </ul>
            </div>

            <div className="glass-card p-5 sm:p-8 space-y-4 sm:col-span-2 lg:col-span-1">
              <div className="h-11 sm:h-12 w-11 sm:w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <Sparkles className="w-5 sm:w-6 h-5 sm:h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">AI-Augmented Velocity</h3>
              <ul className="text-xs sm:text-sm text-zinc-300 space-y-2 font-mono">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  Directing AI Multi-Agent Systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  Antigravity IDE &amp; Copilot
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  OpenRouter Dynamic LLM Routing
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  Ollama Local Inference Workflows
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  Adversarial Red-Teaming of Prompts
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 06: Contact / Aquamy */}
        <section id="contact" className="section-shell py-16 sm:py-24 border-t border-white/5">
          <div className="glass-card p-5 sm:p-10 lg:p-14 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
                  <span>GET IN TOUCH // AQUAMY</span>
                </div>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                  Have a hard security or software challenge?
                </h2>
                <p className="text-zinc-300 text-xs sm:text-sm lg:text-base leading-relaxed max-w-xl">
                  Whether you need to engineer a resilient web system, protect your application against vulnerabilities, or partner with Aquamy Integrated Solutions Ltd in Abuja, my inbox is open.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a href="mailto:musaadamsaddiq@gmail.com" className="btn-primary w-full sm:w-auto">
                    <Mail className="w-4 h-4" />
                    <span>Send Email Directly</span>
                  </a>
                  <a
                    href="https://wa.me/2348068258313"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary w-full sm:w-auto"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3 font-mono text-xs text-zinc-300">
                <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 sm:p-4 space-y-2.5 sm:space-y-3">
                  <div className="text-zinc-500 text-[10px] uppercase tracking-wider">Direct Coordinates:</div>

                  <a
                    href="mailto:musaadamsaddiq@gmail.com"
                    className="flex items-center gap-2.5 sm:gap-3 p-2 rounded-lg hover:bg-white/5 hover:text-cyan-300 transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>musaadamsaddiq@gmail.com</span>
                  </a>

                  <a
                    href="https://github.com/diksad01"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 sm:gap-3 p-2 rounded-lg hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>github.com/diksad01</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/saddiq-musa-adam-a17a6121a"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 sm:gap-3 p-2 rounded-lg hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="truncate">LinkedIn / Saddiq Musa Adam</span>
                  </a>

                  <a
                    href="https://wa.me/2348068258313"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 sm:gap-3 p-2 rounded-lg hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>WhatsApp: +234 806 825 8313</span>
                  </a>

                  <a
                    href="https://www.instagram.com/diksad01"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 sm:gap-3 p-2 rounded-lg hover:bg-white/5 hover:text-cyan-300 transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Instagram / @diksad01</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs font-mono text-zinc-500 text-center sm:text-left">
            <div>
              © {new Date().getFullYear()} Saddiq Musa Adam (diksad01) · saddiqmusa.tech. All rights reserved.
            </div>
            <div className="flex items-center gap-2">
              <span>Engineered in Abuja, Nigeria</span>
              <span>·</span>
              <span className="text-zinc-400">Aquamy Integrated Solutions Ltd</span>
            </div>
            <a href="#top" className="hover:text-cyan-400 transition-colors">
              Back to Top ↑
            </a>
          </footer>
        </section>
      </main>
    </>
  )
}

export const dynamic = 'force-static'
