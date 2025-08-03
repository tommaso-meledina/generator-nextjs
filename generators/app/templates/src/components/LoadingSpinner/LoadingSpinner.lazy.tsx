import React, { lazy, Suspense, FC } from 'react';
import { LoadingSpinnerProps } from './LoadingSpinner';

const LazyLoadingSpinner = lazy(() => import('./LoadingSpinner'));

const LoadingSpinner: FC<LoadingSpinnerProps> = (props) => (
  <Suspense fallback={null}>
    <LazyLoadingSpinner {...props} />
  </Suspense>
);

export default LoadingSpinner;
