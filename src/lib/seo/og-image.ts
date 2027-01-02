import { join } from 'node:path'
import sharp from 'sharp'
import { site } from '../../config/site'
import {
  fixedLines,
  fonts,
  textToSvg,
  wrapText,
  type TextStyle,
} from './vector-text'

const width = 1200
const height = 630
const phoneHeight = 560
const bezel = 12

const panelText = '#F8ECD6'
const textLeft = 72
const textWidth = 540

const sprigPaths = `
    <path d="M12 54c10-9 19-19 26-30 3-5 7-10 12-14" fill="none" stroke="${panelText}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M0 0c7-4.2 16-4.2 22 0-6 4.2-15 4.2-22 0z" transform="translate(21 45) rotate(-120)"/>
    <path d="M0 0c7-4.2 16-4.2 22 0-6 4.2-15 4.2-22 0z" transform="translate(23 44) rotate(-14)"/>
    <path d="M0 0c7-4.2 16-4.2 22 0-6 4.2-15 4.2-22 0z" transform="translate(32 32) rotate(-124)"/>
    <path d="M0 0c7-4.2 16-4.2 22 0-6 4.2-15 4.2-22 0z" transform="translate(34 31) rotate(-18)"/>
    <path d="M0 0c6-3.8 14-3.8 19 0-5 3.8-13 3.8-19 0z" transform="translate(44 17) rotate(-48)"/>`

const wordmarkStyle: TextStyle = {
  font: fonts.display,
  size: 34,
  lineHeight: 1,
  color: panelText,
}

const headlineStyle: TextStyle = {
  font: fonts.display,
  size: 64,
  lineHeight: 1.08,
  color: panelText,
}

const statusStyle: TextStyle = {
  font: fonts.body,
  size: 22,
  lineHeight: 1.35,
  color: panelText,
  opacity: 0.82,
}

export type OgHeadline = string | ReadonlyArray<string>

const headlineSizes = [64, 56, 50] as const
const smallestHeadlineSize = 50
const maxHeadlineLines = 4
const headlineAreaTop = 128

const layoutHeadlineAt = (headline: OgHeadline, size: number) => {
  const style = { ...headlineStyle, size }
  const block =
    typeof headline === 'string'
      ? wrapText(headline, style, textWidth)
      : fixedLines(
          headline.flatMap((line) => wrapText(line, style, textWidth).lines),
          style,
        )
  return { style, block }
}

const layoutHeadline = (headline: OgHeadline) => {
  const layouts = headlineSizes.map((size) => layoutHeadlineAt(headline, size))
  const intendedLines =
    typeof headline === 'string' ? maxHeadlineLines : headline.length
  return (
    layouts.find((layout) => layout.block.lines.length <= intendedLines) ??
    layouts.find((layout) => layout.block.lines.length <= maxHeadlineLines) ??
    layoutHeadlineAt(headline, smallestHeadlineSize)
  )
}

const panelSvg = (headline: OgHeadline) => {
  const { style: fittedStyle, block: headlineBlock } = layoutHeadline(headline)
  const statusBlock = fixedLines(site.status.split(' · '), statusStyle)
  const statusTop = height - 72 - statusBlock.height
  const headlineAreaBottom = statusTop - 24
  const headlineTop = Math.round(
    headlineAreaTop +
      (headlineAreaBottom - headlineAreaTop - headlineBlock.height) / 2,
  )
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="${width}" height="${height}" fill="#FAF1E8"/>
    <path d="M0 0H720C640 160 640 470 700 630H0Z" fill="#4A491C"/>
    <g transform="translate(${textLeft - 4} 52) scale(0.78)" fill="${panelText}">${sprigPaths}</g>
    ${textToSvg(fixedLines([site.name], wordmarkStyle), wordmarkStyle, textLeft + 54, 66)}
    ${textToSvg(headlineBlock, fittedStyle, textLeft, headlineTop)}
    ${textToSvg(statusBlock, statusStyle, textLeft, statusTop)}
  </svg>`
}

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

export const renderOgImage = async (
  screenshot: string,
  headline: OgHeadline,
): Promise<Buffer> => {
  const screenshotPath = join(process.cwd(), 'assets/app-screens', screenshot)
  const { phone, phoneWidth } = await framedScreenshot(screenshotPath)
  return sharp(Buffer.from(panelSvg(headline)))
    .composite([
      {
        input: phone,
        left: Math.round(912 - phoneWidth / 2),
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
