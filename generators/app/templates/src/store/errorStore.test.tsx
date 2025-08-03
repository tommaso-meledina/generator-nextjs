import { act } from 'react';
import { useErrorStore } from './errorStore';

describe('useErrorStore', () => {
  const { setState, getState } = useErrorStore;
  it('should set the error using clearError', () => {
    const { clearError } = useErrorStore.getState();

    const error = new Error('Test error');
    setState({ error: error });

    act(() => {
      clearError();
    });
    expect(getState().error).toBeNull();
  });
  it('should set the error using setError', () => {
    const { setError } = useErrorStore.getState();
    const error = new Error('Test error');

    act(() => {
      setError(error);
    });

    expect(getState().error).toEqual(error);
  });
});
