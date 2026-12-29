# Three geodes, cut in half for bookends. Everything is computed: outline, agate bands, crystals. Writes a picture, a bump map and the outline of each.
import numpy as np, json
from scipy.ndimage import distance_transform_edt, gaussian_filter, zoom
from scipy.spatial import cKDTree
from PIL import Image
W,H=1200,900; S=2
def noise(sh,cell,r):  # smooth value noise
    a=r.normal(size=(sh[0]//cell+4,sh[1]//cell+4)); z=zoom(a,cell,order=3)[cell:cell+sh[0],cell:cell+sh[1]]; return z/z.std()
def fbm(sh,cell,r,o=4): return sum(noise(sh,max(2,cell>>k),r)*.5**k for k in range(o))
def hx(c): return np.array([int(c[i:i+2],16)/255 for i in(1,3,5)])**2.2
def mix(a,b,t): return a+(b-a)*t[...,None]
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def ramp(stops,x):
    xs=[s[0] for s in stops]; cs=np.array([hx(s[1]) for s in stops]); return np.stack([np.interp(x,xs,cs[:,k]) for k in range(3)],-1)
def crystals(sh,n,r,den,point=.0,seed_warp=8):
    # cells with their own tilt, so each catches the light differently
    P=r.uniform(0,1,(n*6,2))*[sh[0],sh[1]]; keep=r.uniform(size=len(P))<den[P[:,0].astype(int),P[:,1].astype(int)]; P=P[keep]; t=cKDTree(P); y,x=np.mgrid[:sh[0],:sh[1]]
    w=[fbm(sh,64,r,3)*seed_warp for _ in(0,1)]; q=np.stack([y+w[0],x+w[1]],-1).reshape(-1,2); d,i=t.query(q,k=2,workers=-1); d=d.reshape(*sh,2); i=i.reshape(*sh,2); edge=(d[...,1]-d[...,0]); size=d[...,1]+d[...,0]
    v=q.reshape(*sh,2)-P[i[...,0]]; ang=np.arctan2(v[...,0],v[...,1]); off=r.uniform(0,7,len(P))[i[...,0]]; f=np.floor((ang+off)/(np.pi/3)); tilt=r.normal(size=(len(P),2)); base=tilt[i[...,0]]*.55
    fa=f*np.pi/3+np.pi/6-off; nx=base[...,1]+np.cos(fa)*point; ny=base[...,0]+np.sin(fa)*point; nz=np.ones(sh)*1.1; l=np.sqrt(nx*nx+ny*ny+nz*nz); N=np.stack([nx,ny,nz],-1)/l[...,None]; tone=r.uniform(size=len(P))[i[...,0]]
    return N,edge,tone,np.clip(1-d[...,0]/(size*.5+1e-3),0,1)
def make(name,seed,cfg):
    r=np.random.default_rng(seed); sh=(H*2,W); yy,xx=np.mgrid[:H*2,:W].astype(float); cx=W/2; cy=H-30   # the lower half is only there so the bands run straight into the desk
    th=np.arctan2((cy-yy),(xx-cx)); rad=np.hypot(xx-cx,yy-cy); ph=r.uniform(0,7,9); R=sum(cfg['bump']/(k+1)**.8*np.cos((k+1)*th*1.0+ph[k]) for k in range(1,9)); base=1/np.sqrt((np.cos(th)/cfg['rx'])**2+(np.sin(th)/cfg['ry'])**2)
    lim=base*(1+R); mask=rad<lim+fbm(sh,48,r)*4; D=distance_transform_edt(mask); wob=fbm(sh,150,r,4); wob2=fbm(sh,60,r,3)
    d=D+wob*cfg['wob']*np.clip(D/60,0,1)+wob2*3*np.clip(D/40,0,1); L=np.array([-.45,-.62,.64]); L/=np.linalg.norm(L)
    left=xx<cx; img=np.zeros((*sh,3)); hgt=np.zeros(sh); glow=np.zeros(sh)
    for side,m in(((0,left),(1,~left)) if len(cfg['sides'])>1 else ((0,left|True),)):
        c=cfg['sides'][side%len(cfg['sides'])]; rock=c['rock']; ro=fbm(sh,40,r,5); col=mix(np.broadcast_to(hx(rock[0]),(*sh,3)),np.broadcast_to(hx(rock[1]),(*sh,3)),sm(-1.2,1.4,ro)); gy,gx=np.gradient(gaussian_filter(ro,1.2)); col=col*np.clip(.75-(gx*.45+gy*.62)*9,.25,1.7)[...,None]; h=ro*.12
        t0,t1=c['rockw'],c['bandw']; x=(d-t0)/(t1-t0); fine=.5+.5*np.sin(d*c.get('fine',.55)+wob*1.5); band=ramp(c['bands'],np.clip(x,0,1)); band=band*(.82+.3*fine*c.get('lines',.5))[...,None]; band=band*(1+.12*noise(sh,9,r)*.4)[...,None]
        fib=noise((sh[0],sh[1]),3,r); band*= (1+.05*fib)[...,None]
        den=np.interp(d,[t1,t1+90,t1+330],[1,.5,.13]); N,e,tone,mid=crystals(sh,c.get('n',2600),r,den,c.get('point',.35)); dif=np.clip((N*L).sum(-1),0,1); spec=np.clip((N*np.array([-.28,-.38,.88])).sum(-1),0,1)**38
        dep=np.clip((d-t1)/c.get('deep',330),0,1); cr=ramp(c['crystal'],np.clip(dep+.18*(tone-.5)+.06*wob,0,1)); cr=cr*(.38+1.05*dif)[...,None]; cr=mix(cr,np.broadcast_to(hx(c['seam']),(*sh,3)),1-sm(0,3.2,e)*.8-.2); cr=cr+spec[...,None]*hx(c.get('shine','#ffffff'))*.75+ cr*(tone>.93)[...,None]*.5
        cave=sm(c['cave'],c['cave']+60,d+wob2*16+wob*10); cr=cr*(1-cave*c.get('dark',.72))[...,None]
        rim=sm(t0-5,t0+3,d); ins=sm(t1-7,t1+5,d+4*wob2); col=mix(col,band,rim); col=mix(col,cr,ins); h=h*(1-rim)+rim*.45+ins*((N[...,0]*.0)+mid*.35-.18-cave*.25)-(1-sm(0,3,e))*ins*.12
        img[m]=col[m]; hgt[m]=h[m]; glow[m]=(ins*(1-.55*cave)+rim*(1-ins)*.35)[m]
    ys=slice(0,H); a=(mask[ys]&(yy[ys]<=cy)); im=np.clip(img[ys],0,1)**(1/2.2)*255; pad=~a; idx=distance_transform_edt(pad,return_distances=False,return_indices=True); im=im[idx[0],idx[1]]   # colors run on past the edge, so no seam shows
    Image.fromarray(im.astype(np.uint8)).resize((1024,768),1).save(f'{name}.webp',quality=86); hh=hgt[ys]; hh=(hh-hh.min())/(hh.max()-hh.min()); gl=glow[ys]; Image.fromarray((hh*255).astype(np.uint8)).resize((800,600)).save(f'{name}-map.webp',quality=80); Image.fromarray((np.clip(im,0,255)*gl[...,None].clip(0,1)).astype(np.uint8)).resize((600,450)).save(f'{name}-glow.webp',quality=80)
    rgba=np.dstack([im,a*255]).astype(np.uint8); Image.fromarray(rgba).save(f'{name}.png')
    ang=np.linspace(0,np.pi,73); pts=[]
    for t in ang:
        q=np.arange(0,W); X=(cx+np.cos(t)*q).astype(int).clip(0,W-1); Y=(cy-np.sin(t)*q).astype(int).clip(0,H*2-1); ok=mask[Y,X]&(cx+np.cos(t)*q>=0)&(cx+np.cos(t)*q<W); k=np.argmax(~ok) or W-1; pts.append([round(np.cos(t)*k/W,4),round(np.sin(t)*k/W,4)])
    return pts
C={
 'geode-a':(11,dict(rx=560,ry=760,bump=.045,wob=9,sides=[dict(rock=['#2a2420','#8d8577'],rockw=26,bandw=122,fine=.5,lines=.5,bands=[(0,'#6e675c'),(.22,'#4a3d58'),(.4,'#2c0f6b'),(.62,'#1c0650'),(.8,'#4a1fb0'),(1,'#8f6be8')],crystal=[(0,'#7a45ec'),(.35,'#a583ff'),(.7,'#8a5bf5'),(1,'#3a12a0')],seam='#3c10b4',n=2500,point=.22,cave=365,dark=.8,shine='#f0e6ff')])),
 'geode-b':(23,dict(rx=530,ry=780,bump=.05,wob=13,sides=[dict(rock=['#a79a86','#f3ece0'],rockw=74,bandw=218,fine=.36,lines=.42,bands=[(0,'#ffe0a0'),(.25,'#f2a02c'),(.55,'#d8730f'),(.8,'#f4b04a'),(1,'#fff0cf')],crystal=[(0,'#c08adf'),(.3,'#8d3fae'),(1,'#3d0f55')],seam='#2c0838',n=1500,point=.62,cave=520,dark=.35,deep=240,shine='#ffe9ff'),
   dict(rock=['#a79a86','#f3ece0'],rockw=62,bandw=236,fine=.3,lines=.45,bands=[(0,'#0f6f64'),(.2,'#1fae97'),(.45,'#0c7f92'),(.7,'#3fb6c9'),(.88,'#a9d9e2'),(1,'#f1f8fa')],crystal=[(0,'#a58be0'),(.3,'#6b38a8'),(1,'#2c0d4d')],seam='#1d0734',n=1500,point=.62,cave=520,dark=.35,deep=240,shine='#ece6ff')])),
 'geode-c':(37,dict(rx=565,ry=750,bump=.04,wob=15,sides=[dict(rock=['#1d1326','#5b4a70'],rockw=30,bandw=262,fine=.42,lines=.34,bands=[(0,'#05fe95'),(.12,'#5dff9c'),(.24,'#f4f79a'),(.36,'#fdc56b'),(.5,'#fa7a3a'),(.62,'#ff4f6a'),(.76,'#ff3fd0'),(.9,'#8a10d8'),(1,'#4a08b0')],crystal=[(0,'#ff6fe6'),(.3,'#e23fd6'),(.65,'#8a22e8'),(1,'#3a0aa8')],seam='#3a0670',n=1900,point=.42,cave=470,dark=.5,deep=260,shine='#ffeaff')])),
}
out={k:make(k,*v) for k,v in C.items()}; json.dump(out,open('geodes.json','w'))
