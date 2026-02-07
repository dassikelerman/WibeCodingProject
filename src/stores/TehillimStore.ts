import { makeAutoObservable } from 'mobx'
import rawData from '../data/appData.json'

export type ChapterEntry = {
  id: number
}

const STORAGE_KEY = 'tehillim_store_v1'

type PersistShape = {
  availableChapters: number[]
  readingChapters: ChapterEntry[]
  completedCount: number
}

export class TehillimStore {
  availableChapters: number[] = []
  readingChapters: ChapterEntry[] = []
  completedCount = 0
  booksCompleted = 0
  private data: Record<string, string>

  constructor() {
    this.data = rawData as Record<string, string>
    for (let i = 1; i <= 150; i++) this.availableChapters.push(i)
    makeAutoObservable(this)
    this.load()
  }

  private persist() {
    const payload: PersistShape = {
      availableChapters: this.availableChapters,
      readingChapters: this.readingChapters,
      completedCount: this.completedCount,
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
    }
  }

  private load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as PersistShape
      if (parsed?.availableChapters?.length) this.availableChapters = parsed.availableChapters
      if (parsed?.readingChapters) this.readingChapters = parsed.readingChapters
      if (typeof parsed?.completedCount === 'number') this.completedCount = parsed.completedCount
      this.booksCompleted = Math.floor(this.completedCount / this.totalChapters)
    } catch {
    }
  }

  get totalChapters() {
    return 150
  }

  peekRandomAvailable(): number | null {
    if (this.availableChapters.length === 0) return null
    const idx = Math.floor(Math.random() * this.availableChapters.length)
    return this.availableChapters[idx]
  }

  pickSpecificChapter(id: number): boolean {
    const exists = this.readingChapters.some((c) => c.id === id)
    if (exists) return false
    this.readingChapters.push({ id })
    const avIdx = this.availableChapters.indexOf(id)
    if (avIdx !== -1) this.availableChapters.splice(avIdx, 1)
    this.persist()
    return true
  }

  markAsCompleted(id: number): boolean {
    const idx = this.readingChapters.findIndex((c) => c.id === id)
    if (idx === -1) return false
    this.readingChapters = this.readingChapters.filter((c) => c.id !== id)
    this.completedCount += 1
    if (this.completedCount >= this.totalChapters) {
      this.booksCompleted += 1
      this.completedCount = 0
      this.availableChapters = []
      for (let i = 1; i <= this.totalChapters; i++) this.availableChapters.push(i)
    }
    this.persist()
    return true
  }

  getChapterText(id: number): string | null {
    return this.data[String(id)] ?? null
  }
}

const store = new TehillimStore()
export default store
