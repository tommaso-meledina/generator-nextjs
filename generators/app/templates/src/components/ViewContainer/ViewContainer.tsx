'use client';
import React, { FC } from 'react';
import styles from './ViewContainer.module.css';
import ErrorDisplay from '../ErrorDisplay/ErrorDisplay';
import { Col } from 'react-bootstrap';
import { ErrorBoundary } from 'react-error-boundary';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export interface ViewContainerProps {
  children: React.ReactNode;
}

export function fallbackRender() {
  // Call resetErrorBoundary() to reset the error boundary and retry the render.
  return (
    <Col sm={12} md={9}>
      <ErrorDisplay />
    </Col>
  );
}

const ViewContainer: FC<ViewContainerProps> = (props: ViewContainerProps) => {
  const g = useTranslations('global');
  return (
    <div data-testid='ViewContainer' className={styles.viewContainer}>
      <ErrorBoundary fallbackRender={fallbackRender}>
        <Link href='/'>{g('HOME_LINK')}</Link>
        <ErrorDisplay />
        {props.children}
      </ErrorBoundary>
    </div>
  );
};

export default ViewContainer;
