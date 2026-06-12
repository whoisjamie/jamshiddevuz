import type { Metadata } from 'next'
import '@/app/globals.css'
import { NextIntlClientProvider } from 'next-intl';
import { SiteHeader } from '@/components/common/SiteHeader'
import { SiteFooter } from '@/components/common/SiteFooter'
import { PageNavigator } from '@/components/common/PageNavigator'
import { StructuredData } from '@/components/common/StructuredData'
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/navigation';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return pageMetadata(t('title'), t('description'), locale);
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
      <body className="min-h-screen bg-background font-sans antialiased">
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
