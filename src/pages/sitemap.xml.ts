import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { brand } from '../data/site';

export const prerender = true;

const fixedPaths = [
  '/', '/players/', '/guides/', '/tools/',
  '/tools/experience-finder/', '/tools/session-studio/', '/tools/offer-check/',
  '/tools/obby-planner/', '/tools/launch-checklist/',
  '/about/', '/editorial/', '/contact/', '/privacy/', '/terms/'
];

export const GET: APIRoute = async () => {
  const guides = await getCollection('guides');
  const builtOn = new Date().toISOString().slice(0, 10);
  const fixedEntries = fixedPaths.map((path) => ({
    url: new URL(path, brand.url).toString(),
    lastmod: builtOn
  }));
  const guideEntries = guides.map((guide) => ({
    url: new URL(`/guides/${guide.id}/`, brand.url).toString(),
    lastmod: (guide.data.updatedAt ?? guide.data.publishedAt).toISOString().slice(0, 10)
  }));
  const entries = [...fixedEntries, ...guideEntries]
    .map((entry) => `  <url><loc>${entry.url}</loc><lastmod>${entry.lastmod}</lastmod></url>`)
    .join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
