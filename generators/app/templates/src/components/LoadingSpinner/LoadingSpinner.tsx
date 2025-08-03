'use client';
import React, { FC } from 'react';
import styles from './LoadingSpinner.module.css';

export interface LoadingSpinnerProps {
  show: boolean;
}

const LoadingSpinner: FC<LoadingSpinnerProps> = (
  props: LoadingSpinnerProps
) => {
  return props.show ? (
    <div
      data-testid='LoadingSpinner'
      className={styles.loadingSpinnerContainer}>
      <div className={styles.loadingSpinner}></div>
    </div>
  ) : (
    <></>
  );
};

export default LoadingSpinner;
