import {
  apiGet,
  apiPut,
} from '../../../api/client'
import type {
  Announcement,
  UpdateAnnouncementInput,
} from '../announcement.types'

export function getAnnouncements(
  signal?: AbortSignal,
) {
  return apiGet<Announcement[]>(
    '/announcements',
    signal,
  )
}

export function getAnnouncement(
  announcementId: number,
  signal?: AbortSignal,
) {
  return apiGet<Announcement>(
    `/announcements/${announcementId}`,
    signal,
  )
}

export function updateAnnouncement(
  announcementId: number,
  input: UpdateAnnouncementInput,
) {
  return apiPut<
    Announcement,
    UpdateAnnouncementInput
  >(
    `/announcements/${announcementId}`,
    input,
  )
}