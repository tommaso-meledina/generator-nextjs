import { Foo } from '@/model/example/Foo';
import { getFoos } from './fooService';

describe('fooService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should relay a list of bank account types, when the invocation of the GET method to the internal resource is executed correctly', async () => {
    const mockedSuccessResponse = {
      data: [] as Foo[]
    };

    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockedSuccessResponse)
      })
    ) as jest.Mock;

    const getFoosResponse = await getFoos();
    expect(getFoosResponse).toBe(mockedSuccessResponse);
  });
});
