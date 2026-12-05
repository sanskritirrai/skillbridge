
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../services/api'

function ManageLessons() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [lessons, setLessons] = useState([])
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    title: '',
    description: '',
    videoUrl: '',
    content: '',
    order: 1
  })

  const token = localStorage.getItem('token')

  const headers = {
    Authorization: `Bearer ${token}`
  }

  const fetchData = async () => {
    try {
      const courseResponse = await API.get(`/courses/${id}`)
      setCourse(courseResponse.data.course || courseResponse.data)

      const lessonResponse = await API.get(`/lessons/course/${id}`, {
        headers
      })

      setLessons(lessonResponse.data.lessons || [])
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load lessons')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [id])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await API.post(`/lessons/course/${id}`, form, { headers })

      setMessage('Lesson added successfully!')

      setForm({
        title: '',
        description: '',
        videoUrl: '',
        content: '',
        order: lessons.length + 2
      })

      fetchData()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to add lesson')
    }
  }

  const handleDelete = async (lessonId) => {
    if (!window.confirm('Are you sure you want to delete this lesson?')) {
      return
    }

    try {
      await API.delete(`/lessons/${lessonId}`, { headers })
      setLessons(lessons.filter(lesson => lesson._id !== lessonId))
      setMessage('Lesson deleted successfully!')
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to delete lesson')
    }
  }

  if (loading) {
    return <div className="manage-lessons-page">Loading lessons...</div>
  }

  return (
    <div className="manage-lessons-page">
      <div className="manage-lessons-container">
        <button
          className="create-course-back"
          onClick={() => navigate('/instructor-dashboard')}
        >
          ← Back to Dashboard
        </button>

        <div className="manage-lessons-header">
          <span>COURSE MANAGEMENT</span>
          <h1>Manage Lessons</h1>
          <p>{course?.title}</p>
        </div>

        {message && <p className="manage-lessons-message">{message}</p>}

        <div className="manage-lessons-layout">
          <div className="manage-lessons-form">
            <h2>Add New Lesson</h2>

            <form onSubmit={handleSubmit}>
              <label>Lesson Title</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter lesson title"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter lesson description"
              />

              <label>Video URL</label>
              <input
                type="url"
                name="videoUrl"
                value={form.videoUrl}
                onChange={handleChange}
                placeholder="Paste video URL"
              />

              <label>Lesson Content</label>
              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                placeholder="Write lesson content"
              />

              <label>Lesson Order</label>
              <input
                type="number"
                name="order"
                min="1"
                value={form.order}
                onChange={handleChange}
                required
              />

              <button type="submit">Add Lesson</button>
            </form>
          </div>

          <div className="manage-lessons-list">
            <h2>Course Lessons ({lessons.length})</h2>

            {lessons.length === 0 ? (
              <p>No lessons added yet.</p>
            ) : (
              lessons.map((lesson, index) => (
                <div className="manage-lesson-card" key={lesson._id}>
                  <div>
                    <span>LESSON {lesson.order || index + 1}</span>
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>
                  </div>

                  <button
                    onClick={() => handleDelete(lesson._id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManageLessons
