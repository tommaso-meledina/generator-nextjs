'use client';
import React, { FC } from 'react';
import styles from './TemplateName.module.css';

export interface TemplateNameProps {}

const TemplateName: FC<TemplateNameProps> = () => (
  <div data-testid='TemplateName'>TemplateName Component</div>
);

export default TemplateName;
