import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { t } from '../i18n'
import { LOVE_TYPES } from '../data/loveTypes'
import { LOVE_TYPE_MAP } from '../data/loveTypes'
import type { LoveType } from '../data/types'

function TypeDetailModal({ type, lang, onClose }: { type: LoveType; lang: 'ja' | 'en'; onClose: () => void }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: '3rem' }}>{type.emoji}</div>
          <h2>{lang === 'ja' ? type.nameJa : type.nameEn}</h2>
          <p className="text-secondary text-sm">
            {lang === 'ja' ? type.shortTaglineJa : type.shortTaglineEn}
          </p>
          <p className="text-sm" style={{ fontStyle: 'italic', marginTop: 8 }}>
            "{type.oneLinerEn}"
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <strong>{t('common.catchPhrase', lang)}</strong>
            <p className="text-sm">{lang === 'ja' ? type.catchPhraseJa : type.catchPhraseEn}</p>
          </div>
          <div>
            <strong>{t('common.coreNeed', lang)}</strong>
            <p className="text-sm">{lang === 'ja' ? type.coreNeedJa : type.coreNeedEn}</p>
          </div>
          <div>
            <strong>{t('common.redFlag', lang)}</strong>
            <p className="text-sm">{lang === 'ja' ? type.redFlagJa : type.redFlagEn}</p>
          </div>
          <div>
            <strong>{t('result.growth', lang)}</strong>
            <p className="text-sm">{lang === 'ja' ? type.growthTipJa : type.growthTipEn}</p>
          </div>
        </div>

        <button className="btn btn-secondary btn-block mt-16" onClick={onClose}>
          {t('common.close', lang)}
        </button>
      </div>
    </div>
  )
}

export default function HomePage() {
  const navigate = useNavigate()
  const lang = useStore((s) => s.lang)
  const startQuiz = useStore((s) => s.startQuiz)
  const sessions = useStore((s) => s.sessions)
  const loadSessions = useStore((s) => s.loadSessions)
  const currentSessionId = useStore((s) => s.currentSessionId)
  const answers = useStore((s) => s.answers)
  const resumeQuiz = useStore((s) => s.resumeQuiz)

  const [showTypes, setShowTypes] = useState(false)
  const [selectedType, setSelectedType] = useState<LoveType | null>(null)

  useEffect(() => {
    loadSessions()
  }, [loadSessions])

  const hasInProgress = currentSessionId && answers.length > 0 && answers.length < 30

  // Check for incomplete session in DB
  const [incompleteSession, setIncompleteSession] = useState<import('../data/types').QuizSession | null>(null)
  useEffect(() => {
    const incomplete = sessions.find((s) => s.answers.length > 0 && !s.completedAt)
    setIncompleteSession(incomplete ?? null)
  }, [sessions])

  const handleStart = () => {
    startQuiz()
    navigate('/quiz')
  }

  const handleResume = () => {
    if (hasInProgress) {
      navigate('/quiz')
    } else if (incompleteSession) {
      resumeQuiz(incompleteSession)
      navigate('/quiz')
    }
  }

  const lastCompleted = sessions.find((s) => s.completedAt && s.computed)

  return (
    <div className="page">
      <div style={{ textAlign: 'center', padding: '20px 0' }}>
        <div style={{ fontSize: '4rem', marginBottom: 8 }}>{'💕'}</div>
        <h1 className="page-title" style={{ marginBottom: 4 }}>
          {t('home.title', lang)}
        </h1>
        <p className="text-secondary">
          {t('home.subtitle', lang)}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
        <button className="btn btn-primary btn-block" onClick={handleStart}>
          {t('home.start', lang)}
        </button>

        {(hasInProgress || incompleteSession) && (
          <button className="btn btn-outline btn-block" onClick={handleResume}>
            {t('home.resume', lang)}
          </button>
        )}

        <button
          className="btn btn-secondary btn-block"
          onClick={() => setShowTypes(!showTypes)}
        >
          {t('home.viewTypes', lang)}
        </button>
      </div>

      {lastCompleted && lastCompleted.computed && (
        <div className="card mt-16">
          <div className="card-header">
            <span className="card-emoji">
              {LOVE_TYPE_MAP[lastCompleted.computed.finalType]?.emoji}
            </span>
            <div>
              <div style={{ fontWeight: 600 }}>
                {lang === 'ja'
                  ? LOVE_TYPE_MAP[lastCompleted.computed.finalType]?.nameJa
                  : LOVE_TYPE_MAP[lastCompleted.computed.finalType]?.nameEn}
              </div>
              <div className="text-secondary text-sm">
                {new Date(lastCompleted.completedAt!).toLocaleDateString(lang === 'ja' ? 'ja-JP' : 'en-US')}
              </div>
            </div>
          </div>
        </div>
      )}

      {showTypes && (
        <div className="mt-16">
          <div className="type-grid">
            {LOVE_TYPES.map((lt) => (
              <div
                key={lt.id}
                className="type-card"
                onClick={() => setSelectedType(lt)}
              >
                <div className="type-card-emoji">{lt.emoji}</div>
                <div className="type-card-name">
                  {lang === 'ja' ? lt.nameJa : lt.nameEn}
                </div>
                <div className="type-card-sub">
                  {lang === 'ja' ? lt.nameEn : lt.nameJa}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedType && (
        <TypeDetailModal
          type={selectedType}
          lang={lang}
          onClose={() => setSelectedType(null)}
        />
      )}

      <p className="text-secondary text-sm mt-16" style={{ lineHeight: 1.5 }}>
        {t('home.disclaimer', lang)}
      </p>
    </div>
  )
}
