import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { t } from '../i18n'
import { QUESTIONS } from '../data/questions'

const SCALE_KEYS: Array<'quiz.scale1' | 'quiz.scale2' | 'quiz.scale3' | 'quiz.scale4' | 'quiz.scale5'> = [
  'quiz.scale1', 'quiz.scale2', 'quiz.scale3', 'quiz.scale4', 'quiz.scale5',
]

export default function QuizPage() {
  const navigate = useNavigate()
  const lang = useStore((s) => s.lang)
  const answers = useStore((s) => s.answers)
  const currentQuestionIndex = useStore((s) => s.currentQuestionIndex)
  const setAnswer = useStore((s) => s.setAnswer)
  const goToQuestion = useStore((s) => s.goToQuestion)
  const saveProgress = useStore((s) => s.saveProgress)
  const submitQuiz = useStore((s) => s.submitQuiz)

  const [saveMsg, setSaveMsg] = useState(false)

  const question = QUESTIONS[currentQuestionIndex]
  const currentAnswer = answers.find((a) => a.questionId === question.id)

  const handleSelect = (value: number) => {
    setAnswer(question.id, value)
    // Auto-advance after short delay
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setTimeout(() => {
        goToQuestion(currentQuestionIndex + 1)
      }, 250)
    }
  }

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      goToQuestion(currentQuestionIndex - 1)
    }
  }

  const handleSave = async () => {
    await saveProgress()
    setSaveMsg(true)
    setTimeout(() => setSaveMsg(false), 2000)
  }

  const handleSubmit = async () => {
    await submitQuiz()
    navigate('/result')
  }

  const isLast = currentQuestionIndex === QUESTIONS.length - 1
  const allAnswered = answers.length === QUESTIONS.length
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100

  return (
    <div className="page">
      {/* Progress */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <span className="text-secondary text-sm">
          {t('quiz.progress', lang, { current: currentQuestionIndex + 1, total: QUESTIONS.length })}
        </span>
        <button
          className="btn btn-sm btn-secondary"
          onClick={handleSave}
          style={{ padding: '4px 12px', fontSize: '0.75rem' }}
        >
          {saveMsg ? t('quiz.saved', lang) : t('quiz.save', lang)}
        </button>
      </div>

      {/* Question */}
      <div className="card">
        <p style={{ fontSize: '1.1rem', fontWeight: 500, lineHeight: 1.6 }}>
          {lang === 'ja' ? question.textJa : question.textEn}
        </p>
      </div>

      {/* Likert Scale */}
      <div className="likert-container">
        {[1, 2, 3, 4, 5].map((value) => (
          <div
            key={value}
            className={`likert-option ${currentAnswer?.value === value ? 'selected' : ''}`}
            onClick={() => handleSelect(value)}
          >
            <div className="likert-radio">
              <div className="likert-radio-inner" />
            </div>
            <span className="likert-label">
              {t(SCALE_KEYS[value - 1], lang)}
            </span>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <button
          className="btn btn-secondary"
          onClick={handleBack}
          disabled={currentQuestionIndex === 0}
          style={{ flex: 1, opacity: currentQuestionIndex === 0 ? 0.4 : 1 }}
        >
          {t('quiz.back', lang)}
        </button>

        {isLast && allAnswered ? (
          <button className="btn btn-primary" onClick={handleSubmit} style={{ flex: 2 }}>
            {t('quiz.submit', lang)}
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={() => goToQuestion(currentQuestionIndex + 1)}
            disabled={!currentAnswer || currentQuestionIndex >= QUESTIONS.length - 1}
            style={{
              flex: 2,
              opacity: !currentAnswer || currentQuestionIndex >= QUESTIONS.length - 1 ? 0.4 : 1,
            }}
          >
            {t('quiz.next', lang)}
          </button>
        )}
      </div>
    </div>
  )
}
