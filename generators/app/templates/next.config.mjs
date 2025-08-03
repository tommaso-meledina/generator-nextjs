import CopyWebpackPlugin from 'copy-webpack-plugin';
import path from 'path';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    instrumentationHook: true,
    serverComponentsExternalPackages: ['prom-client']
  },
  async rewrites() {
    return [
      {
        source: '/v1/metrics',
        destination: '/api/metrics'
      },
      {
        source: '/metrics',
        destination: '/api/metrics'
      }
    ];
  },
  webpack: (config) => {
    // config.resolve.preferRelative = true;
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      cluster: false,
      v8: false,
      http: false,
      https: false,
      zlib: false,
      perf_hooks: false
    };
    return config;
  }
};

export default withNextIntl(nextConfig);
