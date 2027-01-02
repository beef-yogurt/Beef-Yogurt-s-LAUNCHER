import bpy, json, base64, io, math, random, sys, os
import numpy as np
from PIL import Image
from mathutils import Vector, Matrix, Euler
HERE = '/home/claude/cgo/'
def reset(w, h, spl, look='AgX - Medium High Contrast', exposure=0):
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = spl; s.cycles.use_denoising = True; s.cycles.max_bounces = 6; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .03; s.cycles.volume_step_rate = 3; s.cycles.volume_max_steps = 64
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = 100; s.view_settings.view_transform = 'AgX'; s.view_settings.look = look; s.view_settings.exposure = exposure
    s.world = bpy.data.worlds.new('w'); s.world.use_nodes = True; return s
def bg(col, k): n = bpy.context.scene.world.node_tree.nodes['Background']; n.inputs[0].default_value = (*col, 1); n.inputs[1].default_value = k
def mat(name, base, rough=.5, metal=0, emi=None, es=0, noise=0, scale=30, edge=0, dark=.35):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (*base, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emi: b.inputs['Emission Color'].default_value = (*emi, 1); b.inputs['Emission Strength'].default_value = es
    if noise:
        tc = N.new('ShaderNodeTexCoord'); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 8; L.new(tc.outputs['Object'], n.inputs[0])
        r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = .35; r.inputs[2].default_value = .7; r.inputs[3].default_value = rough - noise; r.inputs[4].default_value = rough + noise; L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Roughness'])
        c = N.new('ShaderNodeMix'); c.data_type = 'RGBA'; c.inputs[6].default_value = (*[v * dark for v in base], 1); c.inputs[7].default_value = (*base, 1); q = N.new('ShaderNodeMapRange'); q.inputs[1].default_value = .3; q.inputs[2].default_value = .58; L.new(n.outputs[0], q.inputs[0]); L.new(q.outputs[0], c.inputs[0]); L.new(c.outputs[2], b.inputs['Base Color'])
        bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .12; bp.inputs['Distance'].default_value = .01; L.new(n.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    return m
def link(name, me, m=None):
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    if m: me.materials.append(m)
    return o
def extrude(name, rings, depth, m, bevel=.01, smooth=True):
    """flat shape from closed outlines (the first is the outside, the rest are holes), given a thickness"""
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = depth / 2; c.bevel_depth = bevel; c.bevel_resolution = 2
    for r in rings: s = c.splines.new('POLY'); s.points.add(len(r) - 1); [setattr(s.points[i], 'co', (x, y, 0, 1)) for i, (x, y) in enumerate(r)]; s.use_cyclic_u = True
    c.materials.append(m); o = bpy.data.objects.new(name, c); bpy.context.collection.objects.link(o); return o
def circle(r, n=64, cx=0, cy=0, a0=0): return [(cx + r * math.cos(a0 + i / n * math.tau), cy + r * math.sin(a0 + i / n * math.tau)) for i in range(n)]
def gear(n, r, depth, m, spokes=5, hub=.18, tooth=None, style='spoke', bevel=None):
    """n teeth on a pitch circle of r"""
    t = tooth or r * math.pi * 2 / n * .36; out = []
    for i in range(n):
        a = i / n * math.tau; p = math.tau / n
        for q, rr in ((-.30, r - t), (-.17, r + t * .85), (.17, r + t * .85), (.30, r - t)): out.append(((rr) * math.cos(a + q * p), rr * math.sin(a + q * p)))
        out.append(((r - t) * math.cos(a + .5 * p), (r - t) * math.sin(a + .5 * p)))
    rings = [out, circle(r * hub * .38, 40)]; ri, ro = r * hub * 1.35, r - t - r * .13
    if style == 'spoke':
        w = r * .055
        for i in range(spokes):
            a0, a1 = i / spokes * math.tau, (i + 1) / spokes * math.tau; h = []
            for k in range(17): a = a0 + w / ro + (a1 - a0 - 2 * w / ro) * k / 16; h.append((ro * math.cos(a), ro * math.sin(a)))
            for k in range(9): a = a1 - w / ri - (a1 - a0 - 2 * w / ri) * k / 8; h.append((ri * math.cos(a), ri * math.sin(a)))
            rings.append(h)
    elif style == 'holes':
        for i in range(spokes): a = i / spokes * math.tau; rings.append(circle((ro - ri) * .36, 32, (ro + ri) / 2 * math.cos(a), (ro + ri) / 2 * math.sin(a)))
    o = extrude('gear', rings, depth, m, bevel if bevel is not None else min(depth * .18, t * .16)); return o
def cyl(r, h, m, loc=(0, 0, 0), rot=(0, 0, 0), n=64, r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=n, radius1=r, radius2=r if r2 is None else r2, depth=h, location=loc, rotation=rot); o = bpy.context.object; o.data.materials.append(m); bpy.ops.object.shade_auto_smooth(angle=.6); bv = o.modifiers.new('b', 'BEVEL'); bv.width = min(r, h) * .12; bv.segments = 2; bv.limit_method = 'ANGLE'; return o
def box(c, d, m, rot=(0, 0, 0), bevel=.01): bpy.ops.mesh.primitive_cube_add(size=1, location=c, rotation=rot); o = bpy.context.object; o.scale = d; o.data.materials.append(m); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); bv = o.modifiers.new('b', 'BEVEL'); bv.width = bevel; bv.segments = 2; return o
def gun(n, metal=None):
    """one of the game's own guns, standing at its own zero: barrel towards -y, up is z"""
    j = json.load(open(f'{HERE}gun{n}.json')); e = bpy.data.objects.new(f'gun{n}', None); bpy.context.collection.objects.link(e); ims = {}
    for k, u in j['maps'].items(): i = bpy.data.images.new(k, 8, 8); p = f'/tmp/cg-{n}-{k}.png'; open(p, 'wb').write(base64.b64decode(u.split(',')[1])); ims[k] = bpy.data.images.load(p)
    f = lambda s, t, c: np.frombuffer(base64.b64decode(s), t).reshape(-1, c)
    for q in j['out']:
        po, no, uv, ix = f(q['po'], np.float32, 3), f(q['no'], np.float32, 3), f(q['uv'], np.float32, 2), f(q['ix'], np.uint32, 1).ravel(); flip = lambda a: np.stack([a[:, 0], -a[:, 2], a[:, 1]], 1)
        me = bpy.data.meshes.new('g'); me.from_pydata(flip(po).tolist(), [], ix.reshape(-1, 3).tolist()); u = me.uv_layers.new(name='uv'); u.data.foreach_set('uv', uv[ix].ravel()); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.normals_split_custom_set_from_vertices(flip(no).tolist())
        m = bpy.data.materials.new('gm'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; col = q.get('col') or [.5] * 3; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = q.get('rough') or .5; b.inputs['Metallic'].default_value = q.get('metal') or 0
        if q.get('emi') and sum(q.get('emi')): b.inputs['Emission Color'].default_value = (*q.get('emi'), 1); b.inputs['Emission Strength'].default_value = (q.get('ei') or 1) * 1.5
        if q.get('map'): t = N.new('ShaderNodeTexImage'); t.image = ims[q.get('map')]; x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1; x.inputs[7].default_value = (*col, 1); L.new(t.outputs[0], x.inputs[6]); L.new(x.outputs[2], b.inputs['Base Color'])
        if q.get('nmap'): t = N.new('ShaderNodeTexImage'); t.image = ims[q.get('nmap')]; t.image.colorspace_settings.name = 'Non-Color'; a = N.new('ShaderNodeNormalMap'); L.new(t.outputs[0], a.inputs[1]); L.new(a.outputs[0], b.inputs['Normal'])
        o = link('g', me, m); o.parent = e
    return e
def light(kind, loc, to, e, col=(1, 1, 1), size=1, spot=.6):
    l = bpy.data.lights.new('l', kind); l.energy = e; l.color = col
    if kind == 'AREA': l.size = size
    elif kind == 'SUN': l.angle = size
    else: l.shadow_soft_size = size
    if kind == 'SPOT': l.spot_size = spot
    o = bpy.data.objects.new('l', l); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def cam(loc, to, lens, roll=0, fstop=0, focus=None):
    c = bpy.data.cameras.new('c'); c.lens = lens; c.sensor_width = 36; c.sensor_fit = 'HORIZONTAL'; o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); o.location = loc; q = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y'); o.rotation_euler = (q.to_matrix() @ Matrix.Rotation(roll, 3, 'Z')).to_euler(); bpy.context.scene.camera = o
    if fstop: c.dof.use_dof = True; c.dof.aperture_fstop = fstop; c.dof.focus_distance = (Vector(focus or to) - Vector(loc)).length
    return o
def fog(d, loc, size, col=(1, 1, 1), ani=.3):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.scale = size; m = bpy.data.materials.new('fog'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; N.remove(N['Principled BSDF']); v = N.new('ShaderNodeVolumeScatter'); v.inputs['Density'].default_value = d; v.inputs['Color'].default_value = (*col, 1); v.inputs['Anisotropy'].default_value = ani; L.new(v.outputs[0], N['Material Output'].inputs['Volume']); o.data.materials.append(m)
def shoot(f): s = bpy.context.scene; s.render.filepath = f; s.render.image_settings.file_format = 'PNG'; bpy.ops.render.render(write_still=True)
BRASS, STEEL = (.78, .47, .14), (.33, .35, .38)
def man(n, m, gm=None, skip=()):
    z = np.load(f'/home/claude/cbcover/m/{n}.npz'); e = bpy.data.objects.new(n, None); bpy.context.collection.objects.link(e)
    for i in range(int(z['n'])):
        nm = str(z[f'{i}_name'])
        if nm in skip: continue
        po = z[f'{i}_po'].reshape(-1, 3); no = z[f'{i}_no'].reshape(-1, 3); ix = z[f'{i}_ix'].reshape(-1, 3); f = lambda a: np.stack([a[:, 0], -a[:, 2], a[:, 1]], 1); me = bpy.data.meshes.new(nm); me.from_pydata(f(po).tolist(), [], ix.tolist()); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); o = link(nm, me, m if nm == 'body' else gm or m); o.parent = e
    return e
