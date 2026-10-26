#!/usr/bin/env python3
"""Auditoría v3.1 del CSS compilado de la home (y blog/legal)."""
import re, sys, urllib.request

BASE = 'http://localhost:3000'
PAGES = ['/', '/blog', '/privacidad']
css_urls = set()
INLINE = []
for p in PAGES:
    html = urllib.request.urlopen(BASE + p, timeout=120).read().decode('utf8', 'ignore')
    css_urls |= set(re.findall(r'href="(/_next/static/[^"]+\.css[^"]*)"', html))
    INLINE.extend(re.findall(r'<style[^>]*>(.*?)</style>', html, flags=re.S))
css = '\n'.join(INLINE)
for u in sorted(css_urls):
    css += '\n' + urllib.request.urlopen(BASE + u, timeout=60).read().decode('utf8', 'ignore')
print('CSS files:', len(css_urls), 'bytes:', len(css))

# strip comments
css_nc = re.sub(r'/\*.*?\*/', '', css, flags=re.S)

def rules(text):
    # flat iterate selector{decls} (ignores nesting depth, ok for audit)
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', text):
        yield m.group(1).strip(), m.group(2)

fails = {}
def add(k, v):
    fails.setdefault(k, []).append(v)

LEN = r'(-?[\d.]+)(px|rem|em|%)?'
for sel, decl in rules(css_nc):
    for d in decl.split(';'):
        if ':' not in d:
            continue
        prop, val = d.split(':', 1)
        prop = prop.strip().lower(); val = val.strip()
        if prop == 'box-shadow':
            if val in ('none', 'none!important', 'none !important') or val.startswith('var(--tw-'):
                # tw var chains resolve to 0 0 #0000 (no plugin generates values)
                if val.startswith('var(--tw-'):
                    add('box-shadow (tw var)', f'{sel} → {val}')
                continue
            # allowed: 0 0 0 1px #d3d2d0 (contorno)
            parts = [p.strip() for p in val.split(',')]
            for part in parts:
                nums = re.findall(r'-?[\d.]+(?:px|rem|em)?', part)
                if part.replace(' ', '') in ('00#0000', '000#0000'):
                    continue
                if re.fullmatch(r'0\s+0\s+0\s+1px\s+(#d3d2d0|var\(--grafito\)|var\(--borde\))', part):
                    continue
                add('box-shadow', f'{sel} → {val}')
        if prop in ('border-radius', 'border-top-left-radius', 'border-top-right-radius',
                    'border-bottom-left-radius', 'border-bottom-right-radius'):
            for n, unit in re.findall(LEN, val):
                try:
                    f = float(n)
                except ValueError:
                    continue
                px = f * 16 if unit in ('rem', 'em') else f
                if unit == '%' and f >= 50:
                    add('radius>12', f'{sel} → {val}')
                elif unit != '%' and px > 12 and val.strip() not in ('var(--r-full)',):
                    add('radius>12', f'{sel} → {val}')
            if 'var(--r-full)' in val or '999' in val or '9999' in val:
                add('radius full (revisar: solo avatar/progreso)', f'{sel} → {val}')
    if re.search(r'cabinet', decl, re.I) or re.search(r'var\(--(display|font-display|font-wordmark)\)', decl):
        w = re.search(r'font-weight:\s*(\d+)', decl)
        if w and w.group(1) in ('600', '700', '800', '900'):
            add('Cabinet 600/700', f'{sel} → {decl[:120]}')

for hx in ['f5f2eb', 'f5f2ec', 'faf8f2', 'ded9cf', '5468d6', '2c3e80', '7585e0', 'c8ccdc', '9ba5b7']:
    if hx in css.lower():
        add('hex crema/índigo', hx)
for m in re.finditer(r'font-weight:\s*(600|700)', css_nc):
    pass
fw = re.findall(r'([^{}]+)\{[^{}]*font-weight:\s*(700|800|900)[^{}]*\}', css_nc)
for sel, w in fw:
    add('font-weight 700+ (cualquier familia)', f'{sel.strip()[:90]} → {w}')

if not fails:
    print('OK · 0 infracciones')
for k, v in fails.items():
    print(f'\n## {k}: {len(v)}')
    for x in v[:40]:
        print('  ', x[:220])
