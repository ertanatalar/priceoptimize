import { PUBLIC_ORIGIN } from '@/lib/publication';

export function GET() {
  return new Response([
    'User-agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /auth/',
    'Disallow: /capture', 'Disallow: /language', 'Disallow: /legal',
    `Sitemap: ${PUBLIC_ORIGIN}/sitemap.xml`, '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
