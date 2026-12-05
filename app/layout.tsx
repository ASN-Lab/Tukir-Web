import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Providers from './providers'
import { Analytics } from '@vercel/analytics/next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tukir - Smart Bus Parking Assistant',
  description: 'IoT Management System for Smart Bus Parking & Fleet Monitoring',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://tukir-backend.wasmer.app" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://tukir-backend.wasmer.app" />
      </head>
      <body className={inter.className}>
        <main aria-label="Tukir dashboard application">
          <Providers>{children}</Providers>
        </main>
        <Analytics />
      </body>
    </html>
  )
}
