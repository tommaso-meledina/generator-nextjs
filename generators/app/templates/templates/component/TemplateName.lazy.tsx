import React, { lazy, Suspense, FC } from 'react';
import { TemplateNameProps } from './TemplateName';

const LazyTemplateName = lazy(() => import('./TemplateName'));

const TemplateName: FC<TemplateNameProps> = (props) => (
  <Suspense fallback={null}>
    <LazyTemplateName {...props} />
  </Suspense>
);

export default TemplateName;
