import React from 'react';
import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ViewContainer from './ViewContainer';
import { renderWithIntl } from '@/util/test-util';

describe('<ViewContainer />', () => {
  test('it should mount', () => {
    renderWithIntl(<ViewContainer />);

    const viewContainer = screen.getByTestId('ViewContainer');

    expect(viewContainer).toBeInTheDocument();
  });
});
