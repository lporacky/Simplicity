import type { UpdateAnnouncementInput } from './announcement.types'
import { parsePublicationDate } from './utils/publicationDate'

export type AnnouncementFormValues = {
  title: string
  content: string
  publicationDate: string
  selectedCategoryIds: number[]
}

type ValidationResult =
  | {
      success: true
      data: UpdateAnnouncementInput
    }
  | {
      success: false
      error: string
    }

export function validateAnnouncementForm(
  values: AnnouncementFormValues,
): ValidationResult {
  const title = values.title.trim()
  const content = values.content.trim()

  if (!title) {
    return {
      success: false,
      error: 'Title is required',
    }
  }

  if (!content) {
    return {
      success: false,
      error: 'Content is required',
    }
  }

  if (values.selectedCategoryIds.length === 0) {
    return {
      success: false,
      error: 'Select at least one category',
    }
  }

  const publicationDate = parsePublicationDate(
    values.publicationDate,
  )

  if (!publicationDate) {
    return {
      success: false,
      error:
        'Publication date must use the format MM/DD/YYYY HH:mm',
    }
  }

  return {
    success: true,
    data: {
      title,
      content,
      publishedAt: publicationDate.toISOString(),
      categoryIds: values.selectedCategoryIds,
    },
  }
}