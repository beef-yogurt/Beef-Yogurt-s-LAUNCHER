# The owner's own logo as neon, every layer lit in its own color, with a white-hot line down the middle of the glass. Three ways: g, h, i. Run from the repository's folder.
import re,subprocess,numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt,gaussian_filter,gaussian_filter1d,maximum_filter,minimum_filter
from skimage.morphology import skeletonize
from skimage.measure import label
s=open('app/ui/logo.svg').read(); d=re.search(r'id="w" d="([^"]+)"',s)[1]; x,y,w,h=map(float,re.search(r'viewBox="([^"]+)"',s)[1].split()); K=.5; P=500; X,Y,W,H=x-P,y-P,w+2*P,h+2*P
def raster(body):
    open('/tmp/r.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{int(W*K)}" height="{int(H*K)}" viewBox="{X} {Y} {W} {H}"><defs><path id="w" d="{d}"/></defs><rect x="{X}" y="{Y}" width="{W}" height="{H}" fill="#fff"/>{body}</svg>'); subprocess.run(['rsvg-convert','/tmp/r.svg','-o','/tmp/r.png'],check=True); return np.array(Image.open('/tmp/r.png').convert('L'))<128
use=lambda dx,dy,sw,c='#000': f'<use xlink:href="#w" transform="translate({-dx} {dy})" fill="{c}" stroke="{c}" stroke-width="{sw}" stroke-linejoin="round"/>'
def core(m,part,least=0,cap=1e9,short=26,slope=.3):   # the line down the middle of a shape. A skeleton also runs out into every corner, getting thinner on the way: those bits go
    m=gaussian_filter(m.astype(float),4)>.5; D=distance_transform_edt(m); sk=skeletonize(m)&(D>3); r=9; big=np.where(sk,D,-1e9); small=np.where(sk,D,1e9); run=(maximum_filter(big,2*r+1)-minimum_filter(small,2*r+1))/(2*r); sk&=run<slope
    L=label(sk,connectivity=2); n=np.bincount(L.ravel()); sk&=n[L]>=short; pts=[]
    for k in range(1,L.max()+1):
        if n[k]<short: continue
        q=np.argwhere(L==k)
        # put the points in order and iron the kinks out of the line
        use=[]; left={tuple(v) for v in q}; near=lambda v:[(v[0]+a,v[1]+b) for a in(-1,0,1) for b in(-1,0,1) if(a or b) and (v[0]+a,v[1]+b) in left]
        ends=[v for v in left if len(near(v))==1]; v=ends[0] if ends else next(iter(left))
        while v: left.discard(v); use.append(v); z=near(v); v=min(z,key=lambda t:abs(t[0]-v[0])+abs(t[1]-v[1])) if z else None
        a=np.array(use,float); 
        if len(a)<short: continue
        loop=not ends and np.hypot(*(a[0]-a[-1]))<6; a=np.stack([gaussian_filter1d(a[:,c],9,mode='wrap' if loop else 'nearest') for c in(0,1)],1); w=np.clip(np.median([D[t] for t in use])*part,least,cap); a=a[::5] if not loop else np.vstack([a[::5],a[:1]])
        pts.append((a,w,loop))
    return ''.join(f'<path d="M'+'L'.join('%.0f %.0f'%(b/K+X,a/K+Y) for a,b in a)+('Z' if loop else '')+f'" stroke-width="{2*w/K:.0f}"/>' for a,w,loop in pts)
front=raster(use(0,0,0)); mid=raster(use(84,80,0)+use(0,0,30,'#fff')); back=raster(use(168,160,0)+use(84,80,30,'#fff')+use(0,0,30,'#fff'))
thin=core(front,.24,4.6,6.4); m1,m2=core(mid,.3,3.2,4.4,20),core(back,.3,3.2,4.4,20)
blur=lambda i,s: f'<filter id="{i}" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="{s}"/></filter>'; big=f'x="{X}" y="{Y}" width="{W}" height="{H}"'
U=lambda sw: ''.join(f'<use href="#w" transform="translate({-42*i} {40*i})" stroke-width="{sw}"/>' for i in range(5)); ring=lambda i,a,b: f'<mask id="{i}" maskUnits="userSpaceOnUse" {big}><g fill="#fff" stroke="#fff">{U(a)}</g><g fill="#000" stroke="#000">{U(b)}</g></mask>'; rect=lambda c,m: f'<rect {big} fill="{c}" mask="url(#{m})"/>'
deep=lambda i,n: f'<mask id="{i}" maskUnits="userSpaceOnUse" {big}><use href="#w" fill="#fff" stroke="#000" stroke-width="{n}"/></mask>' # only what is deeper inside a letter than n / 2
def make(kind):
    defs=f'<defs><path id="w" d="{d}"/><g id="k" stroke="#fff">{thin}</g><g id="k1" stroke="#fff">{m1}</g><g id="k2" stroke="#fff">{m2}</g>{ring("r1",134,70)}{ring("r2",*((112,88) if kind!="i" else (114,86)))}{blur("g0",7)}{blur("g1",16)}{blur("g2",26)}{blur("g3",80)}{deep("deep1",96)}{deep("deep2",124)}<mask id="in" maskUnits="userSpaceOnUse" {big}><use href="#w" fill="#fff"/></mask></defs>'
    o=f'<g filter="url(#g3)" opacity=".55"><use href="#w" transform="translate(-84 80)" fill="#ff9500" stroke="#ff9500" stroke-width="260"/></g><g filter="url(#g3)" opacity=".95">{rect("#ff9a00","r1")}</g><g filter="url(#g2)">{rect("#ffb700","r1")}</g>{rect("#ffd21a","r1")}{rect("#fff3a6" if kind!="i" else "#ffffff","r2")}<g fill="#1a0440" stroke="#1a0440">{U(66)}</g>'
    for a,b,c,lit in ((168,160,'#3a1cff','#4a2bff'),(84,80,'#8a22ff','#9a35ff'),(0,0,'#ff1fe4','#ff2fea')):
        o+=f'<g transform="translate({-a} {b})"><use href="#w" fill="{c}" stroke="{c}" stroke-width="60" opacity=".55" filter="url(#g2)"/><use href="#w" fill="#2a0560" stroke="#2a0560" stroke-width="30"/><use href="#w" fill="{lit}"/></g>'
        if kind=='i' and a: k='k2' if a>100 else 'k1'; o+=f'<use href="#{k}" filter="url(#g1)"/><use href="#{k}"/>'
    edge='<g mask="url(#in)"><use href="#w" stroke="#a000c8" stroke-width="60" opacity=".5" filter="url(#g1)"/></g>'
    if kind=='g': o+=edge+f'<g filter="url(#g1)" opacity=".9">{rect("#ffc9fb","deep1")}</g><g filter="url(#g0)">{rect("#ffffff","deep2")}</g>'
    else: o+=edge+'<g mask="url(#in)"><use href="#k" filter="url(#g2)"/><use href="#k" filter="url(#g1)"/></g><use href="#k"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{W/2:.0f}" height="{H/2:.0f}" viewBox="{X} {Y} {W} {H}" stroke-linejoin="round" stroke-linecap="round" fill="none" color-interpolation-filters="sRGB">{defs}{o}</svg>'
for k in 'ghi': open(f'app/ui/try/neon-{k}.svg','w').write(make(k))
