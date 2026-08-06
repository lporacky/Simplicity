import { Navigate,  Route,  Routes} from 'react-router-dom'
import { AnnouncementEditorPage } from '../features/announcements/pages/AnnouncementEditorPage'
import { AnnouncementsPage } from '../features/announcements/pages/AnnouncementsPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to="/announcements"
            replace
          />
        }
      />

      <Route
        path="/announcements"
        element={<AnnouncementsPage />}
      />

      <Route
        path="/announcements/:id"
        element={<AnnouncementEditorPage />}
      />

      <Route
        path="*"
        element={
          <Navigate
            to="/announcements"
            replace
          />
        }
      />
    </Routes>
  )
}