from helmet import *
sys.path.insert(0, '/home/claude/cbcover'); import bl as SB
def fighter(pose, paint, M, cls='assault', bright=.5, loc=(0, 0, 0), yaw=0, hpos=(0, 0, 0), hrot=(0, 0, 0), hs=1.12, gpos=(0, .05, 0), grot=(0, 0, 0), gs=1.05, g=1, glow=(1, .36, .03), cut=.03, own=False, hgs=14):
    e = SB.soldier(pose, (0, 0, 0), 0, acc=(1, .4, .05), glow=0, tex='x_' + cls, cls=cls, bright=bright); z = np.load(f'/home/claude/cbcover/m/{pose}.npz'); C = lambda a: np.stack([a[:, 0], -a[:, 2], a[:, 1]], 1)
    body = [o for o in e.children if o.name.startswith(pose + 'body')][0]; co = C(z['0_po'].reshape(-1, 3)); top = max(t for t in np.arange(1.2, 2.2, .01) if (lambda q: len(q) > 12 and np.percentile(q[:, 0], 90) - np.percentile(q[:, 0], 10) > .07 and np.percentile(q[:, 1], 90) - np.percentile(q[:, 1], 10) > .07)(co[np.abs(co[:, 2] - t) < .01])); hd = co[(co[:, 2] > top - .26) & (co[:, 2] < top - .02)]; med = np.median(hd, 0); hd = hd[np.hypot(hd[:, 0] - med[0], hd[:, 1] - med[1]) < .17]; hc = np.array([(hd[:, 0].min() + hd[:, 0].max()) / 2, (hd[:, 1].min() + hd[:, 1].max()) / 2, top - .15])
    kill = (co[:, 2] > hc[2] - cut) & (np.hypot(co[:, 0] - hc[0], co[:, 1] - hc[1]) < .30); import bmesh; bm = bmesh.new(); bm.from_mesh(body.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.verts[i] for i in np.where(kill)[0]], context='VERTS'); bm.to_mesh(body.data); bm.free()
    h = helmet(paint, M, glow=glow, gs=hgs); h.parent = e; h.scale = (hs,) * 3; h.location = Vector(hc) + Vector(hpos); h.rotation_euler = [math.radians(a) for a in hrot]
    if not own:
        G = np.concatenate([C(z[f'{i}_po'].reshape(-1, 3)) for i in range(int(z['n'])) if str(z[f'{i}_name']) == 'gm']); c = G.mean(0); ax = np.linalg.svd(G - c, full_matrices=False)[2][0]; fwd = co[(co[:, 2] > 1) & (co[:, 2] < 1.5)].mean(0); ax = -ax if np.dot(ax, c - np.array([0, .25, c[2]])) < 0 and ax[1] > 0 else ax
        if ax[1] > .2: ax = -ax
        for o in list(e.children):
            if o.name.startswith((pose + 'gm', pose + 'mm', pose + 'am')): bpy.data.objects.remove(o)
        d = Vector(ax); rt = d.cross(Vector((0, 0, 1))).normalized(); rot = Matrix([rt, d, rt.cross(d)]).transposed() @ Euler([math.radians(a) for a in grot]).to_matrix(); gu = gun(g); gu.parent = e; gu.scale = (gs,) * 3; gu.rotation_euler = rot.to_euler(); gu.location = Vector(c) + rot @ Vector((gpos[0], gpos[1] - .18, gpos[2] + .035)); print(pose, 'gun', d, c, 'head', hc)
    e.location = loc; e.rotation_euler = (0, 0, math.radians(yaw)); return e
def tube(a, b, w, k, col=(.85, .93, 1)):
    a, b = Vector(a), Vector(b); m = mat('tube', (0, 0, 0), 1, 0, col, k); o = box((a + b) / 2, (w, w * .4, (b - a).length), m, bevel=w * .1); o.rotation_euler = (b - a).to_track_quat('Z', 'Y').to_euler(); return o
def soft(loc, to, e, col, x, y, spread=None): o = light('AREA', loc, to, e, col, x); o.data.shape = 'RECTANGLE'; o.data.size_y = y; return o
