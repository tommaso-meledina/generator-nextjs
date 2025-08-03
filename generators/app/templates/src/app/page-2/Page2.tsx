'use client';
import React, { FC } from 'react';
import sharedStyle from '@styles/shared.module.css';
import styles from './Page2.module.css';
import classNames from 'classnames';
import { Button } from 'react-bootstrap';
import { useTranslations } from 'next-intl';
import { useErrorStore } from '@/store/errorStore';

interface Page2Props {
  params?: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

const Page2: FC<Page2Props> = () => {
  const p2 = useTranslations('page2');

  const triggerError = () => {
    const setError = useErrorStore.getState().setError;
    setError(new Error(p2('SAMPLE_ERROR')));
  };

  return (
    <div
      data-testid='Page1'
      className={classNames(sharedStyle.pageContainer, styles.page1Container)}>
      <Button onClick={triggerError} className={styles.fetchButton}>
        {p2('TRIGGER_ERROR_BUTTON')}
      </Button>
    </div>
  );
};

export default Page2;
