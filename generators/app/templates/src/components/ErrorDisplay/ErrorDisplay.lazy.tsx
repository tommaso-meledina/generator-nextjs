import React, { lazy, Suspense, FC } from 'react';
import { ErrorDisplayProps } from './ErrorDisplay';

const LazyErrorDisplay = lazy(() => import('./ErrorDisplay'));

const ErrorDisplay: FC<ErrorDisplayProps> = (props) => (
  <Suspense fallback={null}>
    <LazyErrorDisplay {...props} />
  </Suspense>
);

export default ErrorDisplay;
