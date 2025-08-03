import React from 'react';
import { act, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ErrorDisplay from './ErrorDisplay';
import { renderWithIntl, messages } from '@/util/test-util';
import { useErrorStore } from '@/store/errorStore';

describe('<ErrorDisplay />', () => {
  const { setState } = useErrorStore;
  test('it should mount', () => {
    renderWithIntl(<ErrorDisplay />);

    const errorDisplay = screen.getByTestId('ErrorDisplay');

    expect(errorDisplay).toBeInTheDocument();
  });

  test('renders error message when there is an error in the store', () => {
    setState({
      error: new Error('Test Error'),
      setError: jest.fn(),
      clearError: jest.fn()
    });
    renderWithIntl(<ErrorDisplay />);

    expect(screen.getByText(': Test Error')).toBeInTheDocument();
    expect(screen.getByTestId('ErrorDisplay')).toBeInTheDocument();
  });

  test('renders default error message when there is an error in the store with no message', () => {
    setState({
      error: new Error(),
      setError: jest.fn(),
      clearError: jest.fn()
    });
    renderWithIntl(<ErrorDisplay />);
    // Verifica che l'errore venga visualizzato
    expect(screen.getByText(messages.error.BOX_MESSAGE)).toBeInTheDocument();
    expect(screen.getByTestId('ErrorDisplay')).toBeInTheDocument();
  });

  test('dismiss button is visible', async () => {
    renderWithIntl(<ErrorDisplay />);

    const dismissButton = screen.getByText(messages.global.DISMISS);
    expect(dismissButton).toBeInTheDocument();
  });
});

describe('useErrorStore', () => {
  const { setState } = useErrorStore;
  it('should set the error using clearError', () => {
    const { clearError } = useErrorStore.getState();

    const error = new Error('Test error');
    setState({ error: error });

    act(() => {
      clearError();
    });
    expect(clearError).toHaveBeenCalled();
    expect(screen.queryByText('Test error')).not.toBeInTheDocument();
  });
});
