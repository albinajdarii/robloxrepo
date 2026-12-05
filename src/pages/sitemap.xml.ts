import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

const fixedPaths = [
  '/', '/players/', '/guides/', '/tools/',
  '/tools/experience-finder/', '/tools/session-studio/', '/tools/offer-check/',
  '/tools/account-recovery-checklist/', '/tools/report-helper/',
  '/tools/visibility-planner/', '/tools/robux-budget/',
  '/tools/obby-planner/', '/tools/launch-checklist/',
  '/about/', '/editorial/', '/contact/', '/privacy/', '/terms/'
];

export const GET: APIRoute = async ({ site }) => {
  const guides = await getCollection('guides');
  const fixedEntries = fixedPaths.map((path) => ({
    url: new URL(path, site).toString(),
    lastmod: null
  }));
  const guideEntries = guides.map((guide) => ({
    url: new URL(`/guides/${guide.id}/`, site).toString(),
    lastmod: (guide.data.updatedAt ?? guide.data.publishedAt).toISOString().slice(0, 10)
  }));
  const entries = [...fixedEntries, ...guideEntries]
    .map((entry) => `  <url><loc>${entry.url}</loc>${entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''}</url>`)
    .join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
