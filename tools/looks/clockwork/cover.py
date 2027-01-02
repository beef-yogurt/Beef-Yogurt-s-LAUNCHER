# D: black dark, two blinding tubes, the orange helmet and the rifle coming at you
from fighter import *
W, H, SP = (int(x) for x in sys.argv[1:4]); s = reset(W, H, SP, look='AgX - Punchy', exposure=.25); bg((.004, .008, .02), .15); M = maps()
e = fighter('n_foe1', (.84, .15, .008), M, 'assault', bright=.55, yaw=-24, hs=1.02, hpos=(-.012, -.01, -.03), hrot=(5, 5, 2), cut=.07, gs=1.1, gpos=(.0, .02, -.045))
tube((-3.4, 1.9, -.2), (2.8, 2.2, 3.6), .15, 40); tube((-1.6, 2.5, -.75), (3.4, 2.3, 2.1), .14, 40)
soft((-1.9, -.2, 2.1), (0, -.1, 1.6), 70, (.80, .90, 1), .10, 2.0); soft((1.6, .45, 2.2), (0, 0, 1.6), 95, (.42, .64, 1), .14, 1.9); soft((-.25, -1.8, 2.9), (0, -.1, 1.5), 36, (1, .97, .92), .10, 1.6); soft((1.1, -1.9, .8), (0, -.1, 1.3), 12, (1, .42, .10), .6, .6)
cam((-.62, -1.95, 1.50), (-.13, -.16, 1.50), 66, roll=.09, fstop=4, focus=(0, -.25, 1.65)); shoot(sys.argv[4])
