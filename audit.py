from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import urllib.request as u,re,xml.etree.ElementTree as ET
root=Path('origin.txt').read_text().strip()
D=Path('dist')
ET.parse(D/'sitemap.xml')
def check(p):
 path='/'+p.relative_to(D).as_posix().removesuffix('index.html')
 data=p.read_bytes()
 assert len(data)<(200000 if p.name in {"FilaCifra-es.png","FilaCifra-en.png"} else 50000)
 if p.suffix=='.html':
  for a in re.findall('(?:src|href)="(/[^"]*)"',data.decode()):assert (D/a[1:]).exists(),a
 with u.urlopen(root+path,timeout=20) as r:
  out=r.read()
  if p.suffix=='.html' and out!=data:
   # Some edge locations inject Cloudflare JS detection before </body>.
   for script in re.findall(rb'<script\b[^>]*>.*?</script>',out,re.S|re.I):
    if script in data:continue
    if b'/cdn-cgi/challenge-platform/' in script:
     print(path, 'Cloudflare JS detection',len(script))
     out=out.replace(script,b'',1)
    else:
     print(path,'unexpected script',len(script),re.findall(rb'[a-zA-Z]{5,15}',script)[:12])
  print(path,r.status,r.headers['content-type'],len(out),out==data,flush=True)
  if path=='/robots.txt':print(out[:500])
  assert out==data,path
  if path.endswith('mjs'):assert 'javascript' in r.headers['content-type']
with ThreadPoolExecutor(5) as pool:list(pool.map(check,[p for p in D.rglob('*') if p.is_file()]))
