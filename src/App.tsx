import { useEffect } from 'react'
import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { useStore } from './store'
import { t } from './i18n'
import HomePage from './pages/HomePage'
import QuizPage from './pages/QuizPage'
import ResultPage from './pages/ResultPage'
import HistoryPage from './pages/HistoryPage'
import PeoplePage from './pages/PeoplePage'
import './App.css'

function App() {
  const lang = useStore((s) => s.lang)
  const theme = useStore((s) => s.theme)
  const setLang = useStore((s) => s.setLang)
  const setTheme = useStore((s) => s.setTheme)
  const loadSettings = useStore((s) => s.loadSettings)
  const location = useLocation()

  useEffect(() => {
    loadSettings().catch((err) => {
      console.error('Failed to load settings:', err)
    })
  }, [loadSettings])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const isQuizActive = location.pathname === '/quiz'

  return (
    <>
      <div className="settings-bar">
        <button
          className="lang-toggle"
          onClick={() => setLang(lang === 'ja' ? 'en' : 'ja')}
        >
          {lang === 'ja' ? 'EN' : 'JA'}
        </button>
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? '\u263E' : '\u2600'}
        </button>
      </div>

      <div className="app-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/result/:sessionId" element={<ResultPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/people" element={<PeoplePage />} />
        </Routes>
      </div>

      {!isQuizActive && (
        <nav className="nav-bar">
          <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">{'\u2302'}</span>
            <span>{t('nav.home', lang)}</span>
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">{'\u29D6'}</span>
            <span>{t('nav.history', lang)}</span>
          </NavLink>
          <NavLink to="/people" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="nav-icon">{'\u263A'}</span>
            <span>{t('nav.people', lang)}</span>
          </NavLink>
        </nav>
      )}
    </>
  )
}

export default App
