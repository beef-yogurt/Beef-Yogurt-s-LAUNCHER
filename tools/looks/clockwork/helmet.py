"""The fighter's helmet, our own shape: one angry visor, a jaw with slots, and real clockwork over the ears."""
from lib import *
from PIL import ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, map_coordinates
TW, TH = 3072, 1536
def maps(seed=3):
    """everything is drawn flat, by direction from the middle of the head: x is round the head (0 in front), y is up"""
    X = lambda a: (a + 180) / 360 * TW; Y = lambda e: (90 - e) / 180 * TH
    def poly(pts, both=True):
        im = Image.new('L', (TW, TH)); d = ImageDraw.Draw(im); d.polygon([(X(a), Y(e)) for a, e in pts], fill=255)
        if both: d.polygon([(X(-a), Y(e)) for a, e in pts], fill=255)
        return np.asarray(im).astype(np.float32) / 255
    def line(pts, w=5, both=True):
        im = Image.new('L', (TW, TH)); d = ImageDraw.Draw(im)
        for s in ((1, -1) if both else (1,)): d.line([(X(s * a), Y(e)) for a, e in pts], fill=255, width=w, joint='curve')
        return np.asarray(im).astype(np.float32) / 255
    vis = poly([(0, 3), (12, 6), (34, 15), (52, 14), (64, 5), (60, -5), (44, -11), (26, -13), (13, -20), (0, -23)])
    brow = poly([(0, 9), (14, 13), (35, 22), (56, 20), (72, 7), (68, 1), (62, 8), (52, 16), (34, 17), (12, 8), (0, 5)])
    jaw = poly([(0, -27), (14, -24), (27, -17), (44, -15), (54, -24), (48, -44), (30, -62), (0, -66)])
    slots = sum(poly([(a - 2.4, -34), (a + 2.4, -33), (a + 2.9, -50), (a - 2.9, -51)]) for a in (9, 18, 27)) 
    cheek = poly([(50, -14), (66, -8), (74, -20), (70, -44), (56, -40), (58, -24)])
    crest = poly([(0, 24), (5, 24), (6, 60), (0, 60)]); temple = poly([(66, 22), (84, 26), (100, 24), (104, 40), (80, 46), (62, 38)])
    ear = np.zeros((TH, TW), np.float32); yy, xx = np.mgrid[:TH, :TW]; az = np.radians(xx / TW * 360 - 180); el = np.radians(90 - yy / TH * 180); dx, dy, dz = np.cos(el) * np.sin(az), np.cos(el) * np.cos(az), np.sin(el)
    for s in (-1, 1): c = np.array([math.cos(math.radians(-3)) * math.sin(math.radians(98 * s)), math.cos(math.radians(-3)) * math.cos(math.radians(98 * s)), math.sin(math.radians(-3))]); ang = np.degrees(np.arccos(np.clip(dx * c[0] + dy * c[1] + dz * c[2], -1, 1))); ear = np.maximum(ear, np.clip((23 - ang) * 2, 0, 1)); 
    earr = np.zeros_like(ear)
    for s in (-1, 1): c = np.array([math.cos(math.radians(-3)) * math.sin(math.radians(98 * s)), math.cos(math.radians(-3)) * math.cos(math.radians(98 * s)), math.sin(math.radians(-3))]); ang = np.degrees(np.arccos(np.clip(dx * c[0] + dy * c[1] + dz * c[2], -1, 1))); earr = np.maximum(earr, np.clip(1 - np.abs(ang - 26.5) / 3.4, 0, 1) ** .4)
    g = line([(0, 24), (16, 27), (40, 33), (70, 30), (78, 20)]) + line([(6, 24), (7, 62)]) + line([(40, 33), (52, 58)]) + line([(108, 24), (120, 50)]) + line([(126, -6), (150, 2), (180, 4)]) + line([(124, 14), (150, 24), (180, 26)]) + line([(122, -22), (150, -26), (180, -27)]) + line([(66, 2), (74, 2)]) + line([(74, -20), (80, -28), (88, -44)]) + line([(52, 58), (110, 62), (180, 58)]) + line([(7, 62), (30, 72), (100, 76)])
    for m in (jaw, cheek, temple, crest): e = gaussian_filter(m, 2.5); g = g + np.clip(1 - np.abs(e - .5) * 2.6, 0, 1)
    g = np.clip(g, 0, 1) * (1 - ear) * (1 - vis)
    rng = np.random.default_rng(seed); n = lambda s: (lambda q: (q - q.mean()) / q.std())(gaussian_filter(rng.normal(size=(TH // 2, TW // 2)), s, mode='wrap').repeat(2, 0).repeat(2, 1))
    disp = gaussian_filter(-g * .0026 + brow * .011 + jaw * .0065 + cheek * .0045 + temple * .004 + crest * .0055 - slots * .012 + earr * .006 - ear * .016 - vis * .0065, 2.2)
    edges = np.hypot(*np.gradient(gaussian_filter(brow + jaw + cheek + temple + crest + earr * .7, 2.2))); edges = np.clip(edges / edges.max() * 2.4, 0, 1)
    wear = np.clip(edges * 1.3 + gaussian_filter(g, 4) * 1.1 + n(1.6) * .17 + n(7) * .24 - .80, 0, 1); wear = np.clip(wear * 6, 0, 1); chips = np.clip((n(2.2) * .7 + n(14) * .55 - 2.05) * 5, 0, 1); wear = np.maximum(wear, chips)
    sc = Image.new('L', (TW, TH)); d = ImageDraw.Draw(sc)
    for _ in range(420): x, y = rng.uniform(0, TW), rng.uniform(TH * .1, TH * .8); a = rng.normal(.5, .7); l = rng.exponential(70); d.line([(x, y), (x + math.cos(a) * l, y + math.sin(a) * l * .7)], fill=int(rng.uniform(60, 230)), width=1)
    scr = np.asarray(sc).astype(np.float32) / 255 * (1 - vis)
    return dict(vis=vis, g=g, slots=slots, ear=ear, disp=disp, wear=wear * (1 - vis), scr=scr, grime=np.clip(gaussian_filter(g, 9) * 2.2 + n(20) * .12, 0, 1))
def helmet(paint, M=None, visor=(.004, .005, .007), glow=(1, .36, .03), gs=14):
    M = M or maps(); nu, nv = 1000, 560; az = np.linspace(-np.pi, np.pi, nu + 1); el = np.radians(np.linspace(-68, 90, nv)); A, E_ = np.meshgrid(az, el)
    D = map_coordinates(M['disp'], [(90 - np.degrees(E_)) / 180 * TH, ((np.degrees(A) + 180) / 360 * TW) % TW], order=1, mode='wrap')
    cx, cy, cz = np.cos(E_) * np.sin(A), np.cos(E_) * np.cos(A), np.sin(E_)
    p = 2.35; a, b_, c = .104, .134, .148; r = (np.abs(cx / a) ** p + np.abs(cy / b_) ** p + np.abs(cz / c) ** p) ** (-1 / p)
    front = np.clip(cy, 0, 1); low = np.clip(-cz, 0, 1); r = r * (1 + .10 * front ** 2 * low) * (1 - .10 * np.abs(cx) ** 1.5 * np.clip(low - .2, 0, 1) * front) + D
    x, y, z = r * cx, r * cy, r * cz; x = x * (1 - .25 * np.clip((-z - .03) / .12, 0, 1) * np.clip(y / .1, 0, 1)); y = y + .012 * np.clip(-z / .1, 0, 1) * np.clip(y / .1, 0, 1)
    V = np.stack([x, -y, z], -1).reshape(-1, 3); idx = lambda i, j: j * (nu + 1) + i; I, J = np.meshgrid(np.arange(nu), np.arange(nv - 1)); q = np.stack([idx(I, J), idx(I + 1, J), idx(I + 1, J + 1), idx(I, J + 1)], -1).reshape(-1, 4)[:, ::-1]
    me = bpy.data.meshes.new('helmet'); me.from_pydata(V.tolist(), [], q.tolist()); u = me.uv_layers.new(name='uv'); uv = np.stack([(np.degrees(A) + 180) / 360, (np.degrees(E_) + 90) / 180], -1).reshape(-1, 2); u.data.foreach_set('uv', uv[q.ravel()].astype(np.float32).ravel()); me.polygons.foreach_set('use_smooth', [True] * len(q))
    P = np.array(paint, np.float32); w, v, g, gr = (M[k][..., None] for k in ('wear', 'vis', 'g', 'grime')); s = M['scr'][..., None]; sl = np.maximum(M['slots'], M['ear'])[..., None]
    col = P * (1 - .55 * gr) ; col = col * (1 - .35 * s) + .35 * s * .6; col = col * (1 - w) + np.array([.42, .40, .37]) * w; col = col * (1 - .93 * g); col = col * (1 - sl) + .012 * sl; col = col * (1 - v) + np.array(visor) * v
    rough = .17 + .16 * gr[..., 0] + .25 * M['scr']; rough = rough * (1 - M['wear']) + .36 * M['wear']; rough = np.maximum(rough, M['g'] * .7); rough = rough * (1 - M['vis']) + .035 * M['vis']; metal = M['wear'] * .9
    def im(n, a, data): i = bpy.data.images.new(n, TW, TH, float_buffer=True); i.colorspace_settings.name = 'Non-Color'; q = np.ones((TH, TW, 4), np.float32); q[..., :3] = a; i.pixels.foreach_set(q[::-1].ravel()); i.update(); return i
    m = bpy.data.materials.new('helmet'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; t1, t2 = N.new('ShaderNodeTexImage'), N.new('ShaderNodeTexImage'); t1.image = im('hc', col, 0); t2.image = im('hr', np.stack([rough, metal, M['vis']], -1), 1); sp = N.new('ShaderNodeSeparateColor'); L.new(t1.outputs[0], b.inputs['Base Color']); L.new(t2.outputs[0], sp.inputs[0]); L.new(sp.outputs[0], b.inputs['Roughness']); L.new(sp.outputs[1], b.inputs['Metallic']); b.inputs['Coat Weight'].default_value = .7; b.inputs['Coat Roughness'].default_value = .05
    h = bpy.data.objects.new('helmet', None); bpy.context.collection.objects.link(h); o = link('hm', me, m); o.parent = h
    br, dk, gl = mat('hbr', (.74, .43, .12), .25, 1, noise=.1, scale=40), mat('hdk', (.02, .022, .025), .35, .9), mat('hgl', (0, 0, 0), 1, 0, glow, gs)
    for s_ in (-1, 1):
        e = bpy.data.objects.new('ear', None); bpy.context.collection.objects.link(e); e.parent = h; e.location = (s_ * .094, .016, -.005); e.rotation_euler = (0, s_ * math.pi / 2, 0)
        for ob, zz, rz in ((cyl(.040, .012, dk), 0, 0), (gear(22, .034, .005, br, 5, .3, bevel=.0008), .010, .1), (extrude('ring', [circle(.0165, 48), circle(.0125, 48)], .004, gl, .0006), .0155, 0), (cyl(.010, .008, dk), .014, 0), (cyl(.0035, .010, br, n=6), .017, 0), (extrude('rim', [circle(.0445, 64), circle(.0385, 64)], .014, dk, .0015), .004, 0)): ob.parent = e; ob.location = (0, 0, zz); ob.rotation_euler = (0, 0, rz)
        for k in range(8): a = k / 8 * math.tau + .2; c = cyl(.0022, .006, br, n=6); c.parent = e; c.location = (.0415 * math.cos(a), .0415 * math.sin(a), .0115)
    return h
if __name__ == '__main__':
    reset(1400, 620, 40, look='AgX - Punchy'); bg((.02, .03, .05), .4); M = maps()
    for i, (c, t) in enumerate((((.80, .17, .012), -25), ((.86, .50, .02), -80), ((.012, .07, .62), 8))): h = helmet(c, M); h.location = (i * .36, 0, 0); h.rotation_euler = (0, 0, math.radians(t))
    light('AREA', (-.9, -1.2, .7), (.3, 0, 0), 14, (.9, .96, 1), .25); o = light('AREA', (.4, -.5, 1.2), (.36, 0, 0), 16, (1, 1, 1), 1.6); o.data.shape = 'RECTANGLE'; o.data.size_y = .08; light('AREA', (1.5, -.6, .2), (.4, 0, 0), 10, (.35, .6, 1), .5); light('AREA', (.3, 1.2, .5), (.3, 0, 0), 12, (1, .9, .8), .8)
    cam((.36, -1.75, .05), (.36, 0, -.005), 58); shoot('/tmp/o.png')
