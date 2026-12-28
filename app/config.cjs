// Where the launcher looks for games. The name and the repository are in brand.json.
const brand = require('../brand.json'), REPO = brand.repo;
module.exports = {
  REPO, brand,
  page: `https://github.com/${REPO}/releases/latest`,
  list: `https://raw.githubusercontent.com/${REPO}/main/games.json`,
  art: f => `https://raw.githubusercontent.com/${REPO}/main/art/${f}`,
  /** every game's own server hands out its newest build */
  feed: g => g.from && (g.from.includes('/releases/download/') ? g.from : g.from + '/launcher'),
  /** games that also have their own app: progress made there is copied in the first time */
  carryOver: { 'break-cover': { app: 'Break Cover', prefix: 'pp.' } },
};
