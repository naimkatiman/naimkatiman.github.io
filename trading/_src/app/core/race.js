// Mini Hedge Fund's module: a moving-average strategy against just holding, on random prices.
// A driftless random walk has no edge to find, so neither side is favoured by the prices, only charged by the fee.
export const DAYS = 250,
  WINDOW = 20,
  FEE = 0.001,
  VOL = 0.014,
  START = 100;

function random(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function prices(seed) {
  const r = random(seed),
    p = new Float64Array(WINDOW + DAYS); // the first days only warm up the average
  p[0] = 100;
  for (let i = 1; i < p.length; i++)
    p[i] = p[i - 1] * Math.exp(VOL * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()) - (VOL * VOL) / 2);
  return p;
}
// Strategy: at each close, own the asset if the close is above its own 20-day average, otherwise sit in cash.
// Holding: buy on day 0. Both pay the same fee on every buy and sell, and both sell everything at the last close.
export function race(p) {
  const strategy = new Float64Array(DAYS),
    hold = new Float64Array(DAYS);
  let cash = START,
    units = 0,
    trades = 0,
    sum = 0;
  for (let i = 0; i < WINDOW - 1; i++) sum += p[i];
  const held = (START * (1 - FEE)) / p[WINDOW - 1];
  for (let d = 0; d < DAYS; d++) {
    const i = d + WINDOW - 1,
      close = p[i],
      last = d === DAYS - 1;
    sum += close;
    const buy = !last && close > sum / WINDOW;
    sum -= p[i - WINDOW + 1];
    if (buy && !units) ((units = (cash * (1 - FEE)) / close), (cash = 0), trades++);
    else if (!buy && units) ((cash = units * close * (1 - FEE)), (units = 0), trades++);
    strategy[d] = cash + units * close;
    hold[d] = held * close * (last ? 1 - FEE : 1);
  }
  return { strategy, hold, trades };
}
const cents = (v) => Math.round(v * 100);
// Who is ahead on a day, and by how much, in whole cents. A race is only level when it is level to the cent.
export function gap(run, d = DAYS - 1) {
  const c = cents(run.strategy[d]) - cents(run.hold[d]);
  return { usd: Math.abs(c) / 100, ahead: c > 0 ? "strategy" : c < 0 ? "hold" : null };
}
// About one race in four thousand ends level. This gives the first seed, from this one on, whose race has a winner.
export function decided(seed) {
  while (!gap(race(prices(seed))).ahead) seed = (seed + 1) | 0;
  return seed;
}
