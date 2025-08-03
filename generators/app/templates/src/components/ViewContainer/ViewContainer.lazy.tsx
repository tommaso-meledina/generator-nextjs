import React, { lazy, Suspense, FC } from 'react';
import { ViewContainerProps } from './ViewContainer';

const LazyViewContainer = lazy(() => import('./ViewContainer'));

const ViewContainer: FC<ViewContainerProps> = (props) => (
  <Suspense fallback={null}>
    <LazyViewContainer {...props} />
  </Suspense>
);

export default ViewContainer;
