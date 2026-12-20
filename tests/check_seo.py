"""Run with python3 tests/check_seo.py after the production build."""
import csv
import json
import html
import struct
import xml.etree.ElementTree as ET
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlparse

ROOT = Path('dist')
BASE = 'https://creatorlab.quest'


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.meta, self.canonicals, self.data = {}, [], []
        self.ids, self.links, self.main_links = set(), set(), set()
        self.in_main = self.ld = False
        self.h1s = 0
        self.feed(path.read_text(encoding='utf8'))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            assert a['id'] not in self.ids, ('duplicate id', a['id'])
            self.ids.add(a['id'])
        if tag == 'main':
            self.in_main = True
        if tag == 'h1':
            self.h1s += 1
        if tag == 'meta':
            name = a.get('name') or a.get('property')
            if name:
                assert name not in self.meta, name
                self.meta[name] = a['content']
        if tag == 'link' and a['rel'] == 'canonical':
            self.canonicals.append(a['href'])
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.ld = True
        if tag == 'a' and 'href' in a:
            self.links.add(a['href'])
            if self.in_main:
                self.main_links.add(a['href'])
        if tag in ('img', 'video'):
            assert a.get('height') and a.get('width'), a
        if tag == 'img':
            assert 'alt' in a, a

    def handle_endtag(self, tag):
        if tag == 'main':
            self.in_main = False
        if tag == 'script':
            self.ld = False

    def handle_data(self, data):
        if self.ld:
            schema = json.loads(data)
            assert schema['@context'] == 'https://schema.org'
            self.data.extend(schema.get('@graph', [schema]))


urls = {BASE + '/' + f.relative_to(ROOT).as_posix()[:-10]: Page(f)
        for f in ROOT.rglob('index.html')}
sitemap = {url.findtext('{*}loc'): url.findtext('{*}lastmod')
           for url in ET.parse(ROOT / 'sitemap.xml').getroot()}
assert set(urls) == set(sitemap)
assert 'Sitemap: ' + BASE + '/sitemap.xml' in (ROOT / 'robots.txt').read_text()
assert 'noindex' in Page(ROOT / '404.html').meta['robots']
guides = {u for u in urls if u.startswith(BASE + '/guides/') and u != BASE + '/guides/'}
tools = {u for u in urls if u.startswith(BASE + '/tools/') and u != BASE + '/tools/'}
incoming = defaultdict(set)
descriptions = set()
previews = json.loads(Path('scripts/preview-titles.json').read_text())
for url, page in urls.items():
    assert page.canonicals == [url] and page.h1s == 1, url
    assert 'noindex' not in page.meta['robots'], url
    assert page.meta['description'] and page.meta['description'] not in descriptions, url
    descriptions.add(page.meta['description'])
    assert page.meta['og:url'] == url
    assert page.meta['og:image'] == page.meta['twitter:image'] == url + 'share.png'
    card = ROOT / urlparse(url).path.strip('/') / 'share.png'
    key = (card.parent / 'index.html').relative_to(ROOT).as_posix()
    assert html.unescape(previews[key]) == page.meta['og:title'], key
    assert struct.unpack('>II', card.read_bytes()[16:24]) == (1200, 630)
    data = {node['@type']: node for node in page.data}
    if url == BASE + '/':
        assert data['WebSite']['url'] == url
    else:
        crumbs = data['BreadcrumbList']['itemListElement']
        assert crumbs[-1]['item'] == url
        assert all(c['position'] == i and c['item'] in urls for i, c in enumerate(crumbs, 1))
    if url in guides:
        article = data['Article']
        assert article['headline'] == page.meta['og:title']
        assert article['datePublished'] <= article['dateModified']
        assert article['dateModified'][:10] == sitemap[url]
        if 'image' in article:
            assert (ROOT / urlparse(article['image']).path.lstrip('/')).is_file()
    for href in page.links:
        link = urlparse(urljoin(url, href))
        if link.hostname != 'creatorlab.quest':
            continue
        dest = BASE + link.path
        if link.fragment:
            assert unquote(link.fragment) in urls[dest].ids, (url, href)
        if url in guides and dest != url and href in page.main_links:
            incoming[dest].add(url)
assert (guides | tools) <= incoming.keys(), (guides | tools) - incoming.keys()
with (ROOT / 'worksheets/playstyle-results.csv').open() as f:
    rows = list(csv.reader(f))[1:]
    assert len(rows) == len({tuple(r[:4]) for r in rows}) == 288
    assert all(len(r) == 10 and len(set(r[4::2])) == 3 for r in rows)
print(f'{len(urls)} pages passed. All {len(guides)} guides and {len(tools)} tools have guide referrals.')
