// Holy Grail's module: one posted call, one price path, and the moment you really got in.
// 24 five-minute closes in dollars against the posted entry. It climbs slowly to the target and then falls through the stop,
// so waiting costs a little, a little more, and then everything.
export const CLOSE = [-9, 4, 0, 10, 19, 17, 26, 34, 32, 40, 48, 46, 54, 59, 58, 56, 64, 62, 60, 77, 73, 8, 16, -58];
export const HIGH = [11, 26, 26, 26, 40, 45, 43, 46, 60, 55, 59, 76, 68, 80, 74, 76, 97, 84, 90, 126, 99, 39, 42, -49];
export const LOW = CLOSE.map((c, i) => Math.min(c, CLOSE[i - 1] ?? c));
export const N = CLOSE.length,
  POSTED = 2,
  TARGET = 100,
  STOP = -50,
  MINUTES = 5,
  STEPS = 18;

export const step = (n) => (Number.isFinite(+n) ? Math.min(STEPS, Math.max(0, Math.round(+n))) : 0);

// Buy at the close of the candle n steps after the post, with the target and stop the call was posted with.
export function trade(n) {
  const i = POSTED + step(n);
  for (let j = i + 1; j < N; j++) {
    if (LOW[j] <= STOP) return { entry: i, exit: j, usd: STOP - CLOSE[i], won: false };
    if (HIGH[j] >= TARGET) return { entry: i, exit: j, usd: TARGET - CLOSE[i], won: true };
  }
  throw new Error("the example path always reaches its target or its stop");
}
// What being late took from the hundred dollars the call made on time.
export const lateLoss = (n) => TARGET - trade(n).usd;
