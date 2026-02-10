import { create } from 'zustand'
import type { Lang, Theme, QuizAnswer, QuizSession, ComputedResult, Person, RelationshipLog } from '../data/types'
import * as db from '../lib/db'
import { computeResult, checkConsistency } from '../lib/scoring'

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8)
}

interface AppState {
  // Settings
  lang: Lang
  theme: Theme
  setLang: (lang: Lang) => void
  setTheme: (theme: Theme) => void
  loadSettings: () => Promise<void>

  // Quiz state
  currentSessionId: string | null
  answers: QuizAnswer[]
  currentQuestionIndex: number
  setAnswer: (questionId: number, value: number) => void
  goToQuestion: (index: number) => void
  startQuiz: () => void
  resumeQuiz: (session: QuizSession) => void
  saveProgress: () => Promise<void>
  submitQuiz: () => Promise<ComputedResult>
  clearQuiz: () => void

  // Result
  lastResult: ComputedResult | null
  lastSessionId: string | null
  consistencyScore: number | null

  // Sessions
  sessions: QuizSession[]
  loadSessions: () => Promise<void>
  deleteSessionById: (id: string) => Promise<void>
  saveSessionNote: (id: string, note: string) => Promise<void>

  // People
  people: Person[]
  loadPeople: () => Promise<void>
  addPerson: (nickname: string, tags?: string[]) => Promise<Person>
  deletePerson: (id: string) => Promise<void>
  updatePerson: (person: Person) => Promise<void>

  // Relationships
  relationships: RelationshipLog[]
  loadRelationships: () => Promise<void>
  addRelationship: (rel: Omit<RelationshipLog, 'id'>) => Promise<void>
  deleteRelationship: (id: string) => Promise<void>
}

export const useStore = create<AppState>((set, get) => ({
  // Settings
  lang: 'ja',
  theme: 'light',
  setLang: (lang) => {
    set({ lang })
    db.saveSettings({ lang, theme: get().theme }).catch(console.error)
  },
  setTheme: (theme) => {
    set({ theme })
    db.saveSettings({ lang: get().lang, theme }).catch(console.error)
  },
  loadSettings: async () => {
    try {
      const s = await db.getSettings()
      set({ lang: s.lang, theme: s.theme })
    } catch (err) {
      console.error('Failed to load settings, using defaults:', err)
    }
  },

  // Quiz
  currentSessionId: null,
  answers: [],
  currentQuestionIndex: 0,

  setAnswer: (questionId, value) => {
    const answers = [...get().answers]
    const idx = answers.findIndex((a) => a.questionId === questionId)
    if (idx >= 0) {
      answers[idx] = { questionId, value }
    } else {
      answers.push({ questionId, value })
    }
    set({ answers })
  },

  goToQuestion: (index) => set({ currentQuestionIndex: index }),

  startQuiz: () => {
    set({
      currentSessionId: generateId(),
      answers: [],
      currentQuestionIndex: 0,
      lastResult: null,
      lastSessionId: null,
      consistencyScore: null,
    })
  },

  resumeQuiz: (session) => {
    set({
      currentSessionId: session.id,
      answers: session.answers,
      currentQuestionIndex: session.answers.length > 0
        ? Math.min(session.answers.length, 29)
        : 0,
    })
  },

  saveProgress: async () => {
    const { currentSessionId, answers } = get()
    if (!currentSessionId) return
    const session: QuizSession = {
      id: currentSessionId,
      startedAt: new Date().toISOString(),
      answers,
    }
    await db.saveSession(session)
  },

  submitQuiz: async () => {
    const { currentSessionId, answers } = get()
    const sessionId = currentSessionId || generateId()
    const computed = computeResult(answers)
    const consistency = checkConsistency(answers)
    const session: QuizSession = {
      id: sessionId,
      startedAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      answers,
      computed,
    }
    await db.saveSession(session)
    set({
      lastResult: computed,
      lastSessionId: sessionId,
      consistencyScore: consistency,
    })
    // Refresh sessions list
    const sessions = await db.getAllSessions()
    set({ sessions })
    return computed
  },

  clearQuiz: () => {
    set({
      currentSessionId: null,
      answers: [],
      currentQuestionIndex: 0,
    })
  },

  // Result
  lastResult: null,
  lastSessionId: null,
  consistencyScore: null,

  // Sessions
  sessions: [],
  loadSessions: async () => {
    try {
      const sessions = await db.getAllSessions()
      set({ sessions })
    } catch (err) {
      console.error('Failed to load sessions:', err)
    }
  },
  deleteSessionById: async (id) => {
    await db.deleteSession(id)
    const sessions = await db.getAllSessions()
    set({ sessions })
  },
  saveSessionNote: async (id, note) => {
    const session = await db.getSession(id)
    if (session) {
      session.note = note
      await db.saveSession(session)
      const sessions = await db.getAllSessions()
      set({ sessions })
    }
  },

  // People
  people: [],
  loadPeople: async () => {
    try {
      const people = await db.getAllPeople()
      set({ people })
    } catch (err) {
      console.error('Failed to load people:', err)
    }
  },
  addPerson: async (nickname, tags) => {
    const person: Person = {
      id: generateId(),
      nickname,
      tags,
      createdAt: new Date().toISOString(),
    }
    await db.savePerson(person)
    const people = await db.getAllPeople()
    set({ people })
    return person
  },
  deletePerson: async (id) => {
    await db.deletePerson(id)
    const people = await db.getAllPeople()
    const relationships = await db.getAllRelationships()
    set({ people, relationships })
  },
  updatePerson: async (person) => {
    await db.savePerson(person)
    const people = await db.getAllPeople()
    set({ people })
  },

  // Relationships
  relationships: [],
  loadRelationships: async () => {
    try {
      const relationships = await db.getAllRelationships()
      set({ relationships })
    } catch (err) {
      console.error('Failed to load relationships:', err)
    }
  },
  addRelationship: async (rel) => {
    const full: RelationshipLog = { ...rel, id: generateId() }
    await db.saveRelationship(full)
    const relationships = await db.getAllRelationships()
    set({ relationships })
  },
  deleteRelationship: async (id) => {
    await db.deleteRelationship(id)
    const relationships = await db.getAllRelationships()
    set({ relationships })
  },
}))
