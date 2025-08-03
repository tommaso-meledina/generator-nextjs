'use client';
import { useTranslations } from 'next-intl';
import React, { FC } from 'react';

interface Error403Props {
  params?: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

const Error403: FC<Error403Props> = () => {
  const e = useTranslations('error');
  return <div data-testid='Error403'>{e('UNAUTHORIZED')}</div>;
};

export default Error403;
