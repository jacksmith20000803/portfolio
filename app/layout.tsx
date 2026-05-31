import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { SiteBackground } from '@/components/site-background'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'Jack Smith | Senior Full Stack Developer',
  description: 'Senior Full Stack Developer specializing in React, Next.js, Node.js, AI Engineering, Cloud Architecture, and DevOps. Building scalable systems and elegant user experiences.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'TypeScript', 'Cloud Architecture', 'AI Engineering'],
  authors: [{ name: 'Jack Smith' }],
  creator: 'Jack Smith',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jacksmith.dev',
    title: 'Jack Smith | Senior Full Stack Developer',
    description: 'Senior Full Stack Developer specializing in React, Next.js, Node.js, AI Engineering, Cloud Architecture, and DevOps.',
    siteName: 'Jack Smith Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jack Smith | Senior Full Stack Developer',
    description: 'Senior Full Stack Developer specializing in React, Next.js, Node.js, AI Engineering, Cloud Architecture, and DevOps.',
    creator: '@jacksmith20000803dev',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1035' },
  ],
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
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <SiteBackground />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
