import sys; from lib import *
q=float(sys.argv[1]); clear(); HZ=(.93,.62,.42); HD=15000; hz=.62
n=1100; ext=(-9500,900,-2600,8200); X,Y=np.meshgrid(np.linspace(ext[0],ext[1],n),np.linspace(ext[2],ext[3],n)); M=mountains(n,21)
river=900+260*np.sin(X/900)+120*np.sin(X/330+1); far=ss(500,4200,abs(Y-river)); H=-640+M*2300*(.05+.95*far)+M*90
D=Y+.62*np.clip(-X-5,0,1e9)+.8*np.clip(X-6,0,1e9); spur=1-ss(-14,230,D+M*60-20); near=1-ss(700,2600,np.hypot(X,Y)); up=-22+np.clip(-Y-60,0,1e9)*.33*ss(60,400,-Y)+M*320*ss(80,700,-Y)
H=H*(1-spur*near)+up*spur*near
lm=landmat(HZ,HD,560,260,hz=hz,scale=22); grid(H,*ext,lm)
wt=mat('water',(.05,.07,.08),.08); hazy(wt,HZ,HD,hz); mesh('w',[(-9500,-2600,-588),(900,-2600,-588),(900,8200,-588),(-9500,8200,-588)],[(0,1,2,3)],wt)
# the ledge itself
nu,nt=(900,760) if q<.5 else (1000,820); u=np.linspace(-190,14,nu); u=14-(14-u)**1.0; u=14-204*np.linspace(0,1,nu)[::-1]**1.9; Tt=np.concatenate([-150*np.linspace(1,0,nt//3,endpoint=False)**2.2,170*np.linspace(0,1,nt-nt//3)**1.7]); U,T=np.meshgrid(u,Tt)
def nz(a,b,s,seed,o=6,g=.5,rg=False):
    F=fbm(700,seed,o,5,g,rg); return map_coordinates(F,[(a*s)%699,(b*s)%699],order=1,mode='wrap')
edge=1.30+nz(U,U*0+31,5.,3)*.45*np.clip(abs(U)/3-.2,.10,3.2)-.62*np.clip(-U-5,0,1e9)*(1+.25*np.sin(U/7))-.03*np.clip(U-1.5,0,1e9)**2
R=.35; Yy=np.where(T<0,edge+T,edge+R*(1-np.exp(-np.clip(T,0,1e9)/R))*.6+np.clip(T,0,1e9)*.05); Z=np.where(T<0,0,-np.clip(T-R*.5,0,1e9)); d=np.clip(T/3,0,1)
blk=nz(U,T,3.2,11,6,.55,True); big=nz(U,T,.9,17,4,.5,True); crk=nz(U,T*.35,7,31,5,.55,True); lay=T/1.7+nz(U,T,1.1,41,4)*1.6; fr=lay-np.floor(lay); lay2=T/.55+U*.12+nz(U,T,2.6,43,4)*1.3; f2=lay2-np.floor(lay2)
Yy=Yy+d*(blk*.7+crk*.8+(fr**3)*.95*(.6+.6*nz(U,T,1.7,47))+(f2**3)*.17+big*2.6*np.clip(T/14,0,1)); Z=Z+np.where(T<0,nz(U,T,9,5)*.05*np.clip(abs(U)-1.6,.18,3)+np.clip(-U-13,0,60)*.10*(1+nz(U,T,2,8))+np.clip(-T-9,0,1e9)*.02,0)-1.46
Xx=U+d*nz(U,T,4,23)*.8; v=np.stack([Xx,Yy,Z],-1).reshape(-1,3).astype(np.float32); i=np.arange(U.size).reshape(U.shape); f=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4); rawmesh(v,f,landmat(HZ,HD,560,260,(.10,.095,.035),(.30,.215,.135),(.15,.125,.105),.55,hz,.86),'ledge')
p=plane(flaps=30,elev=-22); p.rotation_euler=(math.radians(8.5),0,0); p.location=(0,.0,-.14); p.location.y=.06
rk=[glb(k) for k in('namaqualand_boulder_02','namaqualand_boulder_05','boulder_01')]; r=np.random.default_rng(8)
for k in range(150):
    x=-r.uniform(3.2,45) if k>25 else r.uniform(2.2,6.5); e=1.6-.62*max(0,-x-5); y=e-r.uniform(.4,26); 
    if abs(x)<7 and y<-1 and k%4: continue
    s=r.uniform(.05,.22) if abs(x)<9 else r.uniform(.2,1.3); put(rk[k%3],(x,y,-1.5+max(0,-x-13)*.10),s,r.uniform(0,6),(r.uniform(-.3,.3),r.uniform(-.3,.3)))
for k in range(22): t=r.uniform(.1,2.6); put(rk[k%3],(r.uniform(.5,1.6),1.45+t*.5+r.uniform(0,.5),-1.5-t*t*.75),r.uniform(.03,.11),r.uniform(0,6),(r.uniform(0,6),r.uniform(0,6)))
pn=pine(HZ,HD,hz)
for k in range(230): x=-r.uniform(24,170); y=-.62*(-x-5)-r.uniform(3,110); s=r.uniform(.7,1.7); put(pn,(x,y,-1.7+max(0,-x-13)*.10+max(0,-y-9)*.02),(s*.8,s*.8,s*1.2),r.uniform(0,6))
forest(pn,H,ext,2500 if q<.5 else 2600,4,lambda x,y,h:h>-575 and h<120 and x>-4200 and y<4200 and math.hypot(x,y)>120,1.6,3.4)
sky(5,62,.30,3); sunlamp((-.84,-.36,-.33),5,(1,.70,.44),1.2)
cam((14.4,8.6,3.6),(-.8,.45,-1.9),49); render('A' if q>.5 else 'a',q,48 if q>.5 else 20,exp=.1)
