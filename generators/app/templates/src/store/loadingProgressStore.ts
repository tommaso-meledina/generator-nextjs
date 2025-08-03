import { create } from 'zustand';

interface LoadingProgressState {
  loading: boolean;
  setLoadingProgress: (loading: boolean) => void;
}

const useLoadingProgressStore = create<LoadingProgressState>((set) => ({
  loading: false,
  setLoadingProgress: (loadingValue: boolean) => {
    set(() => ({ loading: loadingValue }));
  }
}));

export default useLoadingProgressStore;
