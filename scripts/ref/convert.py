"""Convierte el markup de <x-dc> de «Swaraya Home Bits v3.dc.html» a JSX literal.

Salida: /app/src/components/bits/HomeBitsMarkup.jsx (función que recibe `v`
= renderVals() y devuelve el árbol), más CSS de hover en HOVER_CSS.
"""
import re, json, sys
from html.parser import HTMLParser

SRC = '/tmp/ds/design_handoff_swaraya_v3.1/referencias/Swaraya Home Bits v3.dc.html'
OUT = '/app/src/components/bits/HomeBitsMarkup.jsx'

m = open(SRC, encoding='utf-8').read()
body = m[m.find('<x-dc>') + 6:m.find('</x-dc>')]
body = re.sub(r'<helmet>.*?</helmet>', '', body, flags=re.S)
body = re.sub(r'<!--.*?-->', '', body, flags=re.S)

ATTR_MAP = {
    'onclick': 'onClick', 'onpointermove': 'onPointerMove', 'onpointerleave': 'onPointerLeave',
    'onsubmit': 'onSubmit', 'viewbox': 'viewBox', 'stroke-width': 'strokeWidth',
    'stroke-dasharray': 'strokeDasharray', 'stroke-linejoin': 'strokeLinejoin',
    'text-anchor': 'textAnchor', 'font-size': 'fontSize', 'autocomplete': 'autoComplete',
    'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'readonly': 'readOnly',
}
VOID = {'br', 'input', 'img', 'hr', 'meta', 'link'}
# Rutas reales del sitio para los href="#" de la referencia.
ROUTES = {
    'swaraya, inicio': '/', 'Blog': '/blog', 'Ver todos los artículos': '/blog',
    'Privacidad': '/privacidad', 'Términos': '/terminos', 'Devoluciones': '/devoluciones',
}
SVG_LEAF = {'line', 'rect', 'polyline', 'circle', 'path'}

# Valores por defecto del navegador que la referencia hereda (el sitio los
# resetea con `* {margin:0; padding:0}` y preflight). Solo se aplican si el
# estilo inline no los define.
UA = {
    'h1': {'margin': '0.67em 0', 'fontSize': '2em', 'fontWeight': 'bold'},
    'h2': {'margin': '0.83em 0', 'fontSize': '1.5em', 'fontWeight': 'bold'},
    'h3': {'margin': '1em 0', 'fontSize': '1.17em', 'fontWeight': 'bold'},
    'p': {'margin': '1em 0'},
    'th': {'fontWeight': 'bold'},
    'td': {'padding': '1px'},
    'button': {'fontSize': '13.3333px', 'padding': '1px 6px', 'border': '2px outset buttonborder', 'background': 'buttonface', 'lineHeight': 'normal'},
    'input': {'fontSize': '13.3333px', 'padding': '1px 2px', 'border': '2px inset', 'lineHeight': 'normal'},
    'textarea': {'fontSize': '13.3333px', 'padding': '2px', 'border': '1px solid', 'lineHeight': 'normal'},
    'table': {'borderCollapse': 'separate', 'borderSpacing': '2px'},
}
FAMILY = {
    'margin': ('margin', 'marginTop', 'marginBottom', 'marginLeft', 'marginRight', 'marginBlock', 'marginInline'),
    'padding': ('padding', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'paddingBlock', 'paddingInline'),
    'border': ('border', 'borderTop', 'borderBottom', 'borderLeft', 'borderRight', 'borderWidth', 'borderStyle', 'borderColor'),
    'background': ('background', 'backgroundColor', 'backgroundImage'),
    'font': (),
}

report = []
hover_css = []
hover_n = [0]


def camel(p):
    if p.startswith('--'):
        return p
    p = p.strip()
    if p.startswith('-webkit-'):
        p = 'Webkit-' + p[8:]
    return re.sub(r'-([a-z])', lambda mm: mm.group(1).upper(), p)


class Ctx:
    def __init__(self):
        self.scope = []

    def expr(self, e):
        e = e.strip()
        if e in ('true', 'false'):
            return e
        root = re.split(r'[.\[]', e)[0]
        if root in self.scope:
            return e
        return 'v.' + e


ctx = Ctx()


def val_js(val):
    """Valor CSS (puede contener {{ }}) → literal JS."""
    parts = re.split(r'\{\{\s*(.*?)\s*\}\}', val)
    if len(parts) == 1:
        return json.dumps(val.strip(), ensure_ascii=False)
    if len(parts) == 3 and parts[0].strip() == '' and parts[2].strip() == '':
        return ctx.expr(parts[1])
    out = ''
    for i, p in enumerate(parts):
        if i % 2:
            out += '${' + ctx.expr(p) + '}'
        else:
            out += p.replace('`', '\\`')
    return '`' + out.strip() + '`'


def parse_style(s):
    d = {}
    for decl in re.split(r';(?![^(]*\))', s):
        if ':' not in decl:
            continue
        k, v = decl.split(':', 1)
        k = k.strip()
        if not k:
            continue
        d[camel(k)] = v.strip()
    return d


def style_obj(d):
    return '{{' + ', '.join(f'{json.dumps(k) if k.startswith("--") or "-" in k else k}: {val_js(v)}' for k, v in d.items()) + '}}'


class Node:
    def __init__(self, tag, attrs):
        self.tag = tag
        self.attrs = attrs
        self.children = []


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('root', [])
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs)
        self.stack[-1].children.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Node(tag, attrs))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(data)


p = P()
p.feed(body)

TABLEISH = {'table', 'thead', 'tbody', 'tr'}


def is_flexish(node):
    st = dict(node.attrs).get('style', '') or ''
    return bool(re.search(r'display\s*:\s*(inline-)?(flex|grid)', st))


def text_js(t):
    parts = re.split(r'\{\{\s*(.*?)\s*\}\}', t)
    out = ''
    for i, p_ in enumerate(parts):
        if i % 2:
            out += '{' + ctx.expr(p_) + '}'
        elif p_:
            out += '{' + json.dumps(p_, ensure_ascii=False) + '}'
    return out


def emit(node, ind, parent_svg=False):
    if isinstance(node, str):
        return None
    tag = node.tag
    if tag == 'sc-for':
        a = dict(node.attrs)
        lst = re.search(r'\{\{\s*(.*?)\s*\}\}', a['list']).group(1)
        var = a['as']
        lst_js = ctx.expr(lst)
        ctx.scope.append(var)
        inner = emit_children(node, ind + '    ', parent_svg, parent=node)
        ctx.scope.pop()
        return (f'{ind}{{({lst_js} || []).map(({var}, {var}__i) => (\n{ind}  <React.Fragment key={{{var}__i}}>\n'
                + inner + f'\n{ind}  </React.Fragment>\n{ind}))}}')
    if tag == 'sc-if':
        a = dict(node.attrs)
        cond = ctx.expr(re.search(r'\{\{\s*(.*?)\s*\}\}', a['value']).group(1))
        inner = emit_children(node, ind + '  ', parent_svg, parent=node)
        return f'{ind}{{{cond} && (<>\n{inner}\n{ind}</>)}}'
    in_svg = parent_svg or tag == 'svg'
    attrs = []
    style = {}
    hover = None
    for k, v in node.attrs:
        if tag == 'a' and k == 'href' and v == '#':
            label = ''.join(c for c in node.children if isinstance(c, str)).strip()
            aria = dict(node.attrs).get('aria-label', '')
            v = ROUTES.get(label) or ROUTES.get(aria) or v
        if k in ('data-screen-label',):
            attrs.append(f'{k}={json.dumps(v)}')
            continue
        if k.startswith('hint-'):
            continue
        if k == 'style':
            style.update(parse_style(v or ''))
            continue
        if k == 'style-hover':
            hover = v
            continue
        name = ATTR_MAP.get(k, k)
        if v is None:
            attrs.append(name if not name.startswith('data-') else f'{name}=""')
            continue
        mm = re.fullmatch(r'\s*\{\{\s*(.*?)\s*\}\}\s*', v)
        if mm:
            attrs.append(f'{name}={{{ctx.expr(mm.group(1))}}}')
        elif tag == 'textarea' and name == 'value':
            attrs.append(f'defaultValue={json.dumps(v, ensure_ascii=False)}')
        elif tag == 'input' and name == 'value':
            attrs.append(f'defaultValue={json.dumps(v, ensure_ascii=False)}')
        else:
            attrs.append(f'{name}={json.dumps(v, ensure_ascii=False)}')
    # UA defaults
    if tag in UA and not in_svg:
        for prop, dv in UA[tag].items():
            fam = FAMILY.get(prop, (prop,)) or (prop,)
            if prop == 'fontSize' and any(key == 'fontSize' or key == 'font' for key in style):
                continue
            if not any(key in style for key in fam):
                if prop == 'textAlign' and dv == '-internal-center':
                    dv = 'center'
                style[prop] = dv
                report.append(f'{tag}: + {prop}:{dv}')
    if hover:
        if '{{' in hover:
            print('WARN hover dinámico', hover, file=sys.stderr)
        hover_n[0] += 1
        cls = f'bh{hover_n[0]}'
        decls = ';'.join(f'{kk.strip()}:{vv.strip()} !important' for kk, vv in (d.split(':', 1) for d in hover.split(';') if ':' in d))
        hover_css.append(f'.{cls}:hover{{{decls}}}')
        attrs.append(f'className="{cls}"')
    if style:
        attrs.append('style=' + style_obj(style))
    open_tag = f'{ind}<{tag}' + ((' ' + ' '.join(attrs)) if attrs else '')
    if tag in VOID or (in_svg and tag in SVG_LEAF and not node.children):
        return open_tag + ' />'
    if tag == 'textarea':
        txt = ''.join(c for c in node.children if isinstance(c, str))
        if txt.strip():
            open_tag += f' defaultValue={json.dumps(txt, ensure_ascii=False)}'
        return open_tag + ' />'
    inner = emit_children(node, ind + '  ', in_svg, parent=node)
    if not inner.strip():
        return open_tag + f'></{tag}>'
    return open_tag + '>\n' + inner + f'\n{ind}</{tag}>'


def emit_children(node, ind, in_svg, parent):
    out = []
    flex = is_flexish(parent) if isinstance(parent, Node) else False
    tableish = parent.tag in TABLEISH if isinstance(parent, Node) else False
    kids = node.children
    for i, c in enumerate(kids):
        if isinstance(c, str):
            if c.strip() == '':
                if flex or tableish or (in_svg and parent.tag != 'text') or parent.tag in ('sc-for', 'sc-if', 'root'):
                    continue
                # espacio colapsado entre elementos en línea
                if i == 0 or i == len(kids) - 1:
                    continue
                out.append(ind + '{" "}')
                continue
            t = re.sub(r'\s+', ' ', c)
            if flex:
                t = t.strip()
                if not t:
                    continue
            out.append(ind + text_js(t))
        else:
            r = emit(c, ind, in_svg)
            if r:
                out.append(r)
    return '\n'.join(out)


ctx.scope = []
tree = [c for c in p.root.children if not isinstance(c, str)]
assert len(tree) == 1, len(tree)
jsx = emit(tree[0], '    ')

hdr = """'use client';
/* eslint-disable */
// ARCHIVO GENERADO por /app/scripts/ref/convert.py a partir de
// «Swaraya Home Bits v3.dc.html». Markup literal de la referencia.
import React from 'react';

export const HOVER_CSS = %s;

export default function HomeBitsMarkup({ v }) {
  return (
%s
  );
}
""" % (json.dumps('\n'.join(hover_css), ensure_ascii=False), jsx)
open(OUT, 'w', encoding='utf-8').write(hdr)
print('ok', len(hdr), 'hover', hover_n[0])
from collections import Counter
for k, n in Counter(report).most_common():
    print(n, k)
