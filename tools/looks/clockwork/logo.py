import math, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
f = TTFont('node_modules/@fontsource/teko/files/teko-latin-700-normal.woff2'); gs, cm, hm = f.getGlyphSet(), f.getBestCmap(), f['hmtx']; from fontTools.pens.boundsPen import BoundsPen
def b(ch): p = BoundsPen(gs); gs[cm[ord(ch)]].draw(p); return p.bounds
CAP = b('L')[3]
def word(t, x, y, h, track=0, skip=''):
    """letters as one path; gives back the path, the end and the middle of every letter"""
    k = h / CAP; out, mid = [], []
    for ch in t:
        if ch == ' ': x += h * .28 + track; continue
        bb = b(ch); x0 = x - bb[0] * k
        if ch not in skip: p = SVGPathPen(gs); gs[cm[ord(ch)]].draw(TransformPen(p, (k, 0, 0, -k, x0, y))); out.append(p.getCommands())
        w = (bb[2] - bb[0]) * k; mid.append((ch, x + w / 2, w)); x += w + h * .055 + track
    return ' '.join(out), x - h * .055 - track, mid
def gear(cx, cy, r, n, a=0, hole=.5, t=.17):
    pts = []; p = math.tau / n
    for i in range(n):
        for q, rr in ((-.29, 1 - t), (-.17, 1), (.17, 1), (.29, 1 - t)): pts.append((cx + r * rr * math.cos(a + (i + q) * p), cy + r * rr * math.sin(a + (i + q) * p)))
    o = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z'; h = r * hole; return o + f'M{cx - h:.1f} {cy:.1f}a{h:.1f} {h:.1f} 0 1 0 {2 * h:.1f} 0a{h:.1f} {h:.1f} 0 1 0 {-2 * h:.1f} 0Z'
CREAM, AMB, INK = '#f4ecdc', '#f59a1b', '#0c1216'
def svg(w, h, letters, gears, small, W):
    st = f'stroke="{INK}" stroke-linejoin="round" paint-order="stroke"'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{W}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc253"/><stop offset="1" stop-color="#e5780a"/></linearGradient></defs><g {st} stroke-width="26"><path d="{letters}" fill="{CREAM}"/>' + ''.join(f'<path d="{g}" fill="url(#g)" fill-rule="evenodd"/>' for g in gears) + f'</g><path d="{letters}" fill="{CREAM}"/>' + ''.join(f'<path d="{g}" fill="url(#g)" fill-rule="evenodd"/>' for g in gears) + (f'<path d="{small}" fill="{CREAM}" {st} stroke-width="16"/>' if small else '') + '</svg>'
# stacked: the two gears stand over each other and mesh
H, GAP, P = 300, 34, 24; T = 26; R = (H + GAP) / 2 / (1 - .085); n = 12
def line(t, y, cx):  # everything left and right of the O is set around its gear
    l, r = t.split('O'); _, e, _ = word(l, 0, 0, H); a, _, _ = word(l, cx - R - 14 - e, y, H); c, e2, _ = word(r, cx + R + 14, y, H); return a, c, cx - R - 14 - e, e2
c0 = 1000; a1, c1, l1, r1 = line('CLOCK', T + P + H, c0); a2, c2, l2, r2 = line('WORK', T + P + 2 * H + GAP, c0); lo, hi = min(l1, l2), max(r1, r2); off = P - lo
a1, c1, l1, r1 = line('CLOCK', T + P + H, c0 + off); a2, c2, l2, r2 = line('WORK', T + P + 2 * H + GAP, c0 + off); cx = c0 + off; w = hi - lo + 2 * P; y1 = T + P + H / 2; y2 = y1 + H + GAP
print('lines', l1, r1, l2, r2)
gs_ = [gear(cx, y1, R, n, math.pi / 2, .46), gear(cx, y2, R, n, math.pi / 2 + math.pi / n, .46)]
sh = 92; _, e, _ = word('GLOBAL OFFENSIVE', 0, 0, sh, 6); tr = 6 + (w - 2 * P - e) / 14; s, e, _ = word('GLOBAL OFFENSIVE', P, T + P + 2 * H + GAP + 50 + sh, sh, tr)
open('logo.svg', 'w').write(svg(w, T + P * 2 + 2 * H + GAP + 50 + sh, ' '.join([a1, c1, a2, c2]), gs_, s, 1100))
# on one line, for the spine
H = 196; R = H * .56; P = 14; x = P; A = []; G = []
for part in 'CL O CKW O RK'.split():
    if part == 'O': G.append(gear(x + R, P + 12 + H / 2, R, n, math.pi / 2 + (math.pi / n if G else 0), .46)); x += 2 * R + 9
    else: p, x, _ = word(part, x, P + 12 + H, H); A.append(p); x += 9
open('line.svg', 'w').write(svg(x + P, 2 * P + 24 + H, ' '.join(A), G, '', int((x + P) * 244 / (2 * P + 24 + H))))
# the cover: the name on one line, the rest under it from edge to edge
H = 300; R = H * .555; P = 22; x = P; A = []; G = []
for part in 'CL O CKW O RK'.split():
    if part == 'O': G.append(gear(x + R, P + 20 + H / 2, R, n, math.pi / 2 + (math.pi / n if G else 0), .46)); x += 2 * R + 10
    else: p, x, _ = word(part, x, P + 20 + H, H); A.append(p); x += 12
w = x - 12 + P; sh = 118; _, e, _ = word('GLOBAL OFFENSIVE', 0, 0, sh, 6); tr = 6 + (w - 2 * P - e) / 15; s, e, _ = word('GLOBAL OFFENSIVE', P, P + 20 + H + 44 + sh, sh, tr)
open('logo.svg', 'w').write(svg(w, 2 * P + 20 + H + 44 + sh, ' '.join(A), G, s, 1500))
