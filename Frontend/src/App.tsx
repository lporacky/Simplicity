import { Navigate, Route, Routes } from 'react-router-dom'
import { AnnouncementsPage } from './pages/AnnouncementsPage.tsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/announcements" replace />} />
      <Route path="/announcements" element={<AnnouncementsPage />} />
    </Routes>
  )
}

export default App