import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_BUILD_DIR || '.next',
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440],
    imageSizes: [160, 204, 256, 384, 512]
  },
  async headers() {
    return [
      {
        source: '/fonts/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
        ]
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'" },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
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
