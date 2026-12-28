// Where the launcher looks for games. Change REPO if the GitHub repository ever moves.
const REPO = 'beef-yogurt/Beef-Yogurt-s-LAUNCHER';
module.exports = {
  REPO,
  page: `https://github.com/${REPO}/releases/latest`,
  list: `https://raw.githubusercontent.com/${REPO}/main/games.json`,
  art: f => `https://raw.githubusercontent.com/${REPO}/main/art/${f}`,
  /** every game's own server hands out its newest build */
  feed: g => g.from && (g.from.includes('/releases/download/') ? g.from : g.from + '/launcher'),
  /** games that also have their own app: progress made there is copied in the first time */
  carryOver: { 'break-cover': { app: 'Break Cover', prefix: 'pp.' } },
};
