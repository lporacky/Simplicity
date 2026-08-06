import {
  useEffect,
  useState,
} from 'react'
import {
  getAnnouncement,
  updateAnnouncement,
} from '../api/announcements.api'
import { getCategories } from '../api/categories.api'
import { formatPublicationDateInput } from '../utils/publicationDate'
import type { Category } from '../announcement.types'
import { validateAnnouncementForm } from '../announcementValidation'

export function useAnnouncementEditor(
  announcementId: number,
  isValidAnnouncementId: boolean,
) {
  const [categories, setCategories] = useState<Category[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [publicationDate, setPublicationDate] = useState('')
  const [
    selectedCategoryIds,
    setSelectedCategoryIds,
  ] = useState<number[]>([])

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

        const [
          announcement,
          availableCategories,
        ] = await Promise.all([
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

  async function saveAnnouncement() {
    const validation = validateAnnouncementForm({
      title,
      content,
      publicationDate,
      selectedCategoryIds,
    })

    if (!validation.success) {
      setErrorMessage(validation.error)
      return false
    }

    try {
      setIsSaving(true)
      setErrorMessage(null)

      await updateAnnouncement(
        announcementId,
        validation.data,
      )

      return true
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Announcement could not be saved',
      )

      return false
    } finally {
      setIsSaving(false)
    }
  }

  return {
    categories,
    title,
    content,
    publicationDate,
    selectedCategoryIds,
    isLoading,
    isSaving,
    errorMessage,
    loadErrorMessage,
    setTitle,
    setContent,
    setPublicationDate,
    setSelectedCategoryIds,
    saveAnnouncement,
  }
}