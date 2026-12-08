import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/**
 * Hosts that serve the review copy only (the sandbox). They are kept out of
 * search results with an X-Robots-Tag header and a disallow-all robots.txt.
 * Production hosts are not listed here and are unaffected.
 */
const REVIEW_HOSTS = (process.env.REVIEW_HOSTS ?? 'kfo-sand.vercel.app')
  .split(',')
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/**'
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**'
      }
    ]
  },
  headers: async () => [
    ...REVIEW_HOSTS.map((host) => ({
      source: '/(.*)',
      has: [{ type: 'host', value: host }],
      headers: [
        {
          key: 'X-Robots-Tag',
          value: 'noindex, nofollow, noarchive'
        }
      ]
    })),
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
        }
      ]
    }
  ]
};

export default withNextIntl(nextConfig);
