from html.parser import HTMLParser
import json,xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urljoin,urlparse
root=Path('dist')
base='https://creatorlab.quest'
links=set();titles=set();paths=set()
class Check(HTMLParser):
 def handle_starttag(self,tag,attrs):
  attr=dict(attrs)
  for key in ['href','src','poster']:
   if key in attr and not attr[key].startswith('mailto:'):
    target=urlparse(urljoin(url,attr[key]))
    if target.hostname=='creatorlab.quest':links.add((url,target.path))
  if tag=='link' and attr.get('rel')=='canonical' and '404' not in url:assert attr['href']==url,(url,attr['href'])
  if tag=='h1':self.heads+=1
  if tag=='title':self.in_title=True
 def handle_endtag(self,tag):
  if tag=='title':self.in_title=False
 def handle_data(self,d):
  if self.in_title:
   assert d not in titles,d
   titles.add(d)
for f in root.rglob('*.html'):
 url=base+'/'+str(f.relative_to(root)).replace('index.html','')
 if '404' not in url:paths.add(url)
 h=Check();h.heads=0;h.in_title=False
 s=f.read_text()
 h.feed(s);assert h.heads==1,(f,h.heads)
 if '/tools/' in url or '/404' in url:assert 'adsbygoogle.js' not in s
 if 'five-obby-curves/' in url:assert '<video ' in s and '<table' in s
 if 'luau-gate/' in url:assert '<pre ' in s
miss={(o,t) for o,t in links if not (root/(t.lstrip('/')+('index.html' if t.endswith('/') else ''))).is_file()}
print('missing links',miss)
locs={e.text for e in ET.parse(root/'sitemap.xml').findall('.//{*}loc')}
print(len(locs),'in sitemap',len(paths),'expected',locs^paths,len(links),'links',len(titles),'titles')
assert locs==paths and not miss
assert all(item.text in paths for item in ET.parse(root/'rss.xml').findall('.//item/link'))
assert (root/'ads.txt').read_text().strip()==Path('ads.txt').read_text().strip()
