import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { brand } from '../data/site';

export const prerender = true;

const xmlEntities: Record<string, string> = {
  '<': '&lt;',
  '>': '&gt;',
  '&': '&amp;',
  '"': '&quot;',
  "'": '&apos;'
};

const escapeXml = (value: string) => value.replace(/[<>&"']/g, (character) => xmlEntities[character] ?? character);

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides'))
    .sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf())
    .slice(0, 20);
  const feedLink = new URL('/guides/', brand.url).toString();
  const items = guides.map((guide) => {
    const link = new URL(`/guides/${guide.id}/`, brand.url).toString();
    const date = (guide.data.updatedAt ?? guide.data.publishedAt).toUTCString();
    return `    <item><title>${escapeXml(guide.data.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><pubDate>${date}</pubDate><description>${escapeXml(guide.data.description)}</description></item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${escapeXml(brand.name)}</title><link>${feedLink}</link><description>${escapeXml(brand.description)}</description><language>en</language>\n${items}\n</channel></rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
