
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'

function Courses() {
  const navigate = useNavigate()

  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await API.get('/courses')
        setCourses(response.data.courses)
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load courses.')
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  const categories = [
    'All',
    ...new Set(courses.map(course => course.category))
  ]

  const filteredCourses = courses.filter(course => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.category.toLowerCase().includes(search.toLowerCase()) ||
      course.instructor?.name?.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || course.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <div className="courses-page">
      <div className="courses-header">
        <div className="courses-header-content">
          <span>EXPLORE YOUR POTENTIAL</span>
          <h1>Discover Courses</h1>
          <p>
            Learn new skills, explore your interests, and take the next step
            in your journey.
          </p>
        </div>
      </div>

      <div className="courses-container">
        <div className="courses-toolbar">
          <input
            type="text"
            placeholder="Search courses, categories or instructors..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            {categories.map(item => (
              <option value={item} key={item}>
                {item === 'All' ? 'All Categories' : item}
              </option>
            ))}
          </select>
        </div>

        <div className="courses-results-heading">
          <div>
            <h2>Available Courses</h2>
            <p>{filteredCourses.length} courses found</p>
          </div>
        </div>

        {loading ? (
          <p className="courses-message">Loading courses...</p>
        ) : error ? (
          <p className="courses-message">{error}</p>
        ) : filteredCourses.length === 0 ? (
          <p className="courses-message">
            No courses found. Try another search.
          </p>
        ) : (
          <div className="courses-grid">
            {filteredCourses.map(course => (
              <div className="explore-course-card" key={course._id}>
                <div className="explore-course-image">
                  {course.thumbnail ? (
                    <img src={course.thumbnail} alt={course.title} />
                  ) : (
                    <span>📚</span>
                  )}
                </div>

                <div className="explore-course-info">
                  <span className="explore-course-category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>

                  <p className="explore-course-instructor">
                    By {course.instructor?.name || 'Instructor'}
                  </p>

                  <div className="explore-course-meta">
                    <span>{course.level}</span>
                    <span>⭐ {course.rating || 0}</span>
                  </div>

                  <div className="explore-course-bottom">
                    <strong>₹{course.price}</strong>

                    <button
                      onClick={() => navigate(`/courses/${course._id}`)}
                    >
                      View Course →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Courses
