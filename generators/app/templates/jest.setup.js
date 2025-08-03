// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

const mockUseRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  prefetch: jest.fn(),
  isFallback: false
};
const mockUseSearchParams = {
  get: () => {},
  query: {
    taskId: 'testId'
  }
};

const mockPromClient = {
  register: {
    registerMetric: jest.fn(),
    metrics: jest.fn().mockResolvedValue('mocked-metrics'),
    contentType: 'text/plain',
    getSingleMetric: jest.fn()
  },
  collectDefaultMetrics: jest.fn(),
  Counter: jest.fn().mockImplementation(() => ({ inc: jest.fn() }))
};

const mockVercelOtel = {
  registerOTel: jest.fn()
};

jest.mock('next/navigation', () => ({
  __esModule: true,
  useRouter: jest.fn(() => mockUseRouter),
  useSearchParams: jest.fn(() => mockUseSearchParams),
  usePathname: jest.fn()
}));

jest.mock('prom-client', () => {
  return mockPromClient;
});

jest.mock('@vercel/otel', () => mockVercelOtel);
