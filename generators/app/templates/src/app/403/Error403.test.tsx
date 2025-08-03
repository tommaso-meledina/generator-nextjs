import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Error403 from './Error403';

describe('<Error403 />', () => {
  test('it should mount', () => {
    render(<Error403 />);

    const error403 = screen.getByTestId('Error403');

    expect(error403).toBeInTheDocument();
  });
});
