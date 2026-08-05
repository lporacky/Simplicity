import type { Category } from '../features/announcements/announcement.types'
import { apiGet } from './client'

export function getCategories(signal?: AbortSignal) {
  return apiGet<Category[]>('/categories', signal)
}