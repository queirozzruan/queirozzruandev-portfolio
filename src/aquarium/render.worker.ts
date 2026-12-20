import { rasterize } from './rasterize'

type Message =
  | { type: 'init'; atlas: Uint8ClampedArray; width: number; height: number; columns: number }
  | { type: 'frame'; scene: Uint8ClampedArray }

let render: ((scene: Uint8ClampedArray) => void) | undefined

self.onmessage = (event: MessageEvent<Message>) => {
  const message = event.data
  if (message.type === 'init') {
    const { width, height, columns, atlas } = message
    const canvas = new OffscreenCanvas(width, height)
    const ctx = canvas.getContext('2d', { alpha: false })
    const bloom = new OffscreenCanvas(width / 4, height / 4)
    const glow = bloom.getContext('2d')
    if (!ctx || !glow) throw new Error('Could not create aquarium worker canvas')
    const output = ctx.createImageData(width, height)
    output.data.fill(255)
    const previousScene = new Uint8ClampedArray(columns * 64 * 4).fill(255)
    render = (scene) => {
      rasterize(scene, atlas, output, columns, previousScene)
      ctx.putImageData(output, 0, 0)
      glow.clearRect(0, 0, bloom.width, bloom.height)
      glow.filter = 'blur(1px)'
      glow.drawImage(canvas, 0, 0, bloom.width, bloom.height)
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = 0.65
      ctx.drawImage(bloom, 0, 0, width, height)
      ctx.restore()
      const bitmap = canvas.transferToImageBitmap()
      self.postMessage(bitmap, { transfer: [bitmap] })
    }
  } else {
    render?.(message.scene)
  }
}
