import re, sys
from html.parser import HTMLParser
m = open('/app/scripts/ref/m.html').read()
labs = [(x.start(), x.group(1)) for x in re.finditer(r'data-screen-label="([^"]+)"', m)]
want = sys.argv[1]
lim = int(sys.argv[2]) if len(sys.argv) > 2 else 6000
skip_svg = True
for i, (p, l) in enumerate(labs):
    if l != want: continue
    st = m.rfind('<', 0, p); e = labs[i+1][0] if i+1 < len(labs) else len(m)
    e = m.rfind('<', 0, e)
    chunk = m[st:e]
KEEP = ['font-size','font-weight','font-family','letter-spacing','line-height','padding','height','min-height','max-width','width','border-radius','background','color','gap','margin','border','grid-template-columns','opacity','text-transform','display','flex','box-shadow','aspect-ratio']
def short(style):
    out = []
    for d in style.split(';'):
        if ':' not in d: continue
        k, v = d.split(':', 1); k = k.strip(); v = v.strip()
        if any(k == x or k.startswith(x + '-') for x in KEEP):
            v = v.replace("'Cabinet Grotesk'", 'CG').replace("Cabinet Grotesk", 'CG').replace("'Inter'", 'In').replace('"Inter"','In').replace(', sans-serif','').replace(',system-ui','')
            out.append(f'{k}:{v}')
    return ';'.join(out)
class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.d = 0; s.out = []; s.svg = 0
    def handle_starttag(s, t, a):
        a = dict(a)
        if t in ('svg',): s.svg += 1; s.out.append('  ' * s.d + '<svg/>')
        if s.svg: 
            if t != 'svg': return
        st = short(a.get('style', '') or '')
        hv = a.get('style-hover')
        extra = (' H{' + short(hv) + '}') if hv else ''
        if t != 'svg':
            s.out.append('  ' * s.d + f'<{t}{" ."+a["class"] if a.get("class") else ""}> {st}{extra}')
        if t not in ('br', 'img', 'input', 'meta', 'canvas'): s.d += 1
    def handle_endtag(s, t):
        if t == 'svg': s.svg -= 1; s.d -= 1; return
        if s.svg: return
        if t not in ('br', 'img', 'input', 'meta', 'canvas'): s.d -= 1
    def handle_data(s, d):
        if s.svg: return
        d = d.strip()
        if d: s.out.append('  ' * s.d + '"' + d[:70] + '"')
p = P(); p.feed(chunk)
txt = '\n'.join(p.out)
print(txt[:lim])
