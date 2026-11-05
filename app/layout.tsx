import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://saddiqmusa.tech'),
  title: {
    default: 'Saddiq Musa Adam | Cybersecurity Practitioner & Full-Stack Engineer',
    template: '%s | Saddiq Musa Adam',
  },
  description:
    'Official portfolio of Saddiq Musa Adam (Diksad) — Cybersecurity Practitioner, Computer Scientist, and Full-Stack Engineer based in Abuja, Nigeria. Director at Aquamy Integrated Solutions Ltd. Builder of GateMate, Senator Barau I. Jibrin portal, Enyimba FM 94.3, AbiaVotes, PaidSafe, and security-first web architectures.',
  keywords: [
    'Saddiq Musa Adam',
    'Diksad',
    'saddiqmusa.tech',
    'Cybersecurity Practitioner Abuja',
    'Full-Stack Developer Nigeria',
    'Computer Science Degree',
    'Miva Open University',
    'Aquamy Integrated Solutions Ltd',
    'GateMate',
    'Senator Barau I. Jibrin',
    'senatorbarau.com.ng',
    'Enyimba FM 94.3',
    'enyimbafm.com',
    'AbiaVotes',
    'abiavotes.com',
    'PaidSafe',
    'Asiwaju Tsunami',
    'Prince Paul Ikonne',
    'Prompt Injection Firewall',
    'Application Security',
    'Penetration Testing',
    'API Security',
  ],
  authors: [{ name: 'Saddiq Musa Adam', url: 'https://saddiqmusa.tech' }],
  creator: 'Saddiq Musa Adam',
  publisher: 'Aquamy Integrated Solutions Ltd',
  alternates: {
    canonical: 'https://saddiqmusa.tech',
  },
  openGraph: {
    title: 'Saddiq Musa Adam | Cybersecurity Practitioner & Full-Stack Engineer',
    description:
      'Official portfolio of Saddiq Musa Adam — Cybersecurity Practitioner and Full-Stack Engineer based in Abuja, Nigeria. Building resilient web systems and AI defenses.',
    type: 'profile',
    url: 'https://saddiqmusa.tech',
    siteName: 'Saddiq Musa Adam',
    locale: 'en_NG',
    images: [
      {
        url: '/profile-saddiq.jpg',
        width: 800,
        height: 1000,
        alt: 'Saddiq Musa Adam - Cybersecurity Practitioner and Full-Stack Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saddiq Musa Adam | Cybersecurity Practitioner & Full-Stack Engineer',
    description:
      'Cybersecurity practitioner and full-stack software engineer based in Abuja, Nigeria. Director at Aquamy Integrated Solutions Ltd.',
    images: ['/profile-saddiq.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/logo-sma.jpg' },
    ],
    apple: [
      { url: '/logo-sma.jpg' },
    ],
    shortcut: '/logo-sma.jpg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#05070d',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-cyan-500/30 selection:text-white">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
