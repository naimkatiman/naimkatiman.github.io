// Everything you hear is made here, from noise and sine waves. Nothing exists until the visitor asks for it.
let ctx = null, on = false, out, meter, noise, sea, roll, hiss, far = 0, chirp = 0;
const at = (d = 0) => ctx.currentTime + d;
function hit(freq, len, gain, { type = "sine", to = freq, when = 0 } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain(), t = at(when);
  o.type = type; o.frequency.setValueAtTime(freq, t); if (to !== freq) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.02);
}
function puff(freq, q, len, gain, when = 0) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = at(when);
  s.buffer = noise; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + len + 0.02);
}
function bed(type, freq, q) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0;
  s.connect(f).connect(g).connect(out); s.start();
  return { f, g };
}
function build() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const n = 4000; for (let i = 0; i < n; i++) d[i] = (d[i] * i + d[d.length - n + i] * (n - i)) / n; // no click where the loop closes
  out = ctx.createGain(); out.gain.value = 0;
  meter = ctx.createAnalyser();
  const soft = ctx.createDynamicsCompressor();
  out.connect(soft).connect(meter).connect(ctx.destination);
  sea = bed("lowpass", 420, 0.3); roll = bed("bandpass", 190, 0.9); hiss = bed("bandpass", 2600, 2);
}
export const sound = {
  get on() { return on; },
  toggle(v = !on) {
    if (v && !ctx) build();
    on = v;
    if (!ctx) return on;
    if (on) ctx.resume();
    out.gain.cancelScheduledValues(at()); out.gain.setTargetAtTime(on ? 0.7 : 0, at(), 0.12);
    if (!on) setTimeout(() => on || ctx.suspend(), 700);
    return on;
  },
  sleep(hidden) { if (ctx && on) hidden ? ctx.suspend() : ctx.resume(); },
  // called every frame with what the island is doing
  frame(dt, t, speed, night, close) {
    if (!on) return;
    const v = Math.min(1, Math.abs(speed) / 12);
    sea.g.gain.setTargetAtTime((close ? 0.12 : 0.26) * (1 + 0.45 * Math.sin(t * 0.55) + 0.2 * Math.sin(t * 0.21)), at(), 0.3);
    roll.g.gain.setTargetAtTime(v * 0.34, at(), 0.06); roll.f.frequency.setTargetAtTime(150 + v * 190, at(), 0.08);
    hiss.g.gain.setTargetAtTime(v * v * 0.02, at(), 0.08);
    far += Math.abs(speed) * dt;
    if (far > 1.9) { // two axles over one rail joint
      far %= 1.9;
      const gap = Math.min(0.16, 1.05 / Math.max(3, Math.abs(speed)) * 0.55);
      for (const w of [0, gap]) { puff(820, 1.6, 0.05, 0.2 + v * 0.3, w); hit(105, 0.09, 0.16 + v * 0.2, { to: 62, when: w }); }
    }
    if (night > 0.5 && t > chirp) { chirp = t + 0.7 + Math.random() * 1.9; const f = 4100 + Math.random() * 500; for (let i = 0; i < 3; i++) hit(f, 0.035, 0.016, { when: i * 0.055 }); }
  },
  bell() { if (on) for (const w of [0, 0.34]) for (const [k, g, l] of [[1, 0.2, 1.5], [2.76, 0.09, 0.8], [5.4, 0.04, 0.35]]) hit(784 * k, l, g, { when: w }); },
  coin(i) { if (on) { const f = 1900 + (i % 7) * 130; hit(f, 0.22, 0.09); hit(f * 1.51, 0.14, 0.05); } },
  tick(k = 0.5) { if (on) { puff(1500 + k * 1400, 3, 0.03, 0.75); hit(210 + k * 90, 0.035, 0.22, { to: 120 }); } },
  plop(k = 1) { if (on) { hit(300, 0.16, 0.16 * k, { to: 760 }); puff(900, 1.2, 0.09, 0.12 * k); } },
  thud() { if (on) { hit(120, 0.22, 0.4, { to: 48 }); puff(300, 0.8, 0.12, 0.3); } },
  // for the release check: how loud it is right now, and whether audio exists at all
  level() { if (!ctx) return -1; const a = new Float32Array(meter.fftSize); meter.getFloatTimeDomainData(a); return Math.sqrt(a.reduce((s, x) => s + x * x, 0) / a.length); },
};
