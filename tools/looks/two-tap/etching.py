# The pictures burned into the shiny sides of Two Tap's two discs, from the discs' own pictures: python3 etching.py
import os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
A = os.path.dirname(os.path.abspath(__file__)) + '/../../../art/'
for name in ('royale', 'survive'):
    g = np.array(Image.open(f'{A}tt-disc-{name}.jpg').convert('RGB').resize((1024, 1024), Image.LANCZOS)).astype(float)
    l = gaussian_filter(g @ [.5, .35, .15], .8); hp = l - gaussian_filter(l, 36); e = np.hypot(*np.gradient(gaussian_filter(l, 1.2)))
    o = (70 if name == 'royale' else 62) + hp * 2.3 + e * 9 + (l - l.mean()) * .25
    Y, X = np.mgrid[:1024, :1024]; o *= np.clip(np.minimum.reduce([X, Y, 1023 - X, 1023 - Y]) / 120., 0, 1) ** .8
    Image.fromarray(o.clip(0, 255).astype(np.uint8)).save(f'{A}tt-tattoo-{name}.jpg', quality=88)
