import { Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function Layout() {
  const { token, logout } = useAuth()

  return (
    <div className="layout">
      {token && (
        <header className="header">
          <Link to="/" className="logo">Auth</Link>
          <button type="button" className="btn btn-ghost" onClick={logout}>
            Sign out
          </button>
        </header>
      )}
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}
