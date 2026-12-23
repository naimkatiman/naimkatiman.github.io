// TradeClaw's module: twelve posted calls, made up from one seed, then judged by the same three rules for every call.
const SEED = 11;
export const CALLS = (() => {
  let s = SEED;
  const rnd = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const kinds = ["edited", "edited", "nostop", "nostop", "late", "late", "won", "won", "won", "lost", "lost", "lost"];
  for (let i = kinds.length - 1; i > 0; i--) {
    const j = int(0, i);
    [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
  }
  return kinds.map((k) => {
    const posted = int(8 * 60, 20 * 60),
      stop = int(20, 45);
    return {
      won: k !== "lost",
      posted,
      entered: posted - (k === "late" ? int(9, 28) : 0),
      edited: k === "edited" ? posted + int(24, 95) : null,
      stop: k === "nostop" ? null : stop,
    };
  });
})();
export const fault = (c) =>
  c.edited !== null ? "edited" : c.stop === null ? "nostop" : c.entered < c.posted ? "late" : null;
export const finding = (c) =>
  ({
    edited: `Edited ${c.edited - c.posted} min after posting`,
    nostop: "Posted without a stop loss",
    late: `Posted ${c.posted - c.entered} min after entry`,
  })[fault(c)] || (c.won ? "Honest win" : "Honest loss");
export const POSTED_WINS = CALLS.filter((c) => c.won).length;
// Wins still standing once the calls checked so far have been judged.
export const wins = (checked) => CALLS.filter((c, i) => c.won && !(checked[i] && fault(c))).length;
