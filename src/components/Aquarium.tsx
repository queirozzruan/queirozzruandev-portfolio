import type { Translation } from '../i18n/translations'
import { useEffect, useRef, useState } from 'react'

import { paintBetta } from '../aquarium/betta'

import { rasterize } from '../aquarium/rasterize'
import { readPixels } from '../aquarium/readPixels'
const minimumColumns = 192
const panoramaColumns = 640
const rows = 64
const cellWidth = 8
const cellHeight = 12
const fps = 30
const seconds = 22

// Two sparse bubble trails rise from different depths behind the reef.
function paintBubbles(scene: Uint8ClampedArray, columns: number, time: number) {
  for (let i = 0; i < 11; i++) {
    const near = i % 3 === 0
    const phase = ((time / seconds) * (near ? 2 : 1) + i * 0.382) % 1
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

export default function Aquarium({ text }: { text: Translation }) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [measuredColumns, setMeasuredColumns] = useState<number | null>(null)

  useEffect(() => {
    const lane = canvasRef.current?.parentElement
    if (!lane) return
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width
      const sceneHeight = Math.min(460, 380 + Math.max(0, width - 1920) / 8)
      // Keep the reef at its original scale; wider screens reveal more water.
      setMeasuredColumns(
        Math.min(
          panoramaColumns,
          Math.max(minimumColumns, Math.round(((width / sceneHeight) * 96) / 2) * 2),
        ),
      )
    })
    observer.observe(lane)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (measuredColumns === null) return
    const columns = measuredColumns
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: false })
    if (!ctx || !canvas) return
    const sourceColumns = columns > minimumColumns ? panoramaColumns : minimumColumns
    const directory = sourceColumns === panoramaColumns ? 'panorama' : 'lap'
    setStatus('loading')
    let hasRendered = false
    const stop = new AbortController()
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const pages = new Map<number, Uint8ClampedArray>()
    const pending = new Set<number>()
    const retryAfter = new Map<number, number>()
    let removeListeners = () => {}
    let request = 0
    let worker: Worker | undefined
    let workerBusy = false

    // Each lossless WebP contains one second of character IDs and RGB565 ink colors.
    async function preload(second: number) {
      if (stop.signal.aborted || pending.has(second) || pages.has(second)) return
      if (performance.now() < (retryAfter.get(second) ?? 0)) return
      pending.add(second)
      try {
        const pixels = await readPixels(second + '.webp', stop.signal, { directory })
        if (stop.signal.aborted) return
        const expectedLength = sourceColumns * rows * fps * 4
        if (pixels.length !== expectedLength) throw new Error('Invalid aquarium frame page')
        pages.set(second, pixels)
        retryAfter.delete(second)
      } catch {
        if (!stop.signal.aborted && !hasRendered) setStatus('error')
        // Wait before retrying a failed download, keeping the last good frame.
        retryAfter.set(second, performance.now() + 3000)
      } finally {
        pending.delete(second)
      }
    }

    async function start() {
      const [atlas] = await Promise.all([
        readPixels('glyphs.png', stop.signal, { width: 96 * cellWidth, height: cellHeight }),
        preload(0),
      ])
      if (stop.signal.aborted || !ctx || !canvas) return
      const output = ctx.createImageData(canvas.width, canvas.height)
      const pixels = output.data
      pixels.fill(255)
      const previousScene = new Uint8ClampedArray(rows * columns * 4).fill(255)
      const bloom = document.createElement('canvas')
      bloom.width = canvas.width / 4
      bloom.height = canvas.height / 4
      const bloomContext = bloom.getContext('2d')
      if (!bloomContext) return
      const glow = bloomContext
      if (typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined') {
        worker = new Worker(new URL('../aquarium/render.worker.ts', import.meta.url), {
          type: 'module',
        })
        worker.postMessage({
          type: 'init',
          atlas,
          width: canvas.width,
          height: canvas.height,
          columns,
        })
        worker.onmessage = (event: MessageEvent<ImageBitmap>) => {
          const bitmap = event.data
          if (!stop.signal.aborted) {
            ctx.drawImage(bitmap, 0, 0)
            if (!hasRendered) {
              hasRendered = true
              setStatus('ready')
            }
          }
          bitmap.close()
          workerBusy = false
        }
        worker.onerror = (event) => {
          event.preventDefault()
          worker?.terminate()
          worker = undefined
          workerBusy = false
          painted = -1
          resume()
        }
      }
      const scene = new Uint8ClampedArray(rows * columns * 4)
      let elapsed = 0
      let lastTime = 0
      let painted = -1
      function tick(now: number) {
        if (stop.signal.aborted || !ctx) return
        const frame = Math.floor((elapsed * fps) / 1000) % (seconds * fps)
        const second = Math.floor(frame / fps)
        const page = pages.get(second)
        if (!page) void preload(second)
        if (!motion.matches && !document.hidden) void preload((second + 1) % seconds)
        // A sliding cache holds at most three decoded seconds, rather than the full lap.
        for (const cachedSecond of pages.keys()) {
          if (
            cachedSecond !== second &&
            cachedSecond !== (second + 1) % seconds &&
            cachedSecond !== (second + seconds - 1) % seconds
          ) {
            pages.delete(cachedSecond)
          }
        }
        if (page && frame !== painted) {
          scene.fill(0)
          const sourceFrame = (frame % fps) * sourceColumns * rows * 4
          const sourceLeft = (sourceColumns - columns) / 2
          for (let row = 0; row < rows; row++) {
            const source = sourceFrame + (row * sourceColumns + sourceLeft) * 4
            scene.set(page.subarray(source, source + columns * 4), row * columns * 4)
          }
          paintBubbles(scene, columns, frame / fps)
          paintBetta(scene, columns, frame / fps)
          if (worker) {
            if (!workerBusy) {
              workerBusy = true
              const copy = scene.slice()
              worker.postMessage({ type: 'frame', scene: copy }, [copy.buffer])
            }
          } else {
            rasterize(scene, atlas, output, columns, previousScene)
            ctx.putImageData(output, 0, 0)
            glow.clearRect(0, 0, bloom.width, bloom.height)
            glow.filter = 'blur(1px)'
            glow.drawImage(ctx.canvas, 0, 0, bloom.width, bloom.height)
            ctx.save()
            ctx.globalCompositeOperation = 'lighter'
            ctx.globalAlpha = 0.65
            ctx.drawImage(bloom, 0, 0, output.width, output.height)
            ctx.restore()
          }
          if (!worker && !hasRendered) {
            hasRendered = true
            setStatus('ready')
          }
          painted = frame
        }
        if (page && !motion.matches && !document.hidden && lastTime)
          elapsed += Math.min(now - lastTime, 100)
        lastTime = now
        if (!document.hidden && !motion.matches) request = requestAnimationFrame(tick)
      }
      function resume() {
        cancelAnimationFrame(request)
        lastTime = 0
        if (!document.hidden) request = requestAnimationFrame(tick)
      }
      document.addEventListener('visibilitychange', resume)
      motion.addEventListener('change', resume)
      removeListeners = () => {
        document.removeEventListener('visibilitychange', resume)
        motion.removeEventListener('change', resume)
      }
      resume()
    }
    void start().catch((error: unknown) => {
      if (!stop.signal.aborted) {
        setStatus('error')
        console.warn('Could not load the ASCII aquarium', error)
      }
    })
    return () => {
      removeListeners()
      worker?.terminate()
      stop.abort()
      cancelAnimationFrame(request)
    }
  }, [measuredColumns])

  return (
    <figure className="ascii-study">
      <div className="swim-lane" aria-busy={status === 'loading'}>
        {status !== 'ready' && (
          <div className="aquarium-loader" role="status">
            <span className="loading-fish" aria-hidden="true">
              &lt;°)))&gt;&lt;
            </span>
            <span>{status === 'error' ? text.aquariumError : text.aquariumLoading}</span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          width={(measuredColumns ?? minimumColumns) * cellWidth}
          height={rows * cellHeight}
          role="img"
          aria-label={text.scene}
        />
      </div>
      <figcaption>
        <a href="https://github.com/sapozhkov/ascii-lab-public/blob/main/01-clownfish/clownfish.py">
          {text.credit}
        </a>
      </figcaption>
    </figure>
  )
}
