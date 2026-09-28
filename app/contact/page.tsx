import type { Metadata } from 'next'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  Shield,
  Code,
  Lock,
  Sparkles,
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/CustomCursor'

export const metadata: Metadata = {
  title: 'Contact & Executive Advisory | Saddiq Musa Adam',
  description:
    'Direct contact channels for Saddiq Musa Adam: Email, WhatsApp, and executive advisory in full-stack engineering, API security audits, and AI prompt defense.',
}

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

const advisoryAreas = [
  {
    icon: Code,
    title: 'Custom Platform Architecture',
    desc: 'Engineering high-availability web applications, hardware-connected systems, and resilient cloud architectures.',
  },
  {
    icon: Lock,
    title: 'API & Application Security Audits',
    desc: 'Penetration testing (VAPT), OWASP compliance triage, token verification, and security posture hardening.',
  },
  {
    icon: Shield,
    title: 'LLM Prompt Defense Integration',
    desc: 'Deploying custom rule-based inspection firewalls over enterprise AI assistants to prevent prompt injection and data leaks.',
  },
  {
    icon: Sparkles,
    title: 'Executive Advisory & Technical Due Diligence',
    desc: 'Guiding founders, institutions, and organizations through engineering feasibility, team architecture, and vendor evaluation.',
  },
]

export default function ContactPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen pt-24 sm:pt-32 pb-20">
        {/* Page Hero Header */}
        <section className="section-shell mb-12 sm:mb-16">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
              <span>03 // EXECUTIVE INQUIRIES &amp; ADVISORY</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Start a high-impact{' '}
              <span className="font-serif italic font-normal text-cyan-gradient">collaboration</span>.
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
              Whether you are architecting a mission-critical software platform, seeking a penetration test for an existing application, or exploring an enterprise advisory engagement, I look forward to speaking with you.
            </p>
          </div>
        </section>

        {/* Main Contact Grid */}
        <section className="section-shell mb-16 sm:mb-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Direct Channels Column */}
            <div className="lg:col-span-5 space-y-4">
              {/* Email Card */}
              <div className="glass-card p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-cyan-400">DIRECT EMAIL</div>
                    <div className="text-sm font-semibold text-white">Official Correspondence</div>
                  </div>
                </div>
                <p className="text-xs text-zinc-400">
                  Best for project briefs, scope documents, and formal invitations:
                </p>
                <a
                  href="mailto:musaadamsaddiq@gmail.com"
                  className="btn-primary w-full text-xs py-2.5 px-4 justify-between"
                >
                  <span className="truncate">musaadamsaddiq@gmail.com</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              {/* WhatsApp Card */}
              <div className="glass-card p-6 sm:p-8 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-emerald-400">WHATSAPP DIRECT</div>
                    <div className="text-sm font-semibold text-white">Rapid Communication</div>
                  </div>
                </div>
                <p className="text-xs text-zinc-400">
                  Ideal for quick inquiries, voice notes, and preliminary scheduling:
                </p>
                <a
                  href="https://wa.me/2348068258313"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary w-full text-xs py-2.5 px-4 justify-between hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  <span>+234 806 825 8313</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              {/* Location & Timezone Card */}
              <div className="glass-card p-6 space-y-3 text-xs text-zinc-300">
                <div className="flex items-center gap-2 text-cyan-400 font-mono">
                  <MapPin className="w-4 h-4" />
                  <span>OPERATING BASE</span>
                </div>
                <div className="text-white font-semibold text-sm">
                  Abuja, Federal Capital Territory, Nigeria
                </div>
                <div className="text-zinc-400 text-xs">
                  Timezone: West Africa Time (UTC+1). Available for remote engagements globally and in-person executive sessions in Abuja.
                </div>
              </div>

              {/* Verified Profiles */}
              <div className="glass-card p-5 space-y-3">
                <div className="text-xs font-mono text-zinc-400 uppercase">
                  Verified Digital Profiles
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href="https://github.com/diksad01"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-lg border border-white/5 bg-white/[0.02] hover:border-cyan-400/40 hover:text-cyan-300 transition-all"
                  >
                    <GithubIcon className="w-4 h-4 text-cyan-400" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/saddiq-musa-adam-a17a6121a"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-lg border border-white/5 bg-white/[0.02] hover:border-cyan-400/40 hover:text-cyan-300 transition-all"
                  >
                    <LinkedInIcon className="w-4 h-4 text-cyan-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Advisory Scope Column */}
            <div className="lg:col-span-7 glass-card p-6 sm:p-10 space-y-8">
              <div>
                <span className="font-mono text-cyan-400 text-xs uppercase tracking-wider">
                  Advisory &amp; Engineering Scope
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  How We Can Work Together
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                  I accept a select number of software engineering and security consulting engagements each quarter to ensure focused execution.
                </p>
              </div>

              <div className="space-y-4">
                {advisoryAreas.map((area) => {
                  const Icon = area.icon
                  return (
                    <div
                      key={area.title}
                      className="p-4 sm:p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:border-cyan-400/30 transition-all space-y-1.5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-cyan-950/60 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white">
                          {area.title}
                        </h3>
                      </div>
                      <p className="text-xs text-zinc-400 pl-11 leading-relaxed">
                        {area.desc}
                      </p>
                    </div>
                  )
                })}
              </div>

              <div className="p-4 rounded-xl border border-cyan-500/20 bg-cyan-950/20 text-xs text-zinc-300 space-y-1">
                <div className="font-semibold text-cyan-300">Turnaround Commitment</div>
                <p className="text-zinc-400">
                  Direct project inquiries are typically responded to within 12 to 24 business hours. Preliminary calls can be arranged via Google Meet or WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
