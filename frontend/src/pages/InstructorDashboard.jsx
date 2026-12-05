
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'

function InstructorDashboard() {
  const navigate = useNavigate()

  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const token = localStorage.getItem('token')

  let user = null

  try {
    user = JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    user = null
  }

  useEffect(() => {
    if (!token || user?.role !== 'instructor') {
      navigate('/login')
      return
    }

    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const response = await API.get('/courses/my-courses', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setCourses(response.data.courses || [])
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to load courses'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this course?'
    )

    if (!confirmDelete) return

    try {
      await API.delete(`/courses/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setCourses(prev => prev.filter(course => course._id !== id))
      setMessage('Course deleted successfully!')
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to delete course'
      )
    }
  }

  const totalStudents = courses.reduce(
    (total, course) => total + (course.studentsEnrolled || 0),
    0
  )

  const publishedCourses = courses.filter(
    course => course.status === 'Published'
  ).length

  const draftCourses = courses.filter(
    course => course.status === 'Draft'
  ).length

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="instructor-dashboard">
        Loading dashboard...
      </div>
    )
  }

  return (
    <div className="instructor-dashboard">

      <aside className="instructor-sidebar">

        <div className="instructor-sidebar-brand">
          <h2>SkillBridge</h2>
        </div>

        <nav className="instructor-nav">

          <button
            className="instructor-nav-link active"
            onClick={() => navigate('/instructor-dashboard')}
          >
            Dashboard
          </button>

          <button
            className="instructor-nav-link"
            onClick={() => navigate('/create-course')}
          >
            Create Course
          </button>

          <button
            className="instructor-nav-link"
            onClick={() => navigate('/courses')}
          >
            Explore Courses
          </button>

          <button
            className="instructor-nav-link"
            onClick={() => navigate('/')}
          >
            Home
          </button>

        </nav>

        <button
          className="instructor-logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>

      <main className="instructor-main">

        <div className="instructor-topbar">
          <div>
            <span>Instructor Dashboard</span>
            <h2>Welcome, {user?.name || 'Instructor'}!</h2>
          </div>

          <button
            className="instructor-create-button"
            onClick={() => navigate('/create-course')}
          >
            + Create Course
          </button>
        </div>

        <section className="instructor-welcome">
          <span>YOUR TEACHING SPACE</span>
          <h1>Manage your courses</h1>
          <p>
            Create courses, organize lessons, build quizzes and track your students.
          </p>
        </section>

        <section className="instructor-stats">

          <div className="instructor-stat-card">
            <span>Total Courses</span>
            <h2>{courses.length}</h2>
          </div>

          <div className="instructor-stat-card">
            <span>Published Courses</span>
            <h2>{publishedCourses}</h2>
          </div>

          <div className="instructor-stat-card">
            <span>Total Students</span>
            <h2>{totalStudents}</h2>
          </div>

          <div className="instructor-stat-card">
            <span>Draft Courses</span>
            <h2>{draftCourses}</h2>
          </div>

        </section>

        <section className="instructor-section" id="courses">

          <div className="instructor-section-header">
            <div>
              <h2>My Courses</h2>
              <p>Manage your courses, lessons and quizzes.</p>
            </div>
          </div>

          {message && (
            <p className="instructor-message">{message}</p>
          )}

          {courses.length === 0 ? (

            <div className="instructor-empty">
              <h3>No courses created yet</h3>
              <p>
                Start sharing your knowledge by creating a course.
              </p>

              <button onClick={() => navigate('/create-course')}>
                Create Your First Course
              </button>
            </div>

          ) : (

            <div className="instructor-course-list">

              {courses.map(course => (

                <div
                  className="instructor-course-card"
                  key={course._id}
                >

                  <div className="instructor-course-icon">
                    📚
                  </div>

                  <div className="instructor-course-details">
                    <h3>{course.title}</h3>

                    <p>
                      {course.category} · {course.level}
                    </p>

                    <span>
                      {course.studentsEnrolled || 0} students
                    </span>

                    <span className="instructor-course-status">
                      {course.status}
                    </span>
                  </div>

                  <div className="instructor-course-actions">

                    <button
                      onClick={() => navigate(`/manage-lessons/${course._id}`)}
                    >
                      Manage Lessons
                    </button>

                    <button
                      onClick={() => navigate(`/create-quiz/${course._id}`)}
                    >
                      Create Quiz
                    </button>

                    <button
                      onClick={() => navigate(`/edit-course/${course._id}`)}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(course._id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  )
}

export default InstructorDashboard
