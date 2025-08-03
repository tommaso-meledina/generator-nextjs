'use client';
import React, { FC } from 'react';
import { useErrorStore } from '@store/errorStore';
import { useTranslations } from 'next-intl';
import { Button, Col, Row } from 'react-bootstrap';
import styles from './ErrorDisplay.module.css';

export interface ErrorDisplayProps {}

const ErrorDisplay: FC<ErrorDisplayProps> = () => {
  const t = useTranslations('error');
  const g = useTranslations('global');
  const error = useErrorStore((state) => state.error);
  const clearError = useErrorStore((state) => state.clearError);

  return (
    <div data-testid='ErrorDisplay'>
      {error && (
        <Row className={styles.errorDisplayContainer}>
          <Col md='8'>
            <strong>{t('BOX_MESSAGE')}</strong>
            {error?.message ? `: ${error.message}` : ''}
          </Col>
          <Col md='4' className='text-md-end'>
            <Button size='sm' onClick={clearError}>
              {g('DISMISS')}
            </Button>
          </Col>
        </Row>
      )}
    </div>
  );
};

export default ErrorDisplay;
