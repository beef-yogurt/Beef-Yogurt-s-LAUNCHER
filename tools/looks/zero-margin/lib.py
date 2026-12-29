import bpy, bmesh, math, numpy as np
from mathutils import Vector, Matrix, Euler
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.ndimage import gaussian_filter, zoom, map_coordinates
OUT='/home/claude/zm/'
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def link(o,parent=None):
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent=parent
    return o
def mesh(name,v,f,mat=None,smooth=True,parent=None,uv=None):
    m=bpy.data.meshes.new(name); m.from_pydata([tuple(map(float,p)) for p in v],[],[tuple(map(int,q)) for q in f]); m.update()
    if smooth: m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    if mat: m.materials.append(mat)
    return link(bpy.data.objects.new(name,m),parent)
def mat(name,col=(.8,.8,.8),rough=.5,metal=0,coat=0,emit=None,alpha=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Alpha'].default_value=alpha
    if emit: b.inputs['Emission Color'].default_value=(*emit[:3],1); b.inputs['Emission Strength'].default_value=emit[3]
    return m
def cyl(p,q,r,mt,parent,n=14,r2=None,flat=1,side=None):
    p,q=Vector(p),Vector(q); d=(q-p).normalized(); a=(side and Vector(side)) or (Vector((0,0,1)) if abs(d.z)<.9 else Vector((1,0,0))); x=(a-d*a.dot(d)).normalized(); y=d.cross(x); v=[];f=[]
    for c,R in((p,r),(q,r if r2 is None else r2)):
        for i in range(n): t=i/n*math.tau; v.append(c+x*math.cos(t)*R+y*math.sin(t)*R*flat)
    for i in range(n): j=(i+1)%n; f.append((i,j,n+j,n+i))
    f+= [tuple(range(n))[::-1],tuple(range(n,2*n))]
    o=mesh('cyl',v,f,mt,True,parent); return o
def lathe(prof,mt,parent,n=40,loc=(0,0,0),axis='Y'):
    v=[];f=[];m=len(prof)
    for i in range(n):
        t=i/n*math.tau
        for y,r in prof:
            c,s=r*math.cos(t),r*math.sin(t); v.append({'Y':(c,y,s),'X':(y,c,s),'Z':(c,s,y)}[axis])
    for i in range(n):
        for k in range(m-1): a=i*m+k;b=((i+1)%n)*m+k; f.append((a,a+1,b+1,b))
    o=mesh('lathe',v,f,mt,True,parent); o.location=loc; bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); return o
# ---------- the plane: an original high-wing bush plane. nose +Y, right +X, up +Z ----------
ST=[ # y, half width, bottom, top, squareness
 (2.42,.20,-.16,.12,2.2),(2.40,.33,-.27,.20,2.4),(2.32,.41,-.35,.27,2.6),(2.1,.46,-.41,.31,2.8),(1.7,.49,-.45,.35,3),(1.25,.51,-.47,.39,3.2),(1.0,.52,-.48,.42,3.4),
 (.86,.52,-.48,.55,3.6),(.62,.53,-.48,.83,4),(.5,.53,-.48,.95,4.4),(.2,.53,-.48,.99,4.6),(-.5,.52,-.48,.98,4.6),(-1.0,.49,-.46,.93,4.2),(-1.5,.43,-.40,.76,3.6),(-2.2,.33,-.29,.55,3),(-3.0,.22,-.17,.42,2.6),(-3.8,.12,-.05,.35,2.3),(-4.45,.05,.04,.30,2)]
def stations(n=90):
    a=np.array(ST); y=a[:,0]; t=np.linspace(0,1,n); Y=2.42+(-4.45-2.42)*t; o=[np.interp(-Y,-y,a[:,k]) for k in range(1,5)]
    return np.stack([Y]+[gaussian_filter(q,1.1,mode='nearest') for q in o],1)
def side_tex(body,trim,reg):
    S=300; W,H=int(7.2*S),int(1.9*S); X=lambda y:(2.6-y)*S; Z=lambda z:(1.15-z)*S
    im=Image.new('RGB',(W,H),body); d=ImageDraw.Draw(im); P=lambda *p:[(X(a),Z(b)) for a,b in p]
    d.polygon(P((2.6,.02),(1.4,.10),(-1.2,.12),(-3.2,.24),(-4.6,.36),(-4.6,-.2),(-2,-.7),(2.6,-.7)),fill=trim)       # lower color
    d.line(P((2.6,.055),(1.4,.135),(-1.2,.155),(-3.2,.27),(-4.6,.385)),fill=(245,240,226),width=9)
    d.rectangle([X(2.6),0,X(2.41),H],fill=(26,26,28))
    for y in(2.12,1.27,-1.62,-2.6): d.line([X(y),0,X(y),H],fill=tuple(int(c*.55) for c in body),width=2)
    d.polygon(P((2.6,.5),(1.05,.6),(1.05,.36),(2.6,.24)),fill=(30,30,33)) # anti glare
    d.line(P((.98,.40),(.98,-.36),(.02,-.36),(.02,.40)),fill=tuple(int(c*.45) for c in trim),width=3)
    f=ImageFont.truetype('/tmp/bc.ttf',int(.40*S)); t=Image.new('L',(W,H)); ImageDraw.Draw(t).text((X(-1.75),Z(.13)),reg,font=f,fill=255,anchor='lm')
    for k in range(5): d.line([X(1.7)+k*16,Z(-.12),X(1.7)+k*16+7,Z(-.28)],fill=(18,18,18),width=6)
    m=Image.new('L',(W,H)); g=ImageDraw.Draw(m); win=[P((.90,.44),(.52,.87),(.10,.87),(.10,.36),(.90,.36)),P((.02,.87),(-.72,.87),(-.72,.36),(.02,.36)),P((-.80,.86),(-1.05,.84),(-1.42,.60),(-1.30,.36),(-.80,.36))]
    for w in win: d.line(w+[w[0],w[1]],fill=(28,28,30),width=16,joint='curve'); g.polygon(w,fill=255)
    r=np.random.default_rng(3); a=np.array(im).astype(float); n=gaussian_filter(r.normal(size=(H,W)),(3,22)); n/=n.std(); n2=gaussian_filter(r.normal(size=(H,W)),30); n2/=n2.std(); zz=1.15-np.arange(H)[:,None]/S
    dirt=np.clip((-.02-zz)*1.7+n*.07+n2*.12,0,.75)[...,None]; a=a*(1-dirt)+np.array([92,74,54.])*dirt
    ex=np.clip(1-abs(zz+.36)/.09,0,1)*np.clip((np.arange(W)[None]-X(1.9))/60,0,1)*np.clip(1-(np.arange(W)[None]-X(1.9))/900,0,1)*.6; a*=1-ex[...,None]
    txt=np.array(t)[...,None]/255.; 
    L=a*(1-txt)+np.array([245,240,226.])*txt; fl=np.array(t.transpose(0))[...,None]/255.  # the other side reads the right way too
    t2=Image.new('L',(W,H)); q=t.crop((int(X(-1.75)),0,W,H)).transpose(0); bb=q.getbbox(); t2.paste(q.crop(bb),(int(X(-1.75)),bb[1])); tb=np.array(t2)[...,None]/255.; R=a*(1-tb)+np.array([245,240,226.])*tb
    out=[]
    for nm,z in(('sl',L),('sr',R)): p=OUT+f'{nm}.png'; Image.fromarray(np.dstack([z.clip(0,255),np.array(m)[...,None]]).astype(np.uint8),'RGBA').save(p); out.append(p)
    return out,(W/S,H/S)
def paint(body,trim,reg):
    (l,r),(w,h)=side_tex(body,trim,reg); m=bpy.data.materials.new('body'); m.use_nodes=True; N=m.node_tree.nodes; K=m.node_tree.links; b=N['Principled BSDF']
    tc=N.new('ShaderNodeTexCoord'); sp=N.new('ShaderNodeSeparateXYZ'); K.new(tc.outputs['Object'],sp.inputs[0])
    def ma(op,a,c,x=None):
        n=N.new('ShaderNodeMath'); n.operation=op
        for i,q in enumerate((a,c,x)):
            if q is None: continue
            if isinstance(q,(int,float)): n.inputs[i].default_value=q
            else: K.new(q,n.inputs[i])
        return n.outputs[0]
    u=ma('DIVIDE',ma('SUBTRACT',2.6,sp.outputs[1]),w); v=ma('DIVIDE',ma('ADD',sp.outputs[2],h-1.15),h); cb=N.new('ShaderNodeCombineXYZ'); K.new(u,cb.inputs[0]); K.new(v,cb.inputs[1])
    im=[]
    for p in(l,r): t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(p); t.extension='EXTEND'; t.image.alpha_mode='CHANNEL_PACKED'; K.new(cb.outputs[0],t.inputs[0]); im.append(t)
    sd=ma('GREATER_THAN',sp.outputs[0],0); mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; K.new(sd,mx.inputs[0]); K.new(im[0].outputs[0],mx.inputs[6]); K.new(im[1].outputs[0],mx.inputs[7])
    # windscreen: the sloping top in front
    ge=N.new('ShaderNodeNewGeometry'); ws=ma('MULTIPLY',ma('MULTIPLY',ma('GREATER_THAN',sp.outputs[1],.56),ma('LESS_THAN',sp.outputs[1],.93)),ma('GREATER_THAN',sp.outputs[2],.46)); ce=ma('GREATER_THAN',ma('ABSOLUTE',sp.outputs[0],0),.012); ws=ma('MULTIPLY',ws,ce)
    top=ma('LESS_THAN',ma('ABSOLUTE',sp.outputs[0],0),.44); ws=ma('MULTIPLY',ws,top); 
    gl=ma('MAXIMUM',ma('MULTIPLY',im[0].outputs[1],ma('GREATER_THAN',ma('ABSOLUTE',sp.outputs[0],0),.40)),ws)
    dk=N.new('ShaderNodeMix'); dk.data_type='RGBA'; K.new(gl,dk.inputs[0]); K.new(mx.outputs[2],dk.inputs[6]); dk.inputs[7].default_value=(.012,.018,.022,1); K.new(dk.outputs[2],b.inputs['Base Color'])
    K.new(ma('SUBTRACT',.36,ma('MULTIPLY',gl,.32)),b.inputs['Roughness']); b.inputs['Coat Weight'].default_value=.35; return m
def wingtex(body,trim,reg,span,chord):
    S=200; W,H=int(span*2*S),int(chord*S); im=Image.new('RGB',(W,H),body); d=ImageDraw.Draw(im); dk=tuple(int(c*.5) for c in body)
    d.rectangle([0,0,W,int(H*.055)],fill=trim); d.rectangle([0,0,int(S*.75),H],fill=trim); d.rectangle([W-int(S*.75),0,W,H],fill=trim)
    d.line([0,int(H*.72),W,int(H*.72)],fill=(30,28,26),width=4)
    for x in(.55,2.7,-.55,-2.7,5.0,-5.0): q=(x+span)*S; d.line([q,H*.72,q,H],fill=(30,28,26),width=4)
    for k in range(-13,14): q=(k*.4+span)*S; d.line([q,H*.06,q,H*.71],fill=tuple(int(c*.93) for c in (body if abs(k*.4)<span-.8 else trim)),width=5)
    a=np.array(im).astype(float); r=np.random.default_rng(5); n=gaussian_filter(r.normal(size=(H,W)),(26,4)); n/=n.std(); a*=1-np.clip(.05+n*.035,0,.2)[...,None]; p=OUT+'wing.png'; Image.fromarray(a.clip(0,255).astype(np.uint8)).save(p); return p
def plane(body=(226,218,198),trim=(168,34,28),reg='ZM-064',prop='blur',tipk=1.6,flaps=18,elev=0,ail=0):
    root=link(bpy.data.objects.new('plane',None)); pm=paint(body,trim,reg)
    s=stations(); n=64; v=[];f=[]
    for y,w,b,t,q in s:
        c,h=(b+t)/2,(t-b)/2
        for i in range(n): a=i/n*math.tau; x=math.copysign(abs(math.cos(a))**(2/q),math.cos(a)); z=math.copysign(abs(math.sin(a))**(2/q),math.sin(a)); v.append((x*w,y,c+z*h))
    for i in range(len(s)-1):
        for j in range(n): k=(j+1)%n; f.append((i*n+j,i*n+k,(i+1)*n+k,(i+1)*n+j))
    f+=[tuple(range(n)),tuple(range((len(s)-1)*n,len(s)*n))[::-1]]; mesh('fus',v,f,pm,True,root)
    blk=mat('blk',(.012,.012,.013),.55); rub=mat('rub',(.018,.017,.016),.85); al=mat('al',(.72,.72,.74),.28,1); stc=tuple((c/255)**2.2 for c in body); st=mat('st',stc,.35,0,.4); tr=mat('tr',tuple((c/255)**2.2 for c in trim),.35,0,.4)
    # wing
    span,ch=5.45,1.62; wp=wingtex(body,trim,reg,span,ch); wm=bpy.data.materials.new('wing'); wm.use_nodes=True; N=wm.node_tree.nodes; t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(wp); wm.node_tree.links.new(t.outputs[0],N['Principled BSDF'].inputs['Base Color']); N['Principled BSDF'].inputs['Roughness'].default_value=.38; N['Principled BSDF'].inputs['Coat Weight'].default_value=.3
    c=np.linspace(0,1,34)**1.6; yt=.6*(.2969*np.sqrt(c)-.126*c-.3516*c**2+.2843*c**3-.1036*c**4)*1.12; cam=.035*4*c*(1-c)
    prof=[(x,k+z) for x,z,k in zip(c[::-1],yt[::-1],cam[::-1])]+[(x,k-z*.75) for x,z,k in zip(c[1:],yt[1:],cam[1:])]; m=len(prof); xs=np.concatenate([np.linspace(-span,-span+.35,9),np.linspace(-span+.45,span-.45,80),np.linspace(span-.35,span,9)]); v=[];f=[];uv=[]
    for x in xs:
        e=max(0,(abs(x)-(span-.35))/.35); k=math.sqrt(max(0,1-e*e)) if e else 1; cc=ch*(.82+.18*k); inner=.56<abs(x)<2.7; outer=2.7<=abs(x)<5
        for px,pz in prof:
            y=.62-px*cc-(ch-cc)*.35; z=.90+pz*ch*(.12+.88*k)+abs(x)*.022
            if px>.72:
                a=math.radians(flaps if inner else (ail*(1 if x>0 else -1) if outer else 0)); dy=(px-.72)*cc; y=y+dy-dy*math.cos(a); z-=dy*math.sin(a)
            v.append((x,y,z)); uv.append(((x+span)/(2*span),1-px))
    for i in range(len(xs)-1):
        for j in range(m-1): f.append((i*m+j,(i+1)*m+j,(i+1)*m+j+1,i*m+j+1))
    f+=[tuple(range(m)),tuple(range((len(xs)-1)*m,len(xs)*m))[::-1]]; o=mesh('wing',v,f,wm,True,root); ul=o.data.uv_layers.new(); 
    for l in o.data.loops: ul.data[l.index].uv=uv[l.vertex_index]
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data)
    for sx in(-1,1):
        for y0,y1 in((.42,.30),(-.62,-.62)): cyl((sx*.50,.45 if y0>0 else -.35,-.40),(sx*3.05,y1,.925),.052,st,root,16,flat=.45,side=(0,1,0))
        cyl((sx*1.75,.40,.27),(sx*1.75,.33,.95),.02,st,root); cyl((sx*1.75,-.48,.27),(sx*1.75,-.42,.95),.02,st,root)
        # gear
        W=Vector((sx*1.08,.92,-1.02)); cyl((sx*.44,1.08,-.42),W+Vector((-sx*.16,.03,.0)),.036,st,root); cyl((sx*.44,.28,-.42),W+Vector((-sx*.16,-.03,0)),.036,st,root); cyl((sx*.05,.75,-.62),W+Vector((-sx*.16,0,.02)),.028,blk,root); cyl((sx*.05,.75,-.62),(sx*.3,.75,-.44),.028,blk,root); cyl(W+Vector((-sx*.2,0,0)),W+Vector((sx*.12,0,0)),.045,al,root)
        R=.44; pr=[(-.10,.16),(-.17,.20),(-.215,.27),(-.225,.33),(-.20,.39),(-.13,.43),(0,R),(.13,.43),(.20,.39),(.225,.33),(.215,.27),(.17,.20),(.10,.16)]; lathe(pr,rub,root,56,W,'X'); lathe([(-.09,0),(-.09,.10),(-.075,.165),(.075,.165),(.09,.10),(.09,.055),(.125,.05),(.125,0)] if sx>0 else [(-.125,0),(-.125,.05),(-.09,.055),(-.09,.10),(-.075,.165),(.075,.165),(.09,.10),(.09,0)],al,root,32,W,'X')
        cyl((sx*.30,1.75,-.42),(sx*.32,1.55,-.60),.04,blk,root)
        lathe([(0,0),(0,.085),(-.12,.075)],mat('in',(.004,.004,.004),.9),root,24,(sx*.21,2.425,.03)) # air inlets
    lathe([(0,.0),(0,.05),(-.03,.055)],mat('lamp',(1,1,1),.1,0,0,(1,.93,.8,14)),root,20,(0,2.43,-.19))
    cyl((0,-4.25,.02),(0,-4.62,-.18),.02,st,root); lathe([(-.05,.03),(-.055,.11),(0,.125),(.055,.11),(.05,.03)],rub,root,28,(0,-4.68,-.24),'X')
    # tail
    def slab(pts,th,mt,ax):
        v=[];f=[];c=Vector((sum(p[0] for p in pts)/len(pts),sum(p[1] for p in pts)/len(pts))); k=len(pts)
        rings=[(1,0),(.985,th*.7),(.9,th),(.0,th)]
        for sg in(1,-1):
            for sc,h in rings:
                for p in pts: q=c+(Vector(p)-c)*sc; v.append((q[0],q[1],sg*h) if ax=='Z' else (sg*h,q[0],q[1]))
        for g in(0,1):
            o=g*4*k
            for r in range(3):
                for i in range(k): j=(i+1)%k; a=[o+r*k+i,o+r*k+j,o+(r+1)*k+j,o+(r+1)*k+i]; f.append(a if g==0 else a[::-1])
        o=mesh('slab',v,f,mt,True,root); return o
    def rnd(p,n=6):
        o=[];
        for i in range(len(p)):
            a,b,c=(Vector(p[i-1]),Vector(p[i]),Vector(p[(i+1)%len(p)])); r=min(.16,(a-b).length*.4,(c-b).length*.4); s,e=b+(a-b).normalized()*r,b+(c-b).normalized()*r
            for t in np.linspace(0,1,n): o.append(tuple((1-t)**2*s+2*t*(1-t)*b+t*t*e))
        return o
    for sx in(-1,1):
        q=[(sx*.03,-3.45),(sx*1.25,-3.75),(sx*1.55,-4.02),(sx*1.55,-4.12),(sx*.03,-4.12)]; o=slab(rnd(q),.028,st,'Z'); o.location.z=.30
        q=[(sx*.10,-.02),(sx*1.55,-.02),(sx*1.5,-.38),(sx*.9,-.50),(sx*.10,-.42)]; o=slab(rnd(q),.022,tr,'Z'); o.location=(0,-4.13,.30); o.rotation_euler.x=math.radians(elev)
        cyl((sx*.05,-4.0,.92),(sx*.95,-4.0,.32),.009,al,root)
    slab(rnd([(-3.1,.38),(-3.75,.95),(-4.15,1.42),(-4.28,1.42),(-4.28,.28),(-3.2,.28)]),.03,st,'X'); slab(rnd([(-4.30,1.45),(-4.62,1.42),(-4.85,.9),(-4.82,.30),(-4.55,.05),(-4.30,.12)]),.024,tr,'X')
    lathe([(.22,.0),(.20,.045),(.14,.10),(.05,.135),(0,.14)],tr,root,32,(0,2.44,0))
    if prop=='blur':
        m=bpy.data.materials.new('disc'); m.use_nodes=True; N=m.node_tree.nodes; K=m.node_tree.links; t=N.new('ShaderNodeTexImage'); S=1024; yy,xx=np.mgrid[:S,:S]/S*2-1; r=np.hypot(xx,yy); a=np.arctan2(yy,xx); k=(.10+.30*np.clip(np.cos((a-.55)*2),0,1)**10)*(r<.985)*(.55+.45*np.clip(1.2-r,0,1)); tip=(r>.90)&(r<.985); im=np.zeros((S,S,4)); im[...,:3]=np.where(tip[...,None],[230,190,60],[26,26,28]); im[...,3]=k*255*np.where(tip,tipk,1); Image.fromarray(im.clip(0,255).astype(np.uint8),'RGBA').save(OUT+'prop.png'); t.image=bpy.data.images.load(OUT+'prop.png'); b=N['Principled BSDF']; K.new(t.outputs[0],b.inputs['Base Color']); K.new(t.outputs[1],b.inputs['Alpha']); b.inputs['Roughness'].default_value=.4
        R=1.04; o=mesh('disc',[(-R,0,-R),(R,0,-R),(R,0,R),(-R,0,R)],[(0,1,2,3)],m,False,root); o.location.y=2.52; u=o.data.uv_layers.new(); [setattr(u.data[i],'uv',c) for i,c in enumerate(((0,0),(1,0),(1,1),(0,1)))]
    cyl((0,-.2,.95),(0,-.28,1.32),.006,blk,root); return root
# ---------- land ----------
def fbm(n,seed,octs=8,base=3,gain=.5,ridge=False):
    r=np.random.default_rng(seed); o=np.zeros((n,n)); a=1
    for k in range(octs):
        s=min(n,base*2**k)+3; g=zoom(r.random((s,s)),(n+8)/(s-3),order=3 if s<300 else 1)[:n,:n]*2-1; g/=max(1e-6,g.std()*2.2)
        o+=a*((1-abs(g))*1.3-.6 if ridge else g*.6); a*=gain
    return o
def grid(h,x0,x1,y0,y1,mt,name='land'):
    n,m=h.shape; X,Y=np.meshgrid(np.linspace(x0,x1,m),np.linspace(y0,y1,n)); v=np.stack([X,Y,h],-1).reshape(-1,3).astype(np.float32); i=np.arange(n*m).reshape(n,m); f=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4)
    return rawmesh(v,f,mt,name)
def rawmesh(v,f,mt,name):
    me=bpy.data.meshes.new(name); me.vertices.add(len(v)); me.vertices.foreach_set('co',v.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel().astype(np.int32)); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(0,f.size,4,dtype=np.int32)); me.polygons.foreach_set('use_smooth',np.ones(len(f),bool)); me.update(calc_edges=True); me.materials.append(mt); return link(bpy.data.objects.new(name,me))
def landmat(haze=(.6,.7,.8),hd=9000,snow=900,sfade=250,grass=(.09,.10,.035),dirt=(.20,.15,.10),rock=(.16,.145,.13),scale=1,hz=1,top=.80):
    m=bpy.data.materials.new('land'); m.use_nodes=True; N=m.node_tree.nodes; K=m.node_tree.links; b=N['Principled BSDF']; b.inputs['Roughness'].default_value=.92; b.inputs['Specular IOR Level'].default_value=.2
    ge=N.new('ShaderNodeNewGeometry'); sn=N.new('ShaderNodeSeparateXYZ'); K.new(ge.outputs['Normal'],sn.inputs[0]); sp=N.new('ShaderNodeSeparateXYZ'); K.new(ge.outputs['Position'],sp.inputs[0])
    def noise(s,d=10,r=.6,sc=(1,1,1)):
        mp=N.new('ShaderNodeMapping'); K.new(ge.outputs['Position'],mp.inputs[0]); mp.inputs['Scale'].default_value=sc; n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=s; n.inputs['Detail'].default_value=d; n.inputs['Roughness'].default_value=r; K.new(mp.outputs[0],n.inputs[0]); return n.outputs[0]
    def rng(x,a,c,d=0,e=1):
        n=N.new('ShaderNodeMapRange'); n.interpolation_type='SMOOTHSTEP'; K.new(x,n.inputs[0]); [n.inputs[i+1].__setattr__('default_value',q) for i,q in enumerate((a,c,d,e))]; return n.outputs[0]
    def ma(op,a,c):
        n=N.new('ShaderNodeMath'); n.operation=op
        for i,q in enumerate((a,c)):
            if isinstance(q,(int,float)): n.inputs[i].default_value=q
            else: K.new(q,n.inputs[i])
        return n.outputs[0]
    def mix(t,a,c):
        n=N.new('ShaderNodeMix'); n.data_type='RGBA'; K.new(t,n.inputs[0])
        for i,q in((6,a),(7,c)):
            if isinstance(q,tuple): n.inputs[i].default_value=(*q,1)
            else: K.new(q,n.inputs[i])
        return n.outputs[2]
    n1,n2,n3,st=noise(.9/scale),noise(.08/scale),noise(6/scale,8),noise(.55/scale,12,.72,(.7,.7,1.5))
    rk=mix(rng(st,.35,.68),tuple(c*.42 for c in rock),tuple(min(1,c*1.75) for c in rock)); gr=mix(rng(n1,.35,.65),tuple(c*.6 for c in grass),tuple(c*1.5 for c in grass)); gr=mix(rng(n2,.42,.62),gr,mix(rng(n3,.3,.7),tuple(c*.7 for c in dirt),tuple(c*1.35 for c in dirt)))
    fl=rng(ma('ADD',sn.outputs[2],ma('MULTIPLY',ma('SUBTRACT',n1,.5),.35)),top-.1,top+.06); c=mix(fl,rk,gr)
    sw=ma('MULTIPLY',rng(ma('ADD',sp.outputs[2],ma('MULTIPLY',ma('SUBTRACT',n2,.5),sfade*2.4)),snow,snow+sfade),rng(ma('ADD',sn.outputs[2],ma('MULTIPLY',ma('SUBTRACT',n1,.5),.3)),.50,.66)); c=mix(sw,c,(.80,.84,.90)); K.new(c,b.inputs['Base Color'])
    vm=N.new('ShaderNodeVectorMath'); vm.operation='ADD'; nn=N.new('ShaderNodeTexNoise'); nn.inputs['Scale'].default_value=.5/scale; nn.inputs['Detail'].default_value=6; K.new(ge.outputs['Position'],nn.inputs[0]); vs=N.new('ShaderNodeVectorMath'); vs.operation='SCALE'; vs.inputs[3].default_value=2.6*scale; K.new(nn.outputs[1],vs.inputs[0]); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1,1,1.5); K.new(ge.outputs['Position'],vm.inputs[0]); K.new(vs.outputs[0],vm.inputs[1]); K.new(vm.outputs[0],mp.inputs[0])
    def vor(k,f='F1'):
        v=N.new('ShaderNodeTexVoronoi'); v.feature=f; v.inputs['Scale'].default_value=k/scale; K.new(mp.outputs[0],v.inputs[0]); return v.outputs[0]
    cr=ma('ADD',ma('MULTIPLY',vor(.45),1.1),ma('MULTIPLY',vor(1.5),.4)); st=ma('ADD',ma('MULTIPLY',st,.7),cr)
    bp=N.new('ShaderNodeBump'); K.new(ma('ADD',ma('MULTIPLY',st,.6),ma('ADD',ma('MULTIPLY',n1,.5),ma('MULTIPLY',n3,.12))),bp.inputs['Height']); bp.inputs['Distance'].default_value=.9*scale; bp.inputs['Strength'].default_value=.9; K.new(bp.outputs[0],b.inputs['Normal'])
    hazy(m,haze,hd,hz); return m
def hazy(m,haze,hd,hz=1):
    if not hd: return
    N=m.node_tree.nodes; K=m.node_tree.links; out=[n for n in N if n.type=='OUTPUT_MATERIAL'][0]; src=out.inputs[0].links[0].from_socket; cd=N.new('ShaderNodeCameraData'); e=N.new('ShaderNodeMath'); e.operation='DIVIDE'; K.new(cd.outputs['View Distance'],e.inputs[0]); e.inputs[1].default_value=-hd; x=N.new('ShaderNodeMath'); x.operation='EXPONENT'; K.new(e.outputs[0],x.inputs[0]); q=N.new('ShaderNodeMath'); q.operation='SUBTRACT'; q.inputs[0].default_value=1; K.new(x.outputs[0],q.inputs[1]); em=N.new('ShaderNodeEmission'); em.inputs[0].default_value=(*haze,1); em.inputs[1].default_value=hz; mx=N.new('ShaderNodeMixShader'); lp=N.new('ShaderNodeLightPath'); g=N.new('ShaderNodeMath'); g.operation='MULTIPLY'; K.new(q.outputs[0],g.inputs[0]); K.new(lp.outputs['Is Camera Ray'],g.inputs[1]); K.new(g.outputs[0],mx.inputs[0]); K.new(src,mx.inputs[1]); K.new(em.outputs[0],mx.inputs[2]); K.new(mx.outputs[0],out.inputs[0])
def glb(name):
    a=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=OUT+f'm/{name}.glb'); o=[q for q in bpy.data.objects if q not in a]; ms=[q for q in o if q.type=='MESH']
    bpy.context.view_layer.update(); dg=bmesh.new(); mats=[]
    for q in ms:
        me=q.data.copy(); me.transform(q.matrix_world); base=len(mats); mats+=list(me.materials); 
        for p in me.polygons: p.material_index+=base
        dg.from_mesh(me)
    out=bpy.data.meshes.new(name); dg.to_mesh(out); [out.materials.append(x) for x in mats]
    for q in o: bpy.data.objects.remove(q)
    return out
def put(me,loc,s=1,rot=0,tilt=(0,0),parent=None):
    o=bpy.data.objects.new(me.name,me); o.location=loc; o.scale=(s,s,s) if not isinstance(s,tuple) else s; o.rotation_euler=(tilt[0],tilt[1],rot); return link(o,parent)
def sky(el,az,strength=.35,dust=1.5,sun=True,size=1.2,sunI=.6):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; N=w.node_tree.nodes; K=w.node_tree.links; t=N.new('ShaderNodeTexSky'); t.sun_elevation=math.radians(el); t.sun_rotation=math.radians(az); t.sun_disc=False
    for k,v in(('aerosol_density',dust),('dust_density',dust)):
        try: setattr(t,k,v)
        except Exception: pass
    K.new(t.outputs[0],N['Background'].inputs[0]); N['Background'].inputs[1].default_value=strength; return w,t
def sunlamp(d,energy,col,size=.8):
    l=bpy.data.lights.new('sun','SUN'); l.energy=energy; l.color=col; l.angle=math.radians(size); o=link(bpy.data.objects.new('sun',l)); o.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler(); return o
def cam(loc,look,fov,roll=0,dof=None):
    c=bpy.data.cameras.new('c'); c.sensor_fit='VERTICAL'; c.angle=math.radians(fov); c.clip_end=60000; c.clip_start=.05; o=link(bpy.data.objects.new('cam',c)); o.location=loc; o.rotation_euler=(Matrix.Rotation(0,3,'X')@(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_matrix()@Matrix.Rotation(math.radians(roll),3,'Z')).to_euler(); bpy.context.scene.camera=o
    if dof: c.dof.use_dof=True; c.dof.focus_distance=dof[0]; c.dof.aperture_fstop=dof[1]
    return o
def render(name,scale=1,spp=64,W=1280,H=1661,exp=0,look='AgX - Medium High Contrast'):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=spp; s.cycles.use_denoising=True; s.cycles.max_bounces=5; s.cycles.transparent_max_bounces=12; s.render.resolution_x=W; s.render.resolution_y=H; s.render.resolution_percentage=int(100*scale); s.view_settings.view_transform='AgX'
    try: s.view_settings.look=look
    except Exception as e: print(e)
    s.view_settings.exposure=exp; s.render.image_settings.file_format='PNG'; s.render.filepath=OUT+name+'.png'; bpy.ops.render.render(write_still=True)
def mountains(n,seed,warp=.06):
    a=fbm(n,seed,3,3); b=fbm(n,seed+1,3,3); I,J=np.mgrid[:n,:n].astype(float); I2,J2=I+a*n*warp,J+b*n*warp
    r=fbm(n,seed+2,9,4,.52,True); r=map_coordinates(r,[I2,J2],order=1,mode='reflect'); d=fbm(n,seed+3,9,9,.55); r=(r-r.min())/(r.max()-r.min()); return r**1.5+d*.02
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def forest(me,H,ext,cnt,seed,ok,smin=.8,smax=1.7,par=None):
    x0,x1,y0,y1=ext; n,m=H.shape; r=np.random.default_rng(seed); gy,gx=np.gradient(H,(y1-y0)/(n-1),(x1-x0)/(m-1)); sl=np.hypot(gx,gy); clump=fbm(n,seed+9,5,14); k=0
    for _ in range(cnt*6):
        if k>=cnt: break
        x,y=r.uniform(x0,x1),r.uniform(y0,y1); i,j=int((y-y0)/(y1-y0)*(n-1)),int((x-x0)/(x1-x0)*(m-1))
        if sl[i,j]>.85 or clump[i,j]<-.1 or not ok(x,y,H[i,j]): continue
        s=r.uniform(smin,smax); put(me,(x,y,H[i,j]-.3),(s*.85,s*.85,s*1.25),r.uniform(0,6.3)); k+=1
    print('trees',k)
def pine(haze,hd,hz):
    me=glb('pine_tree')
    for m in me.materials: hazy(m,haze,hd,hz)
    return me
