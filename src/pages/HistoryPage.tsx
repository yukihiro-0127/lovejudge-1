import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { t } from '../i18n'
import { LOVE_TYPE_MAP } from '../data/loveTypes'
import { exportAllData, importAllData } from '../lib/db'

export default function HistoryPage() {
  const navigate = useNavigate()
  const lang = useStore((s) => s.lang)
  const sessions = useStore((s) => s.sessions)
  const loadSessions = useStore((s) => s.loadSessions)
  const deleteSessionById = useStore((s) => s.deleteSessionById)

  useEffect(() => {
    loadSessions()
  }, [loadSessions])

  const completedSessions = sessions.filter((s) => s.completedAt && s.computed)

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (window.confirm(t('history.deleteConfirm', lang))) {
      await deleteSessionById(id)
    }
  }

  const handleExport = async () => {
    const json = await exportAllData()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `lovejudge-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const text = await file.text()
        await importAllData(text)
        await loadSessions()
      }
    }
    input.click()
  }

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="page-title">{t('history.title', lang)}</h1>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="btn btn-sm btn-secondary" onClick={handleExport}>
            {t('common.export', lang)}
          </button>
          <button className="btn btn-sm btn-secondary" onClick={handleImport}>
            {t('common.import', lang)}
          </button>
        </div>
      </div>

      {completedSessions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">{'📋'}</div>
          <p>{t('history.empty', lang)}</p>
        </div>
      ) : (
        completedSessions.map((session) => {
          const typeInfo = session.computed
            ? LOVE_TYPE_MAP[session.computed.finalType]
            : null
          if (!typeInfo) return null
          return (
            <div
              key={session.id}
              className="history-card"
              onClick={() => navigate(`/result/${session.id}`)}
            >
              <span className="history-emoji">{typeInfo.emoji}</span>
              <div className="history-info">
                <div className="history-type">
                  {lang === 'ja' ? typeInfo.nameJa : typeInfo.nameEn}
                </div>
                <div className="history-date">
                  {new Date(session.completedAt!).toLocaleString(
                    lang === 'ja' ? 'ja-JP' : 'en-US',
                    { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' },
                  )}
                </div>
                {session.note && (
                  <div className="history-note">
                    {session.note.length > 40
                      ? session.note.slice(0, 40) + '...'
                      : session.note}
                  </div>
                )}
              </div>
              <button
                className="btn btn-sm btn-danger"
                onClick={(e) => handleDelete(session.id, e)}
                style={{ padding: '4px 10px', fontSize: '0.7rem' }}
              >
                {t('history.delete', lang)}
              </button>
            </div>
          )
        })
      )}
    </div>
  )
}
