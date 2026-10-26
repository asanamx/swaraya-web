#!/usr/bin/env python3
"""Favicons v3.1 · monograma "s" (Cabinet Grotesk 500) + píxel lima cuadrado
sobre #141414. Mismas proporciones que el wordmark: píxel = 0.22em,
separación = 0.05em, apoyado en la línea base.

Uso: python3 scripts/make_favicons.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
FONT = ROOT / 'scripts/assets/CabinetGrotesk-Medium.ttf'
OUT = ROOT / 'public'

CARBON = (20, 20, 20, 255)      # #141414
BLANCO = (255, 255, 255, 255)
BROTE = (200, 232, 36, 255)     # #c8e824


def render(size, content_ratio):
    """content_ratio = ancho del grupo "s"+píxel respecto al lienzo."""
    S = size * 8                                   # supersampling
    img = Image.new('RGBA', (S, S), CARBON)
    d = ImageDraw.Draw(img)

    # Ajustar el cuerpo de letra para que el grupo ocupe content_ratio.
    fs = S
    for _ in range(4):
        font = ImageFont.truetype(str(FONT), fs)
        bbox = font.getbbox('s', anchor='ls')     # relativo a la línea base
        s_w = bbox[2] - bbox[0]
        gap, px = 0.05 * fs, 0.22 * fs
        group_w = s_w + gap + px
        fs = int(fs * (S * content_ratio) / group_w)
    font = ImageFont.truetype(str(FONT), fs)
    bbox = font.getbbox('s', anchor='ls')
    s_w = bbox[2] - bbox[0]
    s_h = -bbox[1]                                # altura x sobre la base
    gap, px = 0.05 * fs, 0.22 * fs
    group_w = s_w + gap + px

    x0 = (S - group_w) / 2
    baseline = (S + s_h) / 2                       # centra ópticamente la "s"
    d.text((x0 - bbox[0], baseline), 's', font=font, fill=BLANCO, anchor='ls')
    px_x = x0 + s_w + gap
    d.rectangle([px_x, baseline - px, px_x + px, baseline], fill=BROTE)
    return img.resize((size, size), Image.LANCZOS)


TARGETS = [
    ('favicon-16.png', 16, 0.78),
    ('favicon-32.png', 32, 0.72),
    ('apple-icon.png', 180, 0.56),
    ('icon-192.png', 192, 0.56),
    ('icon-512.png', 512, 0.56),
    ('icon-512-maskable.png', 512, 0.44),        # zona segura 80%
]

for name, size, ratio in TARGETS:
    render(size, ratio).convert('RGB').save(OUT / name, optimize=True)
    print('✓', name)

ico = [render(s, 0.78 if s <= 16 else 0.72).convert('RGB') for s in (16, 32, 48)]
ico[2].save(OUT / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
print('✓ favicon.ico')
