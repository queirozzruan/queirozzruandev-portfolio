// Model in character-width units. Positive x points toward the nose, y downward.
type Scale = {
  x: number
  y: number
  z: number
  nx: number
  ny: number
  nz: number
  eye: number
  fleck: number
}
type Fin = {
  x: number
  y: number
  z: number
  reach: number
  pleat: number
  phase: number
  dx: number
  dy: number
  ray: boolean
}
const body: Scale[] = []
const fins: Fin[] = []
const tau = 2 * Math.PI

for (let ring = 0; ring <= 88; ring++) {
  const a = (Math.PI * ring) / 88
  const u = Math.cos(a)
  const radius = Math.sin(a) * (0.9 + 0.24 * u)
  for (let j = 0; j < 56; j++) {
    const b = (tau * j) / 56
    const x = 15 * u + 1
    const y = 5.7 * radius * Math.sin(b) - u * 0.65
    const z = 4.4 * radius * Math.cos(b)
    const d = Math.hypot(x - 11.5, y + 1.6)
    const glint = Math.hypot(x - 11.85, y + 2.1) < 0.43
    const eye = glint ? 3 : d < 1.05 ? 2 : d < 1.55 ? 1 : 0
    body.push({
      x,
      y,
      z,
      nx: u * 0.4,
      ny: Math.sin(a) * Math.sin(b),
      nz: Math.sin(a) * Math.cos(b),
      eye,
      fleck: 0.5 + 0.5 * Math.cos((x + Math.sin(b * 12) * 0.5) * 3.1),
    })
  }
}

// Membranes stretch between radiating fin rays; their tips move more than their roots.
function membrane(rays: number, point: (across: number, out: number) => number[]) {
  for (let i = 0; i <= rays * 5; i++) {
    const across = i / (rays * 5)
    const pleat = across * tau * rays
    for (let j = 1; j <= 32; j++) {
      const out = j / 32
      const reach = out * (0.96 + 0.04 * Math.cos(pleat))
      const [x, y, z] = point(across, reach)
      const [aheadX, aheadY] = point(across, reach + 0.01)
      fins.push({
        x,
        y,
        z,
        reach,
        pleat,
        phase: across * 5 - reach * 3,
        dx: aheadX - x,
        dy: aheadY - y,
        ray: i % 5 === 0,
      })
    }
  }
}

membrane(17, (u, v) => {
  const a = (u - 0.5) * (2.35 + 0.7 * v) + 0.14 * v * Math.sin(u * tau)
  return [-11 - 23 * v * Math.cos(a), (3 + 15 * v) * Math.sin(a), 0]
})
for (const side of [-1, 1]) {
  // Paired pectorals project forward of the flank and catch the light on turns.
  membrane(6, (u, v) => [6 - 7 * v, 0.7 + (1 + 4 * u) * v, side * (3.4 + 4.2 * v)])
  membrane(14, (u, v) => {
    const height = Math.sin(Math.PI * u) ** 0.55 * (side > 0 ? 13 : 10)
    return [-11 + 20 * u - (8 - 3 * u) * v, side * (2.2 + height * v), 0]
  })
  membrane(4, (u, v) => [7 - 5 * v + (u - 0.5) * 2 * (1 - v), 3 + 12 * v, side * (2 + v)])
}
let depth = new Float32Array(192 * 64)
const ramp = ',:;!li1=+xvcr><}{][tzjenuao@#0&8%BQ$'

export function paintBetta(grid: Uint8ClampedArray, columns: number, seconds: number) {
  const lap = (seconds * tau) / 22 + 0.25
  const cx = columns / 2 + (columns / 2 - 38) * Math.sin(lap)
  const cy = 20 + 3 * Math.cos(2 * lap)
  const yaw = Math.atan2(0.48 * Math.sin(lap), Math.cos(lap))
  const cos = Math.cos(yaw),
    sin = Math.sin(yaw)
  const beat = seconds * tau + 0.32 * Math.sin(4 * lap)
  if (depth.length !== columns * 64) depth = new Float32Array(columns * 64)
  depth.fill(-Infinity)

  function plot(x: number, y: number, z: number, glyph: string, r: number, g: number, b: number) {
    const col = Math.round(cx + x * cos - z * sin)
    const row = Math.round(cy + y / 1.5)
    if (col < 0 || col >= columns || row < 0 || row >= depth.length / columns) return
    const cell = row * columns + col
    const distance = z * cos + x * sin
    if (distance <= depth[cell]) return
    depth[cell] = distance
    const ink =
      (Math.round((r * 31) / 255) << 11) |
      (Math.round((g * 63) / 255) << 5) |
      Math.round((b * 31) / 255)
    grid[cell * 4] = glyph.charCodeAt(0) - 32
    grid[cell * 4 + 1] = ink >> 8
    grid[cell * 4 + 2] = ink & 255
  }

  for (const f of fins) {
    const wave = Math.sin(beat + f.phase)
    const flute = Math.cos(f.pleat + 0.7 * f.reach * wave)
    const bend = f.reach ** 1.5
    const z = f.z + bend * (4.5 * wave + 1.8 * flute)
    const y = f.y + bend * (1.7 * wave + 0.65 * flute)
    // Project the local ray direction so the marks turn with the membrane.
    const screenDx = f.dx * cos - 0.045 * wave * sin
    const slope = f.dy / (Math.abs(screenDx) + 0.001)
    const line =
      Math.abs(slope) < 0.38 ? '-' : Math.abs(slope) > 1.8 ? '|' : slope * screenDx > 0 ? '\\' : '/'
    const ridge = 0.5 + 0.5 * flute
    const light = (0.24 + 0.44 * ridge + 0.13 * wave + (f.ray ? 0.16 : 0)) * (1 - 0.2 * bend)
    const glyph = f.ray ? line : ramp[Math.floor(light * (ramp.length - 1))]
    plot(f.x, y, z, glyph, 12 + 56 * light ** 2, 19 + 151 * light ** 2, 55 + 196 * light)
  }
  for (const p of body) {
    const facing = p.nz * cos + p.nx * sin
    const light = Math.min(
      1,
      Math.max(0, (0.68 * facing - 0.6 * p.ny - 0.22 * p.nx * cos) / Math.hypot(p.nx, p.ny, p.nz)),
    )
    const luster = light ** 3 * p.fleck
    const gill = Math.abs(p.x - 8 + 0.11 * p.y ** 2) < 0.55
    let glyph = gill
      ? ')'
      : ramp[Math.floor((0.22 + 0.6 * light + 0.17 * p.fleck) * (ramp.length - 1))]
    let r = 13 + luster * 64,
      g = 42 + light * 88 + luster * 64,
      b = 91 + light * 161
    if (p.eye) {
      glyph = p.eye === 3 ? '.' : 'o'
      r = p.eye === 3 ? 195 : p.eye === 1 ? 34 : 6
      g = p.eye === 3 ? 217 : p.eye === 1 ? 76 : 14
      b = p.eye === 3 ? 234 : p.eye === 1 ? 98 : 23
    }
    const bend = Math.max(0, -p.x / 14) ** 2 * Math.sin(beat - p.x * 0.12)
    plot(p.x, p.y, p.z + bend, glyph, r, g, b)
  }
}
