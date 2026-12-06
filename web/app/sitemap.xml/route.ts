import { PUBLIC_ORIGIN, PUBLIC_PATHS } from '@/lib/publication';

export function GET() {
  const urls = PUBLIC_PATHS.map(path => `<url><loc>${new URL(path, PUBLIC_ORIGIN).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
