export function rasterize(
  scene: Uint8ClampedArray,
  atlas: Uint8ClampedArray,
  output: ImageData,
  columns: number,
  previousScene?: Uint8ClampedArray,
) {
  const rows = 64
  const cellWidth = 8
  const cellHeight = 12
  const pixels = output.data
  let offset = 0
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++, offset += 4) {
      // The output retains unchanged tiles, including the large areas of open water.
      if (
        previousScene &&
        scene[offset] === previousScene[offset] &&
        scene[offset + 1] === previousScene[offset + 1] &&
        scene[offset + 2] === previousScene[offset + 2]
      )
        continue
      const glyph = scene[offset]
      const ink = scene[offset + 1] * 256 + scene[offset + 2]
      const red = ((ink >> 11) * 255) / 31
      const green = (((ink >> 5) & 63) * 255) / 63
      const blue = ((ink & 31) * 255) / 31
      for (let y = 0; y < cellHeight; y++) {
        let dest = ((row * cellHeight + y) * output.width + col * cellWidth) * 4
        let mask = (y * 96 + glyph) * cellWidth * 4
        for (let x = 0; x < cellWidth; x++, dest += 4, mask += 4) {
          const light = atlas[mask] / 255
          pixels[dest] = red * light
          pixels[dest + 1] = green * light
          pixels[dest + 2] = blue * light
        }
      }
    }
  }
  previousScene?.set(scene)
}
