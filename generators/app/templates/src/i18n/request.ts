import { getRequestConfig } from 'next-intl/server';
import Locales from '@/constants/Locales';

export default getRequestConfig(async () => {
  // Provide a static locale, fetch a user setting,
  // read from `cookies()`, `headers()`, etc.
  const locale = Locales.DEFAULT;

  return {
    locale,
    messages: (await import(`../../public/locales/${locale}.json`)).default
  };
});
