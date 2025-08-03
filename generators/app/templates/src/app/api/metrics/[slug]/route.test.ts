import { NextRequest } from 'next/server';
import { PUT } from './route';
import promClient from 'prom-client';

describe('PUT', () => {
  it('should return a 400 HTTP error if validation fails', async () => {
    const request = new NextRequest('http://someurl.com', {
      method: 'PUT'
    });

    const response = await PUT(request, {
      params: Promise.resolve({ slug: '' })
    });

    expect(response.status).toBe(400);
  });

  it('should return a 400 HTTP error if the metric name path param is missing', async () => {
    const request = new NextRequest(
      'http://someurl.com?type=someType&action=someAction',
      { method: 'PUT' }
    );

    const response = await PUT(request, {
      params: Promise.resolve({ slug: '' })
    });

    expect(response.status).toBe(400);
  });

  it('should return a 404 HTTP error if the metric name path param is present but does not match any registered metric', async () => {
    const request = new NextRequest(
      'http://someurl.com?type=someType&action=someAction',
      { method: 'PUT', body: JSON.stringify({}) }
    );
    (promClient.register.getSingleMetric as jest.Mock).mockReturnValue(
      undefined
    );
    const response = await PUT(request, {
      params: Promise.resolve({ slug: '/metricName' })
    });
    expect(response.status).toBe(404);
  });

  it('should return a 500 HTTP error if an invalid action is provided', async () => {
    const request = new NextRequest(
      'http://someurl.com?type=COUNTER&action=INVALID_ACTION',
      { method: 'PUT', body: JSON.stringify({}) }
    );
    const aMetric = new promClient.Counter({ name: 'aCounter', help: '' });
    (promClient.register.getSingleMetric as jest.Mock).mockReturnValue(aMetric);
    const response = await PUT(request, {
      params: Promise.resolve({ slug: '/metricName' })
    });

    expect(response.status).toBe(500);
  });

  it('should return a 500 HTTP error if an invalid metric type is provided', async () => {
    const request = new NextRequest(
      'http://someurl.com?type=INVALID_TYPE&action=INCREASE',
      { method: 'PUT', body: JSON.stringify({}) }
    );
    const aMetric = new promClient.Counter({ name: 'aCounter', help: '' });
    (promClient.register.getSingleMetric as jest.Mock).mockReturnValue(aMetric);
    const response = await PUT(request, {
      params: Promise.resolve({ slug: '/metricName' })
    });

    expect(response.status).toBe(500);
  });

  it('should return a 500 HTTP error if a valid but not-implemented metric type is provided', async () => {
    const request = new NextRequest(
      'http://someurl.com?type=GAUGE&action=INCREASE',
      { method: 'PUT', body: JSON.stringify({}) }
    );
    const aMetric = new promClient.Counter({ name: 'aCounter', help: '' });
    (promClient.register.getSingleMetric as jest.Mock).mockReturnValue(aMetric);
    const response = await PUT(request, {
      params: Promise.resolve({ slug: '/metricName' })
    });

    expect(response.status).toBe(500);
  });

  it('should return a 200 HTTP response if the metric is updated correctly without specifying labels', async () => {
    const request = new NextRequest(
      'http://someurl.com?type=COUNTER&action=INCREASE',
      { method: 'PUT', body: JSON.stringify({}) }
    );
    const aMetric = new promClient.Counter({ name: 'aCounter', help: '' });
    (promClient.register.getSingleMetric as jest.Mock).mockReturnValue(aMetric);
    const response = await PUT(request, {
      params: Promise.resolve({ slug: '/metricName' })
    });

    expect(response.status).toBe(200);
  });

  it('should return a 200 HTTP response if the metric is updated correctly while also specifying labels', async () => {
    const request = new NextRequest(
      'http://someurl.com?type=COUNTER&action=INCREASE',
      { method: 'PUT', body: JSON.stringify({ labelName: 'labelValue' }) }
    );
    const aMetric = new promClient.Counter({
      name: 'aCounter',
      help: '',
      labelNames: ['labelName']
    });
    (promClient.register.getSingleMetric as jest.Mock).mockReturnValue(aMetric);
    const response = await PUT(request, {
      params: Promise.resolve({ slug: '/metricName' })
    });

    expect(response.status).toBe(200);
  });
});
