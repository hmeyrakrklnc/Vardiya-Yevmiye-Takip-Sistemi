import type { AppData } from '../domain/models'

const STORAGE_KEY = 'yevmiye-store-v1'

export function readLocalData(fallback: AppData): AppData {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value ? JSON.parse(value) as AppData : fallback
  } catch {
    return fallback
  }
}

export function writeLocalData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}
