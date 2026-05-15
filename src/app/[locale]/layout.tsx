import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/app/globals.css'
import { cn } from '@/lib/utils'
import { NextIntlClientProvider } from 'next-intl';
import { SiteHeader } from '@/components/common/SiteHeader'
import { SiteFooter } from '@/components/common/SiteFooter'
import { PageNavigator } from '@/components/common/PageNavigator'
import { StructuredData } from '@/components/common/StructuredData'
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/navigation';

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

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body className={cn(inter.className, 'min-h-screen bg-background font-sans antialiased')}>
        <NextIntlClientProvider messages={messages}>
          <div className="flex min-h-screen flex-col">
            <StructuredData />
            <SiteHeader />
            <main className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <PageNavigator />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
