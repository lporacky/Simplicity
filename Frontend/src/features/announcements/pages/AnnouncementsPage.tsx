import { AppLayout } from '../../../layout/AppLayout'
import { AnnouncementTable } from '../components/AnnouncementTable'
import { useAnnouncements } from '../hooks/useAnnouncements'
import '../../../styles/AnnouncementsPage.css'

export function AnnouncementsPage() {
  const {
    announcements,
    isLoading,
    errorMessage,
  } = useAnnouncements()

  const hasAnnouncements =
    announcements.length > 0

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

          {!isLoading && errorMessage && (
            <p
              className="announcements-page__status"
              role="alert"
            >
              {errorMessage}
            </p>
          )}

          {!isLoading &&
            !errorMessage &&
            !hasAnnouncements && (
              <p className="announcements-page__status">
                No announcements found.
              </p>
            )}

          {!isLoading &&
            !errorMessage &&
            hasAnnouncements && (
              <AnnouncementTable
                announcements={announcements}
              />
            )}
        </div>
      </section>
    </AppLayout>
  )
}