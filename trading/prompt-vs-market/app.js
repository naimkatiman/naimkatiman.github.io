import { START, flatScale, money, monthName, pct, race, station, tilt, verdict } from './shared.js'

const $ = (q, el = document) => el.querySelector(q),
  $$ = (q, el = document) => [...el.querySelectorAll(q)]
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const root = document.documentElement
// If the numbers can't be loaded, the page stays what it already is: every word, chart and result, without the 3D
const [r, { prompts }] = await Promise.all(
  ['data/results.json', 'data/prompts.json'].map(u => fetch(u).then(x => x.json())),
).catch(e => {
  root.classList.remove('is3d')
  throw e
})
let cost = r.cost,
  hall3d = null,
  here = 0
const state = prompts.map(info => ({ info, s: station(info, r), at: 0, kept: 0, played: calm }))

// ---- the chart is also the handle: move along it and the coins follow
const NS = 'http://www.w3.org/2000/svg'
for (const st of state) {
  const box = $(`[data-race="${st.info.id}"]`),
    n = st.s.mine.length
  st.at = st.kept = n - 1
  const pic = document.createElementNS(NS, 'svg'),
    slider = document.createElement('input')
  pic.setAttribute('aria-hidden', 'true')
  Object.assign(slider, { type: 'range', min: 0, max: n - 1, value: n - 1 })
  slider.setAttribute('aria-label', `Move through the years of the ${st.info.short.toLowerCase()}`)
  box.replaceChildren(pic, slider)
  const read = document.createElement('div')
  read.className = 'read'
  read.innerHTML = '<b></b><span class="m"></span><span class="o"></span><button type="button">Play the years</button>'
  box.after(read)
  Object.assign(st, { box, pic, slider, read })
  $('button', read).onclick = () => play(st)
  const keep = i => {
    st.sweep = 0
    st.played = true
    st.kept = i
    show(st, i)
  }
  slider.oninput = () => keep(+slider.value)
  // Pointers are read here and not by the slider, so the line lands exactly under the finger, and a thumb that only
  // wants to scroll past changes nothing.
  const month = e =>
    Math.max(0, Math.min(n - 1, Math.round(((e.clientX - box.getBoundingClientRect().left - st.L) / st.w) * (n - 1))))
  let down = null
  box.onpointerdown = e => {
    down = { x: e.clientX, y: e.clientY, on: e.pointerType !== 'touch' }
    if (down.on) {
      box.setPointerCapture(e.pointerId)
      st.touched = true
      keep(month(e))
      slider.focus({ preventScroll: true })
    }
  }
  box.onmousedown = e => e.preventDefault() // keeps the arrow keys on this chart after a click
  box.onpointermove = e => {
    if (!down) {
      if (e.pointerType === 'mouse') {
        st.sweep = 0
        st.played = true
        show(st, month(e))
      }
      return
    }
    if (!down.on && Math.abs(e.clientX - down.x) > 8 && Math.abs(e.clientX - down.x) > Math.abs(e.clientY - down.y)) {
      down.on = true
      box.setPointerCapture(e.pointerId)
      st.touched = true
    }
    if (down.on) keep(month(e))
  }
  box.onpointerup = e => {
    if (down && !down.on) keep(month(e))
    down = null
    st.touched = false
  }
  box.onpointercancel = () => {
    down = null
    st.touched = false
  }
  box.onpointerleave = e => {
    if (!down && e.pointerType === 'mouse' && st.at !== st.kept) show(st, st.kept)
  }
}
const rival = st => st.s.otherShort[0].toUpperCase() + st.s.otherShort.slice(1)

function draw(st) {
  const H = st.box.clientHeight,
    d = race(st.s, st.box.clientWidth, H)
  Object.assign(st, { x: d.x, y: d.y, L: d.L, w: d.w, H })
  st.pic.innerHTML = `${d.pic}<path class="now"/><circle r="5" class="other"/><circle r="5" class="mine"/><g class="grip"><rect x="-17" y="-11" width="34" height="22" rx="11"/><path d="M-5-4l-5 4 5 4M5-4l5 4-5 4"/></g>`
  ;[st.now, st.dotB, st.dotA, st.grip] = [$('.now', st.pic), ...$$('circle', st.pic), $('.grip', st.pic)]
}
function show(st, i) {
  const s = st.s,
    a = s.mine[i],
    b = s.market[i],
    x = st.x(i),
    when = /^\d{4}-/.test(s.labels[i]) ? monthName(s.labels[i]) : s.labels[i]
  if (st.touched && !calm && Math.sign(a - b) !== Math.sign(s.mine[st.at] - s.market[st.at])) navigator.vibrate?.(9) // the lead changes under your finger
  st.at = i
  st.slider.value = i
  st.slider.setAttribute('aria-valuetext', `${when}: prompt ${money(a)}, ${rival(st)} ${money(b)}`)
  st.now.setAttribute('d', `M${x} 8V${st.H - 11}`)
  st.dotA.setAttribute('cx', x)
  st.dotA.setAttribute('cy', st.y(a))
  st.dotB.setAttribute('cx', x)
  st.dotB.setAttribute('cy', st.y(b))
  st.grip.setAttribute('transform', `translate(${x} ${st.H - 11})`)
  const [t, m, o] = st.read.children
  t.textContent = when
  m.textContent = `Prompt ${money(a)}`
  o.textContent = `${rival(st)} ${money(b)}`
  weigh(st)
}
// What lies on the scale. Before its years have played, a scale still holds the equal money both sides began with.
function weigh(st) {
  if (!hall3d) return
  const s = st.s,
    fresh = !st.played && here !== 0,
    i = st.at,
    a = fresh ? START : s.mine[i],
    b = fresh ? START : s.market[i]
  hall3d.set(st.info.id - 1, a / s.coin, b / s.coin, fresh || !s.free ? 0 : (s.free[i] - a) / s.coin, tilt(a, b))
  if (st.info.id === here || (here === 0 && st.info.id === 1)) label(st, a, b, fresh)
}
const tags = $('#tags')
function label(st, a, b, fresh) {
  const [when, m, o] = tags.children
  when.textContent = fresh ? 'At the start' : st.read.firstChild.textContent
  m.firstChild.textContent = money(a)
  o.firstChild.textContent = money(b)
  o.lastChild.textContent = rival(st)
}
// On arrival the years play once, so you see the scale make up its mind
function play(st) {
  st.played = true
  const n = st.s.mine.length
  if (calm) {
    st.kept = n - 1
    return show(st, n - 1)
  }
  const t0 = performance.now(),
    id = (st.sweep = t0 || 1)
  const tick = now => {
    if (st.sweep !== id) return
    const t = Math.min(1, Math.max(0, now - t0) / 4200)
    show(st, Math.round(t * (n - 1)))
    if (t < 1) requestAnimationFrame(tick)
    else {
      st.kept = n - 1
      st.sweep = 0
    }
  }
  requestAnimationFrame(tick)
}
const drawAll = () =>
  state.forEach(st => {
    draw(st)
    show(st, st.at)
  })
drawAll()
{
  let w = innerWidth
  addEventListener('resize', () => {
    if (innerWidth !== w) {
      w = innerWidth
      drawAll()
    }
  })
}

// ---- the cost dial: the same sum the tests use, so the table, the charts and the coins all move
function setCost(c) {
  cost = c
  const usual = c === r.cost
  for (const x of $$('.dial input')) x.checked = +x.value === c
  $('#vh').textContent = usual ? 'Verdict' : 'At this cost'
  for (const st of state) {
    st.s = station(st.info, r, c)
    const { mine, market, worst } = st.s,
      row = $(`[data-row="${st.info.id}"]`),
      a = mine.at(-1),
      b = market.at(-1),
      v = verdict(st.info, r)
    draw(st)
    show(st, st.at)
    if (worst) continue
    $('[data-k=mine]', row).textContent = money(a)
    $('[data-k=market]', row).textContent = money(b)
    $('svg', row).outerHTML = flatScale(tilt(a, b))
    const word = $('[data-k=word] span', row)
    word.textContent = usual ? v.word : a > b ? 'Ahead' : 'Behind'
    word.className = `tag ${usual ? v.key : a > b ? 'even' : 'behind'}`
  }
  const { mine, market } = state[3].s,
    a = mine.at(-1),
    b = market.at(-1)
  $('.at').textContent =
    `${c ? `At ${+(c * 100).toFixed(2)}% a trade` : 'With free trades'} it ends ${a > b ? 'ahead' : 'behind'}: ${money(a)} against ${money(b)}.`
}
for (const input of $$('.dial input')) input.onchange = () => setCost(+input.value)
setCost(cost)

// ---- the live test: newest scores straight from the repository, or the copy that came with the page
async function liveScores() {
  const get = u =>
    fetch(u, { cache: 'no-cache' })
      .then(x => (x.ok ? x.json() : null))
      .catch(() => null)
  const open = await get('https://raw.githubusercontent.com/naimkatiman/prompt-vs-market/main/data/live.json')
  if (open) for (const x of $$('.code')) x.hidden = false // the repository is public, so its links work
  const live = open ?? (await get('data/live.json')),
    lock = live?.locks.at(-1),
    n = lock?.dates.length ?? 0
  if (!n) return
  const day = d =>
    new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  if (n === 1) {
    $('#live').textContent =
      `Bought at the close on ${day(lock.start)}. The first score comes after the next trading day.`
    return
  }
  const sign = x => (x >= 0 ? '+' : '') + pct(x),
    worst = v => {
      let top = 0,
        w = 0
      for (const x of v) {
        top = Math.max(top, x)
        w = Math.min(w, x / top - 1)
      }
      return w
    }
  let right = 0,
    calls = 0
  for (const row of $$('[data-basket]')) {
    const b = lock.baskets[row.dataset.basket],
      m = lock.market[b.length - 1],
      hope = row.dataset.hope,
      than = lock.baskets[row.dataset.than]
    $('[data-score]', row).textContent =
      hope === 'fall less'
        ? `Worst fall ${pct(-worst(b))}, left alone ${pct(-worst(than))}`
        : `${sign(b.at(-1) - 1)}, S&P ${sign(m - 1)}`
    if (hope === 'beat' || hope === 'trail') {
      calls++
      if (b.at(-1) > m === (hope === 'beat')) right++
    }
  }
  $('#live').textContent =
    `Scored to ${day(lock.dates.at(-1))}, ${n - 1} trading ${n === 2 ? 'day' : 'days'}: ${right} of ${calls} baskets that should beat or trail the market do.${n < 250 ? ' That is far too early to mean anything.' : ''}`
}
liveScores()

// ---- coins you can hear, if you want to
let audio = null,
  lastClink = 0
const sound = $('#sound')
function clink(hits) {
  const now = performance.now()
  if (!audio || now - lastClink < 34 || document.hidden) return
  lastClink = now
  const t = audio.currentTime,
    f = 2300 + Math.random() * 1500
  for (const [k, loud] of [
    [1, 0.05],
    [1.51, 0.03],
    [2.76, 0.016],
  ]) {
    const o = audio.createOscillator(),
      g = audio.createGain()
    o.frequency.value = f * k
    g.gain.setValueAtTime(loud * Math.min(1.5, 0.7 + hits * 0.1), t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16 / k)
    o.connect(g).connect(audio.destination)
    o.start(t)
    o.stop(t + 0.17)
  }
}
sound.onclick = () => {
  const on = !audio
  if (on) {
    audio = new AudioContext()
    clink(6)
  } else {
    audio.close()
    audio = null
  }
  sound.setAttribute('aria-pressed', on)
}

// ---- 3D, only where it can run, and only after the words are on screen
let undo = null
async function start3d() {
  try {
    if (!root.classList.contains('is3d')) return
    await document.fonts.load('700 40px Hanken')
    const { hall } = await import('./scene.js'),
      canvas = $('#hall')
    undo = new AbortController()
    const on = (el, name, fn, more) => el.addEventListener(name, fn, { signal: undo.signal, ...more })
    hall3d = hall(canvas, {
      calm,
      full: new URLSearchParams(location.search).has('full'),
      onLand: (k, hits) => {
        if (k === here - 1 || (here === 0 && k === 0)) clink(hits)
      },
      onFrame: placeTags,
    })
    globalThis.__hall = hall3d
    follow(canvas, on)
    state.forEach(weigh)
    root.classList.add('ready')
    sound.hidden = false
    // A phone may take the graphics away while the page is in the background. Then the flat page takes over, at the same place.
    on(canvas, 'webglcontextlost', e => {
      e.preventDefault()
      undo.abort()
      hall3d.stop()
      hall3d = null
      stay(() => root.classList.remove('is3d', 'ready', 'insheet'))
      drawAll()
      canvas.addEventListener(
        'webglcontextrestored',
        () => {
          canvas.replaceWith(canvas.cloneNode())
          stay(() => root.classList.add('is3d'))
          drawAll()
          start3d()
        },
        { once: true },
      )
    })
  } catch (e) {
    console.warn('3D is off:', e.message)
    undo?.abort()
    hall3d = null
    sound.hidden = true
    stay(() => root.classList.remove('is3d', 'ready'))
    drawAll()
  }
}
// Changes the layout without moving what the reader is looking at
function stay(change) {
  const el =
      document.elementsFromPoint(innerWidth / 2, innerHeight * 0.6).find(x => x.closest('main') && x !== $('main')) ??
      $('main'),
    was = el.getBoundingClientRect().top
  change()
  scrollBy({ top: el.getBoundingClientRect().top - was, behavior: 'instant' })
}
start3d()

function placeTags(at) {
  const near = Math.round(at),
    k = near === 0 ? 0 : near - 1,
    clear = k >= 0 && k < 9 && Math.abs(at - near) < 0.22
  tags.style.opacity = clear ? 1 : 0
  if (!clear) return
  const spots = hall3d.spots(k),
    [when, m, o] = tags.children
  for (const [el, [x, y]] of [
    [m, spots[0]],
    [o, spots[1]],
    [when, spots[2]],
  ])
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, ${el === when ? '-100%' : '0'})`
}

function follow(canvas, on) {
  const stops = $$('[data-stop]')
  let marks = [],
    ticking = false
  const narrow = matchMedia('(max-width: 1100px) and (max-aspect-ratio: 1/1)'),
    phone = () => narrow.matches
  // Each stop has a stretch of the page where the camera stands still, from y0 to y1. Between stretches it walks.
  const measure = () => {
    const band = canvas.clientHeight
    marks = stops.map(el => {
      const q = el.getBoundingClientRect(),
        top = q.top + scrollY,
        k = +el.dataset.stop
      const [y0, y1] = phone()
        ? [top - band - 40, top + q.height - innerHeight * 0.8]
        : [top + q.height / 2 - innerHeight * 0.72, top + q.height / 2 - innerHeight * 0.28]
      const words = el.querySelector('.lead, .card')?.getBoundingClientRect(),
        W = innerWidth
      const taken =
        phone() || !words ? 0 : (el.matches('.right') ? W - words.left : k === 0 ? words.right * 0.82 : words.right) / W
      return { k, y0, y1: Math.max(y0, y1), side: el.matches('.right') ? -taken : taken, sheet: el.matches('.sheet') }
    })
    marks[0].y0 = 0
    marks[0].y1 = phone() ? 40 : innerHeight * 0.08
  }
  const place = () => {
    ticking = false
    if (!hall3d) return
    const y = scrollY
    let i = marks.findIndex(m => m.y1 >= y)
    if (i < 0) i = marks.length - 1
    const b = marks[i],
      a = marks[Math.max(0, i - 1)],
      t = y >= b.y0 || a === b ? 1 : Math.max(0, (y - a.y1) / (b.y0 - a.y1))
    const step = calm ? Math.round(t) : t,
      at = a.k + (b.k - a.k) * step,
      side = a.side + (b.side - a.side) * step // with reduced motion the view changes at once, without the walk
    const sheet = (b.sheet && t > 0.6) || (a.sheet && t < 0.4)
    root.classList.toggle('insheet', sheet)
    hall3d.rest(sheet)
    const was = here
    here = Math.round(at)
    if (was !== here) {
      if (was === 0 || here === 0) weigh(state[0])
      if (state[here - 1]) weigh(state[here - 1])
    }
    hall3d.go(at)
    hall3d.shift(side / 2, 1 - Math.abs(side))
    if (here >= 1 && here <= 9 && Math.abs(at - here) < 0.15 && !state[here - 1].played) play(state[here - 1])
  }
  const ask = () => {
    if (!ticking) {
      ticking = true
      requestAnimationFrame(place)
    }
  }
  on(window, 'scroll', ask, { passive: true })
  const size = () => {
    hall3d.resize()
    measure()
    ask()
  }
  on(window, 'resize', size)
  const watch = new ResizeObserver(() => {
    measure()
    ask()
  })
  watch.observe(document.body)
  undo.signal.addEventListener('abort', () => watch.disconnect())
  size()

  // Drag turns the scale, a tap on a pan pushes it, a moving mouse shifts your eyes a little
  let down = null,
    turn = 0
  on(window, 'pointerdown', e => {
    if (e.target === canvas) down = { x: e.clientX, y: e.clientY, turn, moved: false }
  })
  on(window, 'pointermove', e => {
    if (e.pointerType === 'mouse' && !down) {
      hall3d.lean((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
      canvas.style.cursor = e.target === canvas && hall3d.touches(e.clientX, e.clientY) ? 'pointer' : 'grab'
    }
    if (!down) return
    const dx = e.clientX - down.x
    if (Math.abs(dx) > 5) down.moved = true
    if (down.moved) {
      canvas.style.cursor = 'grabbing'
      turn = Math.max(-0.7, Math.min(0.7, down.turn - dx * 0.005))
      hall3d.orbit(turn)
    }
  })
  const up = e => {
    if (down && !down.moved && e.type === 'pointerup' && hall3d.push(e.clientX, e.clientY) >= 0) {
      navigator.vibrate?.(12)
      clink(4)
    }
    if (down?.moved) {
      turn = 0
      hall3d.orbit(0)
    }
    down = null
  }
  on(window, 'pointerup', up)
  on(window, 'pointercancel', up)
}
