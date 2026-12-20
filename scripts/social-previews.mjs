import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join, dirname } from 'node:path';
// Astro ships Sharp as an optional dependency. Preview rendering runs only on an editing machine.
const sharp = createRequire(import.meta.resolve('astro'))('sharp');

// These are static social images. Browsers do not download them when viewing the page.
function background(color, section) {
  const block = (x, y, base) => `<g transform="translate(${x} ${y})">
    <path fill="#38465d" d="M-105 0L0 51V94L-105 43Z"/>
    <path fill="#202f41" d="M105 0L0 51V94L105 43Z"/>
    <path fill="${base}" d="M0-51L105 0L0 51L-105 0Z"/>
  </g>`;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><radialGradient id="glow"><stop stop-color="${color}" stop-opacity=".17"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
    <rect width="1200" height="630" fill="#10161f"/>
    <circle cx="990" cy="300" r="440" fill="url(#glow)"/>
    <g stroke="#ffffff" stroke-opacity=".13" fill="none">
      <circle cx="1002" cy="312" r="211"/><circle cx="1002" cy="312" r="295"/>
      <path d="M72 501H1128"/>
    </g>
    ${block(1028, 181, '#b4a5ff')}${block(908, 269, color)}${block(1035, 363, '#9bd9ff')}
    <circle cx="1028" cy="130" r="27" fill="#ff8d76"/>
    <g transform="translate(75 62) rotate(-8 22 22)">
      <rect width="19" height="19" rx="3" fill="#d7ff72"/><rect x="25" width="19" height="19" rx="3" fill="#b4a5ff"/>
      <rect y="25" width="19" height="19" rx="3" fill="#ff8d76"/><rect x="25" y="25" width="19" height="19" rx="3" fill="#9bd9ff"/>
    </g>
    <g font-family="DejaVu Sans, sans-serif" font-weight="bold">
      <text x="140" y="99" font-size="38" fill="#f2f5f1">CreatorLab</text>
      <text x="74" y="567" font-size="22" fill="${color}" letter-spacing="3">${section}</text>
      <text x="1126" y="567" font-size="24" text-anchor="end" fill="#f2f5f1">creatorlab.quest</text>
    </g></svg>`);
}
async function preview(root, page) {
  const file = join(root, page);
  const html = await readFile(file, 'utf8');
  if (!html.includes('property="og:image"')) return;
  // Astro escapes names in title elements. Retain XML escaping for Pango markup.
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1].replace(/ \| CreatorLab$/, '');
  if (!title) throw new Error('Missing title in ' + page);
  const [color, section] = page.startsWith('tools/')
    ? ['#d7ff72', 'INTERACTIVE TOOLS']
    : page.startsWith('guides/')
      ? ['#ffaf99', 'ROBLOX GUIDES']
      : ['#d7ff72', 'PLAY AND CREATE'];
  const bg = background(color, section);
  const { data, info } = await sharp({
    text: {
      text: '<span foreground="#f2f5f1">' + title + '</span>',
      font: 'DejaVu Sans Bold 68',
      width: 695,
      rgba: true,
      wrap: 'word-char',
      spacing: 5,
    },
  })
    .resize({ width: 695, height: 305, fit: 'inside', withoutEnlargement: true })
    .png()
    .toBuffer({ resolveWithObject: true });
  if (info.height < 24) throw new Error('Install DejaVu Sans Bold before rendering previews.');
  const target = join('public', dirname(page), 'share.png');
  await mkdir(dirname(target), {recursive:true});
  await sharp(bg)
    .composite([{ input: data, left: 72, top: Math.round(311 - info.height / 2) }])
    .png({ palette: true, colors: 128 })
    .toFile(target);
  return title;
}

const root = 'dist';
const files = (await readdir(root, { recursive: true }))
  .map(path => path.replaceAll('\\', '/'))
  .filter(path => /(^|\/)index\.html$/.test(path)).sort();
if (!files.length) throw new Error('Build the site before rendering its previews.');
const titles = {};
for (const page of files) {
  const title = await preview(root, page);
  if (title) titles[page] = title;
}
await writeFile('scripts/preview-titles.json', JSON.stringify(titles, null, 2) + '\n');
