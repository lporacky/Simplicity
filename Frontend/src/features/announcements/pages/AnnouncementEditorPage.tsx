import { ArrowLeft } from 'lucide-react'
import type { FormEvent } from 'react'
import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { AppLayout } from '../../../layout/AppLayout'
import { AnnouncementForm } from '../components/AnnouncementForm'
import { useAnnouncementEditor } from '../hooks/useAnnouncementEditor'
import '../../../styles/AnnouncementEditorPage.css'

export function AnnouncementEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const announcementId = Number(id)

  const isValidAnnouncementId =
    Number.isInteger(announcementId) &&
    announcementId > 0

  const editor = useAnnouncementEditor(
    announcementId,
    isValidAnnouncementId,
  )

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()

    const wasSaved = await editor.saveAnnouncement()

    if (wasSaved) {
      navigate('/announcements')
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


        <h1 className="announcement-editor__title">
          Edit announcement
        </h1>

        <div className="announcement-editor__content">
          {editor.isLoading && (
            <p>Loading announcement...</p>
          )}

          {!editor.isLoading &&
            editor.loadErrorMessage && (
              <p
                className="announcement-editor__error"
                role="alert"
              >
                {editor.loadErrorMessage}
              </p>
            )}

          {!editor.isLoading &&
            !editor.loadErrorMessage && (
              <AnnouncementForm
                categories={editor.categories}
                title={editor.title}
                content={editor.content}
                publicationDate={
                  editor.publicationDate
                }
                selectedCategoryIds={
                  editor.selectedCategoryIds
                }
                errorMessage={
                  editor.errorMessage
                }
                isSaving={editor.isSaving}
                onTitleChange={editor.setTitle}
                onContentChange={editor.setContent}
                onPublicationDateChange={
                  editor.setPublicationDate
                }
                onSelectedCategoryIdsChange={
                  editor.setSelectedCategoryIds
                }
                onSubmit={handleSubmit}
              />
            )}
        </div>
      </section>
    </AppLayout>
  )
}