import { ArrowUpRight, Check, Github, Instagram, Linkedin, Mail, MapPin, ShieldCheck, Terminal } from 'lucide-react'

const projects = [
  {
    number: '01',
    name: 'GateMate',
    type: 'Founder / Lead developer',
    description: 'QR-based visitor management SaaS for Nigerian gated estates. Built around a guards module and super admin portal, with WhatsApp QR invites planned next.',
    stack: 'Next.js · Express · Firebase Auth · Firestore',
    links: [{ label: 'Live product', href: 'https://gate-mate.vercel.app' }, { label: 'GitHub', href: 'https://github.com/diksad01/GateMate' }],
  },
  {
    number: '02',
    name: 'PaidSafe',
    type: 'Crew lead · Crew Meridian',
    description: 'AI-powered escrow and milestone-contract platform for African freelancers. Shipped in six weeks for The Build 2026 with co-founders in Kenya and Ethiopia; placed 5th of 43 African teams.',
    stack: 'React · Vite · TypeScript · Node.js · Express · Firebase · Flutterwave · OpenRouter',
    links: [],
  },
  {
    number: '03',
    name: 'Hinata Nexus Prime',
    type: 'Aquamy product',
    description: 'A security-first AI platform with a prompt-injection firewall, token-based metering and an admin command center — built to make powerful AI systems safer to operate.',
    stack: 'Next.js · Firebase · OpenRouter',
    links: [],
  },
]

const smallerBuilds = ['ForgeIDE', 'VaultKit', 'SomniWatch', 'After Dark', 'QR Meal Verification']

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return <p className="section-label"><span>{index}</span>{children}</p>
}

export default function Page() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Saddiq Musa Adam home">SMA<span>/</span>01</a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#credentials">Credentials</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-status" href="#contact"><span className="status-dot" />Available for select work</a>
      </header>

      <section id="top" className="hero section-shell">
        <div className="hero-kicker"><span className="eyebrow-mark">//</span> Abuja, Nigeria · Cybersecurity × Software</div>
        <h1>Saddiq<br /><em>Musa Adam</em></h1>
        <div className="hero-bottom">
          <p className="hero-intro">Cybersecurity practitioner and full-stack developer who finds weaknesses in systems, then builds products that don't have them.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">See the work <ArrowUpRight aria-hidden="true" /></a><a className="button button-ghost" href="#contact">Get in touch <ArrowUpRight aria-hidden="true" /></a></div>
        </div>
        <div className="proof-grid" aria-label="Proof points">
          <div><strong>01</strong><span>Cybersecurity degree<br />completed · Miva Open University</span></div>
          <div><strong>04</strong><span>Industry certifications<br />and counting</span></div>
          <div><strong>05<span className="proof-small"> / 43</span></strong><span>The Build 2026<br />African teams · Crew Meridian</span></div>
        </div>
      </section>

      <section id="work" className="section-shell section-block">
        <SectionLabel index="01">Selected work</SectionLabel>
        <div className="section-heading"><h2>Built for the<br /><span>real world.</span></h2><p>Products where security is not a line item at the end — it is part of the architecture from the first commit.</p></div>
        <div className="projects-list">
          {projects.map((project) => <article className="project-card" key={project.name}><div className="project-number">{project.number}</div><div className="project-main"><div className="project-meta"><span>{project.type}</span><span className="project-line" /></div><h3>{project.name}</h3><p>{project.description}</p><p className="stack">{project.stack}</p>{project.links.length > 0 && <div className="project-links">{project.links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight aria-hidden="true" /></a>)}</div>}</div></article>)}
        </div>
        <div className="smaller-builds"><div><span className="mini-label">Also in the lab</span><h3>Smaller builds<span className="accent">.</span></h3></div><div className="build-tags">{smallerBuilds.map((build) => <span key={build}>{build}</span>)}</div></div>
      </section>

      <section id="credentials" className="section-shell section-block credentials-section">
        <SectionLabel index="02">Credentials</SectionLabel>
        <div className="credentials-grid"><div><h2>Trust is<br /><span>earned.</span></h2><p className="credential-note">A practical security foundation, tested in production and in the field.</p></div><div className="credential-content"><div className="credential-row"><span className="row-label">Education</span><div><h3>Cybersecurity · Miva Open University</h3><p>Degree completed. Undergraduate thesis: a prompt-injection firewall built in Python and Flask, completed and defended.</p><h3>Computer Science</h3></div></div><div className="credential-row"><span className="row-label">Experience</span><div><h3>Director · Aquamy Integrated Solutions Ltd</h3><p>Abuja — web development, cybersecurity services and digital training.</p><h3>SIWES · Digital Encode Limited</h3><p>Lagos / remote — GRC work covering PCI DSS, ISO 27001, VAPT and API security.</p></div></div><div className="credential-row"><span className="row-label">In progress</span><div className="cert-pills"><span>CompTIA Security+</span><span>Microsoft SC-900</span><span>eJPT</span></div></div><div className="credential-row certifications"><span className="row-label">Certifications</span><div className="cert-list"><details><summary><span>Introduction to Cybersecurity</span><small>Cisco Networking Academy · Jul 4 2026</small></summary><p>Foundational cybersecurity concepts, threats and defensive practices.</p></details><details><summary><span>Operating Systems Basics</span><small>Cisco Networking Academy via Miva · Nov 22 2025</small></summary><p>Operating system fundamentals and practical administration concepts.</p></details><details><summary><span>API Security Fundamentals '25</span><small>APIsec University · Nov 9 2025 · Verify credential</small></summary><p><a href="https://www.credly.com/badges/31309eaa-1815-4c66-87b2-5ceca8019905" target="_blank" rel="noreferrer">View credential on Credly <ArrowUpRight aria-hidden="true" /></a></p></details><details><summary><span>PCI Compliance (Foundation)</span><small>Qualys · Jun 26 2025</small></summary><p>PCI DSS fundamentals and payment security compliance.</p></details></div></div></div></div>
      </section>

      <section className="section-shell section-block skills-section"><SectionLabel index="03">Capabilities</SectionLabel><div className="skills-grid"><div><h2>Three ways<br />I think.</h2></div><div className="skill-column"><ShieldCheck aria-hidden="true" /><h3>Security</h3><p>Penetration testing<br />Vulnerability scanning / VAPT<br />API security<br />PCI DSS & ISO 27001 compliance<br />Prompt-injection defense<br />Kali Linux / Linux administration</p></div><div className="skill-column"><Terminal aria-hidden="true" /><h3>Engineering</h3><p>React · Vite · TypeScript<br />Next.js · Node.js · Express<br />Python · Flask<br />Firebase / Firestore<br />Electron</p></div><div className="skill-column"><span className="ai-mark">AI</span><h3>AI-augmented development</h3><p>Directing AI agents for production code<br />Antigravity IDE · GitHub Copilot<br />OpenRouter model routing<br />Ollama</p></div></div></section>

      <section id="contact" className="contact-section"><div className="section-shell contact-inner"><SectionLabel index="04">Contact / Aquamy</SectionLabel><div className="contact-grid"><div><h2>Let's build<br /><em>something<br />resilient.</em></h2></div><div className="contact-copy"><p>Aquamy Integrated Solutions Ltd helps ambitious teams ship better on the web, reduce security risk and train the people behind the systems.</p><div className="contact-links"><a href="mailto:musaadamsaddiq@gmail.com"><Mail aria-hidden="true" />musaadamsaddiq@gmail.com</a><a href="https://github.com/diksad01" target="_blank" rel="noreferrer"><Github aria-hidden="true" />github.com/diksad01</a><a href="https://www.linkedin.com/in/saddiq-musa-adam-a17a6121a" target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" />LinkedIn / Saddiq Musa Adam</a><a href="https://wa.me/2348068258313" target="_blank" rel="noreferrer"><MapPin aria-hidden="true" />WhatsApp · 08068283513</a><a href="https://www.instagram.com/diksad01" target="_blank" rel="noreferrer"><Instagram aria-hidden="true" />Instagram / @diksad01</a></div></div></div><footer><span>© {new Date().getFullYear()} Saddiq Musa Adam</span><span>Built in Abuja · Aquamy Integrated Solutions Ltd</span><a href="#top">Back to top ↑</a></footer></div></section>
    </main>
  )
}

export const dynamic = 'force-static'

export function generateMetadata() { return undefined }
