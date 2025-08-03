import { act } from 'react';
import useLoadingProgressStore from './loadingProgressStore';

describe('loadingProgressStore', () => {
  it('should set the loading state accordingly when setLoadingProgress is invoked', () => {
    const { getState } = useLoadingProgressStore;
    act(() => {
      const { setLoadingProgress } = getState();
      setLoadingProgress(true);
    });

    expect(useLoadingProgressStore.getState().loading).toBe(true);
  });
});
