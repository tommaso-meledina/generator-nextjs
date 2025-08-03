import React, { lazy, Suspense, FC } from 'react';
import { AppContainerProps } from './AppContainer';

const LazyAppContainer = lazy(() => import('./AppContainer'));

const AppContainer: FC<AppContainerProps> = (props) => (
  <Suspense fallback={null}>
    <LazyAppContainer {...props} />
  </Suspense>
);

export default AppContainer;
