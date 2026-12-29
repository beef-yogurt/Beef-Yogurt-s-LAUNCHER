# The counter the player and the cases stand on: wood with only a slight grain, the owner's choice. 2048 x 1024, repeats without a seam. Run from the repository's folder: writes app/ui/wood.webp
import numpy as np
from PIL import Image
W,H=2048,1024; r=np.random.default_rng(7)
fy,fx=np.meshgrid(np.fft.fftfreq(H)*H,np.fft.fftfreq(W)*W/2,indexing='ij')
def noise(p,sx=1,sy=1,lo=0):  # made from waves that all fit the picture, so it repeats
    f=np.hypot(fx*sx,fy*sy); f[0,0]=1; a=1/f**p; a[f<lo]=0; a[0,0]=0; n=np.fft.ifft2(np.fft.fft2(r.normal(size=(H,W)))*a).real; return n/n.std()
yy=np.mgrid[:H,:W][0].astype(float); soft,mid,fine=noise(2.3,7,1.3),noise(1.6,14,1),noise(1.0,22,.7,14)
v=.5+.055*soft+.05*mid+.035*fine; seam=np.zeros((H,W))
for i,t in enumerate((.02,-.03,.012,-.012)): v[H*i//4:H*(i+1)//4]+=t; d=np.abs((yy-H*i/4+H/2)%H-H/2); seam+=np.clip(1-d/1.6,0,1)
hx=lambda c: np.array([int(c[i:i+2],16)/255 for i in(1,3,5)])**2.2
st=[hx(c) for c in('#4d2c17','#7a4a28','#a87245')]; c=np.stack([np.interp(v,(0,.5,1),[q[k] for q in st]) for k in range(3)],-1)*(1-.32*seam)[...,None]
Image.fromarray((np.clip(c,0,1)**(1/2.2)*255+.5).astype(np.uint8)).save('app/ui/wood.webp',quality=84)
