import React from 'react';
import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LoadingSpinner from './LoadingSpinner';
import { renderWithIntl } from '@/util/test-util';

describe('<LoadingSpinner />', () => {
  test('it should mount', () => {
    renderWithIntl(<LoadingSpinner />);

    const loadingSpinner = screen.getByTestId('LoadingSpinner');

    expect(loadingSpinner).toBeInTheDocument();
  });
});
