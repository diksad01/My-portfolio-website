import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Saddiq Musa Adam | Cybersecurity Practitioner and Full-Stack Developer in Abuja',
  description: 'Saddiq Musa Adam is a cybersecurity practitioner and full-stack developer in Abuja, Nigeria, and Director at Aquamy Integrated Solutions Ltd. Explore GateMate, PaidSafe and security-first products.',
  keywords: ['Saddiq Musa Adam', 'Diksad01', 'cybersecurity practitioner Abuja', 'full-stack developer Nigeria', 'Aquamy Integrated Solutions', 'GateMate', 'PaidSafe'],
  authors: [{ name: 'Saddiq Musa Adam' }],
  alternates: { canonical: '/' },
  openGraph: { title: 'Saddiq Musa Adam | Cybersecurity Practitioner and Full-Stack Developer in Abuja', description: 'Cybersecurity, software and security-first product engineering from Abuja, Nigeria.', type: 'profile', url: '/', siteName: 'Saddiq Musa Adam', locale: 'en_NG' },
  twitter: { card: 'summary_large_image', title: 'Saddiq Musa Adam | Cybersecurity × Software', description: 'Cybersecurity practitioner and full-stack developer based in Abuja, Nigeria.' },
  robots: { index: true, follow: true },
}
export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#080b10', width: 'device-width', initialScale: 1 }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html> }
