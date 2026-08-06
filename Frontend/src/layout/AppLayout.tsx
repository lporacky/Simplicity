import type { ReactNode } from 'react'
import { Megaphone } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import '../styles/AppLayout.css'

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar__brand">
          <div className="sidebar__logo" aria-hidden="true">
            T
          </div>

          <span>Test city</span>
        </div>

        <nav className="sidebar__navigation" aria-label="Main navigation">
          <NavLink
            className={({ isActive }) =>
              `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
            }
            to="/announcements"
          >
            <Megaphone size={16} strokeWidth={1.8} />
            <span>Announcements</span>
          </NavLink>
        </nav>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  )
}