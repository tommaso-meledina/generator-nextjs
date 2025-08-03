import { Logging } from '@/util/logging';
import { NextRequest, NextResponse } from 'next/server';
import promClient from 'prom-client';

const LOGGER = Logging.getLogger('api/metrics/[slug]/route');

const validateParams = (searchParams: URLSearchParams): void => {
  for (const param of ['type', 'action']) {
    if (!searchParams.has(param)) {
      throw new Error(`Missing required search param ${param}`);
    }
  }
};

const updateMetric = (
  metricType: string,
  metricName: string,
  action: string,
  labels: Record<string, string> | null,
  selectedMetric: promClient.Metric<string>
): void => {
  switch (metricType) {
    case 'COUNTER': {
      if (action === 'INCREASE') {
        const hasLabels: boolean = !!(labels && Object.keys(labels).length > 0);

        LOGGER.debug(
          `Increasing counter metric ${metricName}${hasLabels ? ` with labels ${JSON.stringify(labels)}` : ''}`
        );
        if (hasLabels) {
          (selectedMetric as promClient.Counter).inc(labels!);
        } else {
          (selectedMetric as promClient.Counter).inc();
        }
      } else {
        throw new Error(
          `Unhandled action ${action} for metric type ${metricType}`
        );
      }
      break;
    }
    case 'GAUGE': {
      throw new Error(
        `${metricType} is a legitimate metric type, but the corresponding logic hasn't been implemented yet`
      );
    }
    default: {
      throw new Error(`Unhandled type ${metricType}`);
    }
  }
};

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    validateParams(req.nextUrl.searchParams);
  } catch (e: unknown) {
    LOGGER.error((e as Error).message);
    return NextResponse.json(
      { message: (e as Error).message },
      { status: 400 }
    );
  }

  const metricName = (await params).slug;

  if (!metricName) {
    return NextResponse.json(
      { message: `Missing metric name as path param` },
      { status: 400 }
    );
  }

  const metricType = req.nextUrl.searchParams.get('type')!;
  const action = req.nextUrl.searchParams.get('action')!;
  const labels: Record<string, string> | null = await req.json();

  const selectedMetric = promClient.register.getSingleMetric(metricName);

  if (!selectedMetric) {
    const returnMessage = `Metric ${metricName} does not exist`;
    LOGGER.error(returnMessage);
    return NextResponse.json({ message: returnMessage }, { status: 404 });
  }

  try {
    updateMetric(metricType, metricName, action, labels, selectedMetric);
  } catch (e: unknown) {
    LOGGER.error((e as Error).message);
    return NextResponse.json(
      {
        message: (e as Error).message
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ message: `Ok` }, { status: 200 });
}

export const revalidate = 0;
