import React, { lazy, Suspense } from 'react';

const LazyPage1 = lazy(() => import('./Page1'));

const Page1 = ({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => (
  <Suspense fallback={null}>
    <LazyPage1 params={params} searchParams={searchParams} />
  </Suspense>
);

export default Page1;
