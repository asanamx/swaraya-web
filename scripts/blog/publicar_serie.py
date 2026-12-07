"""Publica/actualiza la serie del blog de swaraya.ai en Sanity desde un .md.

Uso:  python3 scripts/blog/publicar_serie.py docs/blog-serie-v2.md
Formato del .md: secciones «## N · Título» con líneas «- **Slug:**», «- **Categoría:**»,
«- **Extracto:**» y el cuerpo (párrafos, **subtítulos**, listas «- » / «1. »).
Actualiza (patch) cuerpo, título, extracto y minutos de lectura de los documentos
«post-serie-<slug>»; conserva fecha, portada, categoría y etiquetas.
"""
import json, os, re, sys, uuid, urllib.request

P = os.environ['NEXT_PUBLIC_SANITY_PROJECT_ID']; D = os.environ['NEXT_PUBLIC_SANITY_DATASET']
V = os.environ['NEXT_PUBLIC_SANITY_API_VERSION']; T = os.environ['SANITY_WRITE_TOKEN']
k = lambda: uuid.uuid4().hex[:12]


def spans(text):
    out = []
    for seg in re.split(r'(\*\*[^*]+\*\*|\*[^*]+\*)', text):
        if not seg:
            continue
        if seg.startswith('**'):
            out.append({'_type': 'span', '_key': k(), 'text': seg[2:-2], 'marks': ['strong']})
        elif seg.startswith('*') and seg.endswith('*') and len(seg) > 2:
            out.append({'_type': 'span', '_key': k(), 'text': seg[1:-1], 'marks': ['em']})
        else:
            out.append({'_type': 'span', '_key': k(), 'text': seg, 'marks': []})
    return out


def blocks(body, next_slug):
    bl = []
    for para in [p for p in body.split('\n\n') if p.strip()]:
        ls = para.strip().split('\n')
        if all(re.match(r'(- |\d+\. )', l) for l in ls):
            for l in ls:
                num = re.match(r'\d+\. ', l)
                bl.append({'_type': 'block', '_key': k(), 'style': 'normal', 'listItem': 'number' if num else 'bullet',
                           'level': 1, 'markDefs': [], 'children': spans(re.sub(r'^(- |\d+\. )', '', l))})
            continue
        if len(ls) == 1 and re.fullmatch(r'\*\*[^*]+\*\*', ls[0]):
            bl.append({'_type': 'block', '_key': k(), 'style': 'h2', 'markDefs': [], 'children': spans(ls[0][2:-2])})
            continue
        if len(ls) > 1 and re.fullmatch(r'\*\*[^*]+\*\*( · \*[^*]+\*)?', ls[0]):
            bl.append({'_type': 'block', '_key': k(), 'style': 'h3', 'markDefs': [], 'children': spans(ls[0])})
            ls = ls[1:]
        bl.append({'_type': 'block', '_key': k(), 'style': 'normal', 'markDefs': [], 'children': spans(' '.join(ls))})
    if next_slug:  # el párrafo final enlaza al siguiente post de la serie
        last = bl[-1]; mk = k(); last['markDefs'] = [{'_type': 'link', '_key': mk, 'href': f'/blog/{next_slug}'}]
        for s in last['children']:
            s['marks'] = s['marks'] + [mk]
    return bl


def main(path):
    md = open(path).read()
    parts = re.split(r'\n## (\d) · ', md)[1:]
    posts = []
    for i in range(0, len(parts), 2):
        chunk = parts[i + 1].split('\n---')[0]
        meta = {m.group(1): m.group(2) for m in re.finditer(r'- \*\*(Slug|Categoría|Extracto):\*\* (.+)', chunk)}
        body = chunk.split(meta['Extracto'], 1)[1].strip('\n')
        posts.append(dict(title=chunk.strip('\n').split('\n')[0].strip(), slug=meta['Slug'].strip('`'),
                          excerpt=meta['Extracto'], body=body))
    muts = []
    for i, p in enumerate(posts):
        nxt = posts[i + 1]['slug'] if i + 1 < len(posts) else None
        words = len(re.sub(r'[*`#|]', ' ', p['body']).split())
        print(f"{p['slug']}: {words} palabras")
        muts.append({'patch': {'id': 'post-serie-' + p['slug'], 'set': {
            'title': p['title'], 'excerpt': p['excerpt'], 'readingTime': max(3, round(words / 200)),
            'body': blocks(p['body'], nxt)}}})
    req = urllib.request.Request(f"https://{P}.api.sanity.io/v{V}/data/mutate/{D}", data=json.dumps({'mutations': muts}).encode(),
                                 headers={'Authorization': 'Bearer ' + T, 'Content-Type': 'application/json'})
    res = json.load(urllib.request.urlopen(req))
    print('actualizados:', len(res.get('results', [])))


if __name__ == '__main__':
    main(sys.argv[1])
