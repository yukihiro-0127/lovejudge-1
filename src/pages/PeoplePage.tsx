import { useState, useEffect } from 'react'
import { useStore } from '../store'
import { t } from '../i18n'
import { LOVE_TYPES, LOVE_TYPE_MAP } from '../data/loveTypes'
import type { Person, LoveTypeId, RelationshipLog } from '../data/types'

function AddPersonModal({ lang, onSave, onClose }: {
  lang: 'ja' | 'en'
  onSave: (nickname: string, tags: string[]) => void
  onClose: () => void
}) {
  const [nickname, setNickname] = useState('')
  const [tagsStr, setTagsStr] = useState('')

  const handleSubmit = () => {
    if (!nickname.trim()) return
    const tags = tagsStr.split(',').map((s) => s.trim()).filter(Boolean)
    onSave(nickname.trim(), tags)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">{t('people.add', lang)}</h3>
        <div className="form-group">
          <label className="form-label">{t('people.nickname', lang)}</label>
          <input
            className="input"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            autoFocus
          />
        </div>
        <div className="form-group">
          <label className="form-label">
            {t('people.tags', lang)} ({lang === 'ja' ? 'カンマ区切り' : 'comma separated'})
          </label>
          <input
            className="input"
            value={tagsStr}
            onChange={(e) => setTagsStr(e.target.value)}
            placeholder={lang === 'ja' ? '友人, 職場' : 'friend, work'}
          />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={onClose} style={{ flex: 1 }}>
            {t('people.cancel', lang)}
          </button>
          <button className="btn btn-primary" onClick={handleSubmit} style={{ flex: 1 }}>
            {t('people.save', lang)}
          </button>
        </div>
      </div>
    </div>
  )
}

function AddRelationModal({ lang, person, sessions, onSave, onClose }: {
  lang: 'ja' | 'en'
  person: Person
  sessions: import('../data/types').QuizSession[]
  onSave: (rel: Omit<RelationshipLog, 'id'>) => void
  onClose: () => void
}) {
  const [partnerType, setPartnerType] = useState<LoveTypeId>('anchor')
  const [selectedSession, setSelectedSession] = useState(sessions[0]?.id ?? '')
  const [memo, setMemo] = useState('')
  const [rating, setRating] = useState(3)

  const handleSubmit = () => {
    onSave({
      personId: person.id,
      sessionId: selectedSession,
      partnerType,
      memo,
      rating,
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">{t('people.addRelation', lang)}</h3>

        <div className="form-group">
          <label className="form-label">{t('people.partnerType', lang)}</label>
          <select
            className="input"
            value={partnerType}
            onChange={(e) => setPartnerType(e.target.value as LoveTypeId)}
          >
            {LOVE_TYPES.map((lt) => (
              <option key={lt.id} value={lt.id}>
                {lt.emoji} {lang === 'ja' ? lt.nameJa : lt.nameEn}
              </option>
            ))}
          </select>
        </div>

        {sessions.length > 0 && (
          <div className="form-group">
            <label className="form-label">{t('people.session', lang)}</label>
            <select
              className="input"
              value={selectedSession}
              onChange={(e) => setSelectedSession(e.target.value)}
            >
              {sessions.filter((s) => s.completedAt).map((s) => (
                <option key={s.id} value={s.id}>
                  {new Date(s.completedAt!).toLocaleDateString(lang === 'ja' ? 'ja-JP' : 'en-US')}
                  {s.computed ? ` - ${LOVE_TYPE_MAP[s.computed.finalType]?.emoji}` : ''}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label className="form-label">{t('people.memo', lang)}</label>
          <textarea
            className="input"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">{t('people.rating', lang)}: {rating}/5</label>
          <input
            type="range"
            min={1}
            max={5}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary" onClick={onClose} style={{ flex: 1 }}>
            {t('people.cancel', lang)}
          </button>
          <button className="btn btn-primary" onClick={handleSubmit} style={{ flex: 1 }}>
            {t('people.save', lang)}
          </button>
        </div>
      </div>
    </div>
  )
}

function PersonDetail({ person, lang, relationships, sessions, onAddRelation, onDelete, onClose }: {
  person: Person
  lang: 'ja' | 'en'
  relationships: RelationshipLog[]
  sessions: import('../data/types').QuizSession[]
  onAddRelation: () => void
  onDelete: () => void
  onClose: () => void
}) {
  const personRels = relationships.filter((r) => r.personId === person.id)

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div className="person-avatar">
            {person.nickname.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3>{person.nickname}</h3>
            {person.tags && person.tags.length > 0 && (
              <div className="person-tags">
                {person.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="section-title">{t('people.relations', lang)}</div>
        {personRels.length === 0 ? (
          <p className="text-secondary text-sm">
            {lang === 'ja' ? 'まだ記録がありません' : 'No records yet'}
          </p>
        ) : (
          personRels.map((rel) => {
            const typeInfo = LOVE_TYPE_MAP[rel.partnerType]
            const session = sessions.find((s) => s.id === rel.sessionId)
            return (
              <div key={rel.id} className="card" style={{ padding: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>{typeInfo?.emoji}</span>
                  <span className="text-sm" style={{ fontWeight: 600 }}>
                    {lang === 'ja' ? typeInfo?.nameJa : typeInfo?.nameEn}
                  </span>
                  {rel.rating && (
                    <span className="text-sm text-secondary">
                      {'★'.repeat(rel.rating)}{'☆'.repeat(5 - rel.rating)}
                    </span>
                  )}
                </div>
                {session && (
                  <div className="text-sm text-secondary mt-8">
                    {new Date(session.completedAt ?? session.startedAt).toLocaleDateString(
                      lang === 'ja' ? 'ja-JP' : 'en-US',
                    )}
                  </div>
                )}
                {rel.memo && <p className="text-sm mt-8">{rel.memo}</p>}
              </div>
            )
          })
        )}

        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button className="btn btn-primary btn-sm" onClick={onAddRelation} style={{ flex: 1 }}>
            {t('people.addRelation', lang)}
          </button>
          <button className="btn btn-danger btn-sm" onClick={onDelete} style={{ flex: 1 }}>
            {t('people.delete', lang)}
          </button>
        </div>

        <button className="btn btn-secondary btn-block mt-8" onClick={onClose}>
          {t('common.close', lang)}
        </button>
      </div>
    </div>
  )
}

export default function PeoplePage() {
  const lang = useStore((s) => s.lang)
  const people = useStore((s) => s.people)
  const sessions = useStore((s) => s.sessions)
  const relationships = useStore((s) => s.relationships)
  const loadPeople = useStore((s) => s.loadPeople)
  const loadSessions = useStore((s) => s.loadSessions)
  const loadRelationships = useStore((s) => s.loadRelationships)
  const addPerson = useStore((s) => s.addPerson)
  const deletePerson = useStore((s) => s.deletePerson)
  const addRelationship = useStore((s) => s.addRelationship)

  const [showAddPerson, setShowAddPerson] = useState(false)
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null)
  const [showAddRelation, setShowAddRelation] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadPeople()
    loadSessions()
    loadRelationships()
  }, [loadPeople, loadSessions, loadRelationships])

  const filteredPeople = people.filter((p) => {
    if (!searchQuery) return true
    const q = searchQuery.toLowerCase()
    return (
      p.nickname.toLowerCase().includes(q) ||
      p.tags?.some((tag) => tag.toLowerCase().includes(q))
    )
  })

  const handleAddPerson = async (nickname: string, tags: string[]) => {
    await addPerson(nickname, tags.length > 0 ? tags : undefined)
    setShowAddPerson(false)
  }

  const handleDeletePerson = async () => {
    if (selectedPerson && window.confirm(t('people.deleteConfirm', lang))) {
      await deletePerson(selectedPerson.id)
      setSelectedPerson(null)
    }
  }

  const handleAddRelation = async (rel: Omit<RelationshipLog, 'id'>) => {
    await addRelationship(rel)
    setShowAddRelation(false)
  }

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="page-title">{t('people.title', lang)}</h1>
        <button className="btn btn-sm btn-primary" onClick={() => setShowAddPerson(true)}>
          + {t('people.add', lang)}
        </button>
      </div>

      <input
        className="input mb-16"
        placeholder={t('people.search', lang)}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {filteredPeople.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">{'👥'}</div>
          <p>{t('people.empty', lang)}</p>
        </div>
      ) : (
        filteredPeople.map((person) => {
          const relCount = relationships.filter((r) => r.personId === person.id).length
          return (
            <div
              key={person.id}
              className="person-card"
              onClick={() => setSelectedPerson(person)}
            >
              <div className="person-avatar">
                {person.nickname.charAt(0).toUpperCase()}
              </div>
              <div className="person-info">
                <div className="person-name">{person.nickname}</div>
                {person.tags && person.tags.length > 0 && (
                  <div className="person-tags">
                    {person.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
              {relCount > 0 && (
                <span className="text-secondary text-sm">{relCount}</span>
              )}
            </div>
          )
        })
      )}

      {showAddPerson && (
        <AddPersonModal
          lang={lang}
          onSave={handleAddPerson}
          onClose={() => setShowAddPerson(false)}
        />
      )}

      {selectedPerson && !showAddRelation && (
        <PersonDetail
          person={selectedPerson}
          lang={lang}
          relationships={relationships}
          sessions={sessions}
          onAddRelation={() => setShowAddRelation(true)}
          onDelete={handleDeletePerson}
          onClose={() => setSelectedPerson(null)}
        />
      )}

      {showAddRelation && selectedPerson && (
        <AddRelationModal
          lang={lang}
          person={selectedPerson}
          sessions={sessions}
          onSave={handleAddRelation}
          onClose={() => setShowAddRelation(false)}
        />
      )}
    </div>
  )
}
