#!/usr/bin/env python3
"""Contraste WCAG entre pares de cores. Uso: contraste.py '#texto' '#fundo' ['#texto' '#fundo' ...]"""
import re, sys

def luz(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    v = [a / 12.92 if a <= .04045 else ((a + .055) / 1.055) ** 2.4 for a in v]
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]

def cor(t):
    t = t.lstrip('#')
    if len(t) == 3: t = ''.join(c * 2 for c in t)
    if not re.fullmatch(r'[0-9a-fA-F]{6}', t): sys.exit(f'cor inválida: {t}')
    return t

a = sys.argv[1:]
if len(a) < 2 or len(a) % 2: sys.exit(__doc__)
for t, f in zip(a[::2], a[1::2]):
    x, y = sorted((luz(cor(t)), luz(cor(f))), reverse=True)
    r = (x + .05) / (y + .05)
    uso = 'qualquer texto' if r >= 4.5 else 'só texto grande ou gráfico' if r >= 3 else 'não use'
    print(f'{t} em {f}: {int(r * 100) / 100:.2f} ({uso})')
