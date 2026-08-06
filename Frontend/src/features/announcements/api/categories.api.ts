import { apiGet } from '../../../api/client'
import type { Category } from '../announcement.types'

export function getCategories(
  signal?: AbortSignal,
) {
  return apiGet<Category[]>(
    '/categories',
    signal,
  )
}