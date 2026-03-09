import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <div className="dashboard-card-glow" />
        <h1 className="dashboard-title">Hello, {user?.displayName || 'User'}</h1>
        <p className="dashboard-email">{user?.email}</p>
        <p className="dashboard-message">You're signed in. This is your dashboard.</p>
      </div>
    </div>
  )
}
