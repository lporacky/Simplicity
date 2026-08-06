import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CategorySelect } from './CategorySelect'
import { PublicationDateInput } from './PublicationDateInput'
import type { Category } from '../announcement.types'
import '../../../styles/AnnouncementForm.css'

type AnnouncementFormProps = {
  categories: Category[]
  title: string
  content: string
  publicationDate: string
  selectedCategoryIds: number[]
  errorMessage: string | null
  isSaving: boolean
  onTitleChange: (value: string) => void
  onContentChange: (value: string) => void
  onPublicationDateChange: (value: string) => void
  onSelectedCategoryIdsChange: (ids: number[]) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function AnnouncementForm({
  categories,
  title,
  content,
  publicationDate,
  selectedCategoryIds,
  errorMessage,
  isSaving,
  onTitleChange,
  onContentChange,
  onPublicationDateChange,
  onSelectedCategoryIdsChange,
  onSubmit,
}: AnnouncementFormProps) {
  return (
    <form
      className="announcement-form"
      onSubmit={onSubmit}
    >
      <label className="announcement-form__field">
        <span>Title</span>

        <input
          type="text"
          value={title}
          onChange={(event) =>
            onTitleChange(event.target.value)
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
            onContentChange(event.target.value)
          }
          disabled={isSaving}
          rows={10}
          required
        />
      </label>

      <CategorySelect
        categories={categories}
        selectedIds={selectedCategoryIds}
        onChange={onSelectedCategoryIdsChange}
        disabled={isSaving}
      />

      <PublicationDateInput
        value={publicationDate}
        onChange={onPublicationDateChange}
        disabled={isSaving}
      />

      {errorMessage && (
        <p
          className="announcement-form__error"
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
            : 'Publish'}
        </button>
      </div>
    </form>
  )
}