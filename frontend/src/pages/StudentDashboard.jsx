
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'

function StudentDashboard() {
  const navigate = useNavigate()

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!token || user?.role !== 'student') {
      navigate('/login')
      return
    }

    fetchEnrollments()
  }, [])

  const fetchEnrollments = async () => {
    try {
      const response = await API.get('/enrollments/my-enrollments', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setEnrollments(response.data.enrollments || [])
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to load your courses.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const completedCourses = enrollments.filter(
    enrollment => enrollment.completed
  ).length

  const averageProgress = enrollments.length
    ? Math.round(
        enrollments.reduce(
          (total, enrollment) => total + (enrollment.progress || 0),
          0
        ) / enrollments.length
      )
    : 0

  return (
    <div className="student-dashboard">
      <aside className="student-sidebar">
        <div className="student-logo">
          Skill<span>Bridge.</span>
        </div>

        <p className="student-sidebar-label">MENU</p>

        <nav className="student-sidebar-nav">
          <button
            className="student-nav-link active"
            onClick={() => navigate('/student-dashboard')}
          >
            🏠 Dashboard
          </button>

          <button
            className="student-nav-link"
            onClick={() => navigate('/courses')}
          >
            📚 Explore Courses
          </button>

          <button
            className="student-nav-link"
            onClick={() => navigate('/quiz-history')}
          >
            📝 Quiz History
          </button>

          <button
            className="student-nav-link"
            onClick={() => navigate('/certificates')}
          >
            🏆 Certificates
          </button>
        </nav>

        <div className="student-sidebar-bottom">
          <button onClick={handleLogout}>↪ Logout</button>
        </div>
      </aside>

      <main className="student-main">
        <header className="student-topbar">
          <div>
            <p className="topbar-label">LEARNING SPACE</p>
            <h3>Student Dashboard</h3>
          </div>

          <div className="student-profile">
            <div className="profile-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'S'}
            </div>

            <div>
              <strong>{user?.name || 'Student'}</strong>
              <p>Student</p>
            </div>
          </div>
        </header>

        <section className="student-welcome">
          <div>
            <span>WELCOME BACK</span>
            <h1>Hello, {user?.name || 'Student'}! 👋</h1>
            <p>
              Keep learning, track your progress and achieve your goals.
            </p>
          </div>

          <div className="welcome-icon">🎓</div>
        </section>

        <section className="student-stats">
          <div className="student-stat-card">
            <div className="student-stat-icon lavender">📚</div>
            <p>Enrolled Courses</p>
            <h2>{enrollments.length}</h2>
            <span>Your learning journey</span>
          </div>

          <div className="student-stat-card">
            <div className="student-stat-icon blue">🏆</div>
            <p>Completed Courses</p>
            <h2>{completedCourses}</h2>
            <span>Courses completed</span>
          </div>

          <div className="student-stat-card">
            <div className="student-stat-icon peach">📈</div>
            <p>Average Progress</p>
            <h2>{averageProgress}%</h2>
            <span>Across all enrolled courses</span>
          </div>
        </section>

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>Continue your learning journey</p>
            </div>
          </div>

          <div className="student-quick-actions">
            <button onClick={() => navigate('/courses')}>
              🔍 Explore Courses
            </button>

            <button onClick={() => navigate('/quiz-history')}>
              📝 View Quiz History
            </button>

            <button onClick={() => navigate('/certificates')}>
              🏆 My Certificates
            </button>
          </div>
        </section>

        <section className="student-section">
          <div className="student-section-heading">
            <div>
              <h2>My Courses</h2>
              <p>Pick up where you left off</p>
            </div>

            <button
              className="student-browse-link"
              onClick={() => navigate('/courses')}
            >
              Browse All →
            </button>
          </div>

          {loading ? (
            <p>Loading your courses...</p>
          ) : message ? (
            <p>{message}</p>
          ) : enrollments.length === 0 ? (
            <div className="student-empty-state">
              <div>📚</div>
              <h3>No courses enrolled yet</h3>
              <p>Explore courses and start learning today.</p>
              <button
                className="student-browse-link"
                onClick={() => navigate('/courses')}
              >
                Explore Courses →
              </button>
            </div>
          ) : (
            <div className="student-course-list">
              {enrollments.map(enrollment => (
                <div className="student-course-card" key={enrollment._id}>
                  <div className="student-course-image">
                    {enrollment.course?.thumbnail ? (
                      <img
                        src={enrollment.course.thumbnail}
                        alt={enrollment.course.title}
                      />
                    ) : (
                      <span>📘</span>
                    )}
                  </div>

                  <div className="student-course-details">
                    <span>
                      {enrollment.course?.category || 'Course'}
                    </span>

                    <h3>
                      {enrollment.course?.title || 'Course'}
                    </h3>

                    <p>
                      Instructor: {enrollment.course?.instructor?.name || 'Instructor'}
                    </p>

                    <p>
                      Progress: {enrollment.progress || 0}%
                      {enrollment.completed ? ' · Completed' : ''}
                    </p>

                    <div className="student-progress-track">
                      <div
                        className="student-progress-fill"
                        style={{
                          width: `${Math.min(enrollment.progress || 0, 100)}%`
                        }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/learning/${enrollment.course._id}`)
                    }
                    disabled={!enrollment.course?._id}
                  >
                    {enrollment.completed
                      ? 'Review Course'
                      : 'Continue Learning →'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="student-footer">
          © 2026 SkillBridge. Keep learning, keep growing.
        </footer>
      </main>
    </div>
  )
}

export default StudentDashboard
