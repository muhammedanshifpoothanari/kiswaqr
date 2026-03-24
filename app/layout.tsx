import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'KISWA | Connect With Us',
  description: 'Experience ultimate comfort and elegance during your prayers. Scan to explore our premium Islamic essentials.',
  icons: {
    icon: [
      {
        url: '/images/kiswa-logo.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/images/kiswa-logo.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/images/kiswa-logo.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/images/kiswa-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
