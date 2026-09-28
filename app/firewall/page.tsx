import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Shield,
  ShieldCheck,
  Zap,
  Globe,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Lock,
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/CustomCursor'
import { SecurityConsole } from '@/components/SecurityConsole'

export const metadata: Metadata = {
  title: 'Prompt Injection Firewall Lab | Saddiq Musa Adam',
  description:
    'Interactive demonstration of Saddiq Musa Adam’s B.Sc. Cybersecurity Thesis at Miva Open University: A rule-based prompt injection firewall securing Large Language Model applications.',
}

export default function FirewallPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen pt-24 sm:pt-32 pb-20">
        {/* Page Hero Header */}
        <section className="section-shell mb-10 sm:mb-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-400/30 bg-cyan-950/40 text-cyan-300 text-xs font-mono tracking-wider uppercase">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>B.Sc. Cybersecurity Thesis Demonstration</span>
              <span className="text-cyan-600">•</span>
              <span>Miva Open University</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Prompt Injection{' '}
              <span className="font-serif italic font-normal text-cyan-gradient">Firewall Lab</span>.
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
              Large Language Models cannot inherently distinguish between developer instructions and untrusted user input. This interactive laboratory implements the dual-layer firewall developed for my undergraduate thesis, evaluating inputs against 24 calibrated detection patterns with sub-millisecond latency.
            </p>
          </div>
        </section>

        {/* Friendly Explainer Callout */}
        <section className="section-shell mb-8 sm:mb-12">
          <div className="glass-card p-5 sm:p-6 border-l-4 border-cyan-400 bg-cyan-950/20">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs sm:text-sm text-zinc-300">
                <div className="font-semibold text-white">How This Demonstration Works</div>
                <p className="leading-relaxed text-zinc-400">
                  Use the preset buttons or type your own prompts below. The system runs an instant multi-category inspection checking for instruction overrides, data extraction attempts, and delimiter manipulation. It scores the risk and simulates how an enterprise AI assistant safely responds without leaking system secrets.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The Interactive Security Console */}
        <section className="section-shell mb-16 sm:mb-24">
          <SecurityConsole />
        </section>

        {/* Three Core Thesis Pillars */}
        <section className="section-shell mb-16 sm:mb-24">
          <div className="mb-8 sm:mb-12">
            <span className="font-mono text-cyan-400 text-xs uppercase tracking-widest">
              Core Principles
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
              Architectural Pillars of the Thesis
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass-card p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">Defense in Depth</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Security cannot rely on a single check. By coupling Ingress Prompt Inspection (Layer 1) with Egress Response Filtering (Layer 2), applications stop malicious prompts from executing and prevent internal system instructions or API keys from ever leaking out to users.
              </p>
            </div>

            <div className="glass-card p-6 space-y-3">
              <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">Empirical Calibration</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Rules must survive rigorous empirical benchmarking. Testing across 144 adversarial and benign test prompts raised detection accuracy from 2.8% to 91.7% while maintaining a 0.0% false-positive rate, with zero external cloud API latency.
              </p>
            </div>

            <div className="glass-card p-6 space-y-3 sm:col-span-2 lg:col-span-1">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">Real-World Operational Resilience</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Designed for deployment in environments where network connectivity may be intermittent. The rule-based engine operates entirely client-side or in edge middleware without requiring round-trip calls to expensive third-party safety LLMs.
              </p>
            </div>
          </div>
        </section>

        {/* Academic Citation & Institutional Context */}
        <section className="section-shell">
          <div className="glass-card p-6 sm:p-10 border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
              <span className="font-mono text-cyan-400 text-xs uppercase tracking-wider">
                Academic Metadata
              </span>
              <span className="font-mono text-zinc-500 text-xs">Miva Open University · August 2026</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6 text-xs text-zinc-300 pt-2">
              <div className="space-y-2">
                <div className="text-zinc-500 font-mono uppercase text-[11px]">Thesis Title</div>
                <div className="font-medium text-white text-sm">
                  Design and Implementation of a Prompt Injection Firewall for Securing Large Language Model Applications
                </div>
                <div className="text-zinc-400">
                  Author: Saddiq Musa Adam (Reg: 2024/A/CYB/0154)
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-zinc-500 font-mono uppercase text-[11px]">Supervision &amp; Department</div>
                <div className="text-white font-medium">Supervisor: Dr. Martha Ozohu Musa</div>
                <div className="text-zinc-400">
                  Department of Cybersecurity, School of Computing
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-primary text-xs py-2.5 px-5">
                <span>Inquire About AI Safety Advisory</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/work" className="btn-secondary text-xs py-2.5 px-5">
                <span>View Production Systems</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
