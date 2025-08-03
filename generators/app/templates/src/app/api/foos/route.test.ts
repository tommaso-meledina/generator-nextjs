import { dynamic, GET } from './route';

describe('GET API Route', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it('should force a no-cache behaviour', () => {
    expect(dynamic).toBe('force-dynamic');
  });

  it('should relay whatever fetch returned, on a successful GET method invocation', async () => {
    const mockedSuccessResponse = {};

    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockedSuccessResponse)
      })
    ) as jest.Mock;

    expect(await (await GET()).json()).toBe(mockedSuccessResponse);
  });
});
