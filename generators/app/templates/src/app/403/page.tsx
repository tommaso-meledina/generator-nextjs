import React, { lazy, Suspense } from 'react';

const LazyError403 = lazy(() => import('./Error403'));

const Error403 = ({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => (
  <Suspense fallback={null}>
    <LazyError403 params={params} searchParams={searchParams} />
  </Suspense>
);

export default Error403;
