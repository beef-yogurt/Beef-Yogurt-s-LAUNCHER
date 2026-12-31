# Zero Margin's disc (a fuel gauge with almost nothing left) and the picture burned into its shiny side: python3 disc.py
import os,math
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from fontTools.ttLib import TTFont
from scipy.ndimage import gaussian_filter
A=os.path.dirname(os.path.abspath(__file__))+'/../../../art/'; F=os.environ.get('B612','/home/claude/zero-margin-source/node_modules/@fontsource/b612/files/b612-latin-700-normal.woff2')
f=TTFont(F); f.flavor=None; f.save('/tmp/b612.ttf'); S=3072; c=S/2; yy,xx=np.mgrid[:S,:S].astype(np.float32); rr=np.hypot(xx-c,yy-c)/c; an=np.arctan2(yy-c,xx-c); rng=np.random.default_rng(3)
n=gaussian_filter(rng.normal(size=(S,S)),2)*4+gaussian_filter(rng.normal(size=(S//8,S//8)),6).repeat(8,0).repeat(8,1)*22
face=np.stack([np.full((S,S),v,np.float32) for v in(23,25,27)],-1)+n[...,None]*1.1+(1-rr[...,None])*9
im=Image.fromarray(face.clip(0,255).astype(np.uint8)); d=ImageDraw.Draw(im); P=lambda a,r:(c+math.cos(math.radians(a))*r*c,c+math.sin(math.radians(a))*r*c)
A0,A1=-205,25; T=lambda t:A0+(A1-A0)*t; cream=(240,232,212); red=(214,58,40)
def arc(a,b,r0,r1,col): d.polygon([P(a+(b-a)*i/80,r1) for i in range(81)]+[P(b+(a-b)*i/80,r0) for i in range(81)],fill=col)
arc(T(0),T(.125),.70,.76,red); arc(T(.125),T(.25),.70,.76,(226,170,52))
for i in range(33):
    t=i/32; big=i%8==0; mid=i%4==0; w=.0125 if big else .008 if mid else .0045; r0=.60 if big else .655 if mid else .69; a=T(t); u=(math.cos(math.radians(a+90))*w*c,math.sin(math.radians(a+90))*w*c); p,q=P(a,r0),P(a,.765); d.polygon([(p[0]-u[0],p[1]-u[1]),(p[0]+u[0],p[1]+u[1]),(q[0]+u[0],q[1]+u[1]),(q[0]-u[0],q[1]-u[1])],fill=cream)
big=ImageFont.truetype('/tmp/b612.ttf',int(S*.088)); sm=ImageFont.truetype('/tmp/b612.ttf',int(S*.036))
for t,s,r in((-.035,'E',.485),(.25,'¼',.50),(.5,'½',.50),(.75,'¾',.50),(1.035,'F',.485)): d.text(P(T(t),r),s,font=big,fill=red if s=='E' else cream,anchor='mm')
d.text((c,c-S*.135),'FUEL',font=sm,fill=cream,anchor='mm')
# the needle, a hair above empty, and its shadow
def needle(dx,dy,col,im):
    q=ImageDraw.Draw(im); a=T(.035); u=(math.cos(math.radians(a+90)),math.sin(math.radians(a+90))); w0,w1=.030*c,.010*c; p,e,t=P(a,.0),P(a,.66),P(a,.745); q.polygon([(p[0]-u[0]*w0+dx,p[1]-u[1]*w0+dy),(e[0]-u[0]*w1*1.6+dx,e[1]-u[1]*w1*1.6+dy),(t[0]+dx,t[1]+dy),(e[0]+u[0]*w1*1.6+dx,e[1]+u[1]*w1*1.6+dy),(p[0]+u[0]*w0+dx,p[1]+u[1]*w0+dy)],fill=col)
sh=Image.new('L',(S,S)); needle(26,44,190,sh); sh=np.array(sh.filter(ImageFilter.GaussianBlur(20)))/255.; b=np.array(im).astype(np.float32)*(1-.75*sh[...,None]); im=Image.fromarray(b.clip(0,255).astype(np.uint8)); needle(0,0,(247,240,224),im); b=np.array(im).astype(np.float32)
# worn paint, then the metal ring round it, lit from the top left
worn=gaussian_filter(rng.normal(size=(S//2,S//2)),2.2).repeat(2,0).repeat(2,1); worn=worn/worn.std(); m=(worn>2.55)&(b.mean(-1)>110); b=np.where(m[...,None],b*.45,b)
R=np.clip((rr-.80)/.20,0,1); lit=np.cos(an+math.radians(125)); prof=np.where(R<.12,-lit*.9,np.where(R<.5,lit*.55,lit*.95)); met=78+prof*70+R*10+n*1.6; met=np.where((R>.5)&(R<.525),30,met); ring=np.stack([met*.98,met,met*1.03],-1); k=np.clip((rr-.80)*c/3,0,1)[...,None]; dark=np.clip((.80-rr)/.07,0,1)[...,None]; b=b*(.35+.65*dark)
b=b*(1-k)+ring*k
for a in(-135,-45,45,135):
    x,y=P(a,.915); q=np.hypot(xx-x,yy-y)/(c*.044); g=np.clip((1-q)*40,0,1)[...,None]; v=120-(xx-x+yy-y)/(c*.044)*34; v=np.where(abs((xx-x)*math.cos(a)+(yy-y)*math.sin(a))<c*.0065,26,v); v=np.where(q>.86,40,v); b=b*(1-g)+np.repeat(v[...,None],3,-1)*g
gl=np.clip((-(xx-c)*.5-(yy-c)*.86)/c-.18,0,1)*np.clip((.78-rr)*30,0,1)*np.clip((np.hypot(xx-c*1.25,yy-c*1.75)/c-1.18)*60,0,1); b+=gl[...,None]*np.array([40,46,52])
Image.fromarray(b.clip(0,255).astype(np.uint8)).resize((1024,1024),Image.LANCZOS).save(A+'zm-disc.jpg',quality=90)
# the etching: light and lines of the cover, fading out at the edges
g=np.array(Image.open(A+'zm-cover-3.jpg').convert('RGB').crop((0,190,1100,1290)).resize((1024,1024),Image.LANCZOS)).astype(float); r,gn,bl=g[...,0],g[...,1],g[...,2]; l=(r*.5+gn*.35+bl*.15)
hp=l-gaussian_filter(l,34); e=np.hypot(*np.gradient(gaussian_filter(l,1.1))); o=92+hp*1.75+e*5; Y,X=np.mgrid[:1024,:1024]; edge=np.minimum.reduce([X,Y,1023-X,1023-Y])/120.; o*=np.clip(edge,0,1)**.8
Image.fromarray(o.clip(0,255).astype(np.uint8)).save(A+'zm-tattoo.jpg',quality=88)
