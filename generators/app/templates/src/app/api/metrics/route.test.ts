import { NextResponse } from 'next/server';
import { GET } from './route';
import { register } from 'prom-client';

describe('GET API Route', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it('should return the metrics and correct headers', async () => {
    const expectedMetrics = 'mocked-metrics';
    const expectedContentType = 'text/plain';

    const response = await GET();

    expect(response).toBeInstanceOf(NextResponse);
    expect(response.headers.get('Content-type')).toBe(expectedContentType);
    const body = await response.text();
    expect(body).toBe(expectedMetrics);
  });

  it('should call register.metrics once', async () => {
    await GET();

    expect(register.metrics).toHaveBeenCalledTimes(1);
  });
});
