import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { MotionProvider } from '@/components/lazy-motion-provider'
import { LazyChatbot } from '@/components/chatbot/lazy-chatbot'
import { LanguageProvider } from '@/components/language-provider'

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter'
});

const SITE_URL = 'https://rizky-portfolio.pages.dev'
const SITE_NAME = 'Rahmad Rizki'
const SITE_TITLE = 'Rahmad Rizki | Full Stack Developer | Software Engineer | Forward Deployed Engineer'
const SITE_DESCRIPTION = 'Full Stack Developer building web, mobile, and AI applications. Interested in Full Stack Developer, Software Engineer, and Forward Deployed Engineer opportunities.'

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ['Rizky Portfolio', 'Rahmad Rizki Portfolio'],
      url: `${SITE_URL}/`,
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      jobTitle: 'Full Stack Developer & Software Engineer',
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ['Full Stack Developer', 'Software Engineer', 'Forward Deployed Engineer', 'React', 'Next.js', 'Node.js', 'AI', 'Indonesia'],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    siteName: SITE_NAME,
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        <LanguageProvider>
          <MotionProvider>
            {children}
            {/* Chatbot dimuat lazy (client-only) agar tidak membebani initial load */}
            <LazyChatbot />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
