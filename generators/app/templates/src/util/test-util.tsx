import { render, RenderOptions } from '@testing-library/react';
import { ReactNode } from 'react';

import { NextIntlClientProvider } from 'next-intl';
import messages from '../../public/locales/it.json';
import Locales from '@/constants/Locales';

const providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <NextIntlClientProvider locale={Locales.DEFAULT} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
};

function renderWithIntl(
  ui: ReactNode,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, { wrapper: providers, ...options });
}

export { messages, renderWithIntl };
