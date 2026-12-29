// Spines the owner is choosing from (page address with ?try). His wish: the title is what your eyes go to, just a small "by" logo at the bottom, no sunset at the top. Once he has picked, the winner moves into scene.js and this file goes.
export const spines = ({ cv, stamp, FACE }) => {
  const RING = ['#06b87a', '#ffb300', '#f4511e', '#d6068e', '#5b06e0'], END = 1441, spine = f => (game, logo, mark) => cv(END, 126, (g, w, h) => { g.textBaseline = 'alphabetic'; f(g, w, h, game, mark); });
  /** the name, as tall as the spine allows, its capitals exactly in the middle */
  const title = (g, h, game, x, room, tall, col, wider = 1.22) => { room /= wider; const s = game.type === 'stencil' ? game.name.toUpperCase() : game.name; g.font = FACE[game.type].replace('{}', 100); const cap = g.measureText('T').actualBoundingBoxAscent, px = Math.min(100 * tall / cap, 100 * room / g.measureText(s).width); g.font = FACE[game.type].replace('{}', px); g.textAlign = 'left'; g.fillStyle = col; g.save(); g.translate(x, h / 2 + cap * px / 200); g.scale(wider, 1); g.fillText(s, 0, 0); g.restore(); };
  const base = (g, w, h, c, dim) => { g.fillStyle = c; g.fillRect(0, 0, w, h); if (dim) { g.fillStyle = dim; g.fillRect(0, 0, w, h); } }, by = (g, mark, x, h, t) => { if (!mark) return; g.save(); g.translate(x, h / 2); g.rotate(-Math.PI / 2); stamp(g, mark, 0, t * .03, t, 'center'); g.restore(); }; // upright, across the spine
  return {
    // 7: the game's own color from top to bottom, a very big title, and the logo on black under five thin stripes, like on 6
    7: spine((g, w, h, game, mark) => { base(g, w, h, game.color, '#0002'); title(g, h, game, 52, w - 290, 88, '#fff'); g.fillStyle = '#0b0614'; g.fillRect(w - 176, 0, 176, h); RING.forEach((c, i) => { g.fillStyle = c; g.fillRect(w - 206 + i * 6, 0, 6.5, h); }); by(g, mark, w - 86, h, 92); }),
    // 8: nothing but the game's color, the title and the logo
    8: spine((g, w, h, game, mark) => { base(g, w, h, game.color, '#0002'); g.save(); g.shadowColor = '#0009'; g.shadowBlur = 8; g.shadowOffsetX = 3; g.shadowOffsetY = 3; title(g, h, game, 52, w - 240, 94, '#fff', 1.4); g.restore(); by(g, mark, w - 88, h, 88); }),
    // 9: black, the title in white in the middle, and a cap in the game's color at both ends
    9: spine((g, w, h, game, mark) => { base(g, w, h, '#0b0614'); g.fillStyle = game.color; g.fillRect(0, 0, 40, h); g.fillRect(w - 176, 0, 176, h); title(g, h, game, 80, w - 330, 90, '#fff'); by(g, mark, w - 86, h, 90); }),
  };
};
