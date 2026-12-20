const directory = import.meta.env.BASE_URL + 'clownfish/lap/'

export async function readPixels(
  file: string,
  signal: AbortSignal,
  width?: number,
  height?: number,
) {
  const response = await fetch(directory + file, { signal })
  if (!response.ok) throw new Error(file)
  const image = await createImageBitmap(await response.blob(), { colorSpaceConversion: 'none' })
  const surface = document.createElement('canvas')
  surface.width = width ?? image.width
  surface.height = height ?? image.height
  try {
    const ctx = surface.getContext('2d')
    if (!ctx) throw new Error('Could not create an image decoding canvas')
    ctx.drawImage(image, 0, 0, surface.width, surface.height)
    return ctx.getImageData(0, 0, surface.width, surface.height).data
  } finally {
    image.close()
  }
}
