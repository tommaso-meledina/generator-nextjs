import { useErrorStore } from '@store/errorStore';
import { messages } from '@/util/test-util';
import useLoadingProgressStore from '@/store/loadingProgressStore';
import { Logging } from '@/util/logging';

const LOGGER = Logging.getLogger('api/products/route.ts');

export const handleApiError = (error: unknown) => {
  const setError = useErrorStore.getState().setError;
  const errorMessage =
    (error as Error).message || messages.error.GENERIC_FALLBACK;
  LOGGER.warn(errorMessage);
  setError(new Error(errorMessage));
};

export const executeInvocation = async <T>(
  invocation: (request?: Record<string, string>) => Promise<Response>
): Promise<T | undefined> => {
  useLoadingProgressStore.setState({ loading: true });
  try {
    const response = (await (await invocation()).json()) as T;
    useLoadingProgressStore.setState({ loading: false });
    return response;
  } catch (error) {
    useLoadingProgressStore.setState({ loading: false });
    handleApiError(error);
  }
};
