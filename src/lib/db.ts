import { openDB, type IDBPDatabase } from 'idb'
import type { QuizSession, Person, RelationshipLog, AppSettings } from '../data/types'

const DB_NAME = 'lovejudge'
const DB_VERSION = 1

interface LoveJudgeDB {
  sessions: { key: string; value: QuizSession }
  people: { key: string; value: Person }
  relationships: { key: string; value: RelationshipLog }
  settings: { key: string; value: AppSettings }
}

let dbPromise: Promise<IDBPDatabase<LoveJudgeDB>> | null = null

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<LoveJudgeDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('sessions')) {
          db.createObjectStore('sessions', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('people')) {
          db.createObjectStore('people', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('relationships')) {
          db.createObjectStore('relationships', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings')
        }
      },
    })
  }
  return dbPromise
}

// ── Sessions ──
export async function saveSession(session: QuizSession): Promise<void> {
  const db = await getDB()
  await db.put('sessions', session)
}

export async function getSession(id: string): Promise<QuizSession | undefined> {
  const db = await getDB()
  return db.get('sessions', id)
}

export async function getAllSessions(): Promise<QuizSession[]> {
  const db = await getDB()
  const sessions = await db.getAll('sessions')
  return sessions.sort((a, b) =>
    new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
  )
}

export async function deleteSession(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('sessions', id)
}

// ── People ──
export async function savePerson(person: Person): Promise<void> {
  const db = await getDB()
  await db.put('people', person)
}

export async function getPerson(id: string): Promise<Person | undefined> {
  const db = await getDB()
  return db.get('people', id)
}

export async function getAllPeople(): Promise<Person[]> {
  const db = await getDB()
  const people = await db.getAll('people')
  return people.sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}

export async function deletePerson(id: string): Promise<void> {
  const db = await getDB()
  // Delete associated relationships
  const rels = await getAllRelationships()
  for (const rel of rels) {
    if (rel.personId === id) {
      await db.delete('relationships', rel.id)
    }
  }
  await db.delete('people', id)
}

// ── Relationships ──
export async function saveRelationship(rel: RelationshipLog): Promise<void> {
  const db = await getDB()
  await db.put('relationships', rel)
}

export async function getRelationship(id: string): Promise<RelationshipLog | undefined> {
  const db = await getDB()
  return db.get('relationships', id)
}

export async function getAllRelationships(): Promise<RelationshipLog[]> {
  const db = await getDB()
  return db.getAll('relationships')
}

export async function getRelationshipsByPerson(personId: string): Promise<RelationshipLog[]> {
  const all = await getAllRelationships()
  return all.filter((r) => r.personId === personId)
}

export async function deleteRelationship(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('relationships', id)
}

// ── Settings ──
const SETTINGS_KEY = 'app-settings'

export async function getSettings(): Promise<AppSettings> {
  const db = await getDB()
  const s = await db.get('settings', SETTINGS_KEY)
  return s ?? { lang: 'ja', theme: 'light' }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  const db = await getDB()
  await db.put('settings', settings, SETTINGS_KEY)
}

// ── Export / Import ──
export async function exportAllData(): Promise<string> {
  const sessions = await getAllSessions()
  const people = await getAllPeople()
  const relationships = await getAllRelationships()
  const settings = await getSettings()
  return JSON.stringify({ sessions, people, relationships, settings }, null, 2)
}

export async function importAllData(json: string): Promise<void> {
  const data = JSON.parse(json)
  const db = await getDB()

  if (data.sessions) {
    for (const s of data.sessions) await db.put('sessions', s)
  }
  if (data.people) {
    for (const p of data.people) await db.put('people', p)
  }
  if (data.relationships) {
    for (const r of data.relationships) await db.put('relationships', r)
  }
  if (data.settings) {
    await db.put('settings', data.settings, SETTINGS_KEY)
  }
}
