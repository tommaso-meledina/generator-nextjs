import { registerOTel } from '@vercel/otel';
import { register } from './instrumentation';
import { collectDefaultMetrics } from 'prom-client';

describe('Instrumentation register function', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = originalEnv;
    jest.clearAllMocks();
  });

  it('should register OTEL and collect default metrics when NEXT_RUNTIME is nodejs', async () => {
    process.env.NEXT_RUNTIME = 'nodejs';
    process.env.OTEL_SERVICE_NAME = 'test-service';
    process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT = 'http://test-endpoint';

    await register();

    expect(registerOTel).toHaveBeenCalledWith({ serviceName: 'test-service' });
    expect(collectDefaultMetrics).toHaveBeenCalledTimes(1);
  });

  it('should not register OTEL when NEXT_RUNTIME is not nodejs', async () => {
    process.env.NEXT_RUNTIME = 'edge';

    await register();

    expect(registerOTel).not.toHaveBeenCalled();
    expect(collectDefaultMetrics).not.toHaveBeenCalled();
  });
});
