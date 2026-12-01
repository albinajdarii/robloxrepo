# CreatorQuest Lab

An independent Roblox community publication and browser-tool site for players, creators and families.

## Stack

- Astro 6.4.6 with static output
- Typed content collection for guides, including source links and topic filters
- Responsive pages with small browser-side tools; no account system or Roblox API integration
- Generated sitemap, RSS feed and robots file, updated from the site data at build time
- No ad, analytics, tracking-pixel or external-font scripts in this version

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

The Cloudflare Worker name must match the `name` value in `wrangler.jsonc` (currently `adsensealb`). The deploy script in `package.json` also combines a build and deploy for local use:

    npm run deploy

## Before a public launch

1. In `src/data/site.ts`, replace `CONTACT_EMAIL_TO_BE_ADDED` with a working public contact address. The Contact and Privacy pages clearly disclose that this has not been configured yet.
2. Choose the final domain. Update the `site` value in `astro.config.mjs` and the `url` in `src/data/site.ts`. The canonical links, sitemap, RSS feed and robots file use these site settings.

Do not claim an email address that does not exist. Verify that the final domain points to the intended Cloudflare deployment before applying for advertising.

## AdSense preparation

The site now includes player and creator guides, practical browser tools, clear navigation, About, Contact, Privacy, Terms and Editorial Standards pages, plus generated sitemap and RSS files. No advertising code is installed. No tool asks visitors to click ads or places ads beside controls.

No source package can guarantee AdSense approval. Google evaluates the live site and account. Review the current [AdSense Program policies](https://support.google.com/adsense/answer/48182) before applying. If advertising is added later, update the privacy notice and configure any required consent experience before loading ad scripts. Never reward or encourage ad clicks.

Roblox has a broad audience that includes minors. Before adding ads, review Google's current child-directed-content requirements for any pages covered by applicable children's privacy rules. For personalized ads served to visitors in the EEA, UK or Switzerland, Google requires a certified consent management platform integrated with the IAB TCF. Confirm the current requirements for the actual audience and ad setup; this source package contains no ad code or consent banner.

## Content and independence

Guides live in `src/content/guides/`. Platform-specific details link to Roblox Support or Creator Hub. Suggestions about design, game choice and group sessions are identified as editorial guidance, not Roblox rules.

CreatorQuest Lab is independent and is not affiliated with or endorsed by Roblox Corporation. Do not add Roblox logos, avatars or other protected assets without checking Roblox's current [Name and Logo Guidelines](https://en.help.roblox.com/hc/en-us/articles/115001708126-Roblox-Name-and-Logo-Guidelines).

## Browser tools

- **Playstyle Finder:** uses session choices in the current page to suggest experience styles and search phrases; it does not query Roblox's live catalog.
- **Squad Session Studio:** creates a group run sheet, with copy and download actions; it does not save answers.
- **Offer Red-Flag Check:** reviews selected scam signals without accepting a URL, username or message text.
- **Obby Planner:** saves a stage draft in local browser storage and exports JSON or CSV.
- **Launch Checklist:** saves checked items in local browser storage and exports Markdown.

None of the tools connects to Roblox or sends a draft to CreatorQuest Lab.
