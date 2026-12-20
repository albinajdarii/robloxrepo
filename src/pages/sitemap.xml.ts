import { tools, sections } from '../data/catalog';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

const fixedPaths = [
  '/',
  '/players/',
  '/guides/',
  '/tools/',
  ...tools.map(([slug]) => '/tools/' + slug + '/'),
  ...sections.map((s) => '/' + s.slug + '/'),
  '/authors/albin-ajdari/',
  '/updates/',
  '/about/',
  '/editorial/',
  '/contact/',
  '/privacy/',
  '/terms/',
];

export const GET: APIRoute = async ({ site }) => {
  const guides = await getCollection('guides');
  const fixedEntries = fixedPaths.map((path) => ({
    url: new URL(path, site).toString(),
    lastmod: null,
  }));
  const guideEntries = guides.map((guide) => ({
    url: new URL(`/guides/${guide.id}/`, site).toString(),
    lastmod: (guide.data.updatedAt ?? guide.data.publishedAt).toISOString().slice(0, 10),
  }));
  const entries = [...fixedEntries, ...guideEntries]
    .map(
      (entry) =>
        `  <url><loc>${entry.url}</loc>${entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''}</url>`,
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`,
    {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    },
  );
};
