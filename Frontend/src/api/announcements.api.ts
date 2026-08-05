import type { Announcement } from '../features/announcements/announcement.types'
import { apiGet } from './client'

export function getAnnouncements(signal?: AbortSignal) {
  return apiGet<Announcement[]>('/announcements', signal)
}