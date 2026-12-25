// The weighing hall. Nine balances stand in two rows, and the money lies on them as coins you can count.
// Coins, tilt and labels all come from the numbers on the page.
import * as T from './three.js'

const STEP = 5.2,
  SIDE = 2.15
const stationAt = k => ({ x: k % 2 ? -SIDE : SIDE, z: -k * STEP })
const MOST = 150 // coins on one pan
// How the camera stands at each scale: a little to one side (radians), its height, its distance
const STAND = [
  [0, 1.75, 4.7],
  [0.3, 1.3, 4.6],
  [-0.22, 2.7, 4.7],
  [0.1, 2.2, 5],
  [-0.4, 1.45, 4.6],
  [0.26, 2.35, 4.9],
  [-0.12, 1.02, 4.7],
  [0.4, 1.9, 4.6],
  [0, 2.9, 4.8],
]
const lerp = (a, b, t) => a + (b - a) * t
const smooth = t => t * t * (3 - 2 * t)

export function hall(canvas, { calm = false, full = false, onLand, onFrame } = {}) {
  const small = Math.min(innerWidth, innerHeight) < 600
  const gl = new T.WebGLRenderer({
    canvas,
    antialias: !small || devicePixelRatio < 2,
    powerPreference: 'high-performance',
  })
  gl.toneMapping = T.ACESFilmicToneMapping
  gl.toneMappingExposure = 1.12
  let dpr = Math.min(devicePixelRatio, small ? 1.6 : 2)
  const scene = new T.Scene(),
    NIGHT = new T.Color('#0d1520')
  scene.background = NIGHT
  scene.fog = new T.Fog(NIGHT, 7, 34)
  scene.environment = lightBox(gl)
  scene.environmentIntensity = 0.75
  const camera = new T.PerspectiveCamera(38, 1, 0.1, 80)

  const brass = new T.MeshStandardMaterial({ color: '#d59a3a', metalness: 1, roughness: 0.27 })
  const steel = new T.MeshStandardMaterial({ color: '#8fb0dc', metalness: 1, roughness: 0.32 })
  const iron = new T.MeshStandardMaterial({ color: '#27313f', metalness: 0.75, roughness: 0.42 })
  const stone = new T.MeshStandardMaterial({ color: '#2a3646', metalness: 0, roughness: 0.92, envMapIntensity: 0.55 })

  const real = new T.Group(),
    mirror = new T.Group()
  mirror.scale.y = -1
  scene.add(real, mirror)

  // ---- shapes, each made once
  const lathe = (pts, n = 48) =>
    new T.LatheGeometry(
      pts.map(p => new T.Vector2(...p)),
      n,
    )
  const foot = lathe([
    [0, 0],
    [0.62, 0],
    [0.62, 0.05],
    [0.58, 0.08],
    [0.5, 0.09],
    [0.5, 0.14],
    [0.46, 0.17],
    [0.22, 0.2],
    [0.13, 0.25],
    [0.075, 0.36],
    [0.06, 0.5],
  ])
  const post = lathe(
    [
      [0.06, 0.5],
      [0.085, 0.53],
      [0.085, 0.56],
      [0.055, 0.6],
      [0.047, 1.5],
      [0.06, 1.92],
      [0.088, 1.95],
      [0.088, 1.99],
      [0.05, 2.03],
      [0.035, 2.16],
      [0.06, 2.2],
      [0.045, 2.27],
      [0.012, 2.32],
      [0, 2.4],
    ],
    32,
  )
  const beam = (() => {
    const s = new T.Shape()
    s.moveTo(-1.02, -0.012)
    s.quadraticCurveTo(-0.5, 0.02, -0.1, 0.085)
    s.quadraticCurveTo(0, 0.12, 0.1, 0.085)
    s.quadraticCurveTo(0.5, 0.02, 1.02, -0.012)
    s.lineTo(1.02, -0.042)
    s.quadraticCurveTo(0.5, -0.05, 0.1, -0.075)
    s.quadraticCurveTo(0, -0.1, -0.1, -0.075)
    s.quadraticCurveTo(-0.5, -0.05, -1.02, -0.042)
    s.closePath()
    const g = new T.ExtrudeGeometry(s, {
      depth: 0.045,
      bevelEnabled: true,
      bevelSize: 0.008,
      bevelThickness: 0.008,
      bevelSegments: 2,
      curveSegments: 14,
    })
    g.translate(0, 0, -0.0225)
    return g
  })()
  const arms = join([
    beam,
    new T.CylinderGeometry(0.004, 0.014, 0.62, 8).translate(0, -0.34, 0.055),
    new T.CylinderGeometry(0.06, 0.06, 0.13, 24).rotateX(Math.PI / 2),
  ])
  const HANG = 0.98,
    PAN = 0.43
  const cords = [0, 1, 2].map(k => {
    const a = (k / 3) * Math.PI * 2 + Math.PI / 6,
      x = Math.cos(a) * PAN * 0.93,
      z = Math.sin(a) * PAN * 0.93,
      len = Math.hypot(HANG, PAN * 0.93)
    const g = new T.CylinderGeometry(0.0065, 0.0065, len, 5)
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(-x, HANG, -z).normalize())
    return g.applyQuaternion(q).translate(x / 2, -HANG / 2, z / 2)
  })
  const dish = lathe([
    [0, -HANG - 0.075],
    [0.2, -HANG - 0.07],
    [0.34, -HANG - 0.035],
    [PAN, -HANG + 0.005],
    [PAN + 0.012, -HANG + 0.016],
    [PAN - 0.012, -HANG + 0.014],
    [0.33, -HANG - 0.02],
    [0.2, -HANG - 0.05],
    [0, -HANG - 0.055],
  ])
  const pan = join([...cords, new T.TorusGeometry(0.035, 0.008, 6, 16), dish])
  const FLOOR_OF_PAN = -HANG - 0.05

  // ---- coins: seven stacks on each pan, laid down one by one. The gaps between the stacks leave room for the cords.
  const THICK = 0.026,
    coin = lathe(
      [
        [0, 0],
        [0.081, 0],
        [0.087, 0.004],
        [0.087, 0.02],
        [0.081, 0.024],
        [0.072, 0.0205],
        [0, 0.0205],
      ],
      small ? 14 : 20,
    )
  const jitter = k => {
    const v = Math.sin(k * 127.1) * 43758.5453
    return v - Math.floor(v)
  }
  const onPan = k => {
    const c = k % 7,
      a = ((c - 1) / 6) * Math.PI * 2,
      d = c ? 0.188 : 0
    return {
      x: Math.cos(a) * d + (jitter(k) - 0.5) * 0.013,
      y: FLOOR_OF_PAN + Math.floor(k / 7) * THICK,
      z: Math.sin(a) * d + (jitter(k + 0.5) - 0.5) * 0.013,
      turn: jitter(k + 0.2) * 6,
      lean: 0,
    }
  }
  // Money lost to trading costs lies on the floor in front of the scale
  const onFloor = k => {
    const a = k * 2.399963,
      d = 0.115 * Math.sqrt(k + 0.4)
    return {
      x: Math.cos(a) * d * 1.25,
      y: 0.004 + jitter(k) * 0.012,
      z: Math.sin(a) * d,
      turn: a,
      lean: (jitter(k + 0.7) - 0.5) * 0.3,
    }
  }
  const UP = new T.Vector3(0, 1, 0),
    SIDEWAYS = new T.Vector3(1, 0, 0),
    M = new T.Matrix4(),
    P = new T.Vector3(),
    S = new T.Vector3()
  function pile(material, spot, most = MOST) {
    const meshes = [0, 1].map(() => {
      const m = new T.InstancedMesh(coin, material, most)
      m.count = 0
      m.frustumCulled = false
      return m
    })
    meshes[1].instanceMatrix = meshes[0].instanceMatrix // the reflection shares the same coins
    const there = new Float32Array(most),
      spots = Array.from({ length: most }, (_, k) => {
        const q = spot(k)
        return {
          ...q,
          way: new T.Quaternion()
            .setFromAxisAngle(UP, q.turn)
            .multiply(new T.Quaternion().setFromAxisAngle(SIDEWAYS, q.lean)),
        }
      })
    let want = 0,
      top = 0,
      ready = 0
    return {
      meshes,
      get landed() {
        return top
      },
      want(n) {
        want = Math.max(0, Math.min(most, Math.round(n)))
      },
      // Coins fall in one after the other, faster when many are waiting. Coins that leave are lifted off from the top.
      step(dt) {
        let moving = false,
          hits = 0,
          reach = 0
        // Each coin falls for a third of a second. How many are let go each second depends on how many wait.
        const waiting = want - top
        ready = waiting > 0 ? Math.min(ready + dt * Math.max(16, waiting / 1.3), 6) : 0
        for (let k = 0; k < most; k++) {
          const was = there[k]
          if (k >= want && !was) break
          let now = was
          if (k < want) {
            if (calm) now = 1
            else if (was) now = Math.min(1, was + dt * 3)
            else if (ready >= 1) {
              ready--
              now = 0.02
            }
          } else now = calm ? 0 : Math.max(0, was - dt * 7)
          if (now !== was) {
            there[k] = now
            moving = true
            if (now === 1 && was < 1) hits++
            const q = spots[k],
              size = Math.min(1, now * 8) || 0.0001
            M.compose(P.set(q.x, q.y + 0.7 * (1 - now * now), q.z), q.way, S.setScalar(size))
            meshes[0].setMatrixAt(k, M)
          } else if (k < want && now < 1) moving = true
          if (now > 0) reach = k + 1
        }
        top = reach
        if (moving) {
          for (const m of meshes) m.count = reach
          meshes[0].instanceMatrix.needsUpdate = true
        }
        return { moving, hits }
      },
    }
  }

  // ---- nine scales, and a tenth at the end that is still level
  const scales = []
  for (let k = 0; k < 10; k++) {
    const last = k === 9,
      s = {
        k,
        angle: 0,
        speed: 0,
        target: 0,
        swing: 0,
        swingSpeed: 0,
        parts: [],
        piles: last ? [] : [pile(brass, onPan), pile(steel, onPan), pile(brass, onFloor, 70)],
      }
    const at = last ? { x: 0, z: -9 * STEP - 1.2 } : stationAt(k)
    s.x = at.x
    s.z = at.z
    s.turn = last ? 0 : at.x < 0 ? 0.42 : -0.42
    for (const [h, home] of [real, mirror].entries()) {
      const g = new T.Group()
      g.position.set(at.x, 0, at.z)
      g.rotation.y = s.turn
      if (last) g.scale.setScalar(1.25)
      g.add(new T.Mesh(foot, iron), new T.Mesh(post, brass))
      const arm = new T.Group()
      arm.position.set(0, 1.97, 0.1)
      arm.add(new T.Mesh(arms, brass))
      g.add(arm)
      const hang = [-1, 1].map(side => {
        const p = new T.Group()
        p.add(new T.Mesh(pan, side < 0 ? brass : steel))
        if (!last) p.add(s.piles[side < 0 ? 0 : 1].meshes[h])
        g.add(p)
        return { p, side }
      })
      if (!last) {
        const m = s.piles[2].meshes[h]
        m.position.set(-0.62, 0, 0.98)
        g.add(m)
      }
      if (!last && home === real) g.add(plate(k + 1))
      home.add(g)
      s.parts.push({ g, arm, hang })
    }
    scales.push(s)
  }

  // ---- the hall itself
  const ribs = 12,
    archR = 4.3,
    wall = 2.7
  const pillar = join([
    lathe(
      [
        [0.42, 0],
        [0.42, 0.25],
        [0.34, 0.3],
        [0.27, 0.36],
        [0.25, wall - 0.3],
        [0.33, wall - 0.22],
        [0.38, wall],
      ],
      20,
    ),
  ])
  const arch = new T.TorusGeometry(archR, 0.2, 8, 40, Math.PI)
  for (const home of [real, mirror]) {
    const p = new T.InstancedMesh(pillar, stone, ribs * 2),
      a = new T.InstancedMesh(arch, stone, ribs),
      m = new T.Matrix4()
    for (let k = 0; k < ribs; k++) {
      const z = 2.6 - k * STEP
      p.setMatrixAt(k * 2, m.makeTranslation(-archR, 0, z))
      p.setMatrixAt(k * 2 + 1, m.makeTranslation(archR, 0, z))
      a.setMatrixAt(k, m.makeTranslation(0, wall, z))
    }
    p.frustumCulled = a.frustumCulled = false
    home.add(p, a)
  }
  // Light at the far end: a round window, so there is always somewhere to walk to
  const end = -9 * STEP - 7
  const glow = (map, w, h, home, z = 0, add = true) => {
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        map,
        transparent: true,
        depthWrite: false,
        fog: false,
        blending: add ? T.AdditiveBlending : 1,
      }),
    )
    m.position.set(0, 3.6, end + z)
    home.add(m)
  }
  glow(windowLight(), 4.6, 4.6, real, 0, false)
  glow(blob('#7fa6d6', 0.55), 22, 22, real, 0.2)
  glow(blob('#9dbfe8', 0.8), 7, 13, mirror, 0.2) // on the floor it is only a long soft streak

  // The floor is a dark sheet over the mirrored hall. That is the whole reflection: no second camera, no big texture.
  const floor = new T.Mesh(
    new T.PlaneGeometry(40, 90),
    new T.MeshBasicMaterial({ color: '#0f1824', transparent: true, opacity: 0.74 }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.z = -26
  floor.renderOrder = 1
  scene.add(floor)
  const pool = blob('#f3c57a', 0.55),
    shade = blob('#000000', 0.85)
  const pools = scales.map(s => {
    const lay = (map, size, order, add) => {
      const m = new T.Mesh(
        new T.PlaneGeometry(size, size),
        new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, blending: add ? T.AdditiveBlending : 1 }),
      )
      m.rotation.x = -Math.PI / 2
      m.position.set(s.x, 0.004 * order, s.z)
      m.renderOrder = 1 + order
      scene.add(m)
      return m
    }
    const light = lay(pool, 4.6, 1, true)
    lay(shade, 1.9, 2)
    return light
  })
  scene.add(new T.HemisphereLight('#a9c4e8', '#1b2430', 0.75))
  const lamp = new T.SpotLight('#ffd596', 90, 11, 0.5, 0.75, 1.7)
  scene.add(lamp, lamp.target)
  const moon = new T.DirectionalLight('#9dbff0', 0.8)
  moon.position.set(-3, 5, 4)
  scene.add(moon)

  // ---- where the camera stands
  const views = [null]
  for (let k = 0; k < 9; k++) {
    const s = scales[k],
      [aside, high, far] = STAND[k],
      a = s.turn + (s.x < 0 ? aside : -aside)
    views.push({ p: [s.x + far * Math.sin(a), high, s.z + far * Math.cos(a)], t: [s.x, 1.36, s.z], s: k })
  }
  views.push({ p: [0, 1.75, 1.2], t: [0, 1.2, -9], wide: true })
  views.push({ p: [0, 1.95, scales[9].z + 6], t: [0, 1.62, scales[9].z], s: 9 })
  // The first view: scale 1 in full, tipped by its result, with the hall and its light behind it
  const heroWide = { p: [0.55, 1.95, 5.5], t: [1.8, 1.42, 0], s: 0 },
    heroTall = { p: [0.75, 1.9, 5.1], t: [1.95, 1.4, 0], s: 0 }
  views[0] = heroWide
  let place = 0,
    shown = 0,
    orbit = 0,
    orbitWant = 0,
    lean = [0, 0],
    leanWant = [0, 0],
    shift = [0, 0],
    shiftWant = [0, 0],
    room = 1,
    roomWant = 1,
    W = 1,
    H = 1
  const pos = new T.Vector3(),
    look = new T.Vector3(),
    tmp = new T.Vector3()
  function stand(at) {
    const a = Math.max(0, Math.min(views.length - 1, Math.floor(at))),
      b = Math.min(views.length - 1, a + 1),
      t = smooth(at - a)
    const back = v => (v.s === undefined ? 1 : Math.max(1, 1.08 / Math.max(0.5, (W * room) / H)))
    const mix = (k, i) => lerp(views[a][k][i], views[b][k][i], t)
    pos.set(mix('p', 0), mix('p', 1), mix('p', 2))
    look.set(mix('t', 0), mix('t', 1), mix('t', 2))
    const far = lerp(back(views[a]), back(views[b]), t)
    tmp.copy(pos).sub(look).multiplyScalar(far)
    const turn = orbit + lean[0] * 0.07,
      c = Math.cos(turn),
      n = Math.sin(turn)
    pos.set(
      look.x + tmp.x * c + tmp.z * n,
      Math.max(0.35, look.y + tmp.y + lean[1] * 0.16),
      look.z - tmp.x * n + tmp.z * c,
    )
    camera.position.copy(pos)
    camera.lookAt(look)
    camera.setViewOffset(W, H, -shift[0] * W, -shift[1] * H, W, H)
    const near = Math.max(0, Math.min(8, Math.round(at) - 1)),
      s = scales[at > 10.4 ? 9 : near]
    lamp.position.lerp(tmp.set(s.x * 0.55, 5, s.z + 1.7), calm ? 1 : 0.12)
    lamp.target.position.lerp(tmp.set(s.x, 1.1, s.z), calm ? 1 : 0.12)
  }

  function resize() {
    W = canvas.clientWidth || innerWidth
    H = canvas.clientHeight || innerHeight
    gl.setPixelRatio(dpr)
    gl.setSize(W, H, false)
    camera.aspect = W / H
    views[0] = W / H > 1.15 && H > 500 ? heroWide : heroTall
    camera.fov = 38
    camera.updateProjectionMatrix()
    wake()
  }

  // ---- movement: springs, so a scale has weight and settles
  let last = 0,
    running = false,
    dead = false,
    resting = false,
    slow = 0,
    seen = 0
  function wake() {
    if (!running && !dead && !resting) {
      running = true
      last = 0
      requestAnimationFrame(frame)
    }
  }
  function frame(now) {
    if (dead || resting) {
      running = false
      return
    }
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
    if (last) judge(now - last)
    last = now
    let busy = false
    const ease = 1 - Math.exp(-dt * 7)
    const near = (a, b) => {
      if (Math.abs(a - b) > 1e-3) busy = true
      return calm ? b : a + (b - a) * ease
    }
    shown = near(shown, place)
    room = near(room, roomWant)
    orbit = near(orbit, orbitWant)
    lean = lean.map((v, i) => near(v, leanWant[i]))
    shift = shift.map((v, i) => near(v, shiftWant[i]))
    for (const s of scales) {
      if (calm) {
        s.angle = s.target
        s.speed = 0
        s.swing = 0
      } else {
        for (let n = 0; n < 2; n++) {
          const h = dt / 2
          s.speed += ((s.target - s.angle) * 26 - s.speed * 4.2) * h
          s.angle += s.speed * h
          s.swingSpeed += (-s.swing * 30 - s.swingSpeed * 2.4 + s.speed * 1.1) * h
          s.swing += s.swingSpeed * h
        }
        if (Math.abs(s.speed) > 5e-4 || Math.abs(s.target - s.angle) > 5e-4 || Math.abs(s.swing) > 1e-3) busy = true
      }
      const a = s.angle // positive: the prompt's side is heavier and goes down
      for (const { arm, hang } of s.parts) {
        arm.rotation.z = a
        for (const { p, w, side } of hang) {
          p.position.set(side * 1.0 * Math.cos(a), 1.945 + side * 1.0 * Math.sin(a), 0.1)
          p.rotation.z = s.swing * 0.55
        }
      }
      s.piles.forEach((q, n) => {
        const { moving, hits } = q.step(dt)
        if (moving) busy = true
        if (hits && !calm) {
          if (n < 2) s.speed += (n ? -1 : 1) * Math.min(0.12, hits * 0.018)
          onLand?.(s.k, hits)
        }
      })
    }
    stand(shown)
    for (const s of scales) {
      // nothing behind the camera or lost in the dark is drawn, and far reflections go first
      const away = camera.position.z - s.z
      s.parts[0].g.visible = away > -1.5 && away < 30
      s.parts[1].g.visible = away > -1.5 && away < 12
    }
    gl.render(scene, camera)
    seen++
    onFrame?.(shown)
    if (busy) requestAnimationFrame(frame)
    else running = false
  }
  // Slow phones get fewer pixels first, then no reflection. The scales stay. Thirty frames a second (battery saver) is fine.
  function judge(ms) {
    if (full) return
    slow = ms > 42 ? slow + 1 : Math.max(0, slow - 0.5)
    if (slow > 24) {
      slow = 0
      if (dpr > 1) {
        dpr = Math.max(1, dpr * 0.75)
        gl.setPixelRatio(dpr)
        gl.setSize(W, H, false)
      } else if (mirror.visible) {
        mirror.visible = false
        floor.material.opacity = 1
      }
    }
  }

  const ray = new T.Raycaster(),
    corner = new T.Vector3()
  // Which side of which scale is under the finger? A generous circle around each pan, so small screens work too.
  function aim(x, y) {
    ray.setFromCamera(new T.Vector2((x / W) * 2 - 1, 1 - (y / H) * 2), camera)
    let best = null
    for (const s of scales)
      for (const { p, side } of s.parts[0].hang) {
        if (!s.parts[0].g.visible) continue
        p.localToWorld(corner.set(0, -HANG * 0.75, 0))
        const far = corner.distanceTo(ray.ray.origin)
        if (ray.ray.distanceToPoint(corner) < 0.55 && far < 8 && (!best || far < best.far))
          best = { s, left: side < 0, far }
      }
    return best
  }
  return {
    resize,
    wake,
    get frames() {
      return seen
    },
    get info() {
      return { calls: gl.info.render.calls, triangles: gl.info.render.triangles, dpr, mirror: mirror.visible }
    },
    go(at) {
      place = at
      wake()
    },
    // Coins on each pan and on the floor, and the tilt in degrees
    set(k, mine, other, floor, degrees) {
      const s = scales[k]
      s.piles[0].want(mine)
      s.piles[1].want(other)
      s.piles[2].want(floor)
      s.target = (degrees * Math.PI) / 180
      wake()
    },
    // Where to write the amounts: under each pan and above the post, in pixels
    spots(k) {
      const { g, hang } = scales[k].parts[0],
        put = v => {
          v.project(camera)
          return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H]
        }
      g.updateWorldMatrix(true, true)
      return [
        ...hang.map(h => put(h.p.localToWorld(new T.Vector3(0, FLOOR_OF_PAN - 0.1, 0.2)))),
        put(g.localToWorld(new T.Vector3(0, 2.5, 0))),
      ]
    },
    touches(x, y) {
      return !!aim(x, y)
    },
    rest(on) {
      resting = on
      if (!on) wake()
    },
    // A finger on a pan pushes it down. It always comes back: only the numbers decide.
    push(x, y) {
      const hit = aim(x, y)
      if (!hit) return -1
      hit.s.speed += hit.left ? 3.2 : -3.2
      wake()
      return hit.s.k
    },
    orbit(x) {
      orbitWant = Math.max(-0.7, Math.min(0.7, x))
      wake()
    },
    lean(x, y) {
      if (!calm) {
        leanWant = [x, y]
        wake()
      }
    },
    // How far the scale moves aside for the words, and the share of the width that is left for it
    shift(x, share) {
      shiftWant = [x, 0]
      roomWant = share
      wake()
    },
    stop() {
      dead = true
      gl.dispose()
    },
  }
}

// A small studio of soft boxes: this is what the metal reflects
function lightBox(gl) {
  const s = new T.Scene(),
    box = (c, power, w, h, x, y, z) => {
      const m = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(power), side: T.DoubleSide }),
      )
      m.position.set(x, y, z)
      m.lookAt(0, 0, 0)
      s.add(m)
    }
  s.background = new T.Color('#0b1119')
  box('#ffdca6', 9, 3, 1.2, 1.5, 5, 3)
  box('#cfe2ff', 5, 1, 6, -6, 1, 1)
  box('#ffe9c9', 5, 0.7, 5, 6, 1.5, 2)
  box('#9cc0f0', 3, 5, 2, 0, 2, -7)
  box('#ffe3b8', 1.5, 7, 2.2, 0.5, 1.5, 7)
  box('#26364a', 2, 12, 12, 0, -5, 0)
  const p = new T.PMREMGenerator(gl),
    t = p.fromScene(s, 0.035).texture
  p.dispose()
  return t
}
function blob(colour, strength) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d'),
    r = g.createRadialGradient(64, 64, 0, 64, 64, 64),
    k = new T.Color(colour),
    rgb = `${Math.round(k.clone().convertLinearToSRGB().r * 255)},${Math.round(k.clone().convertLinearToSRGB().g * 255)},${Math.round(k.clone().convertLinearToSRGB().b * 255)}`
  for (let i = 0; i <= 8; i++) {
    const t = i / 8
    r.addColorStop(t, `rgba(${rgb},${strength * (1 - smooth(t)) ** 1.4})`)
  }
  g.fillStyle = r
  g.fillRect(0, 0, 128, 128)
  const x = new T.CanvasTexture(c)
  x.colorSpace = T.SRGBColorSpace
  return x
}
// The number on each foot
function windowLight() {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d'),
    r = g.createRadialGradient(256, 300, 20, 256, 256, 236)
  r.addColorStop(0, '#f4f8fd')
  r.addColorStop(0.55, '#cfe0f4')
  r.addColorStop(1, '#7f9fc6')
  g.fillStyle = r
  g.beginPath()
  g.arc(256, 256, 236, 0, 7)
  g.fill()
  g.strokeStyle = '#2a3646'
  g.lineWidth = 9
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI
    g.beginPath()
    g.moveTo(256 - Math.cos(a) * 236, 256 - Math.sin(a) * 236)
    g.lineTo(256 + Math.cos(a) * 236, 256 + Math.sin(a) * 236)
    g.stroke()
  }
  g.lineWidth = 12
  for (const q of [92, 232]) {
    g.beginPath()
    g.arc(256, 256, q, 0, 7)
    g.stroke()
  }
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 4
  return t
}
function plate(n) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  g.fillStyle = '#d9a44a'
  g.beginPath()
  g.arc(64, 64, 62, 0, 7)
  g.fill()
  g.fillStyle = '#17202c'
  g.font = '700 82px Hanken, sans-serif'
  g.textAlign = 'center'
  g.textBaseline = 'alphabetic'
  g.fillText(n, 64, 93)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  const m = new T.Mesh(new T.CircleGeometry(0.115, 32), new T.MeshBasicMaterial({ map: t }))
  m.position.set(0, 0.33, 0.27)
  m.rotation.x = -0.75
  return m
}
function join(list) {
  const flat = list.map(g => (g.index ? g.toNonIndexed() : g)),
    out = new T.BufferGeometry()
  for (const [k, n] of [
    ['position', 3],
    ['normal', 3],
  ]) {
    const total = flat.reduce((a, g) => a + g.attributes[k].array.length, 0),
      arr = new Float32Array(total)
    let o = 0
    for (const g of flat) {
      arr.set(g.attributes[k].array, o)
      o += g.attributes[k].array.length
    }
    out.setAttribute(k, new T.BufferAttribute(arr, n))
  }
  return out
}
