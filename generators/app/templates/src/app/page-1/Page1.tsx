'use client';
import React, { FC, useState } from 'react';
import sharedStyle from '@styles/shared.module.css';
import styles from './Page1.module.css';
import { Button } from 'react-bootstrap';
import { useTranslations } from 'next-intl';
import { executeInvocation } from '@/services/httpUtils';
import { Foo } from '@/model/example/Foo';
import classNames from 'classnames';

interface Page1Props {
  params?: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

const Page1: FC<Page1Props> = () => {
  const p1 = useTranslations('page1');
  const [fetchResult, setFetchResult] = useState<string>('');
  const fetchFoos = async () => {
    const result = await executeInvocation<{ data: Foo[] }>(async () => {
      return await fetch('/api/foos');
    });
    setFetchResult(JSON.stringify(result));
  };

  return (
    <div
      data-testid='Page1'
      className={classNames(sharedStyle.pageContainer, styles.page1Container)}>
      <Button onClick={fetchFoos} className={styles.fetchButton}>
        {p1('FETCH_BUTTON')}
      </Button>
      <div>
        <div>
          <b>{p1('FETCH_RESULT')}</b>
        </div>
        <div>{fetchResult}</div>
      </div>
    </div>
  );
};

export default Page1;
