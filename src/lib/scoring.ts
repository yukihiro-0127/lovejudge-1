import { FACTOR_IDS, TYPE_IDS } from '../data/types'
import type { FactorId, FactorScores, LoveTypeId, QuizAnswer, ComputedResult } from '../data/types'
import { QUESTIONS } from '../data/questions'
import { LOVE_TYPES } from '../data/loveTypes'

// ── Compute theoretical min/max for each factor ──
function computeFactorRange(factorId: FactorId): { min: number; max: number } {
  let positiveSum = 0
  let negativeSum = 0
  for (const q of QUESTIONS) {
    const w = q.weights[factorId] ?? 0
    if (w > 0) {
      positiveSum += w * 2 // max positive deviation
      negativeSum += w * -2 // max negative from this positive-weighted question
    } else if (w < 0) {
      negativeSum += w * 2 // w is negative, * 2 (positive dev) makes it more negative
      positiveSum += w * -2 // w is negative, * -2 makes it positive
    }
  }
  return { min: negativeSum, max: positiveSum }
}

const FACTOR_RANGES: Record<FactorId, { min: number; max: number }> = {} as Record<FactorId, { min: number; max: number }>
for (const fid of FACTOR_IDS) {
  FACTOR_RANGES[fid] = computeFactorRange(fid)
}

/**
 * Compute raw factor scores from answers.
 * Each answer is center-coded: x = value - 3 (range -2..+2)
 * factorRaw = Σ (weight_i * x_i)
 */
export function computeRawFactorScores(answers: QuizAnswer[]): Record<FactorId, number> {
  const raw: Record<FactorId, number> = {
    avoidance: 0, anxiety: 0, chase: 0, stability: 0,
    novelty: 0, care: 0, leadership: 0, boundary: 0,
  }

  const answerMap = new Map(answers.map((a) => [a.questionId, a.value]))

  for (const q of QUESTIONS) {
    const value = answerMap.get(q.id)
    if (value == null) continue
    const x = value - 3 // center-code
    for (const [factorId, weight] of Object.entries(q.weights)) {
      raw[factorId as FactorId] += weight * x
    }
  }

  return raw
}

/**
 * Normalize raw factor scores to 0-100 using pre-computed ranges.
 */
export function normalizeFactorScores(raw: Record<FactorId, number>): FactorScores {
  const normalized: FactorScores = {} as FactorScores
  for (const fid of FACTOR_IDS) {
    const { min, max } = FACTOR_RANGES[fid]
    const range = max - min
    if (range === 0) {
      normalized[fid] = 50
    } else {
      normalized[fid] = Math.round(((raw[fid] - min) / range) * 100)
    }
    // Clamp
    normalized[fid] = Math.max(0, Math.min(100, normalized[fid]))
  }
  return normalized
}

/**
 * Compute type scores using cosine similarity between user factors and
 * each type's prototype vector.
 */
export function computeTypeScores(userFactors: FactorScores): Record<LoveTypeId, number> {
  const scores: Record<LoveTypeId, number> = {} as Record<LoveTypeId, number>

  for (const loveType of LOVE_TYPES) {
    scores[loveType.id] = cosineSimilarity(userFactors, loveType.prototype)
  }

  return scores
}

function cosineSimilarity(a: FactorScores, b: FactorScores): number {
  let dotProduct = 0
  let magA = 0
  let magB = 0

  for (const fid of FACTOR_IDS) {
    dotProduct += a[fid] * b[fid]
    magA += a[fid] ** 2
    magB += b[fid] ** 2
  }

  magA = Math.sqrt(magA)
  magB = Math.sqrt(magB)

  if (magA === 0 || magB === 0) return 0
  return dotProduct / (magA * magB)
}

/**
 * Determine final type and runner-up types from type scores.
 */
export function determineFinalType(
  typeScores: Record<LoveTypeId, number>,
): { finalType: LoveTypeId; runnerUpTypes: LoveTypeId[] } {
  const sorted = [...TYPE_IDS].sort((a, b) => typeScores[b] - typeScores[a])
  return {
    finalType: sorted[0],
    runnerUpTypes: sorted.slice(1, 3),
  }
}

/**
 * Get top N contributing factors sorted by score.
 */
export function getTopFactors(scores: FactorScores, n: number = 3): FactorId[] {
  return [...FACTOR_IDS]
    .sort((a, b) => scores[b] - scores[a])
    .slice(0, n)
}

/**
 * Full pipeline: answers → computed result
 */
export function computeResult(answers: QuizAnswer[]): ComputedResult {
  const raw = computeRawFactorScores(answers)
  const factorScores = normalizeFactorScores(raw)
  const typeScores = computeTypeScores(factorScores)
  const { finalType, runnerUpTypes } = determineFinalType(typeScores)

  return { factorScores, typeScores, finalType, runnerUpTypes }
}

/**
 * Consistency check: detect contradictory answers.
 * Returns a score 0-100 where 100 = perfectly consistent.
 */
export function checkConsistency(answers: QuizAnswer[]): number {
  // Compare question pairs that share factors with opposite weights
  const pairChecks: { q1: number; q2: number; expectSameDirection: boolean }[] = [
    { q1: 1, q2: 11, expectSameDirection: true },   // both Anxiety +2
    { q1: 4, q2: 5, expectSameDirection: false },    // Stability +2 vs Novelty +2
    { q1: 2, q2: 21, expectSameDirection: false },   // Avoidance +2 vs Avoidance -2
    { q1: 6, q2: 24, expectSameDirection: true },    // both Care +2
    { q1: 7, q2: 22, expectSameDirection: true },    // both Leadership +2, Stability +1/+2
    { q1: 9, q2: 23, expectSameDirection: true },    // both Chase +2
  ]

  const answerMap = new Map(answers.map((a) => [a.questionId, a.value]))
  let consistent = 0

  for (const pair of pairChecks) {
    const v1 = answerMap.get(pair.q1)
    const v2 = answerMap.get(pair.q2)
    if (v1 == null || v2 == null) continue

    const sameDirection = (v1 >= 3 && v2 >= 3) || (v1 <= 3 && v2 <= 3)
    if (pair.expectSameDirection === sameDirection) {
      consistent++
    }
  }

  return Math.round((consistent / pairChecks.length) * 100)
}
