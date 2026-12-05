
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../services/api'

function EditCourse() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    thumbnail: '',
    level: 'Beginner',
    status: 'Draft'
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await API.get(`/courses/${id}`)

        const course = response.data.course

        setFormData({
          title: course.title || '',
          description: course.description || '',
          category: course.category || '',
          price: course.price ?? '',
          thumbnail: course.thumbnail || '',
          level: course.level || 'Beginner',
          status: course.status || 'Draft'
        })
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load course.')
      } finally {
        setLoading(false)
      }
    }

    fetchCourse()
  }, [id])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      await API.put(
        `/courses/${id}`,
        {
          ...formData,
          price: Number(formData.price)
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )

      setSuccess('Course updated successfully!')

      setTimeout(() => {
        navigate('/instructor-dashboard')
      }, 1200)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update course.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this course? This action cannot be undone.'
    )

    if (!confirmed) return

    try {
      await API.delete(`/courses/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })

      navigate('/instructor-dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete course.')
    }
  }

  if (!localStorage.getItem('token')) {
    navigate('/login')
    return null
  }

  const user = JSON.parse(localStorage.getItem('user') || 'null')

  if (user?.role !== 'instructor') {
    navigate('/student-dashboard')
    return null
  }

  if (loading) {
    return <div className="create-course-page">Loading course...</div>
  }

  if (error && !formData.title) {
    return (
      <div className="create-course-page">
        <p className="create-course-error">{error}</p>
        <button
          className="create-course-back"
          onClick={() => navigate('/instructor-dashboard')}
        >
          ← Back to Dashboard
        </button>
      </div>
    )
  }

  return (
    <div className="create-course-page">
      <div className="create-course-container">
        <button
          className="create-course-back"
          onClick={() => navigate('/instructor-dashboard')}
        >
          ← Back to Dashboard
        </button>

        <div className="create-course-heading">
          <span>INSTRUCTOR WORKSPACE</span>
          <h1>Edit Your Course</h1>
          <p>Update your course information and settings.</p>
        </div>

        <form className="create-course-form" onSubmit={handleSubmit}>
          <div className="create-form-section">
            <h2>Course Information</h2>
            <p>Make changes to your course details.</p>

            <label>Course Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <label>Course Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            />

            <div className="create-form-row">
              <div>
                <label>Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Data Science">Data Science</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Programming">Programming</option>
                  <option value="App Development">App Development</option>
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              <div>
                <label>Course Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>
            </div>

            <label>Difficulty Level</label>
            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <label>Course Thumbnail URL</label>
            <input
              type="url"
              name="thumbnail"
              value={formData.thumbnail}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />

            <label>Course Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>

          {error && <p className="create-course-error">{error}</p>}
          {success && <p className="create-course-success">{success}</p>}

          <div className="create-course-actions">
            <button
              type="button"
              className="draft-button"
              onClick={handleDelete}
              disabled={saving}
              style={{ color: '#d14343', borderColor: '#d14343', marginRight: 'auto' }}
            >
              Delete Course
            </button>

            <button
              type="submit"
              className="publish-button"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditCourse
