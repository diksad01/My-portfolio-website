import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowUpRight,
  Shield,
  Layers,
  Sparkles,
  ExternalLink,
  Lock,
  Server,
  Zap,
  CheckCircle2,
} from 'lucide-react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CustomCursor } from '@/components/CustomCursor'

export const metadata: Metadata = {
  title: 'Selected Work & Case Studies | Saddiq Musa Adam',
  description:
    'Case studies and technical builds engineered by Saddiq Musa Adam: GateMate physical estate access, Senator Barau I. Jibrin official portal, Enyimba FM 94.3 multi-station broadcast platform, AbiaVotes civic polling engine, PaidSafe escrow payments, Asiwaju Tsunami, and Prince Paul Ikonne.',
}

const projects = [
  {
    number: '01',
    name: 'GateMate',
    category: 'Physical Security & Access Infrastructure',
    tagline: 'Automated estate gate security and digital visitor passes for gated residential communities.',
    role: 'Lead System Architect & Core Engineer',
    period: 'Production System · Active Deployment',
    overview:
      'Gated residential estates across Nigerian urban centres face security bottlenecks, unauthorized entry, and paper-based visitor tracking. GateMate modernizes physical access with cryptographically verifiable QR passes, automated barrier gate triggers, and local-first offline verification.',
    architecture:
      'Built with distributed verification nodes. Gate tablets scan passes and validate signatures locally when network connectivity drops, syncing logs securely to cloud infrastructure once back online.',
    challenges: [
      'Operating reliably through intermittent 4G/Wi-Fi drops at estate gates in Abuja.',
      'Preventing replay attacks by binding visitor QR tokens to 15-minute rolling time windows.',
      'Instant resident notification via push and WhatsApp webhooks upon visitor check-in.',
    ],
    impact: 'Protected thousands of physical entry events across Abuja residential estates with zero reported bypass incidents.',
    stack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Encrypted QR Engine', 'Hardware Controller APIs'],
    links: [
      { label: 'Visit Official GateMate Site', href: 'https://gatemate.com.ng', primary: true },
    ],
  },
  {
    number: '02',
    name: 'Senator Barau I. Jibrin',
    category: 'Official Legislative Portal & Mobilization Platform',
    tagline: 'Official digital presence, bilingual impact mapping, and constituent supporter registry for Nigeria\'s Deputy Senate President.',
    role: 'Lead Web Architect & Full-Stack Engineer',
    period: 'Production System · Live Deployment',
    overview:
      'Engineered the comprehensive official digital portal for Senator Barau I. Jibrin, PhD, CFR — Deputy President of the Nigerian Senate and Senator representing Kano North. The platform chronicles legislative milestones, maps grassroots constituency interventions across 13 Local Government Areas in Kano North, and powers citizen engagement through dual-language support (English and Hausa) and an automated supporter mobilization engine.',
    architecture:
      'Architected for high throughput with client-side dual-language internationalization (English & Hausa i18n), interactive GeoJSON/CSV-backed constituency impact telemetry, an in-browser digital membership flyer canvas engine ("Katin Masoya"), and serverless cloud integration for constituent registry data capture and verification.',
    challenges: [
      'Building seamless English and Hausa bilingual localization with persistent language state and zero layout shifting.',
      'Designing an interactive Kano North Senatorial District electoral & constituency impact map with granular LGA-level infrastructure project data.',
      'Engineering an in-browser graphics canvas renderer for instant generation and download of personalized supporter membership cards ("Katin Masoya") under high mobile traffic.',
      'Hardening constituent registration forms with honeypot fields, rate limiting, and automated cloud sync to withstand sudden viral mobilization spikes.',
    ],
    impact: 'Empowered constituents across Kano North and nationwide with direct access to legislative records, constituency project mapping, and digital advocacy cards with sub-second page performance.',
    stack: ['HTML5 / CSS3', 'JavaScript (ES6+)', 'Bilingual i18n Engine (EN / HA)', 'Interactive Electoral Mapping', 'HTML5 Canvas Flyer Generator', 'Cloud Integration & APIs', 'SEO Architecture'],
    links: [
      { label: 'Visit Official Senate Portal', href: 'https://senatorbarau.com.ng/', primary: true },
    ],
  },
  {
    number: '03',
    name: 'Enyimba FM 94.3 Aba',
    category: 'Broadcast Media & Live Audio Streaming Network',
    tagline: 'High-availability digital broadcast network and 3-in-1 multi-station live radio streaming platform for Southeast Nigeria.',
    role: 'Lead Web Architect & Full-Stack Engineer',
    period: 'Production System · Live Broadcast Deployment',
    overview:
      'Engineered the official digital broadcasting network and multimedia hub for Enyimba FM 94.3 ("The Voice and Rhythm of the Elephant City") in Aba, Abia State. The platform delivers continuous 24/7 low-latency live radio streaming to hundreds of thousands of listeners across Nigeria and the global diaspora, backed by dynamic station themes, high-traffic newsroom publishing, and interactive studio hotlines.',
    architecture:
      'Architected on Next.js with a persistent HTML5 audio streaming controller supporting a 3-in-1 multi-station broadcast dial (Enyimba FM 94.3, Rose FM 101.9, and Legend FM Aba 98.3). Features dynamic station theme switching, dual-bitrate streaming (HD 128kbps / Data-Saver 64kbps) for mobile listeners on constrained bandwidth, real-time "On Air" program telemetry, and instant WhatsApp studio hotline integrations.',
    challenges: [
      'Architecting an uninterrupted persistent audio player that continues streaming across page route transitions without audio clipping or stream buffer reset.',
      'Implementing seamless 3-in-1 multi-station dial switching with isolated theme wrappers (Enyimba FM, Rose FM, Legend FM) and live program schedule lookups.',
      'Optimizing stream buffering and low-bandwidth fallback (HD vs Data Saver) for listeners on variable 3G/4G cellular networks across Nigeria.',
      'Hardening the media newsroom and advertising portals with automated SEO metadata, WebP image compression, and sub-second First Contentful Paint.',
    ],
    impact: 'Powers 24/7 uninterrupted live radio streaming across Abia State and worldwide diaspora listeners, handling viral news spikes and thousands of simultaneous streaming sessions.',
    stack: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'HTML5 Audio Streaming API', 'Multi-Station Engine', 'Live Telemetry', 'SEO Architecture'],
    links: [
      { label: 'Visit Official Enyimba FM Broadcast', href: 'https://enyimbafm.com/', primary: true },
    ],
  },
  {
    number: '04',
    name: 'AbiaVotes',
    category: 'Civic Tech & Real-Time Polling Telemetry',
    tagline: 'Independent civic polling and real-time public opinion telemetry platform for Abia State senatorial and legislative contests.',
    role: 'Lead Web Architect & Systems Engineer',
    period: 'Production System · Live Deployment',
    overview:
      'Engineered an independent, non-partisan civic polling and public opinion telemetry platform for Abia State, Nigeria (abiavotes.com). The platform provides citizens with an open, tamper-resistant digital space to track candidate standings and express civic sentiment across 3 Senatorial Districts and 8 Federal Constituencies spanning all 17 Local Government Areas.',
    architecture:
      'Architected for high-concurrency traffic during election cycles with anti-manipulation voter integrity. Features anonymous client cryptographic device fingerprinting and hashing to enforce a strict one-person-one-vote rule per contest without collecting personally identifiable information (zero PII storage). Utilizes edge caching, live vote tally aggregation, and sub-second telemetry visualization.',
    challenges: [
      'Enforcing strict one-person-one-vote validation per contest using client cryptographic device hashing and IP velocity checks with zero PII retention.',
      'Architecting real-time vote aggregation across 17 LGAs with sub-second database read latency under sudden viral mobilization surges.',
      'Designing a mobile-first, low-bandwidth UI ensuring rapid access for citizens on variable 2G/3G mobile networks across Abia State.',
      'Hardening the platform against automated bot voting and DDoS attacks with edge-level rate limiting and header inspection.',
    ],
    impact: 'Delivers transparent, real-time civic polling and candidate sentiment telemetry across Abia State with zero downtime and strict anti-tampering voter integrity.',
    stack: ['Next.js', 'React', 'TypeScript', 'TailwindCSS', 'Cryptographic Device Hashing', 'Real-Time Aggregation', 'Edge Runtime', 'Zero-PII Architecture'],
    links: [
      { label: 'Visit Official AbiaVotes Platform', href: 'https://abiavotes.com', primary: true },
    ],
  },
  {
    number: '05',
    name: 'PaidSafe',
    category: 'Fintech & Escrow Security',
    tagline: 'Peer-to-peer milestone escrow payments safeguarding transactions against digital marketplace fraud.',
    role: 'Security Engineer & Co-Architect',
    period: 'Fintech Infrastructure',
    overview:
      'Online commerce in emerging markets suffers from high transaction fraud and trust deficits between unfamiliar buyers and sellers. PaidSafe holds funds in an audited milestone escrow vault until agreed delivery conditions are verified by both parties.',
    architecture:
      'Two-phase commit transaction settlement, tamper-evident audit logs, role-based dispute resolution portals, and strict PCI DSS aligned tokenization for sensitive payment instruments.',
    challenges: [
      'Eliminating single-point authorization by requiring dual-key confirmation for high-value fund releases.',
      'Defending payment webhooks against timing attacks and replay payloads using HMAC-SHA256 signatures.',
      'Designing an intuitive mobile-friendly dispute arbitration flow for non-technical retail users.',
    ],
    impact: 'Engineered for complete fraud deterrence across peer-to-peer social commerce transactions.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe / Paystack APIs', 'HMAC Webhook Vault'],
    links: [],
  },
  {
    number: '06',
    name: 'Asiwaju Tsunami',
    category: 'High-Concurrency Public Platform',
    tagline: 'Civic mobilization, digital advocacy, and news distribution platform built for high-traffic spikes.',
    role: 'Lead Architect & Engineer',
    period: 'Public Web Architecture',
    overview:
      'Grassroots advocacy campaigns experience intense bursts of traffic during public announcements and mobilization events. Asiwaju Tsunami was engineered with edge caching, structured media delivery, and hardened form endpoints to guarantee 100% uptime under heavy load.',
    architecture:
      'Serverless Next.js edge runtime with global CDN asset optimization, rate-limited civic registration endpoints, and structured CMS integration for live media updates.',
    challenges: [
      'Absorbing traffic spikes during major public announcements without infrastructure throttling.',
      'Protecting user registration forms against automated bot spam using cloudflare-backed turnstile protection.',
      'Optimizing media delivery for mobile visitors on bandwidth-constrained 3G/4G connections.',
    ],
    impact: 'High-throughput public web platform serving active grassroots media campaigns.',
    stack: ['Next.js', 'React', 'TailwindCSS', 'Node.js', 'Cloud Hosting', 'SEO Optimization'],
    links: [
      { label: 'Visit Live Platform', href: 'https://asiwajutsunami.com', primary: true },
    ],
  },
  {
    number: '07',
    name: 'Prince Paul Ikonne',
    category: 'Executive Web Portal & Media Archive',
    tagline: 'Official leadership, public policy, and institutional communications portal for Prince Paul Ikonne.',
    role: 'Digital Strategist & Web Architect',
    period: 'Executive Digital Presence',
    overview:
      'Engineered an authoritative, elegant public portal reflecting the institutional leadership and policy initiatives of Prince Paul Ikonne. Emphasizes swift media loading, pristine visual hierarchy, and hardened server configurations.',
    architecture:
      'Modern Jamstack architecture with server-side rendered pages for rapid indexing, optimized responsive imagery, and SSL/TLS hardened delivery.',
    challenges: [
      'Designing a sophisticated, dignified aesthetic fitting for high-profile public leadership.',
      'Balancing high-resolution photo archives with ultra-fast sub-second mobile page loads.',
      'Implementing comprehensive structured metadata (Schema.org) for accurate Google Knowledge Graph indexing.',
    ],
    impact: 'Executive digital presence delivering institutional thought leadership and initiatives.',
    stack: ['Modern Web Architecture', 'Responsive UI', 'Media Optimization', 'Cloud Infrastructure'],
    links: [
      { label: 'Visit Official Portal', href: 'https://princepaulikonne.com', primary: true },
    ],
  },
]

const smallerBuilds = [
  {
    name: 'ForgeIDE',
    tag: 'Developer Tools',
    desc: 'Lightweight web code workspace with syntax tree validation and real-time execution sandboxes.',
  },
  {
    name: 'VaultKit',
    tag: 'Encrypted Storage',
    desc: 'Client-side AES-GCM encrypted notes and secrets utility with zero server-side plaintext exposure.',
  },
  {
    name: 'SomniWatch',
    tag: 'Telemetry & Health',
    desc: 'Circadian telemetry and screen-exposure analytics tool engineered for focused night developers.',
  },
  {
    name: 'After Dark',
    tag: 'Creative Interface',
    desc: 'Experimental high-contrast dark UI experiment leveraging generative gradient mapping.',
  },
  {
    name: 'QR Meal Verification',
    tag: 'Identity & Auth',
    desc: 'One-time tokenized meal voucher verification app built for event logistics and staff meals.',
  },
]

export default function WorkPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen pt-24 sm:pt-32 pb-20">
        {/* Page Hero Header */}
        <section className="section-shell mb-12 sm:mb-16">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
              <span>01 // PORTFOLIO OF PRODUCTION BUILDS</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Software built to survive{' '}
              <span className="font-serif italic font-normal text-cyan-gradient">real friction</span>.
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
              From physical gate hardware in Abuja estates to official legislative portals, financial escrow vaults, and high-concurrency advocacy networks, each system is engineered with security, performance, and real-world reliability as first-class constraints.
            </p>
          </div>
        </section>

        {/* Flagship Projects Section */}
        <section className="section-shell space-y-12 sm:space-y-16">
          {projects.map((project) => (
            <article
              key={project.name}
              className="glass-card p-6 sm:p-10 lg:p-12 border border-white/5 hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left meta column */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="font-mono text-cyan-400 text-xs sm:text-sm font-semibold tracking-wider">
                    {project.number} // {project.category.toUpperCase()}
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                    {project.name}
                  </h2>
                  <div className="text-xs text-zinc-400 font-mono">{project.role}</div>
                  <div className="text-xs text-cyan-300 font-medium bg-cyan-950/40 border border-cyan-500/20 px-3 py-1.5 rounded-lg inline-block">
                    {project.tagline}
                  </div>
                  <div className="text-[11px] font-mono text-zinc-500 pt-1">
                    Status: {project.period}
                  </div>
                </div>

                {/* Right details column */}
                <div className="lg:col-span-8 space-y-6">
                  {/* Overview */}
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                      The Challenge &amp; Solution
                    </h3>
                    <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                      {project.overview}
                    </p>
                  </div>

                  {/* Architecture */}
                  <div>
                    <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                      System Architecture
                    </h3>
                    <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                      {project.architecture}
                    </p>
                  </div>

                  {/* Engineering Highlights */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      Technical Milestones
                    </h3>
                    <ul className="space-y-1.5 text-xs text-zinc-300">
                      {project.challenges.map((c, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Outcome Pill */}
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-cyan-200 bg-cyan-950/20 border-l-2 border-cyan-400 p-3 rounded-r-lg">
                    <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><strong>Impact:</strong> {project.impact}</span>
                  </div>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-zinc-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  {project.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3 pt-3">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-primary text-xs py-2 px-5 inline-flex items-center gap-2"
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
        </section>

        {/* Innovation Lab Section */}
        <section className="section-shell mt-16 sm:mt-24">
          <div className="glass-card p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-cyan-400 text-xs uppercase tracking-wider">
                  Experimental Prototypes
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  The Innovation Lab
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
                Focused utilities, encrypted micro-tools, and specialized experimental prototypes developed during research and client advisory at Aquamy.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {smallerBuilds.map((build) => (
                <div
                  key={build.name}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:p-5 hover:border-cyan-400/40 hover:bg-cyan-950/20 transition-all space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-white group-hover:text-cyan-300 transition-colors">
                      {build.name}
                    </span>
                    <span className="text-[10px] font-mono text-cyan-400/90 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/20">
                      {build.tag}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {build.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA to AI Security Lab & Contact */}
        <section className="section-shell mt-16 text-center">
          <div className="glass-card p-8 sm:p-12 space-y-4 max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Interested in the underlying security architecture?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Explore the interactive Prompt Injection Firewall thesis demonstration or reach out to discuss your upcoming software build.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/firewall" className="btn-primary text-xs py-2.5 px-5">
                <span>Explore AI Security Lab</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/contact" className="btn-secondary text-xs py-2.5 px-5">
                <span>Start a Project Discussion</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
