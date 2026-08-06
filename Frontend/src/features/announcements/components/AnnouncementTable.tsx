import { Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Announcement } from '../announcement.types'
import '../../../styles/AnnouncementTable.css'

type AnnouncementTableProps = {
  announcements: Announcement[]
}

const publicationDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

const updateDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

function formatPublicationDate(value: string) {
  return publicationDateFormatter.format(new Date(value))
}

function formatUpdateDate(value: string) {
  return updateDateFormatter.format(new Date(value))
}

export function AnnouncementTable({
  announcements,
}: AnnouncementTableProps) {
  return (
    <div className="announcement-table-wrapper">
      <table className="announcement-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Publication date</th>
            <th>Last update</th>
            <th>Categories</th>
            <th>
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>

        <tbody>
          {announcements.map((announcement) => (
            <tr key={announcement.id}>
              <td>{announcement.title}</td>

              <td>
                {formatPublicationDate(announcement.publishedAt)}
              </td>

              <td>{formatUpdateDate(announcement.updatedAt)}</td>

              <td>
                {announcement.categories
                  .map((category) => category.name)
                  .join(', ')}
              </td>

              <td className="announcement-table__actions">
                <Link
                  className="announcement-table__edit"
                  to={`/announcements/${announcement.id}`}
                  aria-label={`Edit ${announcement.title}`}
                  title="Edit announcement"
                >
                  <Pencil size={16} strokeWidth={1.7} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}