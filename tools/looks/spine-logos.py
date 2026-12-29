# The games' own logos on one line, for the narrow spines: the letters of the real logo files, only moved. Run from the repository's folder. Writes art/<name>-line.png
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import label,find_objects
op=lambda f: np.array(Image.open('art/'+f).convert('RGBA'))
def trim(a): m=a[...,3]>8; ys=np.where(m.any(1))[0]; xs=np.where(m.any(0))[0]; return a[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1]
def row(parts,gap,align=None):  # parts: (picture, how far down it starts)
    H=max(p.shape[0]+y for p,y in parts); W=sum(p.shape[1] for p,_ in parts)+gap*(len(parts)-1); c=Image.new('RGBA',(W,H)); x=0
    for p,y in parts: c.alpha_composite(Image.fromarray(p),(x,y)); x+=p.shape[1]+gap
    return c
def save(im,n): im=Image.fromarray(trim(np.array(im))); im=im.resize((round(im.width*220/im.height),220),1); im.save(f'art/{n}-line.png',optimize=True); print(n,im.size)
def comps(a): L,n=label(a[...,3]>40,np.ones((3,3))); return L,[(i+1,o) for i,o in enumerate(find_objects(L))]
def pick(a,L,ids): b=a.copy(); b[...,3]=np.where(np.isin(L,ids),a[...,3],0); return b
def halves(f,n,gap):  # two lines with an empty row between them
    a=op(f); r=(a[...,3]>8).any(1); H=len(r); e=[y for y in range(H//3,2*H//3) if not r[y]]; assert e,f; c=e[len(e)//2]; t,b=trim(a[:c]),trim(a[c:]); h=max(t.shape[0],b.shape[0]); save(row([(t,h-t.shape[0]),(b,h-b.shape[0])],gap),n)
halves('tt-logo-4.png','two-tap',90); halves('bch-logo.png','battle-chess',80)
# Cover Break: the crack cuts through both words, so they are taken apart piece by piece (the two splinters that fly off at the top stay behind)
a=op('cb-logo.png'); L,_=comps(a); save(row([(trim(pick(a,L,[3,4,5,6,7,8,9])),0),(trim(pick(a,L,range(10,17))),0)],70),'cover-break')
# Trigger Line: the goat a little smaller, so the words get bigger
a=op('tl-logo-2.png'); goat=trim(a[:,:275]); g=Image.fromarray(goat); k=195/goat.shape[0]; goat=np.array(g.resize((round(goat.shape[1]*k),195),1)); t=trim(a[:154,280:]); l=trim(a[154:,280:742]); save(row([(goat,0),(t,195-t.shape[0]-28),(l,195-l.shape[0]-28)],44),'trigger-line-2')
# Fair Line: the ball next to the name instead of under it, and the line pulled up close
a=op('fl-logo.png'); L,_=comps(a); words=trim(pick(a,L,[1,2,4,5,6,7,8,9,10,11])); rest=pick(a,L,[3]); flag=trim(rest[:262,1000:]); ball=trim(rest[272:,:113]); S=4; h=words.shape[0]; W=ball.shape[1]+26+words.shape[1]+20+flag.shape[1]; H=h+44
c=Image.new('RGBA',(W*S,H*S)); d=ImageDraw.Draw(c); hole=W-flag.shape[1]+round(flag.shape[1]*.62); y=h+26; x0=ball.shape[1]//2; col=tuple(int(v) for v in np.median(rest[330:345,300:800].reshape(-1,4),0)); d.line([(x0*S,y*S),((hole-34)*S,y*S)],fill=col,width=17*S); d.arc([(hole-68)*S,(y-60-8.5)*S,(hole+8)*S,(y+8.5)*S],0,90,fill=col,width=17*S); c=c.resize((W,H),1)
c.alpha_composite(Image.fromarray(words),(ball.shape[1]+26,0)); c.alpha_composite(Image.fromarray(flag),(W-flag.shape[1],h-flag.shape[0])); c.alpha_composite(Image.fromarray(ball),(0,h-ball.shape[0]+18)); save(c,'fair-line')
