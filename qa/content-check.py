from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import sys

root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('.')
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=set();self.refs=[];self.duplicates=[]
    def handle_starttag(self, tag, attrs):
        data=dict(attrs)
        if 'id' in data:
            if data['id'] in self.ids:self.duplicates.append(data['id'])
            self.ids.add(data['id'])
        for attr in ('href','src'):
            if attr in data:self.refs.append(data[attr])
    handle_startendtag=handle_starttag

for name in ('index.html','nasab.html','resume.html','professional-summary.html'):
    page=Page();page.feed((root/name).read_text(encoding='utf-8'))
    assert not page.duplicates, (name,page.duplicates)
    for ref in page.refs:
        u=urlsplit(ref)
        if u.scheme or u.netloc or not u.path:continue
        assert (root/u.path.lstrip('/')).exists(), (name,ref)
site=(root/'index.html').read_text();nasab=(root/'nasab.html').read_text();summary=(root/'professional-summary.html').read_text()
for page in (site,nasab,summary): assert '89.25%' in page
assert '35%' in site and '35%' in nasab and '35%' in summary
assert 'href="nasab.html"' in site and 'href="resume.html"' in site
assert 'KAUST Academy' in summary and 'KAUST Academy' in site
assert 'synthetic teaching example' in nasab and 'not overall accuracy' in nasab
print('HTML IDs, local links, career entries and NASAB evaluation qualifiers passed')
