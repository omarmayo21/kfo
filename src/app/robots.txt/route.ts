import { NextResponse } from 'next/server';
import { getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

/**
 * Review hosts (the sandbox) get a disallow-all robots.txt. Every other host,
 * including production, gets the normal allow-all rules plus the sitemap.
 * Keep this list in step with REVIEW_HOSTS in next.config.mjs.
 */
const REVIEW_HOSTS = (process.env.REVIEW_HOSTS ?? 'kfo-sand.vercel.app')
  .split(',')
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

export function GET(request: Request) {
  const rawHost = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? '';
  const host = rawHost.split(':')[0].trim().toLowerCase();
  const isReview = REVIEW_HOSTS.includes(host);

  const body = isReview
    ? ['User-agent: *', 'Disallow: /', ''].join('\n')
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${getSiteUrl()}/sitemap.xml`, ''].join('\n');

  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store, must-revalidate'
    }
  });
}
