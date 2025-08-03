import React, { lazy, Suspense } from 'react';

const LazyPage2 = lazy(() => import('./Page2'));

const Page2 = ({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => (
  <Suspense fallback={null}>
    <LazyPage2 params={params} searchParams={searchParams} />
  </Suspense>
);

export default Page2;
