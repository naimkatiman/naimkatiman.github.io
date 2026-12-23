// The one sum on this page: a hundred dollars as posted, less the costs you set, less what your late entry lost.
// Every place that shows the real number reads it from here.
import { lateLoss, step } from "./replay.js";
import { CALLS } from "./audit.js";

export const POSTED = 100;
export const COSTS = { spread: 40, slippage: 40, fees: 40 }; // the most each fader can take, in dollars: one scale for all three
export const START = Object.freeze({
  spread: 0,
  slippage: 0,
  fees: 0,
  late: 0,
  checked: Object.freeze(CALLS.map(() => false)),
});
export const EXAMPLE = Object.freeze({ spread: 12, slippage: 7, fees: 11, late: 6 });

const dollars = (k, v) => (Number.isFinite(+v) ? Math.min(COSTS[k], Math.max(0, Math.round(+v))) : 0);
export const setCost = (s, k, v) => (k in COSTS ? { ...s, [k]: dollars(k, v) } : s);
export const setLate = (s, n) => ({ ...s, late: step(n) });
export const setChecked = (s, i, on = true) =>
  i in s.checked ? { ...s, checked: s.checked.map((c, k) => (k === i ? on : c)) } : s;
export const clearCosts = (s) => Object.keys(COSTS).reduce((a, k) => setCost(a, k, 0), s);

export function statement(s) {
  const costs = s.spread + s.slippage + s.fees,
    late = lateLoss(s.late);
  return {
    posted: POSTED,
    spread: s.spread,
    slippage: s.slippage,
    fees: s.fees,
    costs,
    late,
    real: POSTED - costs - late,
  };
}
export const usd = (n) => (n < 0 ? "\u2212$" : "$") + Math.abs(n);
