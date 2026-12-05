
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'

function AdminDashboard() {
  const navigate = useNavigate()

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const [stats, setStats] = useState({})
  const [users, setUsers] = useState([])
  const [courses, setCourses] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [message, setMessage] = useState('')

  const headers = {
    Authorization: `Bearer ${token}`
  }

  useEffect(() => {
    if (!token || user?.role !== 'admin') {
      navigate('/login')
      return
    }

    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      const [statsResponse, usersResponse, coursesResponse] =
        await Promise.all([
          API.get('/admin/stats', { headers }),
          API.get('/admin/users', { headers }),
          API.get('/admin/courses', { headers })
        ])

      setStats(statsResponse.data)
      setUsers(usersResponse.data.users || [])
      setCourses(coursesResponse.data.courses || [])
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load dashboard')
    }
  }

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return

    try {
      await API.delete(`/admin/users/${id}`, { headers })
      fetchDashboard()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to delete user')
    }
  }

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return

    try {
      await API.delete(`/admin/courses/${id}`, { headers })
      fetchDashboard()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to delete course')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h2>SkillBridge</h2>
          <span>ADMIN PANEL</span>
        </div>
        <div>
          <span>{user?.name || 'Administrator'}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="admin-container">
        <section className="admin-welcome">
          <span>PLATFORM MANAGEMENT</span>
          <h1>Admin Dashboard</h1>
          <p>Monitor users, courses and platform activity.</p>
        </section>

        {message && <p className="admin-message">{message}</p>}

        <nav className="admin-tabs">
          <button
            className={activeTab === 'overview' ? 'active' : ''}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={activeTab === 'users' ? 'active' : ''}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
          <button
            className={activeTab === 'courses' ? 'active' : ''}
            onClick={() => setActiveTab('courses')}
          >
            Courses
          </button>
        </nav>

        {activeTab === 'overview' && (
          <section className="admin-stats-grid">
            {[
              ['Total Users', stats.totalUsers],
              ['Students', stats.totalStudents],
              ['Instructors', stats.totalInstructors],
              ['Total Courses', stats.totalCourses],
              ['Enrollments', stats.totalEnrollments],
              ['Quizzes', stats.totalQuizzes],
              ['Reviews', stats.totalReviews]
            ].map(([label, value]) => (
              <div className="admin-stat-card" key={label}>
                <span>{label}</span>
                <h2>{value ?? 0}</h2>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'users' && (
          <section className="admin-table-section">
            <h2>Manage Users</h2>
            <div className="admin-table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(item => (
                    <tr key={item._id}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.role}</td>
                      <td>
                        {item.role !== 'admin' && (
                          <button
                            className="admin-delete-button"
                            onClick={() => handleDeleteUser(item._id)}
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === 'courses' && (
          <section className="admin-table-section">
            <h2>Manage Courses</h2>
            <div className="admin-table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Instructor</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map(item => (
                    <tr key={item._id}>
                      <td>{item.title}</td>
                      <td>{item.instructor?.name || 'Unknown'}</td>
                      <td>{item.status}</td>
                      <td>
                        <button
                          className="admin-delete-button"
                          onClick={() => handleDeleteCourse(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default AdminDashboard
