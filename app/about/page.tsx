import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Award,
  GraduationCap,
  Briefcase,
  Shield,
  CheckCircle2,
  ArrowUpRight,
  Code,
  Terminal,
  Database,
  Cpu,
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/CustomCursor'

export const metadata: Metadata = {
  title: 'About & Credentials | Saddiq Musa Adam',
  description:
    'Academic degrees in Cybersecurity and Computer Science, Director at Aquamy Integrated Solutions, industry certifications, and technical capabilities of Saddiq Musa Adam.',
}

const certifications = [
  {
    issuer: 'Cisco Networking Academy',
    name: 'Introduction to Cybersecurity & Cybersecurity Essentials',
    year: '2023 - 2024',
    scope: 'Network security fundamentals, threat vectors, defense architecture, and operational security posture.',
  },
  {
    issuer: 'APIsec University',
    name: 'Certified API Security Practitioner',
    year: '2024',
    scope: 'OWASP API Security Top 10, broken object level authorization (BOLA), token leakage, and injection defense.',
  },
  {
    issuer: 'Qualys',
    name: 'PCI DSS Compliance & Vulnerability Management',
    year: '2024',
    scope: 'Payment card industry security standards, vulnerability scanning, remediation pipelines, and compliance verification.',
  },
]

const skillCategories = [
  {
    title: 'Security & Pen Testing',
    icon: Shield,
    skills: [
      'OWASP Top 10 & API Security',
      'Prompt Injection Defense',
      'Burp Suite & Network Inspection',
      'Vulnerability Assessment (VAPT)',
      'HMAC Webhook Signatures',
      'PCI DSS & ISO 27001 Alignment',
    ],
  },
  {
    title: 'Frontend & Web Architecture',
    icon: Code,
    skills: [
      'Next.js (App Router & Turbopack)',
      'React & TypeScript',
      'TailwindCSS & Vanilla CSS',
      'Responsive & Mobile Optimization',
      'SEO & Structured Data (Schema.org)',
      'Accessibility & Micro-Interactions',
    ],
  },
  {
    title: 'Backend & Cloud Systems',
    icon: Database,
    skills: [
      'Node.js & Express',
      'Python & Flask',
      'PostgreSQL & Supabase',
      'Firebase & Realtime Database',
      'Hardware & IoT Controller APIs',
      'Edge Functions & Serverless',
    ],
  },
  {
    title: 'Leadership & Methodology',
    icon: Cpu,
    skills: [
      'Director at Aquamy Integrated Solutions',
      'System Architecture Design',
      'Engineering Team Leadership',
      'The Build 2026 Top 5 Finalist',
      'Technical Documentation & Audits',
      'Client & Stakeholder Advisory',
    ],
  },
]

export default function AboutPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen pt-24 sm:pt-32 pb-20">
        {/* Page Hero Header */}
        <section className="section-shell mb-12 sm:mb-16">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
              <span>02 // BACKGROUND &amp; CREDENTIALS</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Trained in theory,{' '}
              <span className="font-serif italic font-normal text-cyan-gradient">tested in production</span>.
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
              Holding degrees in both Computer Science and Cybersecurity, I combine deep software engineering capability with a threat-informed mindset to build digital products that are resilient, fast, and defensible.
            </p>
          </div>
        </section>

        {/* Bio & Leadership Narrative */}
        <section className="section-shell mb-16 sm:mb-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="glass-card p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="h-14 w-14 rounded-xl border border-cyan-500/30 bg-black/60 p-1 flex items-center justify-center shrink-0 shadow-[0_0_15px_-3px_rgba(0,242,254,0.25)]">
                    <img
                      src="/logo-aquamy-dark.jpg"
                      alt="Aquamy Integrated Solutions"
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">Current Executive Role</div>
                    <h2 className="text-base sm:text-lg font-bold text-white">Director</h2>
                    <p className="text-xs text-cyan-300 font-mono">Aquamy Integrated Solutions Ltd</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  As Director at Aquamy, I lead technology strategy, oversee custom client deployments, and architect digital infrastructure for commercial enterprises, gated residential estates, and civic organizations.
                </p>
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>Location: Abuja, Nigeria</span>
                  <span className="text-emerald-400">Active Leadership</span>
                </div>
              </div>

              {/* Hackathon Achievement */}
              <div className="glass-card p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-cyan-400">THE BUILD 2026 HACKATHON</div>
                    <div className="text-base font-bold text-white">5th Place / 43 African Teams</div>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Led engineering team Crew Meridian across intense rapid development cycles, delivering functional multi-agent coordination software under tight competitive deadlines.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 glass-card p-6 sm:p-10 space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Engineering for Real-World Resilience
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Many modern systems look flawless in clean developer staging environments, but collapse when introduced to real-world friction — dropped network connections at physical estate gates, adversarial prompt attempts against AI chatbots, or high-concurrency traffic during breaking news campaigns.
              </p>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                My approach to building software bridges the gap between academic Computer Science rigor and pragmatic Cybersecurity threat modeling. Having earned a B.Sc. in Cybersecurity and a degree in Computer Science, every system I build begins with fundamental questions:
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 text-xs sm:text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>How does this system behave when the primary network drops completely?</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Can an untrusted user extract private system prompts, API keys, or database records?</span>
                </div>
                <div className="flex items-start gap-3 text-xs sm:text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Is the user experience fast, dignified, and effortless for non-technical everyday people?</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Verified Certifications */}
        <section className="section-shell mb-16 sm:mb-24">
          <div className="mb-8 sm:mb-12">
            <span className="font-mono text-cyan-400 text-xs uppercase tracking-widest">
              Verified Credentials
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              Degrees &amp; Industry Certifications
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Academic Degrees */}
            <div className="lg:col-span-5 glass-card p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-cyan-400">ACADEMIC FOUNDATION</div>
                  <h3 className="text-base sm:text-lg font-bold text-white">Higher Education</h3>
                </div>
              </div>

              <div className="space-y-4 border-t border-white/5 pt-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <div className="text-cyan-400 font-mono text-[11px]">MIVA OPEN UNIVERSITY</div>
                  <div className="font-semibold text-white">
                    B.Sc. (Hons) in Cybersecurity
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    Undergraduate thesis focused on defending Large Language Model applications from prompt injection attacks via dual-layer inspection middleware.
                  </p>
                </div>

                <div className="space-y-1 pt-2 border-t border-white/5">
                  <div className="text-cyan-400 font-mono text-[11px]">DEGREE IN COMPUTER SCIENCE</div>
                  <div className="font-semibold text-white">
                    Computer Science Degree
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    Deep foundation in data structures, algorithms, systems programming, database architecture, and computer networking.
                  </p>
                </div>
              </div>
            </div>

            {/* Industry Certifications */}
            <div className="lg:col-span-7 space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="glass-card p-5 sm:p-6 border border-white/5 hover:border-cyan-500/30 transition-all space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-cyan-400">
                    <span>{cert.issuer}</span>
                    <span className="text-zinc-500">{cert.year}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{cert.name}</h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">{cert.scope}</p>
                </div>
              ))}

              <div className="glass-card p-5 border border-dashed border-white/10 text-xs space-y-2">
                <div className="text-zinc-400 font-mono uppercase text-[11px]">
                  Target &amp; Continuing Professional Education
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="px-3 py-1 rounded-md bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-mono text-xs">
                    CompTIA Security+
                  </span>
                  <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-300 font-mono text-xs">
                    Microsoft SC-900
                  </span>
                  <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-300 font-mono text-xs">
                    eJPT (Junior Penetration Tester)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Capabilities Matrix */}
        <section className="section-shell">
          <div className="mb-8 sm:mb-12">
            <span className="font-mono text-cyan-400 text-xs uppercase tracking-widest">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              Technical Stack &amp; Specializations
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {skillCategories.map((cat) => {
              const Icon = cat.icon
              return (
                <div key={cat.title} className="glass-card p-6 space-y-4">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{cat.title}</h3>
                  <ul className="space-y-2 text-xs text-zinc-300">
                    {cat.skills.map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0 mt-1.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary text-xs py-3 px-6">
              <span>Connect Directly With Saddiq</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
