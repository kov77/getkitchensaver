import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { create, type Font } from 'fontkit'

export type TextStyle = {
  font: Font
  size: number
  lineHeight: number
  color: string
  opacity?: number
}

export type TextBlock = {
  lines: ReadonlyArray<string>
  height: number
}

const fontDirectory = join(process.cwd(), 'node_modules/@fontsource-variable')

const loadFont = (file: string, variation: Record<string, number>): Font => {
  const font = create(readFileSync(join(fontDirectory, file)))
  if (!('layout' in font)) throw new Error(`${file} is a font collection`)
  return font.getVariation(variation)
}

export const fonts = {
  display: loadFont('fraunces/files/fraunces-latin-soft-normal.woff2', {
    wght: 650,
    SOFT: 100,
  }),
  body: loadFont('inter/files/inter-latin-wght-normal.woff2', { wght: 500 }),
}

const measure = (text: string, style: TextStyle): number =>
  (style.font.layout(text).advanceWidth * style.size) / style.font.unitsPerEm

export const wrapText = (
  text: string,
  style: TextStyle,
  maxWidth: number,
): TextBlock => {
  const lines: Array<string> = []
  let current = ''
  for (const word of text.split(/\s+/)) {
    const candidate = current ? `${current} ${word}` : word
    if (current && measure(candidate, style) > maxWidth) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
  }
  if (current) lines.push(current)
  return { lines, height: lines.length * style.size * style.lineHeight }
}

export const fixedLines = (
  lines: ReadonlyArray<string>,
  style: TextStyle,
): TextBlock => ({
  lines,
  height: lines.length * style.size * style.lineHeight,
})

export const textToSvg = (
  block: TextBlock,
  style: TextStyle,
  left: number,
  top: number,
): string => {
  const scale = style.size / style.font.unitsPerEm
  const ascent = style.font.ascent * scale
  const leading = (style.size * style.lineHeight - style.size) / 2
  const paths = block.lines.map((line, lineIndex) => {
    const run = style.font.layout(line)
    const baseline =
      top + leading + ascent + lineIndex * style.size * style.lineHeight
    let penX = 0
    const glyphs = run.glyphs.map((glyph, glyphIndex) => {
      const position = run.positions[glyphIndex]
      const offsetX = penX + (position?.xOffset ?? 0)
      const offsetY = position?.yOffset ?? 0
      penX += position?.xAdvance ?? glyph.advanceWidth
      const outline = glyph.path.toSVG()
      return outline
        ? `<path transform="translate(${offsetX} ${offsetY})" d="${outline}"/>`
        : ''
    })
    return `<g transform="translate(${left} ${baseline}) scale(${scale} ${-scale})">${glyphs.join('')}</g>`
  })
  const opacity =
    style.opacity === undefined ? '' : ` opacity="${style.opacity}"`
  return `<g fill="${style.color}"${opacity}>${paths.join('')}</g>`
}
