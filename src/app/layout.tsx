import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Jamshidbek | Senior Backend Engineer',
  description: 'Portfolio of Jamshidbek Boynazarov - Senior Backend Engineer specializing in scalable systems, Go, and clean architecture.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jamshid.dev',
    title: 'Jamshidbek | Senior Backend Engineer',
    description: 'Building scalable backend systems and real-world digital products.',
    siteName: 'Jamshidbek Boynazarov',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={cn(inter.className, 'min-h-screen bg-background font-sans antialiased')}>
        {children}
      </body>
    </html>
  )
}
