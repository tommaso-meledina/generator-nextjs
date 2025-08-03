import React, { lazy, Suspense } from 'react';

const LazyTemplateName = lazy(() => import('./TemplateName'));

const TemplateName = ({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => (
  <Suspense fallback={null}>
    <LazyTemplateName params={params} searchParams={searchParams} />
  </Suspense>
);

export default TemplateName;
