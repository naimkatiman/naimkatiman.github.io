// Every value there is, no model:  node verify/every.mjs [sum|calls|race|days]
import { COSTS, EXAMPLE, setCost, setLate, statement, START, usd } from "../trading/_src/app/core/statement.js";
import { trade, STEPS, MINUTES } from "../trading/_src/app/core/replay.js";
import { CALLS, POSTED_WINS, wins, fault, finding } from "../trading/_src/app/core/audit.js";
import { prices, race, gap, decided, DAYS, WINDOW } from "../trading/_src/app/core/race.js";
import { day, move, average, up, MARKETS } from "../trading/_src/app/core/market.js";

let bad = 0;
const ok = (name, pass, note = "") => {
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${note ? "  " + note : ""}`);
  if (!pass) bad++;
};
// Read off the drawn price path by hand: the close at entry, or that plus 150 once the stop is hit.
const LATE = [0, 10, 19, 17, 26, 34, 32, 40, 48, 46, 54, 59, 58, 56, 64, 62, 60, 227, 223];
const FAULTY = [2, 3, 4, 5, 6, 10],
  LOST = [7, 8, 9];

const PART = {
  sum() {
    let n = 0,
      off = 0;
    for (let a = 0; a <= 40; a++) {
      const A = setCost(START, "spread", a);
      for (let b = 0; b <= 40; b++) {
        const B = setCost(A, "slippage", b);
        for (let c = 0; c <= 40; c++) {
          const C = setCost(B, "fees", c);
          for (let l = 0; l < 19; l++) {
            const t = statement(setLate(C, l));
            n++;
            if (
              t.real !== 100 - a - b - c - LATE[l] ||
              t.spread !== a ||
              t.slippage !== b ||
              t.fees !== c ||
              t.late !== LATE[l] ||
              t.costs !== a + b + c ||
              t.posted !== 100
            )
              off++;
          }
        }
      }
    }
    ok(
      "the real number is $100 less every line, for every setting there is",
      off === 0 && n === 41 * 41 * 41 * 19,
      `${n} settings`,
    );
    ok(
      "it starts with nothing taken and no call checked, and the example leaves $38",
      statement(START).real === 100 &&
        START.checked.length === 12 &&
        !START.checked.some(Boolean) &&
        [START.spread, START.slippage, START.fees, START.late].join() === "0,0,0,0" &&
        [EXAMPLE.spread, EXAMPLE.slippage, EXAMPLE.fees, EXAMPLE.late].join() === "12,7,11,6" &&
        statement({ ...START, ...EXAMPLE }).real === 38,
    );
    ok(
      "money is written with its sign in front, and zero has none",
      [usd(38), usd(0), usd(1), usd(-1), usd(-227)].join() === "$38,$0,$1,\u2212$1,\u2212$227",
    );
    ok(
      "the faders end where the case says, and one step is five minutes",
      COSTS.spread === 40 && COSTS.slippage === 40 && COSTS.fees === 40 && STEPS === 18 && MINUTES === 5,
    );
    ok(
      "on time wins $100, and only the last two entries are stopped out",
      trade(0).usd === 100 && LATE.every((_, i) => trade(i).won === i < 17),
    );
  },
  calls() {
    let off = 0;
    for (let m = 0; m < 4096; m++) {
      const set = CALLS.map((_, i) => Math.floor(m / 2 ** i) % 2 === 1);
      if (wins(set) !== 9 - FAULTY.filter((i) => set[i]).length) off++;
    }
    ok("honest wins are the nine less the faulty ones checked, for all 4096 sets", off === 0 && POSTED_WINS === 9);
    const said = (c, i) => {
      const f = finding(c),
        k = fault(c);
      if (LOST.includes(i)) return !c.won && k === null && f === "Honest loss";
      if (!FAULTY.includes(i)) return c.won && k === null && f === "Honest win";
      if (c.edited !== null)
        return k === "edited" && f === `Edited ${c.edited - c.posted} min after posting` && c.edited > c.posted;
      if (c.stop === null) return k === "nostop" && f === "Posted without a stop loss";
      return k === "late" && f === `Posted ${c.posted - c.entered} min after entry` && c.entered < c.posted;
    };
    ok("each finding says what is wrong with that call", CALLS.every(said));
  },
  race() {
    let level = 0,
      off = 0,
      book = 0,
      least = 9;
    const cents = (v) => Math.round(v * 100);
    for (let s = 1; s <= 2000; s++) {
      const p = prices(s),
        r = race(p),
        g = gap(r),
        d = cents(r.strategy[DAYS - 1]) - cents(r.hold[DAYS - 1]);
      if (!d) level++;
      else least = Math.min(least, g.usd);
      if (g.usd !== Math.abs(d) / 100 || g.ahead !== (d > 0 ? "strategy" : d < 0 ? "hold" : null)) off++;
      // the same race, kept as a plain ledger
      const c = Array.from(p.slice(WINDOW - 1)),
        mean = (i) => p.slice(i, i + WINDOW).reduce((a, b) => a + b, 0) / WINDOW;
      let cash = 100,
        units = 0;
      for (let i = 0; i < DAYS; i++) {
        const want = i < DAYS - 1 && c[i] > mean(i);
        if (want && !units) {
          units = (cash * 0.999) / c[i];
          cash = 0;
        }
        if (!want && units) {
          cash = units * c[i] * 0.999;
          units = 0;
        }
        if (Math.abs(cash + units * c[i] - r.strategy[i]) > 1e-6) {
          book++;
          break;
        }
      }
      const bought = 99.9 / c[0];
      if (
        Math.abs(r.hold[DAYS - 1] - bought * c[DAYS - 1] * 0.999) > 1e-6 ||
        Math.abs(r.hold[7] - bought * c[7]) > 1e-6
      )
        book++;
    }
    const lead = (a, b) => gap({ strategy: [a], hold: [b] }, 0);
    ok(
      "one cent decides, on either side, and nothing else does",
      lead(100.01, 100).ahead === "strategy" &&
        lead(100, 100.01).ahead === "hold" &&
        lead(100.01, 100).usd === 0.01 &&
        lead(100, 100.004).ahead === null,
    );
    ok(
      "a level race is passed over: seeds 5006, 5064 and 10836 end level, and the next seed is taken",
      [5006, 5064, 10836].every(
        (s) => !gap(race(prices(s))).ahead && decided(s) !== s && gap(race(prices(decided(s)))).ahead,
      ) && decided(1) === 1,
    );
    ok(
      "2000 races: the one named ahead has more cents, by the gap shown",
      off === 0,
      `${level} level to the cent, smallest other gap $${least.toFixed(2)}`,
    );
    ok("2000 races: both sides match a plain ledger with 0.1% taken at every buy and sell", book === 0);
  },
  days() {
    let off = 0,
      sum = 0;
    for (let s = 1; s <= 5000; s++) {
      const m = day(s),
        mean = m.reduce((a, b) => a + b) / 16;
      if (m.length !== 16 || m.some((v) => v < -4 || v > 4 || Math.round(v * 10) / 10 !== v || Object.is(v, -0))) off++;
      if (up(m) !== m.filter((v) => v > 0).length || Math.abs(average(m) - mean) > 1e-9) off++;
      sum += mean;
    }
    ok("5000 days: every move is a tenth of a percent between -4 and 4", off === 0);
    ok(
      "no day is favoured: the mean over 5000 days is within 0.05%",
      Math.abs(sum / 5000) < 0.05,
      (sum / 5000).toFixed(3) + "%",
    );
    ok(
      "a pushed post stops at the ends",
      move(9) === 4 && move(-9) === -4 && move("x") === 0 && move(1.26) === 1.3 && MARKETS.length === 16,
    );
  },
};
for (const p of process.argv[2] ? [process.argv[2]] : Object.keys(PART)) PART[p]();
process.exit(bad ? 1 : 0);
