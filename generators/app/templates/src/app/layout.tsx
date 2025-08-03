import localFont from 'next/font/local';
import { headers } from 'next/headers';
import AppContainer from '@/components/AppContainer/AppContainer';
import './globals.css';

import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import buildEnvironment from '@/util/environment-util';
import { AUTHZ_HEADER_KEY } from '@/constants/AppConstants';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '<%= projectNamePascal %>'
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const locale = await getLocale();
  const messages = await getMessages();
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <AppContainer
            userRole={headersList.get(AUTHZ_HEADER_KEY)!}
            environment={buildEnvironment()}>
            {children}
          </AppContainer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
