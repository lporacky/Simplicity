import { useEffect, useState } from 'react'
import { getAnnouncements } from '../api/announcements.api'
import { AppLayout } from '../components/layout/AppLayout'
import { AnnouncementTable } from '../features/announcements/AnnouncementTable'
import type { Announcement } from '../features/announcements/announcement.types'
import './AnnouncementsPage.css'

export function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadAnnouncements() {
      try {
        setIsLoading(true)
        setErrorMessage(null)

        const data = await getAnnouncements(controller.signal)
        setAnnouncements(data)
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Announcements could not be loaded',
        )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadAnnouncements()

    return () => {
      controller.abort()
    }
  }, [])

  return (
    <AppLayout>
      <section className="announcements-page">
        <h1 className="announcements-page__title">
          Announcements
        </h1>

        <div className="announcements-page__content">
          {isLoading && (
            <p className="announcements-page__status">
              Loading announcements...
            </p>
          )}

          {errorMessage && (
            <p className="announcements-page__status" role="alert">
              {errorMessage}
            </p>
          )}

          {!isLoading &&
            !errorMessage &&
            announcements.length === 0 && (
              <p className="announcements-page__status">
                No announcements found.
              </p>
            )}

          {!isLoading &&
            !errorMessage &&
            announcements.length > 0 && (
              <AnnouncementTable announcements={announcements} />
            )}
        </div>
      </section>
    </AppLayout>
  )
}