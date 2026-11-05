import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Shield,
  ArrowUpRight,
  Code,
  Layers,
  Sparkles,
  Award,
  GraduationCap,
  ExternalLink,
  Lock,
  Phone,
  Mail,
  Zap,
  CheckCircle2,
  Cpu,
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/CustomCursor'
import { AbujaStatus } from '@/components/AbujaStatus'

export const metadata: Metadata = {
  title: 'Saddiq Musa Adam | Cybersecurity Practitioner & Full-Stack Engineer',
  description:
    'Official portfolio of Saddiq Musa Adam — Cybersecurity Practitioner, Full-Stack Software Engineer, and Director at Aquamy Integrated Solutions. B.Sc. Cybersecurity & Computer Science degree.',
}

const flagshipPreviews = [
  {
    number: '01',
    name: 'GateMate',
    category: 'Estate Security & Physical Access',
    tagline: 'Automated estate gate security and digital visitor passes for gated residential communities.',
    outcome: 'Protected thousands of physical entry events across Abuja residential estates with zero reported bypasses.',
    stack: ['React', 'Next.js', 'PostgreSQL', 'Encrypted QR Engine'],
    href: '/work',
    externalLink: 'https://gatemate.com.ng',
  },
  {
    number: '02',
    name: 'Senator Barau I. Jibrin',
    category: 'Legislative Portal & Grassroots Mobilization',
    tagline: 'Official digital presence, bilingual impact mapping, and constituent supporter registry for Nigeria\'s Deputy Senate President.',
    outcome: 'Bilingual constituent platform with interactive Kano North project mapping and digital supporter pass generation.',
    stack: ['Bilingual i18n (EN/HA)', 'Constituency Mapping', 'Canvas Pass Engine', 'Cloud Integration'],
    href: '/work',
    externalLink: 'https://senatorbarau.com.ng/',
  },
  {
    number: '03',
    name: 'Enyimba FM 94.3',
    category: 'Live Broadcast & Audio Streaming Network',
    tagline: 'Official digital broadcast network and 3-in-1 live audio streaming engine for Aba\'s premier radio station.',
    outcome: 'Delivering 24/7 uninterrupted live radio streaming with multi-station dial switching across Abia State and diaspora.',
    stack: ['Next.js', 'TypeScript', 'Audio Streaming API', 'Multi-Station Engine'],
    href: '/work',
    externalLink: 'https://enyimbafm.com/',
  },
  {
    number: '04',
    name: 'AbiaVotes',
    category: 'Civic Tech & Real-Time Polling Telemetry',
    tagline: 'Independent civic polling and public opinion telemetry platform for Abia State senatorial and legislative contests.',
    outcome: 'Cryptographically hashed one-person-one-vote architecture tracking candidate standings across 17 LGAs with zero PII retention.',
    stack: ['Next.js', 'TypeScript', 'Cryptographic Hashing', 'Real-Time Telemetry'],
    href: '/work',
    externalLink: 'https://abiavotes.com',
  },
  {
    number: '05',
    name: 'PaidSafe',
    category: 'Fintech & Escrow Security',
    tagline: 'Peer-to-peer milestone escrow payments safeguarding transactions against digital marketplace fraud.',
    outcome: 'Two-phase commit transaction settlement protecting buyers and sellers from fraud.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'HMAC Webhook Vault'],
    href: '/work',
    externalLink: undefined,
  },
  {
    number: '06',
    name: 'Asiwaju Tsunami',
    category: 'High-Concurrency Public Platform',
    tagline: 'Civic mobilization, digital advocacy, and news distribution platform built for high-traffic spikes.',
    outcome: 'High-throughput public web platform serving active grassroots media campaigns.',
    stack: ['Next.js', 'React', 'TailwindCSS', 'SEO Optimization'],
    href: '/work',
    externalLink: 'https://asiwajutsunami.com',
  },
  {
    number: '07',
    name: 'Prince Paul Ikonne',
    category: 'Executive Web Portal',
    tagline: 'Official leadership, public policy, and institutional communications portal for Prince Paul Ikonne.',
    outcome: 'Executive digital presence delivering institutional thought leadership and initiatives.',
    stack: ['Modern Web Architecture', 'Responsive UI', 'Cloud Hosting'],
    href: '/work',
    externalLink: 'https://princepaulikonne.com',
  },
]

const coreDisciplines = [
  {
    icon: Code,
    title: 'Full-Stack Web & Systems Engineering',
    desc: 'Engineering ultra-fast, resilient web platforms using Next.js, React, TypeScript, and Node.js. Optimized for mobile devices, high traffic spikes, and search engine visibility.',
  },
  {
    icon: Shield,
    title: 'Application Security & Penetration Testing',
    desc: 'Auditing web applications and APIs for OWASP Top 10 vulnerabilities, broken authorization, and token leakage. Hardening systems before malicious actors can exploit them.',
  },
  {
    icon: Zap,
    title: 'AI Safety & Prompt Defense Architecture',
    desc: 'Designing real-time inspection middleware that shields Large Language Models from prompt injection, system prompt extraction, and unintended data disclosure.',
  },
]

export default function HomePage() {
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
    sameAs: [
      'https://github.com/diksad01',
      'https://www.linkedin.com/in/saddiq-musa-adam-a17a6121a',
      'https://saddiqmusa.tech',
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <CustomCursor />
      <Navbar />

      <main className="min-h-screen pt-20 sm:pt-28 pb-20 overflow-x-hidden">
        {/* Top Status Row */}
        <div className="section-shell pb-6 sm:pb-8 border-b border-white/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <AbujaStatus />
            <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono text-zinc-400">
              <span className="text-cyan-400/90 font-medium">saddiqmusa.tech</span>
              <span className="text-zinc-600 hidden xs:inline">•</span>
              <span className="text-zinc-400 hidden xs:inline">Director at Aquamy</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="section-shell py-8 sm:py-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 px-3 py-1 rounded-full border border-cyan-400/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono tracking-wider uppercase">
                <Shield className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>Cybersecurity Practitioner</span>
                <span className="text-cyan-600">•</span>
                <span>Computer Scientist</span>
              </div>

              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
                Engineering software{' '}
                <span className="font-serif italic font-normal text-cyan-gradient">resilient enough</span>{' '}
                for the real world.
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
                Director at <strong>Aquamy Integrated Solutions</strong>. I combine deep computer science software engineering with hands-on cybersecurity threat modeling to build physical security systems, financial escrow vaults, and defensible AI middleware.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/work" className="btn-primary text-xs sm:text-sm py-3 px-6">
                  <span>Explore Selected Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link href="/contact" className="btn-secondary text-xs sm:text-sm py-3 px-6">
                  <span>Get in Touch</span>
                </Link>

                <a
                  href="https://wa.me/2348068258313"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs sm:text-sm font-medium text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-400 transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Portrait Column */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <div className="w-full max-w-[280px] xs:max-w-xs sm:max-w-sm lg:max-w-md hero-portrait-container">
                <div className="hero-portrait-glow" />
                <div className="portrait-card">
                  <img
                    src="/profile-saddiq.jpg"
                    alt="Saddiq Musa Adam - Cybersecurity Practitioner and Computer Scientist"
                    className="w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/90 to-transparent p-4 sm:p-5 pt-12">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-300 gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold text-white text-sm sm:text-base truncate">
                          Saddiq Musa Adam
                        </div>
                        <div className="text-cyan-400 text-xs truncate">
                          Director · Aquamy Integrated Solutions
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-[10px]">
                          Abuja, NG
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Credential Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16">
            <div className="glass-card p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="text-2xl sm:text-3xl font-serif text-white font-medium">Director</div>
                  <div className="w-8 h-8 rounded-lg border border-cyan-500/20 bg-black/60 p-0.5 overflow-hidden shrink-0 shadow-[0_0_10px_rgba(0,242,254,0.15)]">
                    <img
                      src="/logo-aquamy-dark.jpg"
                      alt="Aquamy Integrated Solutions"
                      className="w-full h-full object-contain rounded"
                    />
                  </div>
                </div>
                <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Aquamy Solutions</p>
                <p className="text-xs text-zinc-400 mt-1">Technology strategy &amp; enterprise client delivery.</p>
              </div>
            </div>

            <div className="glass-card p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-serif text-cyan-300 font-medium">Dual Degree</div>
              <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1">Academic Foundation</p>
              <p className="text-xs text-zinc-400 mt-1">B.Sc. Cybersecurity &amp; Computer Science degree.</p>
            </div>

            <div className="glass-card p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-serif text-white font-medium">
                05<span className="text-cyan-400 text-base font-mono"> / 43</span>
              </div>
              <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1">The Build 2026</p>
              <p className="text-xs text-zinc-400 mt-1">Top 5 African finalist engineering team lead.</p>
            </div>

            <div className="glass-card p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-serif text-cyan-300 font-medium">04+</div>
              <p className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider mt-1">Certifications</p>
              <p className="text-xs text-zinc-400 mt-1">Cisco, APIsec University &amp; Qualys accredited.</p>
            </div>
          </div>
        </section>

        {/* Core Disciplines Section */}
        <section className="section-shell py-12 sm:py-16 border-t border-white/5">
          <div className="mb-8 sm:mb-12">
            <span className="font-mono text-cyan-400 text-xs uppercase tracking-widest">
              What I Build &amp; Protect
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              Engineering Disciplines
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreDisciplines.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="glass-card p-6 sm:p-8 space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Selected Work Preview Section */}
        <section className="section-shell py-12 sm:py-16 border-t border-white/5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div>
              <span className="font-mono text-cyan-400 text-xs uppercase tracking-widest">
                Proven Track Record
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
                Selected Work &amp; Case Studies
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <span>View All Projects &amp; Architecture</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {flagshipPreviews.map((p) => (
              <div
                key={p.name}
                className="glass-card p-6 sm:p-8 space-y-4 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-cyan-400 font-semibold">
                      {p.number} // {p.name.toUpperCase()}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">{p.category}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight">{p.name}</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{p.tagline}</p>

                  <div className="text-xs text-cyan-200/90 bg-cyan-950/20 border-l-2 border-cyan-400 p-2.5 rounded-r">
                    <strong>Impact:</strong> {p.outcome}
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    {p.externalLink && (
                      <a
                        href={p.externalLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-zinc-400 hover:text-cyan-300 font-mono text-xs transition-colors"
                      >
                        <span>Visit</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-mono text-xs"
                    >
                      <span>Read Details</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Security & Thesis Showcase Card */}
        <section className="section-shell py-12 sm:py-16 border-t border-white/5">
          <div className="glass-card p-6 sm:p-10 lg:p-12 border border-cyan-500/20 bg-gradient-to-br from-[#060a14] via-[#091224] to-[#05070d] relative overflow-hidden">
            <div className="max-w-2xl space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>Miva Open University B.Sc. Thesis</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                Prompt Injection Firewall: The Interactive Lab
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Large Language Models struggle to distinguish system instructions from untrusted user inputs. In my undergraduate thesis, I designed and calibrated an inspection firewall that catches 91.7% of adversarial prompt attacks with 0.0% false positives and zero external API latency.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link href="/firewall" className="btn-primary text-xs py-3 px-6">
                  <span>Launch Interactive Security Lab</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href="/about" className="btn-secondary text-xs py-3 px-6">
                  <span>Read Academic Credentials</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Contact Banner */}
        <section className="section-shell py-12 sm:py-16 text-center">
          <div className="glass-card p-8 sm:p-12 space-y-4 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Ready to engineer software that holds up under pressure?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              Available for high-stakes platform development, penetration testing, and enterprise AI safety advisory.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/contact" className="btn-primary text-xs py-2.5 px-6">
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="mailto:musaadamsaddiq@gmail.com"
                className="btn-secondary text-xs py-2.5 px-6 inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>musaadamsaddiq@gmail.com</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
