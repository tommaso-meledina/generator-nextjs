'use client';
import React, { FC } from 'react';
import styles from './TemplateName.module.css';

interface TemplateNameProps {
  params?: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

const TemplateName: FC<TemplateNameProps> = () => (
  <div data-testid='TemplateName'>TemplateName Component</div>
);

export default TemplateName;
