import type { LoveType, FactorScores } from '../data/types'
import { FACTORS } from '../data/types'
import type { Lang } from '../data/types'

export function generateShareCard(
  loveType: LoveType,
  factorScores: FactorScores,
  lang: Lang,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 600
  canvas.height = 400
  const ctx = canvas.getContext('2d')!

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, 600, 400)
  gradient.addColorStop(0, loveType.color + '33')
  gradient.addColorStop(1, loveType.color + '99')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 600, 400)

  // Card border
  ctx.strokeStyle = loveType.color
  ctx.lineWidth = 4
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(10, 10, 580, 380, 20)
  } else {
    ctx.rect(10, 10, 580, 380)
  }
  ctx.stroke()

  // Emoji
  ctx.font = '48px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillStyle = '#000'
  ctx.fillText(loveType.emoji, 300, 70)

  // Type name
  ctx.font = 'bold 28px sans-serif'
  ctx.fillStyle = '#1a1a2e'
  const name = lang === 'ja' ? loveType.nameJa : loveType.nameEn
  ctx.fillText(name, 300, 110)

  // Tagline
  ctx.font = '16px sans-serif'
  ctx.fillStyle = '#444'
  const tagline = lang === 'ja' ? loveType.shortTaglineJa : loveType.shortTaglineEn
  ctx.fillText(tagline, 300, 140)

  // One-liner
  ctx.font = 'italic 14px sans-serif'
  ctx.fillStyle = '#666'
  ctx.fillText(`"${loveType.oneLinerEn}"`, 300, 170)

  // Factor bars
  const barX = 120
  const barWidth = 360
  const barHeight = 18
  let barY = 200

  for (const factor of FACTORS) {
    const score = factorScores[factor.id]
    const label = lang === 'ja' ? factor.labelJa : factor.labelEn

    ctx.font = '12px sans-serif'
    ctx.textAlign = 'right'
    ctx.fillStyle = '#333'
    ctx.fillText(label, barX - 10, barY + 14)

    // Bar background
    ctx.fillStyle = '#e0e0e0'
    ctx.fillRect(barX, barY, barWidth, barHeight)

    // Bar fill
    ctx.fillStyle = loveType.color
    ctx.fillRect(barX, barY, barWidth * (score / 100), barHeight)

    // Score text
    ctx.textAlign = 'left'
    ctx.fillStyle = '#333'
    ctx.font = '11px sans-serif'
    ctx.fillText(`${score}`, barX + barWidth + 8, barY + 14)

    barY += 24
  }

  // Footer
  ctx.textAlign = 'center'
  ctx.font = '12px sans-serif'
  ctx.fillStyle = '#888'
  ctx.fillText(
    lang === 'ja' ? '恋愛タイプ診断 Love Type Diagnosis' : 'Love Type Diagnosis',
    300,
    390,
  )

  return canvas
}

export function downloadShareCard(canvas: HTMLCanvasElement, filename: string = 'love-type-result.png') {
  const link = document.createElement('a')
  link.download = filename
  link.href = canvas.toDataURL('image/png')
  link.click()
}
