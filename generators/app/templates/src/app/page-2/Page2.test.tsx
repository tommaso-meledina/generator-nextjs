import React from 'react';
import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Page2 from './Page2';
import { renderWithIntl } from '@/util/test-util';

describe('<Page2 />', () => {
  test('it should mount', () => {
    renderWithIntl(<Page2 />);

    const page2 = screen.getByTestId('Page2');

    expect(page2).toBeInTheDocument();
  });
});
