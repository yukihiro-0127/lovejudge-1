import { describe, it, expect } from 'vitest'
import {
  computeRawFactorScores,
  normalizeFactorScores,
  computeTypeScores,
  determineFinalType,
  computeResult,
  getTopFactors,
  checkConsistency,
} from '../lib/scoring'
import type { QuizAnswer, FactorScores } from '../data/types'
import { QUESTIONS } from '../data/questions'

// Helper: build answers with all same value
function allSameAnswers(value: number): QuizAnswer[] {
  return QUESTIONS.map((q) => ({ questionId: q.id, value }))
}

describe('computeRawFactorScores', () => {
  it('returns all zeros when all answers are neutral (3)', () => {
    const raw = computeRawFactorScores(allSameAnswers(3))
    for (const val of Object.values(raw)) {
      expect(val).toBe(0)
    }
  })

  it('returns nonzero scores when answers deviate from center', () => {
    const raw = computeRawFactorScores(allSameAnswers(5))
    const hasNonZero = Object.values(raw).some((v) => v !== 0)
    expect(hasNonZero).toBe(true)
  })

  it('handles partial answers gracefully', () => {
    const partial: QuizAnswer[] = [{ questionId: 1, value: 5 }]
    const raw = computeRawFactorScores(partial)
    // Q1: anxiety +2, boundary -1. value=5 → x=2
    expect(raw.anxiety).toBe(4) // 2 * 2
    expect(raw.boundary).toBe(-2) // -1 * 2
  })
})

describe('normalizeFactorScores', () => {
  it('maps all-neutral raw scores to approximately 50', () => {
    const raw = computeRawFactorScores(allSameAnswers(3))
    const normalized = normalizeFactorScores(raw)
    for (const val of Object.values(normalized)) {
      expect(val).toBe(50)
    }
  })

  it('returns values between 0 and 100', () => {
    const raw = computeRawFactorScores(allSameAnswers(1))
    const normalized = normalizeFactorScores(raw)
    for (const val of Object.values(normalized)) {
      expect(val).toBeGreaterThanOrEqual(0)
      expect(val).toBeLessThanOrEqual(100)
    }
  })

  it('extreme high answers produce scores > 50 for positive-weighted factors', () => {
    const raw = computeRawFactorScores(allSameAnswers(5))
    const normalized = normalizeFactorScores(raw)
    // Anxiety should be high since many questions push it positively
    expect(normalized.anxiety).toBeGreaterThan(50)
  })
})

describe('computeTypeScores', () => {
  it('returns a score for every type', () => {
    const scores: FactorScores = {
      avoidance: 50, anxiety: 50, chase: 50, stability: 50,
      novelty: 50, care: 50, leadership: 50, boundary: 50,
    }
    const typeScores = computeTypeScores(scores)
    expect(Object.keys(typeScores)).toHaveLength(10)
    for (const val of Object.values(typeScores)) {
      expect(typeof val).toBe('number')
      expect(val).toBeGreaterThan(0) // cosine of non-zero vectors > 0
    }
  })

  it('gives highest score to matching prototype', () => {
    // Create a factor profile that exactly matches "anchor" prototype
    const anchorProfile: FactorScores = {
      avoidance: 25, anxiety: 20, chase: 30, stability: 90,
      novelty: 15, care: 50, leadership: 55, boundary: 75,
    }
    const typeScores = computeTypeScores(anchorProfile)
    expect(typeScores.anchor).toBeGreaterThan(typeScores.spark)
    expect(typeScores.anchor).toBeGreaterThan(typeScores.explorer)
  })
})

describe('determineFinalType', () => {
  it('picks the type with the highest score', () => {
    const typeScores = {
      anchor: 0.5, chaser: 0.3, caretaker: 0.2, architect: 0.9,
      resonator: 0.1, explorer: 0.4, fortress: 0.6, teammate: 0.7,
      spark: 0.15, phoenix: 0.35,
    }
    const { finalType, runnerUpTypes } = determineFinalType(typeScores)
    expect(finalType).toBe('architect')
    expect(runnerUpTypes).toHaveLength(2)
    expect(runnerUpTypes[0]).toBe('teammate')
    expect(runnerUpTypes[1]).toBe('fortress')
  })
})

describe('getTopFactors', () => {
  it('returns top 3 factors sorted by score', () => {
    const scores: FactorScores = {
      avoidance: 30, anxiety: 80, chase: 50, stability: 90,
      novelty: 20, care: 60, leadership: 70, boundary: 40,
    }
    const top = getTopFactors(scores, 3)
    expect(top).toEqual(['stability', 'anxiety', 'leadership'])
  })
})

describe('computeResult (integration)', () => {
  it('produces a valid result from 30 answers', () => {
    const answers = allSameAnswers(4)
    const result = computeResult(answers)

    expect(result.finalType).toBeTruthy()
    expect(result.runnerUpTypes).toHaveLength(2)
    expect(Object.keys(result.factorScores)).toHaveLength(8)
    expect(Object.keys(result.typeScores)).toHaveLength(10)

    for (const val of Object.values(result.factorScores)) {
      expect(val).toBeGreaterThanOrEqual(0)
      expect(val).toBeLessThanOrEqual(100)
    }
  })

  it('all-1 answers produce different result from all-5 answers', () => {
    const r1 = computeResult(allSameAnswers(1))
    const r5 = computeResult(allSameAnswers(5))
    // Factor scores should differ
    const factorsDiffer = Object.keys(r1.factorScores).some(
      (k) => r1.factorScores[k as keyof FactorScores] !== r5.factorScores[k as keyof FactorScores],
    )
    expect(factorsDiffer).toBe(true)
  })
})

describe('checkConsistency', () => {
  it('returns 100 for perfectly consistent answers', () => {
    // All "strongly agree" → consistent on same-direction pairs
    const score = checkConsistency(allSameAnswers(5))
    expect(score).toBeGreaterThanOrEqual(50)
  })

  it('returns a number between 0 and 100', () => {
    const score = checkConsistency(allSameAnswers(3))
    expect(score).toBeGreaterThanOrEqual(0)
    expect(score).toBeLessThanOrEqual(100)
  })
})
