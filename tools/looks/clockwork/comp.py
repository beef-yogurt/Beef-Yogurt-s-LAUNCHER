import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
k, src, dst = sys.argv[1:4]; W, H = 1280, 1661; rs = lambda im: im.resize((W, H), Image.LANCZOS); f = np.asarray(rs(Image.open(src).convert('RGBA'))).astype(np.float32) / 255; c, a = f[..., :3], f[..., 3:]; yy, xx = np.mgrid[:H, :W]; rng = np.random.default_rng(2); lum = lambda q: (q @ np.array([.2126, .7152, .0722], np.float32))[..., None]
blur = lambda q, s: np.stack([G(q[..., i], s) for i in range(3)], -1); scr = lambda p, q: 1 - (1 - np.clip(p, 0, 1)) * (1 - np.clip(q, 0, 1)); sat = lambda q, v: np.clip(lum(q) + (q - lum(q)) * v, 0, 1)
def local(q, v=.55, s=40): l = lum(q); return np.clip(q + (l - G(l[..., 0], s)[..., None]) * v, 0, 1)   # the strong local contrast of the references
def cloud(s, seed): r = np.random.default_rng(seed); q = sum(G(r.normal(size=(H // 4, W // 4)), s / 2 ** i) * s / 2 ** i / 1.8 ** i for i in range(4)); q = (q - q.min()) / (q.max() - q.min()); return np.asarray(Image.fromarray(q.astype(np.float32)).resize((W, H), Image.BICUBIC))
def sparks(n, cx, cy, col, seed, spread=.6):
    r = np.random.default_rng(seed); from PIL import ImageDraw; im = Image.new('L', (W, H)); d = ImageDraw.Draw(im)
    for _ in range(n): t = r.uniform(0, 6.283); q = abs(r.normal(0, spread)) * W; x, y = cx + np.cos(t) * q, cy + np.sin(t) * q; l = r.exponential(14) + 2; w = int(r.choice([1, 2, 2, 3, 5])); d.line([(x, y), (x + np.cos(t) * l, y + np.sin(t) * l)], fill=int(r.uniform(110, 255)), width=w)
    m = np.asarray(im).astype(np.float32) / 255; return (np.clip(m, 0, 1) + G(m, 6) * 2.2)[..., None] * np.array(col, np.float32)
if k == 'D':
    o = local(c, .5); o = sat(o, 1.12); b = blur(np.clip(c - .72, 0, 1), 26) * 2.2 + blur(np.clip(c - .8, 0, 1), 90) * 1.6; o = scr(o, b * np.array([.75, .9, 1.15])); o = scr(o, sparks(90, 900, 900, (1, .55, .15), 4) * .8)
if k == 'E':
    g = np.asarray(rs(Image.open('bg-garden-w.png').convert('RGB'))).astype(np.float32) / 255; g = blur(g, 5); g = local(g, .6, 60); g = np.clip((g * .80 - .5) * 1.35 + .5, 0, 1); g = sat(g, .95); top = np.clip(1 - yy / (H * .42), 0, 1)[..., None]; g = g * (1 - .45 * top); g = scr(g, np.array([1, .93, .8]) * np.exp(-(((xx - 980) / 420) ** 2 + ((yy - 650) / 380) ** 2))[..., None] * .14)
    q = np.clip((local(c, .6) - .5) * 1.15 + .47, 0, 1); q = sat(q, 1.25); rim = np.clip(G(a[..., 0], 5) - G(a[..., 0], 14), 0, 1); o = g * (1 - a) * (1 - .35 * np.clip(G(a[..., 0], 40) - a[..., 0], 0, 1)[..., None]) + q * a; b = blur(np.clip(o - .84, 0, 1), 22) * 1.0; o = scr(o, b * np.array([1.05, 1, .9])); o = scr(o, sparks(60, 300, 900, (1, .95, .8), 6) * .35)
if k == 'F':
    g = np.asarray(rs(Image.open('bg-warehouse-x.png').convert('RGB'))).astype(np.float32) / 255; g = blur(g, 3); g = local(g, .9, 50) * .8; d = np.hypot((xx - 700) / 560, (yy - 690) / 520); n = cloud(60, 3) * .6 + cloud(20, 8) * .45 + cloud(7, 12) * .22; h = np.clip(1.34 - d * 1.25 + (n - .62) * 2.3, 0, 1.3); fire = np.stack([np.clip(h * 1.9, 0, 1), np.clip(h * 1.55 - .32, 0, 1), np.clip(h * 1.5 - .85, 0, 1)], -1); smoke = np.clip((cloud(70, 21) - .42) * 2.6, 0, 1)[..., None] * np.clip(1.5 - d, 0, 1)[..., None]
    o = g * (1 - .6 * smoke) + .05 * smoke; o = scr(o * (1 - np.clip(h, 0, 1)[..., None] * .8), fire); o = scr(o, np.array([1, .35, .05]) * np.exp(-d * 1.1)[..., None] * .45); q = sat(local(c, .55), 1.1); o = scr(o, sparks(420, 700, 760, (1, .5, .1), 5, .45)); o = o * (1 - a) + q * a; b = blur(np.clip(o - .7, 0, 1), 30) * 1.1; o = scr(o, b * np.array([1.1, .9, .7])); o = scr(o, sparks(70, 700, 760, (1, .5, .1), 15, .6))
vg = 1 - .28 * np.clip(np.hypot((xx - W / 2) / W, (yy - H * .45) / H) * 1.5 - .35, 0, 1)[..., None]; fl = np.clip((yy - H * .68) / (H * .3), 0, 1)[..., None]; o = np.clip(o * vg * (1 - .62 * fl), 0, 1); Image.fromarray((o * 255).astype(np.uint8)).save(dst, quality=92)
