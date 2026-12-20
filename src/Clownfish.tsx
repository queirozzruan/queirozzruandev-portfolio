import type { Translation } from './translations'
import { useEffect, useRef, useState } from 'react'

import { paintScenery } from './aquariumScenery'
import { paintBetta } from './betta'

const directory = import.meta.env.BASE_URL + 'clownfish/lap/'
const sourceColumns = 192
const rows = 64
const cellWidth = 8
const cellHeight = 12
const fps = 30
const seconds = 22

// Two sparse bubble trails rise from different depths behind the reef.
function paintBubbles(scene: Uint8ClampedArray, columns: number, time: number) {
  for (let i = 0; i < 11; i++) {
    const near = i % 3 === 0
    const phase = (time / seconds * (near ? 2 : 1) + i * 0.382) % 1
    const drift = Math.sin(phase * Math.PI * 3 + i) * (near ? 2 : 1)
    const col = Math.round((near ? 0.2 : 0.8) * columns + drift + phase * 5 + 2 * Math.sin(i * 2))
    const row = Math.round((near ? 51 : 43) - phase * 40)
    const offset = (row * columns + col) * 4
    if (scene[offset] !== 0) continue

    const fade = Math.min(1, phase * 8, (1 - phase) * 8) * (near ? 1 : 0.55)
    const ink = (Math.round(10 * fade) << 11) | (Math.round(29 * fade) << 5) | Math.round(17 * fade)
    scene[offset] = (near ? 'o' : '.').charCodeAt(0) - 32
    scene[offset + 1] = ink >> 8
    scene[offset + 2] = ink & 255
  }
}

async function readPixels(file: string, signal: AbortSignal, width?: number, height?: number) {
  const response = await fetch(directory + file, { signal })
  if (!response.ok) throw new Error(file)
  const image = await createImageBitmap(await response.blob(), { colorSpaceConversion: 'none' })
  const surface = document.createElement('canvas')
  surface.width = width ?? image.width
  surface.height = height ?? image.height
  const ctx = surface.getContext('2d')!
  ctx.drawImage(image, 0, 0, surface.width, surface.height)
  image.close()
  return ctx.getImageData(0, 0, surface.width, surface.height).data
}

export default function Clownfish({ text }: { text: Translation }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [columns, setColumns] = useState(sourceColumns)

  useEffect(() => {
    const lane = canvasRef.current?.parentElement
    if (!lane) return
    const observer = new ResizeObserver(([entry]) => {
      // Keep the reef at its original scale; wider screens reveal more water.
      setColumns(Math.max(sourceColumns, Math.round(entry.contentRect.width / 380 * 96 / 2) * 2))
    })
    observer.observe(lane)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: false })
    if (!ctx || !canvas) return
    const stop = new AbortController()
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const pages = new Map<number, Uint8ClampedArray>()
    const pending = new Set<number>()
    let request = 0

    // Each PNG contains one second of character IDs and RGB565 ink colors.
    async function preload(second: number) {
      if (pending.has(second) || pages.has(second)) return
      pending.add(second)
      try {
        pages.set(second, await readPixels(second + '.png', stop.signal))
      } catch {
        // Keep the last rendered frame during a temporary network failure.
      } finally {
        pending.delete(second)
      }
    }

    async function start() {
      const [atlas] = await Promise.all([
        readPixels('glyphs.png', stop.signal, 96 * cellWidth, cellHeight),
        preload(0),
      ])
      if (stop.signal.aborted || !ctx || !canvas) return
      const output = ctx.createImageData(canvas.width, canvas.height)
      const pixels = output.data
      pixels.fill(255)
      const bloom = document.createElement('canvas')
      bloom.width = canvas.width / 4
      bloom.height = canvas.height / 4
      const glow = bloom.getContext('2d')!
      const scene = new Uint8ClampedArray(rows * columns * 4)
      let elapsed = 0
      let lastTime = 0
      let painted = -1
      function tick(now: number) {
        if (stop.signal.aborted || !ctx) return
        const frame = Math.floor(elapsed * fps / 1000) % (seconds * fps)
        const second = Math.floor(frame / fps)
        const page = pages.get(second)
        if (!page) void preload(second)
        if (!motion.matches) void preload((second + 1) % seconds)
        if (page && frame !== painted) {
          scene.fill(0)
          paintScenery(scene, columns, rows, frame / fps)
          const sourceFrame = (frame % fps) * sourceColumns * rows * 4
          const border = (columns - sourceColumns) / 2
          for (let row = 0; row < rows; row++) {
            const source = sourceFrame + row * sourceColumns * 4
            scene.set(page.subarray(source, source + sourceColumns * 4), (row * columns + border) * 4)
          }
          paintBubbles(scene, columns, frame / fps)
          paintBetta(scene, columns, frame / fps)
          let offset = 0
          for (let row = 0; row < rows; row++) {
            for (let col = 0; col < columns; col++, offset += 4) {
              const glyph = scene[offset]
              const ink = scene[offset + 1] * 256 + scene[offset + 2]
              const red = (ink >> 11) * 255 / 31
              const green = ((ink >> 5) & 63) * 255 / 63
              const blue = (ink & 31) * 255 / 31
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
          ctx.putImageData(output, 0, 0)
          glow.drawImage(ctx.canvas, 0, 0, bloom.width, bloom.height)
          ctx.save()
          ctx.globalCompositeOperation = 'lighter'
          ctx.globalAlpha = 0.65
          ctx.filter = 'blur(4px)'
          ctx.drawImage(bloom, 0, 0, output.width, output.height)
          ctx.restore()
          painted = frame
        }
        if (page && !motion.matches && !document.hidden && lastTime) elapsed += Math.min(now - lastTime, 100)
        lastTime = now
        request = requestAnimationFrame(tick)
      }
      request = requestAnimationFrame(tick)
    }
    void start().catch(() => {})
    return () => {
      stop.abort()
      cancelAnimationFrame(request)
    }
  }, [columns])

  return (
    <figure className="ascii-study">
      <div className="swim-lane">
        <canvas ref={canvasRef} width={columns * cellWidth} height={rows * cellHeight}
          role="img" aria-label={text.scene} />
      </div>
      <figcaption>
        <a href="https://github.com/sapozhkov/ascii-lab-public/blob/main/01-clownfish/clownfish.py">{text.credit}</a>
      </figcaption>
    </figure>
  )
}
