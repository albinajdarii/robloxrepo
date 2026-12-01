import type { APIRoute } from 'astro';
import { brand } from '../data/site';

export const prerender = true;

export const GET: APIRoute = () => {
  const sitemap = new URL('/sitemap.xml', brand.url).toString();
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
