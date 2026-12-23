// Mini Bloomberg's module: sixteen example markets and one example day.
// name, engraved code, group, how far it usually moves in a day (%)
export const MARKETS = [
  ["Ether", "ETH", "coins", 2.6],
  ["Bitcoin", "BTC", "coins", 2.4],
  ["Gold", "XAU", "goods", 1.0],
  ["Silver", "XAG", "goods", 1.6],
  ["Oil", "OIL", "goods", 1.7],
  ["Palm oil", "FCPO", "goods", 1.3],
  ["Tech", "TECH", "shares", 1.5],
  ["Chips", "CHIP", "shares", 1.8],
  ["Banks", "BANK", "shares", 1.0],
  ["Health", "HLTH", "shares", 0.8],
  ["Airlines", "AIR", "shares", 1.3],
  ["Property", "PROP", "shares", 0.9],
  ["Euro", "EUR", "money", 0.6],
  ["Pound", "GBP", "money", 0.7],
  ["Yen", "JPY", "money", 0.8],
  ["Ringgit", "MYR", "money", 0.6],
];
export const LIMIT = 4; // percent, either way
export const FIRST_DAY = 63978;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const move = (v) => (Number.isFinite(+v) ? clamp(Math.round(+v * 10) / 10, -LIMIT, LIMIT) + 0 : 0);

// A push on the whole market, one on each group, and some of each market's own. Centred on zero, so no day is favoured.
export function day(seed) {
  let s = (seed * 0x9e3779b9) >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let x = Math.imul(s ^ (s >>> 15), 1 | s);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const bell = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.7;
  const all = bell(),
    own = { goods: bell(), shares: bell(), money: bell(), coins: bell() };
  return MARKETS.map(([, , g, vol]) => move(vol * (all * 0.5 + own[g] * 0.6 + bell() * 0.65)));
}
export const average = (moves) => moves.reduce((a, b) => a + b, 0) / moves.length;
export const up = (moves) => moves.filter((m) => m > 0).length;
