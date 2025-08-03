import React from 'react';
import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TemplateName from './TemplateName';
import { renderWithIntl } from '@/util/test-util';

describe('<TemplateName />', () => {
  test('it should mount', () => {
    renderWithIntl(<TemplateName />);

    const templateName = screen.getByTestId('TemplateName');

    expect(templateName).toBeInTheDocument();
  });
});
