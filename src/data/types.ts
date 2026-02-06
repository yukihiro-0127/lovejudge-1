// ── Factor IDs ──
export const FACTOR_IDS = [
  'avoidance',
  'anxiety',
  'chase',
  'stability',
  'novelty',
  'care',
  'leadership',
  'boundary',
] as const

export type FactorId = (typeof FACTOR_IDS)[number]

export interface FactorMeta {
  id: FactorId
  labelJa: string
  labelEn: string
  descJa: string
  descEn: string
}

export const FACTORS: FactorMeta[] = [
  { id: 'avoidance', labelJa: '親密回避', labelEn: 'Avoidance', descJa: '距離を取りがち／自立志向', descEn: 'Tendency to keep distance, self-reliance oriented' },
  { id: 'anxiety', labelJa: '不安傾向', labelEn: 'Anxiety', descJa: '見捨てられ不安／確認行動', descEn: 'Fear of abandonment, reassurance-seeking' },
  { id: 'chase', labelJa: '追求性', labelEn: 'Chase', descJa: '攻める／追う／狩猟的', descEn: 'Proactive pursuit in relationships' },
  { id: 'stability', labelJa: '安定志向', labelEn: 'Stability', descJa: '生活・秩序・長期重視', descEn: 'Values routine, order, long-term commitment' },
  { id: 'novelty', labelJa: '刺激志向', labelEn: 'Novelty', descJa: '新規性／冒険／変化', descEn: 'Craves novelty, adventure, and change' },
  { id: 'care', labelJa: 'ケア志向', labelEn: 'Care', descJa: '世話焼き／献身／相手優先', descEn: 'Nurturing, self-sacrificing, partner-first' },
  { id: 'leadership', labelJa: '主導性', labelEn: 'Leadership', descJa: '関係を設計・決断する', descEn: 'Designs and steers the relationship' },
  { id: 'boundary', labelJa: '境界線', labelEn: 'Boundary', descJa: 'NOと言える／依存を抑える', descEn: 'Can say no, resists codependency' },
]

// ── Factor Scores ──
export type FactorScores = Record<FactorId, number>

// ── Love Type IDs ──
export const TYPE_IDS = [
  'anchor',
  'chaser',
  'caretaker',
  'architect',
  'resonator',
  'explorer',
  'fortress',
  'teammate',
  'spark',
  'phoenix',
] as const

export type LoveTypeId = (typeof TYPE_IDS)[number]

// ── Love Type Definition ──
export interface LoveType {
  id: LoveTypeId
  nameJa: string
  nameEn: string
  shortTaglineJa: string
  shortTaglineEn: string
  coreNeedJa: string
  coreNeedEn: string
  loveLanguages: string[]
  redFlagJa: string
  redFlagEn: string
  growthTipJa: string
  growthTipEn: string
  catchPhraseJa: string
  catchPhraseEn: string
  oneLinerEn: string
  color: string
  emoji: string
  prototype: FactorScores
}

// ── Question ──
export interface Question {
  id: number
  textJa: string
  textEn: string
  weights: Partial<Record<FactorId, number>>
}

// ── Quiz Answer & Session ──
export interface QuizAnswer {
  questionId: number
  value: number // 1-5
}

export interface ComputedResult {
  factorScores: FactorScores
  typeScores: Record<LoveTypeId, number>
  finalType: LoveTypeId
  runnerUpTypes: LoveTypeId[]
}

export interface QuizSession {
  id: string
  startedAt: string
  completedAt?: string
  answers: QuizAnswer[]
  computed?: ComputedResult
  note?: string
}

// ── Person & Relationship ──
export interface Person {
  id: string
  nickname: string
  tags?: string[]
  createdAt: string
}

export interface RelationshipLog {
  id: string
  personId: string
  sessionId: string
  partnerType: LoveTypeId
  startedAt?: string
  endedAt?: string
  memo?: string
  rating?: number // 1-5
}

// ── Compatibility ──
export type CompatGrade = 'High' | 'Medium' | 'Low'

export interface CompatEntry {
  grade: CompatGrade
  reasonJa: string
  reasonEn: string
  tipsJa: string
  tipsEn: string
}

// ── App Settings ──
export type Lang = 'ja' | 'en'
export type Theme = 'light' | 'dark'

export interface AppSettings {
  lang: Lang
  theme: Theme
}
