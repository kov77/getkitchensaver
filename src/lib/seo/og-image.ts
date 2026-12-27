import { join } from 'node:path'
import sharp from 'sharp'

const width = 1200
const height = 630
const phoneHeight = 560
const bezel = 12

const sprig = `
  <g transform="translate(150 150) scale(5)" fill="#F8ECD6">
    <path d="M12 54c10-9 19-19 26-30 3-5 7-10 12-14" fill="none" stroke="#F8ECD6" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M0 0c7-4.2 16-4.2 22 0-6 4.2-15 4.2-22 0z" transform="translate(21 45) rotate(-120)"/>
    <path d="M0 0c7-4.2 16-4.2 22 0-6 4.2-15 4.2-22 0z" transform="translate(23 44) rotate(-14)"/>
    <path d="M0 0c7-4.2 16-4.2 22 0-6 4.2-15 4.2-22 0z" transform="translate(32 32) rotate(-124)"/>
    <path d="M0 0c7-4.2 16-4.2 22 0-6 4.2-15 4.2-22 0z" transform="translate(34 31) rotate(-18)"/>
    <path d="M0 0c6-3.8 14-3.8 19 0-5 3.8-13 3.8-19 0z" transform="translate(44 17) rotate(-48)"/>
  </g>`

const background = `
  <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="${width}" height="${height}" fill="#FAF1E8"/>
    <path d="M0 0H720C640 160 640 470 700 630H0Z" fill="#4A491C"/>
    ${sprig}
  </svg>`

const roundedMask = (maskWidth: number, maskHeight: number, radius: number) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${maskWidth}" height="${maskHeight}"><rect width="${maskWidth}" height="${maskHeight}" rx="${radius}" fill="#fff"/></svg>`,
  )

const framedScreenshot = async (screenshotPath: string) => {
  const screenHeight = phoneHeight - bezel * 2
  const screen = await sharp(screenshotPath)
    .resize({ height: screenHeight })
    .toBuffer({ resolveWithObject: true })
  const screenWidth = screen.info.width
  const roundedScreen = await sharp(screen.data)
    .composite([
      { input: roundedMask(screenWidth, screenHeight, 34), blend: 'dest-in' },
    ])
    .png()
    .toBuffer()
  const phoneWidth = screenWidth + bezel * 2
  const frame = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${phoneWidth}" height="${phoneHeight}"><rect width="${phoneWidth}" height="${phoneHeight}" rx="46" fill="#1F1D17"/></svg>`,
  )
  const phone = await sharp(frame)
    .composite([{ input: roundedScreen, left: bezel, top: bezel }])
    .png()
    .toBuffer()
  return { phone, phoneWidth }
}

export const renderOgImage = async (screenshot: string): Promise<Buffer> => {
  const screenshotPath = join(process.cwd(), 'assets/app-screens', screenshot)
  const { phone, phoneWidth } = await framedScreenshot(screenshotPath)
  return sharp(Buffer.from(background))
    .composite([
      {
        input: phone,
        left: Math.round(880 - phoneWidth / 2),
        top: Math.round((height - phoneHeight) / 2),
      },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer()
}

export const renderAppleTouchIcon = async (svg: string): Promise<Buffer> =>
  sharp(Buffer.from(svg), { density: 400 })
    .resize(180, 180)
    .flatten({ background: '#4A491C' })
    .png({ compressionLevel: 9 })
    .toBuffer()
