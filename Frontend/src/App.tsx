import { Navigate, Route, Routes } from 'react-router-dom'
import { AnnouncementEditorPage } from './pages/AnnouncementEditorPage'
import { AnnouncementsPage } from './pages/AnnouncementsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/announcements" replace />} />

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
        element={<Navigate to="/announcements" replace />}
      />
    </Routes>
  )
}

export default App