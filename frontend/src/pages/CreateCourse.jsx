
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'

function CreateCourse() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    thumbnail: '',
    level: 'Beginner'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e, status) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const token = localStorage.getItem('token')

      await API.post(
        '/courses',
        {
          ...formData,
          price: Number(formData.price),
          status
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setSuccess(
        status === 'Published'
          ? 'Course published successfully!'
          : 'Course saved as draft successfully!'
      )

      setTimeout(() => {
        navigate('/instructor-dashboard')
      }, 1200)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create course.')
    } finally {
      setLoading(false)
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
          <h1>Create a New Course</h1>
          <p>Share your knowledge and help students develop new skills.</p>
        </div>

        <form className="create-course-form">
          <div className="create-form-section">
            <h2>Course Information</h2>
            <p>Provide the basic details about your course.</p>

            <label>Course Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Complete Web Development Bootcamp"
              required
            />

            <label>Course Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what students will learn in this course..."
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
                  placeholder="1499"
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
          </div>

          {error && <p className="create-course-error">{error}</p>}
          {success && <p className="create-course-success">{success}</p>}

          <div className="create-course-actions">
            <button
              type="button"
              className="draft-button"
              disabled={loading}
              onClick={(e) => handleSubmit(e, 'Draft')}
            >
              Save as Draft
            </button>

            <button
              type="submit"
              className="publish-button"
              disabled={loading}
              onClick={(e) => handleSubmit(e, 'Published')}
            >
              {loading ? 'Saving...' : 'Publish Course →'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateCourse
