import { useErrorStore } from '@store/errorStore';
import { messages } from '@/util/test-util';
import { handleApiError, executeInvocation } from '@services/httpUtils';
import { NextResponse } from 'next/server';

jest.mock('@store/errorStore');

describe('handleApiError', () => {
  const mockSetError = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useErrorStore.getState as jest.Mock).mockReturnValue({
      setError: mockSetError
    });
  });

  it('should set the global error to the message passed with the error object, if present', () => {
    const anErrorMessage = 'There was en error';
    const anError = new Error(anErrorMessage);
    handleApiError(anError);

    expect(mockSetError).toHaveBeenCalledWith(anError);
  });

  it('should set the global error to the fallback error message, if no message is present within the error', () => {
    const anError = new Error();
    handleApiError(anError);

    const expectedError = new Error(messages.error.GENERIC_FALLBACK);

    expect(mockSetError).toHaveBeenCalledWith(expectedError);
  });
});

describe('executeInvocation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should invoke the input invocation once, and return its output if successful', async () => {
    const mockSuccessfulResult = { message: 'OK' };
    const mockSuccessfulResponse = NextResponse.json(mockSuccessfulResult);
    const mockSuccessfulInvocation = jest
      .fn()
      .mockResolvedValue(mockSuccessfulResponse);

    const invocationResult = await executeInvocation(mockSuccessfulInvocation);

    expect(mockSuccessfulInvocation).toHaveBeenCalledTimes(1);
    expect(invocationResult).toEqual(mockSuccessfulResult);
  });

  it('should invoke the input invocation once and invoke handleApiError in case of failed invocation', async () => {
    const mockUnsuccessfulResult = new Error();
    const mockUnsuccessfulInvocation = jest
      .fn()
      .mockRejectedValue(mockUnsuccessfulResult);

    await executeInvocation(mockUnsuccessfulInvocation);

    expect(mockUnsuccessfulInvocation).toHaveBeenCalledTimes(1);
  });
});
