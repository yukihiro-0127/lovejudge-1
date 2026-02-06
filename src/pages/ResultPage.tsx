import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../store'
import { t } from '../i18n'
import { LOVE_TYPE_MAP, LOVE_TYPES } from '../data/loveTypes'
import { FACTORS } from '../data/types'
import type { LoveTypeId, FactorScores } from '../data/types'
import { getTopFactors } from '../lib/scoring'
import { getCompatibility } from '../data/compatibility'
import { generateShareCard, downloadShareCard } from '../lib/shareCard'
import * as db from '../lib/db'

function FactorChart({
  scores,
  color,
  prevScores,
  lang,
}: {
  scores: FactorScores
  color: string
  prevScores?: FactorScores
  lang: 'ja' | 'en'
}) {
  return (
    <div className="factor-chart">
      {FACTORS.map((f) => (
        <div className="factor-row" key={f.id}>
          <span className="factor-label">{lang === 'ja' ? f.labelJa : f.labelEn}</span>
          <div className="factor-bar-bg">
            <div
              className="factor-bar-fill"
              style={{ width: `${scores[f.id]}%`, background: color }}
            />
            {prevScores && (
              <div
                className="factor-bar-prev"
                style={{ left: `${prevScores[f.id]}%` }}
                title={`prev: ${prevScores[f.id]}`}
              />
            )}
          </div>
          <span className="factor-score">{scores[f.id]}</span>
        </div>
      ))}
    </div>
  )
}

export default function ResultPage() {
  const navigate = useNavigate()
  const { sessionId: paramSessionId } = useParams()
  const lang = useStore((s) => s.lang)
  const lastResult = useStore((s) => s.lastResult)
  const lastSessionId = useStore((s) => s.lastSessionId)
  const consistencyScore = useStore((s) => s.consistencyScore)
  const sessions = useStore((s) => s.sessions)
  const loadSessions = useStore((s) => s.loadSessions)
  const saveSessionNote = useStore((s) => s.saveSessionNote)
  const startQuiz = useStore((s) => s.startQuiz)

  const [partnerType, setPartnerType] = useState<LoveTypeId | null>(null)
  const [note, setNote] = useState('')
  const [saved, setSaved] = useState(false)
  const [sessionResult, setSessionResult] = useState(lastResult)
  const [sessionIdUsed, setSessionIdUsed] = useState(lastSessionId)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    loadSessions()
  }, [loadSessions])

  // Load from DB if viewing a specific session
  useEffect(() => {
    if (paramSessionId) {
      db.getSession(paramSessionId).then((session) => {
        if (session?.computed) {
          setSessionResult(session.computed)
          setSessionIdUsed(session.id)
          setNote(session.note ?? '')
        }
      })
    } else if (lastResult) {
      setSessionResult(lastResult)
      setSessionIdUsed(lastSessionId)
    }
  }, [paramSessionId, lastResult, lastSessionId])

  if (!sessionResult) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-state-icon">{'🔮'}</div>
          <p>{lang === 'ja' ? 'まだ結果がありません' : 'No results yet'}</p>
          <button className="btn btn-primary mt-16" onClick={() => { startQuiz(); navigate('/quiz') }}>
            {t('home.start', lang)}
          </button>
        </div>
      </div>
    )
  }

  const mainType = LOVE_TYPE_MAP[sessionResult.finalType]
  const topFactors = getTopFactors(sessionResult.factorScores)
  const compat = partnerType ? getCompatibility(sessionResult.finalType, partnerType) : null

  // Find previous session for comparison
  const currentIdx = sessions.findIndex((s) => s.id === sessionIdUsed)
  const prevSession = currentIdx >= 0 && currentIdx < sessions.length - 1
    ? sessions[currentIdx + 1]
    : undefined
  const prevScores = prevSession?.computed?.factorScores

  const handleSaveNote = async () => {
    if (sessionIdUsed) {
      await saveSessionNote(sessionIdUsed, note)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  const handleShare = () => {
    const canvas = generateShareCard(mainType, sessionResult.factorScores, lang)
    canvasRef.current = canvas
    downloadShareCard(canvas)
  }

  const handleRetake = () => {
    startQuiz()
    navigate('/quiz')
  }

  return (
    <div className="page">
      <h1 className="page-title" style={{ textAlign: 'center' }}>
        {t('result.title', lang)}
      </h1>

      {/* Main Type Card */}
      <div className="card" style={{ textAlign: 'center', borderTop: `4px solid ${mainType.color}` }}>
        <div style={{ fontSize: '4rem' }}>{mainType.emoji}</div>
        <h2 style={{ margin: '8px 0 4px' }}>
          {lang === 'ja' ? mainType.nameJa : mainType.nameEn}
        </h2>
        <p className="text-secondary">
          {lang === 'ja' ? mainType.shortTaglineJa : mainType.shortTaglineEn}
        </p>
        <p style={{ fontStyle: 'italic', marginTop: 8 }} className="text-sm">
          "{mainType.oneLinerEn}"
        </p>
      </div>

      {/* Runner-up Types */}
      <div className="section-title">{t('result.subTypes', lang)}</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {sessionResult.runnerUpTypes.map((tid) => {
          const rt = LOVE_TYPE_MAP[tid]
          return (
            <span
              key={tid}
              className="type-badge"
              style={{ background: rt.color }}
            >
              {rt.emoji} {lang === 'ja' ? rt.nameJa : rt.nameEn}
            </span>
          )
        })}
      </div>

      {/* Consistency check */}
      {consistencyScore !== null && consistencyScore < 50 && (
        <div className="card mt-16" style={{ background: '#FFF3CD', borderLeft: '4px solid var(--color-warning)' }}>
          <strong>{t('result.consistency', lang)}: {consistencyScore}%</strong>
          <p className="text-sm mt-8">{t('result.consistencyWarn', lang)}</p>
        </div>
      )}

      {/* Why this type */}
      <div className="section-title">{t('result.whyThisType', lang)}</div>
      <div className="card">
        <p className="text-sm mb-8">
          <strong>{t('result.topFactors', lang)}:</strong>
        </p>
        {topFactors.map((fid) => {
          const factor = FACTORS.find((f) => f.id === fid)!
          return (
            <div key={fid} style={{ marginBottom: 8 }}>
              <span className="type-badge type-badge-sm" style={{ background: mainType.color }}>
                {lang === 'ja' ? factor.labelJa : factor.labelEn}: {sessionResult.factorScores[fid]}
              </span>
              <span className="text-sm text-secondary" style={{ marginLeft: 8 }}>
                {lang === 'ja' ? factor.descJa : factor.descEn}
              </span>
            </div>
          )
        })}
      </div>

      {/* Strengths & Cautions */}
      <div className="card">
        <div style={{ marginBottom: 12 }}>
          <strong>{t('result.strengths', lang)}</strong>
          <p className="text-sm">{lang === 'ja' ? mainType.coreNeedJa : mainType.coreNeedEn}</p>
          <p className="text-sm">{lang === 'ja' ? mainType.catchPhraseJa : mainType.catchPhraseEn}</p>
        </div>
        <div style={{ marginBottom: 12 }}>
          <strong>{t('result.cautions', lang)}</strong>
          <p className="text-sm">{lang === 'ja' ? mainType.redFlagJa : mainType.redFlagEn}</p>
        </div>
        <div>
          <strong>{t('result.growth', lang)}</strong>
          <p className="text-sm">{lang === 'ja' ? mainType.growthTipJa : mainType.growthTipEn}</p>
        </div>
      </div>

      {/* Factor Scores Chart */}
      <div className="section-title">{t('result.factors', lang)}</div>
      <div className="card">
        <FactorChart
          scores={sessionResult.factorScores}
          color={mainType.color}
          prevScores={prevScores}
          lang={lang}
        />
        {prevScores && (
          <p className="text-secondary text-sm mt-8">
            {lang === 'ja' ? '｜ = 前回のスコア' : '| = previous score'}
          </p>
        )}
      </div>

      {/* Compatibility */}
      <div className="section-title">{t('result.compatibility', lang)}</div>
      <div className="card">
        <p className="text-sm mb-8">{t('result.selectPartner', lang)}</p>
        <div className="type-grid">
          {LOVE_TYPES.map((lt) => (
            <div
              key={lt.id}
              className={`type-card ${partnerType === lt.id ? 'selected' : ''}`}
              onClick={() => setPartnerType(lt.id)}
              style={{ padding: 10 }}
            >
              <div style={{ fontSize: '1.5rem' }}>{lt.emoji}</div>
              <div className="type-card-name" style={{ fontSize: '0.75rem' }}>
                {lang === 'ja' ? lt.nameJa : lt.nameEn}
              </div>
            </div>
          ))}
        </div>

        {compat && partnerType && (
          <div className="mt-16">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <span>{t('result.compatGrade', lang)}:</span>
              <span className={`compat-grade compat-${compat.grade}`}>
                {compat.grade}
              </span>
            </div>
            <p className="text-sm">
              {lang === 'ja' ? compat.reasonJa : compat.reasonEn}
            </p>
            <div className="mt-8">
              <strong className="text-sm">{t('result.compatTips', lang)}:</strong>
              <p className="text-sm">
                {lang === 'ja' ? compat.tipsJa : compat.tipsEn}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Memo */}
      <div className="section-title">{t('result.memo', lang)}</div>
      <div className="card">
        <textarea
          className="input"
          placeholder={t('result.memoPlaceholder', lang)}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button
          className="btn btn-primary btn-block mt-8"
          onClick={handleSaveNote}
        >
          {saved ? t('result.saved', lang) : t('result.save', lang)}
        </button>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, marginTop: 16, marginBottom: 32 }}>
        <button className="btn btn-outline" onClick={handleShare} style={{ flex: 1 }}>
          {t('result.share', lang)}
        </button>
        <button className="btn btn-secondary" onClick={handleRetake} style={{ flex: 1 }}>
          {t('result.retake', lang)}
        </button>
      </div>
    </div>
  )
}
