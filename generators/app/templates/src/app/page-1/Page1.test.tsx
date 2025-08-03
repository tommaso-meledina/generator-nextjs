import React from 'react';
import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Page1 from './Page1';
import { renderWithIntl } from '@/util/test-util';

describe('<Page1 />', () => {
  test('it should mount', () => {
    renderWithIntl(<Page1 />);

    const page1 = screen.getByTestId('Page1');

    expect(page1).toBeInTheDocument();
  });
});
