#!/usr/bin/env python3
"""Icônes du téléphone en pixel art (Erwan, 22-12-2026 : « crée des inspirations très bien faites, pixel »).
Grille 20 x 20, coins en escalier, dégradés en bandes tramées, glyphes blancs.
Sortie : un objet JSON {nom: svg} sur stdout."""
import json, math
N = 20
def tuile(x, y, r=4.6):
    cx, cy = x + .5, y + .5
    dx = max(r - cx, 0, cx - (N - r)); dy = max(r - cy, 0, cy - (N - r))
    return dx * dx + dy * dy <= r * r
def bandes(t, couleurs, x, y):
    """t dans [0,1] -> couleur, avec une trame d'un pixel aux frontières."""
    k = len(couleurs); v = t * k; i = min(int(v), k - 1); f = v - i
    if f < .12 and i > 0 and (x + y) % 2 == 0: i -= 1
    return couleurs[i]
def svg(g):
    out = []
    for y in range(N):
        x = 0
        while x < N:
            c = g[y][x]
            if c is None: x += 1; continue
            l = 1
            while x + l < N and g[y][x + l] == c: l += 1
            out.append(f'<rect x="{x}" y="{y}" width="{l}" height="1" fill="{c}"/>')
            x += l
    return f'<svg viewBox="0 0 {N} {N}" shape-rendering="crispEdges">' + ''.join(out) + '</svg>'
def fond(f):
    return [[(f(x, y) if tuile(x, y) else None) for x in range(N)] for y in range(N)]
def poser(g, carte, ox, oy, c='#fff'):
    for j, ligne in enumerate(carte):
        for i, ch in enumerate(ligne):
            if ch == '#': g[oy + j][ox + i] = c
B = '#fff'
icones = {}

# Instagram : dégradé jaune (bas gauche) -> violet (haut droit), appareil blanc
g = fond(lambda x, y: bandes(((x + .5) + (N - y - .5)) / (2 * N), ['#feda75', '#fa7e1e', '#d62976', '#962fbf', '#4f5bd5'], x, y))
poser(g, [
 "..########..",
 ".#........#.",
 "#........#.#",
 "#...####...#",
 "#..#....#..#",
 "#..#....#..#",
 "#..#....#..#",
 "#..#....#..#",
 "#...####...#",
 "#..........#",
 ".#........#.",
 "..########..",
], 4, 4)
icones['instagram'] = g

# Safari : tuile blanche, disque bleu, aiguille rouge / blanche
def saf(x, y):
    d = math.hypot(x + .5 - 10, y + .5 - 10)
    if d <= 7.6:
        return bandes((y + .5 - 2.4) / 15.2, ['#5ac8fa', '#2a9df4', '#1a6fe0'], x, y)
    return '#f4f4f6' if y >= 17 else '#ffffff'
g = fond(saf)
for y in range(N):
    for x in range(N):
        px, py = x + .5 - 10, y + .5 - 10
        p = (px - py) / math.sqrt(2); q = (px + py) / math.sqrt(2)
        if abs(p) <= 5.6 and abs(q) <= 1.05 * (1 - abs(p) / 5.8) + .3:
            g[y][x] = '#ff3b30' if p > 0 else '#ffffff'
for (x, y) in [(10,3),(9,3),(3,9),(3,10),(16,9),(16,10),(9,16),(10,16)]: g[y][x] = '#ffffff'
icones['safari'] = g

# Téléphone : vert, combiné blanc
g = fond(lambda x, y: bandes((y + .5) / N, ['#6ef07a', '#3fdc58', '#22c33f'], x, y))
poser(g, [
 ".##.........",
 "####........",
 "####........",
 "####........",
 ".###........",
 ".####.......",
 "..####......",
 "...#####.#..",
 "....#######.",
 "......######",
 "........####",
 ".........##.",
], 4, 4)
icones['telephone'] = g

# Mail : bleu, enveloppe blanche, rabat en V
g = fond(lambda x, y: bandes((y + .5) / N, ['#5ac8fa', '#2a9df4', '#1d7cf2'], x, y))
for y in range(6, 14):
    for x in range(3, 17): g[y][x] = B
for x in range(3, 17):
    yv = 6 + (6.5 - abs(x + .5 - 10)) * .62
    y = int(round(yv - .5))
    if 6 <= y < 14: g[y][x] = '#3b8df0'
icones['mail'] = g

# Musique : rose -> rouge, double croche blanche
g = fond(lambda x, y: bandes((y + .5) / N, ['#fc5c7d', '#fb3f5c', '#fa233b'], x, y))
poser(g, [
 "......####",
 "...#######",
 "...####..#",
 "...#.....#",
 "...#.....#",
 "...#.....#",
 "...#.....#",
 "...#...###",
 ".###..####",
 "####..###.",
 "###.......",
], 5, 4)
icones['musique'] = g

print(json.dumps({k: svg(v) for k, v in icones.items()}, ensure_ascii=False))
