import { Navigate, useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  if (!token || !user) {
    return <Navigate to="/login" replace />
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="dashboard-page">
      <nav className="dashboard-nav">
        <div className="auth-brand">Skill<span>Bridge</span></div>
        <button onClick={logout} className="primary-btn">Logout</button>
      </nav>

      <div className="dashboard-content">
        <span className="eyebrow">
          {user.role === 'instructor' ? 'INSTRUCTOR DASHBOARD' : 'STUDENT DASHBOARD'}
        </span>

        <h1>Welcome, {user.name}!</h1>

        <p>
          {user.role === 'instructor'
            ? 'Manage your courses and inspire learners.'
            : 'Continue learning and build new skills.'}
        </p>

        <div className="dashboard-card">
          <h3>Account Information</h3>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard