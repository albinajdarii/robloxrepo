# CreatorLab

An independent Roblox community publication and browser-tool site for players, creators and families.

## Stack

- Astro 6.4.6 with static output
- Typed content collection for guides, including source links and topic filters
- Responsive pages with small browser-side tools; no account system or Roblox API integration
- Generated sitemap, RSS feed and robots file, updated from the site data at build time
- Google AdSense script in the shared layout for the homepage and individual guide articles

## Run locally

Install Node.js and npm, then run:

    npm install
    npm run dev

Build the static site with:

    npm run build

The production files are written to `dist/`.

## Cloudflare Workers Builds

The project is configured for a static Astro Worker through `wrangler.jsonc`; it does not use the Astro Cloudflare SSR adapter.

Use these settings in Cloudflare Workers Builds:

- Root directory: the folder containing `package.json` and `wrangler.jsonc` (normally `.`)
- Build command: `bun run build` or `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command: `npx wrangler preview`

The Cloudflare Worker name must match the `name` value in `wrangler.jsonc` (currently `robloxrepo`). The deploy script in `package.json` also combines a build and deploy for local use:

    npm run deploy

## Before a public launch

Corrections reach the project email through `/contact/`.

The production origin defaults to `https://creatorlab.quest`. Astro uses it for canonical links, the sitemap, the RSS feed and robots.txt. To change it for a different deployment, set `SITE_URL` to that site's HTTPS origin in the build environment and rebuild.

## AdSense preparation

The site now includes player and creator guides, practical browser tools, clear navigation, About, Contact, Privacy, Terms and Editorial Standards pages, plus generated sitemap and RSS files. No tool asks visitors to click ads or places ads beside controls.

No source package can guarantee AdSense approval. Google evaluates the live site and account. Review the current [AdSense Program policies](https://support.google.com/adsense/answer/48182) before applying. Review the privacy notice and configure the consent settings for the regions where you will serve ads. Never reward or encourage ad clicks.

Roblox has a broad audience that includes minors. Before adding ads, review Google's current child-directed-content requirements for any pages covered by applicable children's privacy rules. For personalized ads served to visitors in the EEA, UK or Switzerland, Google requires a certified consent management platform integrated with the IAB TCF. Configure the consent message in the publisher account for the intended audience and regions.

## Content and independence

Guides live in `src/content/guides/`. Platform-specific details link to Roblox Support or Creator Hub. Suggestions about design, game choice and group sessions are identified as editorial guidance, not Roblox rules.

CreatorLab is independent and is not affiliated with or endorsed by Roblox Corporation. Do not add Roblox logos, avatars or other protected assets without checking Roblox's current [Name and Logo Guidelines](https://en.help.roblox.com/hc/en-us/articles/115001708126-Roblox-Name-and-Logo-Guidelines).

## Maintenance

The tool directory, homepage count and sitemap use src/data/catalog.ts. Current local draft keys are retained for returning visitors. The static assets in public include ads.txt, the editor recording, examples and blank worksheets. Keep the ads.txt publisher ID aligned with the layout.

Game profiles in src/data/games.js are editorial suggestions based on linked game descriptions. Recheck current listings before changing the profiles. Update the finder experiment and tests together if rankings change. Simulations and design worksheets must stay distinct from measured gameplay.

Run npm test for the ranking, budget, lesson and checkpoint checks, then npm run build. Review /updates/, /tools/, /sitemap.xml and /rss.xml on the published domain. Inspect changed URLs in Search Console and review impressions, queries and clicks over time. Submit a new review separately from the AdSense Sites screen when ready.

After building, run `python3 tests/check_build.py` to check links, sitemap coverage, feed targets, page headings, AdSense scope and publisher ID consistency.

Run `python3 tests/check_seo.py` after building to check canonical URLs, structured data, guide recommendations, fragment targets, social previews and the quiz worksheet. Each published guide has a pair of suggested articles and a tool in `src/data/readingPaths.ts`. Record the date of a substantive change in the guide frontmatter or the fixed-page date map in `src/pages/sitemap.xml.ts`. The share cards are static files under `public/`. On a development machine with DejaVu Sans and Astro’s optional Sharp dependency, run `npm run build`, `npm run previews`, then `npm run build` after editing titles or adding pages. Commit the new preview files and title manifest. Production only needs the static assets.
