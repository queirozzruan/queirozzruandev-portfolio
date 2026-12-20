// Extend the original reef with quieter silhouettes at two different depths.
export function paintScenery(
  scene: Uint8ClampedArray,
  columns: number,
  rows: number,
  time: number,
) {
  const border = (columns - 192) / 2
  if (border < 2) return
  const current = (time * Math.PI * 2) / 22

  function cell(x: number, y: number, glyph: string, light: number, coral = false) {
    const col = Math.round(x)
    const row = Math.round(y)
    if (
      col < 0 ||
      col >= columns ||
      row < 0 ||
      row >= rows ||
      (col >= border && col < columns - border)
    )
      return
    const offset = (row * columns + col) * 4
    const ink = coral
      ? (Math.round(23 * light) << 11) | (Math.round(18 * light) << 5) | Math.round(20 * light)
      : (Math.round(14 * light) << 11) | (Math.round(35 * light) << 5) | Math.round(23 * light)
    scene[offset] = glyph.charCodeAt(0) - 32
    scene[offset + 1] = ink >> 8
    scene[offset + 2] = ink & 255
  }

  function rock(cx: number, floor: number, width: number, height: number, light: number) {
    for (let x = -width; x <= width; x++) {
      const top = floor - Math.sqrt(1 - (x / width) ** 2) * height + Math.sin(x * 0.9) * 0.6
      for (let y = Math.ceil(top); y <= floor; y++) {
        const grain = Math.sin(x * 127.1 + y * 311.7)
        const ridge = y - top < 1.3
        const shade = light * (ridge ? 1 : 0.25 + (0.3 * (grain + 1)) / 2)
        cell(cx + x, y, ridge ? '_' : grain > 0.4 ? ':' : '.', shade)
      }
    }
  }

  // Low sand ripples leave room for the fish above the reef.
  for (let x = 0; x < columns; x++) {
    const floor = 54 + 2 * Math.sin(x * 0.07)
    for (let y = Math.ceil(floor); y < rows; y++) {
      const ripple = Math.sin(y * 1.8 + x * 0.14 + Math.sin(x * 0.06) * 2)
      if (ripple > 0.5) cell(x, y, ripple > 0.95 ? '-' : '.', 0.07 + 0.09 * ripple)
    }
    if (x % 11 === 0) {
      const phase = (x * 0.073 + time / 22) % 1
      cell(x + Math.sin(current + x), phase * rows, '.', 0.12 * Math.sin(phase * Math.PI))
    }
  }

  for (const side of [0, 1]) {
    const origin = side === 0 ? 0 : columns - border
    const root = origin + border * (side === 0 ? 0.57 : 0.4)
    rock(root - 8, 55, 20, 6, 0.28)
    rock(root + 12, 58, 14, 4, 0.37)

    for (let arm = 0; arm < 17; arm++) {
      const length = 11 + 16 * (0.5 + 0.5 * Math.sin(arm * 8.3))
      const lean = (arm - 8) * 0.12
      let previousX = root + (arm - 8) * 1.1
      for (let segment = 0; segment < length; segment += 0.5) {
        const reach = segment / length
        const sway = Math.sin(current + arm * 0.43 - reach * 2) * reach ** 2 * 4
        const x = root + (arm - 8) * 1.1 + segment * lean + sway
        const slope = x - previousX
        const glyph = Math.abs(slope) < 0.14 ? '|' : slope > 0 ? '/' : '\\'
        const light = (0.18 + 0.28 * reach) * (0.7 + 0.3 * Math.cos(arm))
        cell(x, 53 - segment, reach > 0.93 ? 'o' : glyph, light)
        previousX = x
      }
    }

    // Small branching coral beside each rock; the branches share the same current.
    const coralRoot = origin + border * (side === 0 ? 0.19 : 0.81)
    for (let branch = -2; branch <= 2; branch++) {
      const height = 9 + 3 * Math.cos(branch)
      for (let step = 0; step <= height; step += 0.5) {
        const reach = step / height
        const x = coralRoot + branch * reach * 3 + Math.sin(current + side) * reach
        cell(
          x,
          54 - step,
          reach > 0.95 ? '*' : branch === 0 ? '|' : branch > 0 ? '/' : '\\',
          0.22 + reach * 0.17,
          true,
        )
        if (step > 3 && Math.floor(step * 2) % 6 === 0) {
          cell(x + Math.sign(branch || 1) * 1.5, 53 - step, '.', 0.3, true)
        }
      }
    }
  }
}
