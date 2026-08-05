import { ArrowLeft } from 'lucide-react'
import {
  type FormEvent,
  useEffect,
  useState,
} from 'react'
import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom'
import {
  getAnnouncement,
  updateAnnouncement,
} from '../api/announcements.api'
import { getCategories } from '../api/categories.api'
import { CategorySelect } from '../components/forms/CategorySelect'
import { PublicationDateInput } from '../components/forms/PublicationDateInput'
import { AppLayout } from '../components/layout/AppLayout'
import type { Category } from '../features/announcements/announcement.types'
import {
  formatPublicationDateInput,
  parsePublicationDate,
} from '../utils/publicationDate'
import './AnnouncementEditorPage.css'

export function AnnouncementEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const announcementId = Number(id)
  const isValidAnnouncementId =
  Number.isInteger(announcementId) &&
  announcementId > 0
  const [categories, setCategories] = useState<Category[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [publicationDate, setPublicationDate] = useState('')
  const [selectedCategoryIds, setSelectedCategoryIds] =
    useState<number[]>([])

  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] =
    useState<string | null>(null)

  const [loadErrorMessage, setLoadErrorMessage] =
  useState<string | null>(null)  

  useEffect(() => {
    if (!isValidAnnouncementId) {
      return
    }

    const controller = new AbortController()

    async function loadEditor() {
      try {
        setIsLoading(true)
        setLoadErrorMessage(null)

        const [announcement, availableCategories] =
          await Promise.all([
            getAnnouncement(
              announcementId,
              controller.signal,
            ),
            getCategories(controller.signal),
          ])

        setTitle(announcement.title)
        setContent(announcement.content)
        setPublicationDate(
          formatPublicationDateInput(
            announcement.publishedAt,
          ),
        )
        setSelectedCategoryIds(
          announcement.categories.map(
            (category) => category.id,
          ),
        )
        setCategories(availableCategories)
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setLoadErrorMessage(
          error instanceof Error
          ? error.message
          : 'Announcement could not be loaded',
      )
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadEditor()

    return () => {
      controller.abort()
    }
  }, [announcementId, isValidAnnouncementId])

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    if (title.trim() === '') {
      setErrorMessage('Title is required')
      return
    }

    if (content.trim() === '') {
      setErrorMessage('Content is required')
      return
    }

    if (selectedCategoryIds.length === 0) {
      setErrorMessage('Select at least one category')
      return
    }

    const parsedPublicationDate =
      parsePublicationDate(publicationDate)

    if (!parsedPublicationDate) {
      setErrorMessage(
        'Publication date must use the format MM/DD/YYYY HH:mm',
      )
      return
    }

    try {
      setIsSaving(true)
      setErrorMessage(null)

      await updateAnnouncement(announcementId, {
        title: title.trim(),
        content: content.trim(),
        publishedAt: parsedPublicationDate.toISOString(),
        categoryIds: selectedCategoryIds,
      })

      navigate('/announcements')
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Announcement could not be saved',
      )
    } finally {
      setIsSaving(false)
    }
  }

  if (!isValidAnnouncementId) {
  return (
    <AppLayout>
      <section className="announcement-editor">
        <p
          className="announcement-editor__error"
          role="alert"
        >
          Invalid announcement ID
        </p>
      </section>
    </AppLayout>
  )
}

  return (
  <AppLayout>
    <section className="announcement-editor">
      <Link
        className="announcement-editor__back"
        to="/announcements"
      >
        <ArrowLeft size={16} />
        Back to announcements
      </Link>

      <h1 className="announcement-editor__title">
        Edit announcement
      </h1>

      <div className="announcement-editor__content">
        {isLoading && <p>Loading announcement...</p>}

        {!isLoading && loadErrorMessage && (
          <p
            className="announcement-editor__error"
            role="alert"
          >
            {loadErrorMessage}
          </p>
        )}

        {!isLoading && !loadErrorMessage && (
          <form
            className="announcement-form"
            onSubmit={handleSubmit}
          >
            <label className="announcement-form__field">
              <span>Title</span>

              <input
                type="text"
                value={title}
                onChange={(event) =>
                  setTitle(event.target.value)
                }
                disabled={isSaving}
                required
              />
            </label>

            <label className="announcement-form__field">
              <span>Content</span>

              <textarea
                value={content}
                onChange={(event) =>
                  setContent(event.target.value)
                }
                disabled={isSaving}
                rows={10}
                required
              />
            </label>

            <CategorySelect
              categories={categories}
              selectedIds={selectedCategoryIds}
              onChange={setSelectedCategoryIds}
              disabled={isSaving}
            />

            <PublicationDateInput
              value={publicationDate}
              onChange={setPublicationDate}
              disabled={isSaving}
            />

            {errorMessage && (
              <p
                className="announcement-editor__error"
                role="alert"
              >
                {errorMessage}
              </p>
            )}

            <div className="announcement-form__actions">
              <Link
                className="announcement-form__cancel"
                to="/announcements"
              >
                Cancel
              </Link>

              <button
                className="announcement-form__submit"
                type="submit"
                disabled={isSaving}
              >
                {isSaving
                  ? 'Saving...'
                  : 'Save changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  </AppLayout>
)
}