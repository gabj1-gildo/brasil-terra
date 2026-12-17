import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    unoptimized: true
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
        ]
      }
    ];
  },
  async redirects() {
    return [
      { source: '/estudos', destination: '/qualidade', permanent: true },
      { source: '/material-po-de-pedra', destination: '/materiais/po-de-pedra', permanent: true },
      { source: '/material-brita-0', destination: '/materiais/brita-0', permanent: true },
      { source: '/material-brita-1', destination: '/materiais/brita-1', permanent: true },
      { source: '/material-bica-corrida', destination: '/materiais/bica-corrida', permanent: true },
      { source: '/material-pedra-de-mao', destination: '/materiais/pedra-de-mao', permanent: true }
    ];
  }
};

export default nextConfig;
