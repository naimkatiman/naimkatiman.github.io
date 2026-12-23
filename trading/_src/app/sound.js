// Switch clicks, made here from noise and sine waves. Nothing exists until the visitor asks for it.
let ctx = null,
  on = false,
  out,
  noise;
function hit(freq, len, gain, to = freq) {
  const o = ctx.createOscillator(),
    g = ctx.createGain(),
    t = ctx.currentTime;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + len + 0.02);
}
function puff(freq, q, len, gain) {
  const s = ctx.createBufferSource(),
    f = ctx.createBiquadFilter(),
    g = ctx.createGain(),
    t = ctx.currentTime;
  s.buffer = noise;
  f.type = "bandpass";
  f.frequency.value = freq;
  f.Q.value = q;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(f).connect(g).connect(out);
  s.start(t, Math.random() * 0.5);
  s.stop(t + len + 0.02);
}
export const sound = {
  get on() {
    return on;
  },
  toggle(v = !on) {
    if (v && !ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      out = ctx.createGain();
      out.gain.value = 0.55;
      out.connect(ctx.destination);
    }
    on = v;
    if (ctx) on ? ctx.resume() : ctx.suspend();
    return on;
  },
  tick(k = 0.5) {
    if (on) {
      puff(1900 + k * 1500, 4, 0.022, 0.6);
      hit(240 + k * 90, 0.03, 0.16, 130);
    }
  },
  thud() {
    if (on) {
      hit(130, 0.16, 0.3, 52);
      puff(420, 0.9, 0.08, 0.22);
    }
  },
};
