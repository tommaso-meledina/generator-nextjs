import { registerOTel } from '@vercel/otel';
import { Logging } from './util/logging';

const FALLBACK_METRICS_PREFIX = '<%= projectNameLowerSnake %>_';

const LOGGER = Logging.getLogger('instrumentation');

export const CUSTOM_METRICS = {
  PAGE_VISITS_COUNT: `${FALLBACK_METRICS_PREFIX}page_visits_count`
};

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const METRICS_PREFIX =
      process.env.EXPORTED_METRICS_PREFIX ?? FALLBACK_METRICS_PREFIX;

    registerOTel({ serviceName: process.env.OTEL_SERVICE_NAME });
    LOGGER.info(
      `OTEL SDK has been registered with OTEL_EXPORTER_OTLP_TRACES_ENDPOINT = ${process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT}`
    );
    const promClient = await import('prom-client');
    LOGGER.info('Configuring instrumentation');

    LOGGER.info('Configuring default prom metrics');
    promClient.collectDefaultMetrics({ prefix: METRICS_PREFIX });

    LOGGER.info('Configuring custom prom metrics');
    promClient.register.registerMetric(
      new promClient.Counter({
        name: CUSTOM_METRICS.PAGE_VISITS_COUNT,
        help: 'Counts the visits for each individual page',
        labelNames: ['page']
      })
    );
  }
}
