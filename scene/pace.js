/** Finds how much this device can draw. Fed with the time between pictures, it answers with a new level (0 is the finest) when something has to change.
 *  Too slow: one level down, and measure again. If even the last level is no faster, drawing wasn't the reason (a phone that saves battery shows 30 pictures a second whatever you do), so the first look comes back for good. */
export function pace(at, count, slow = 21) {
  let list = [], sum = 0, skip = 20, from = null, done = false; const next = i => { at = i; list = []; sum = 0; skip = 8; return i; };
  return { get at() { return at; }, get done() { return done; }, feed(ms) {
    if (done || !(ms > 0)) return null; if (skip > 0 && ms < 400) { skip--; return null; } if (ms > 4000) return null; list.push(ms); sum += ms; if (list.length < 45 && !(sum > 2600 && list.length >= 6)) return null;
    const m = list.sort((a, b) => a - b)[list.length >> 1]; list = []; sum = 0; if (m <= slow) { from = null; return null; } from ??= { at, m }; if (at < count - 1) return next(at + 1); done = true; return m > from.m * .87 && from.at !== at ? next(from.at) : null; } };
}
/** the first guess, before anything is measured */
export function guess({ touch, cores = 4, memory = 4, renderer = '' }) { return /swiftshader|llvmpipe|softpipe|basic render|software/i.test(renderer) ? 4 : touch ? (cores >= 8 && memory >= 6 || /apple/i.test(renderer) ? 1 : 2) : /mali-[t4]|adreno \(tm\) [345]|hd graphics [2345]\d{2,3}\b/i.test(renderer) ? 2 : cores <= 2 ? 2 : 0; }
