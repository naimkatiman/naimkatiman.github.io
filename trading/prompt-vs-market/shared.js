// Sums and words used by the build, the page and the 3D hall, so a scale can never show something the table doesn't.
export const START = 10_000
export const path = (g, t, cost) => {
  let v = START
  return g.map((x, i) => (v *= x * (1 - cost * t[i])))
}
// How far a scale tips, in degrees. 42% more money tips it about three quarters of the way.
export const tilt = (mine, other) => 15 * Math.tanh(Math.log(mine / other) / 0.35)
export const money = x => '$' + Math.round(x).toLocaleString('en-US')
export const pct = (x, d = 1) => (x < 0 ? '-' : '') + Math.abs(x * 100).toFixed(d) + '%'
export const points = (x, d = 1) => {
  const v = Math.abs(x * 100).toFixed(d)
  return `${v} percentage ${Number(v) === 1 ? 'point' : 'points'}`
}
export const monthName = m =>
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m.slice(5, 7) - 1] +
  ' ' +
  m.slice(0, 4)
export const yearly = p => (p.at(-1) / START) ** (12 / p.length) - 1

const middle = a => {
  const b = [...a].sort((x, y) => x - y),
    n = b.length
  return (b[(n - 1) >> 1] + b[n >> 1]) / 2
}

// Everything the page shows about one prompt, from the saved results.
export function station(info, r, cost = r.cost) {
  const id = info.id
  if (info.kind === 'picks') {
    const p = r.prompts[id],
      mine = path(p.g, p.t, cost),
      market = path(r.market.g, r.market.t, cost)
    return {
      id,
      labels: r.months,
      mine,
      market,
      free: path(p.g, p.t, 0),
      coin: 1000,
      other: 'the S&P 500',
      otherShort: 'S&P 500',
      checks: p,
      data: p,
    }
  }
  if (info.kind === 'portfolio') {
    const m = r.portfolio.short
    return {
      id,
      labels: r.months,
      mine: path(m.main.g, m.main.t, cost),
      market: path(m.plain.g, m.plain.t, cost),
      free: path(m.main.g, m.main.t, 0),
      coin: 1000,
      other: 'a plain 60/40 mix',
      otherShort: '60/40 mix',
      data: r.portfolio,
    }
  }
  // One value for each year, and a last one for the typical (middle) year. That last one is where the scale rests.
  const years = r.risk[0].years,
    kept = k => {
      const v = years.map(y => START * (1 + y[k]))
      return [...v, middle(v)]
    }
  return {
    id,
    labels: [...years.map(y => y.from.slice(0, 4)), 'Typical year'],
    mine: kept('after'),
    market: kept('before'),
    other: 'the portfolio left alone',
    otherShort: 'left alone',
    data: years,
    coin: 100,
    worst: true,
  }
}

export function verdict(info, r) {
  if (info.kind === 'picks') {
    return {
      beat: { key: 'beat', word: 'Beat the market' },
      unproven: { key: 'even', word: 'Ahead, but it could be luck' },
      level: { key: 'level', word: 'No real difference' },
      behind: { key: 'behind', word: 'Behind, but it could be luck' },
      lost: { key: 'lost', word: 'Clearly behind the market' },
    }[r.prompts[info.id].verdict]
  }
  if (info.kind === 'portfolio') {
    const { short, long } = r.portfolio,
      a = short.main.sharpe > short.plain.sharpe,
      b = long.main.sharpe > long.plain.sharpe
    return a && b
      ? { key: 'beat', word: 'Better than a plain mix' }
      : a || b
        ? { key: 'level', word: 'No real difference' }
        : { key: 'level', word: 'No better than a plain mix' }
  }
  // Holding equal parts needs no analysis. Advice that does no better than that hasn't earned its keep.
  const y = r.risk[0].years,
    equal = r.risk.at(-1).years,
    good = y.filter(x => x.after > x.before).length
  const extra = middle(y.map(x => x.after)) - middle(equal.map(x => x.after))
  return good >= (y.length * 2) / 3
    ? extra > 0.005
      ? { key: 'beat', word: 'Did its job' }
      : { key: 'even', word: 'Helped, but so do equal parts' }
    : good >= y.length / 2
      ? { key: 'even', word: 'Helped in some years' }
      : { key: 'lost', word: 'Did not help' }
}

// A small flat scale. The page uses it in the table, and everywhere when 3D is off.
export function flatScale(angle, label = '') {
  const a = (Math.max(-15, Math.min(15, angle)) * Math.PI) / 180,
    x = 34 * Math.cos(a),
    y = 34 * Math.sin(a),
    f = n => n.toFixed(1)
  const pan = (px, py, c) =>
    `<path d="M${f(px)} ${f(py)}l-9 20h18z" class="cord"/><path d="M${f(px - 11)} ${f(py + 20)}h22a11 7 0 0 1-22 0z" class="${c}"/>`
  return `<svg class="flat" viewBox="0 0 100 74" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><path d="M50 14v50M34 66h32" class="post"/><path d="M${f(50 - x)} ${f(22 + y)}L${f(50 + x)} ${f(22 - y)}" class="beam"/>${pan(50 - x, 22 + y, 'mine')}${pan(50 + x, 22 - y, 'other')}<circle cx="50" cy="22" r="3.4" class="pin"/></svg>`
}

// The race of two lines, drawn once for the page itself and again by the script at the size of the screen.
// Returns the drawing and where each month and each amount sits on it.
export function race(s, W, H) {
  const L = 44,
    R = 62,
    T = 12,
    B = 46,
    a = s.mine,
    b = s.market,
    n = a.length,
    all = [...a, ...b, START]
  const lo = Math.log(Math.min(...all) * 0.97),
    hi = Math.log(Math.max(...all) * 1.03),
    f = v => v.toFixed(1)
  const x = i => L + (i / (n - 1)) * (W - L - R),
    y = v => T + (1 - (Math.log(v) - lo) / (hi - lo)) * (H - T - B)
  const ticks = (s.worst ? [6000, 7000, 8000, 9000, 10000] : [5e3, 1e4, 2e4, 4e4, 8e4, 16e4, 32e4]).filter(
    t => Math.log(t) >= lo && Math.log(t) <= hi,
  )
  const label = i => (s.worst && i === n - 1 ? 'Typical' : s.labels[i].slice(0, 4))
  const line = v => (s.worst ? v.slice(0, -1) : v).map((q, i) => `${i ? 'L' : 'M'}${f(x(i))} ${f(y(q))}`).join('')
  // Names at the ends of the lines, pushed apart when they would touch
  let ya = y(a.at(-1)) + 4,
    yb = y(b.at(-1)) + 4
  if (Math.abs(ya - yb) < 14) {
    const m = (ya + yb) / 2,
      up = ya <= yb ? -7 : 7
    ya = m + up
    yb = m - up
  }
  const pic =
    ticks
      .map(
        t =>
          `<path d="M${L} ${f(y(t))}H${W - R}" class="grid"/><text x="${L - 8}" y="${f(y(t) + 4)}" text-anchor="end">$${t / 1000}K</text>`,
      )
      .join('') +
    `<text x="${L}" y="${H - 27}">${label(0)}</text><text x="${W - R}" y="${H - 27}" text-anchor="end">${label(n - 1)}</text>` +
    `<path d="${line(b)}" class="l other"/><path d="${line(a)}" class="l mine"/>` +
    `<text x="${W - R + 8}" y="${f(yb)}">${s.otherShort === 'left alone' ? 'Alone' : s.otherShort.replace(' mix', '')}</text><text x="${W - R + 8}" y="${f(ya)}" class="mine">Prompt</text>`
  return { pic, x, y, L, w: W - L - R }
}
