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

// Dates are editorial release dates, never the current CI build time.
const changed: Record<string, string> = {
  '/': '2026-12-20',
  '/tools/': '2026-12-20',
  '/guides/': '2026-12-20',
  '/players/': '2026-12-20',
  '/updates/': '2026-12-20',
  '/authors/albin-ajdari/': '2026-12-20',
  '/academy/': '2026-12-20',
  '/experiments/': '2026-12-20',
  '/safety/': '2026-12-20',
  '/game-reviews/': '2026-12-20',
  '/tools/account-recovery-checklist/': '2026-12-20',
  '/tools/avatar-budget/': '2026-12-20',
  '/tools/experience-finder/': '2026-12-20',
  '/tools/game-comparison/': '2026-12-20',
  '/tools/game-idea-generator/': '2026-12-20',
  '/tools/launch-checklist/': '2026-12-20',
  '/tools/obby-planner/': '2026-12-20',
  '/tools/offer-check/': '2026-12-20',
  '/tools/report-helper/': '2026-12-20',
  '/tools/robux-budget/': '2026-12-20',
  '/tools/scam-simulator/': '2026-12-20',
  '/tools/session-studio/': '2026-12-20',
  '/tools/studio-lab/': '2026-12-20',
  '/tools/visibility-planner/': '2026-12-20',
};

export const GET: APIRoute = async ({ site }) => {
  const guides = await getCollection('guides');
  const fixedEntries = fixedPaths.map((path) => ({
    url: new URL(path, site).toString(),
    lastmod: changed[path],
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
