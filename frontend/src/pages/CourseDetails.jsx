
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../services/api'

function CourseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [enrolling, setEnrolling] = useState(false)
  const [message, setMessage] = useState('')
  const [alreadyEnrolled, setAlreadyEnrolled] = useState(false)

  const [reviews, setReviews] = useState([])
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [reviewMessage, setReviewMessage] = useState('')
  const [submittingReview, setSubmittingReview] = useState(false)
  const [hasReviewed, setHasReviewed] = useState(false)

  const token = localStorage.getItem('token')

  let user = null

  try {
    user = JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    user = null
  }

  const fetchReviews = async () => {
    try {
      const response = await API.get(`/reviews/course/${id}`)
      const fetchedReviews = response.data.reviews || []

      setReviews(fetchedReviews)

      if (user?._id) {
        setHasReviewed(
          fetchedReviews.some(review => review.student?._id === user._id)
        )
      }
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await API.get(`/courses/${id}`)
        setCourse(response.data.course || response.data)
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load course.')
      } finally {
        setLoading(false)
      }
    }

    fetchCourse()
    fetchReviews()
  }, [id])

  useEffect(() => {
    const checkEnrollment = async () => {
      if (!token || user?.role !== 'student') return

      try {
        const response = await API.get('/enrollments/my-enrollments', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const enrolled = response.data.enrollments.some(
          item => item.course?._id === id
        )

        setAlreadyEnrolled(enrolled)
      } catch (err) {
        console.error(err)
      }
    }

    checkEnrollment()
  }, [id, token])

  const handleEnroll = async () => {
    if (!token) {
      navigate('/login')
      return
    }

    if (user?.role !== 'student') {
      setMessage('Only students can enroll in courses.')
      return
    }

    if (alreadyEnrolled) {
      navigate('/student-dashboard')
      return
    }

    try {
      setEnrolling(true)
      setMessage('')

      const response = await API.post(
        '/enrollments',
        { courseId: id },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setAlreadyEnrolled(true)
      setMessage(response.data.message || 'Enrolled successfully!')

      setCourse(prev => ({
        ...prev,
        studentsEnrolled: (prev.studentsEnrolled || 0) + 1
      }))
    } catch (err) {
      setMessage(
        err.response?.data?.message || 'Enrollment failed. Please try again.'
      )
    } finally {
      setEnrolling(false)
    }
  }

  const handleReview = async (e) => {
    e.preventDefault()
    setReviewMessage('')

    if (!token) {
      navigate('/login')
      return
    }

    try {
      setSubmittingReview(true)

      await API.post(
        `/reviews/course/${id}`,
        { rating, comment },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setReviewMessage('Review submitted successfully!')
      setComment('')
      setHasReviewed(true)
      await fetchReviews()

      const response = await API.get(`/courses/${id}`)
      setCourse(response.data.course || response.data)
    } catch (err) {
      setReviewMessage(
        err.response?.data?.message || 'Unable to submit review.'
      )
    } finally {
      setSubmittingReview(false)
    }
  }

  if (loading) {
    return <div className="course-details-page">Loading course...</div>
  }

  if (error || !course) {
    return (
      <div className="course-details-page">
        <p className="courses-message">{error || 'Course not found.'}</p>
        <button onClick={() => navigate('/courses')}>
          ← Back to Courses
        </button>
      </div>
    )
  }

  return (
    <div className="course-details-page">
      <div className="course-details-container">
        <button
          className="create-course-back"
          onClick={() => navigate('/courses')}
        >
          ← Back to Courses
        </button>

        <div className="course-details-layout">
          <div className="course-details-main">
            <span className="explore-course-category">
              {course.category}
            </span>

            <h1>{course.title}</h1>

            <p className="course-details-description">
              {course.description}
            </p>

            <div className="course-details-instructor">
              <div className="course-instructor-avatar">
                {course.instructor?.name?.charAt(0).toUpperCase() || 'I'}
              </div>
              <div>
                <span>Course Instructor</span>
                <strong>{course.instructor?.name || 'Instructor'}</strong>
              </div>
            </div>

            <div className="course-overview">
              <h2>About This Course</h2>
              <p>{course.description}</p>

              <div className="course-overview-grid">
                <div>
                  <span>Difficulty Level</span>
                  <strong>{course.level}</strong>
                </div>

                <div>
                  <span>Students Enrolled</span>
                  <strong>{course.studentsEnrolled || 0}</strong>
                </div>

                <div>
                  <span>Course Rating</span>
                  <strong>⭐ {course.rating || 0}</strong>
                </div>
              </div>
            </div>
          </div>

          <aside className="course-purchase-card">
            <div className="course-details-thumbnail">
              {course.thumbnail ? (
                <img src={course.thumbnail} alt={course.title} />
              ) : (
                <span>📚</span>
              )}
            </div>

            <div className="course-purchase-info">
              <span>COURSE PRICE</span>
              <h2>₹{course.price}</h2>

              <button
                className="course-enroll-button"
                onClick={handleEnroll}
                disabled={enrolling}
              >
                {enrolling
                  ? 'Enrolling...'
                  : alreadyEnrolled
                    ? 'Go to My Courses →'
                    : 'Enroll Now →'}
              </button>

              {message && (
                <p className="course-enrollment-message">{message}</p>
              )}

              <p>Start learning and build new skills.</p>

              <div className="course-includes">
                <strong>Course Information</strong>
                <p>✓ Expert instructor</p>
                <p>✓ Structured learning</p>
                <p>✓ Beginner-friendly guidance</p>
              </div>
            </div>
          </aside>
        </div>

        <section className="course-reviews-section">
          <div className="course-reviews-heading">
            <span>STUDENT FEEDBACK</span>
            <h2>Course Reviews</h2>
            <p>
              ⭐ {course.rating || 0} average rating · {reviews.length} reviews
            </p>
          </div>

          {token && user?.role === 'student' && alreadyEnrolled && !hasReviewed && (
            <form className="course-review-form" onSubmit={handleReview}>
              <h3>Share Your Experience</h3>

              <label>Your Rating</label>

              <div className="review-stars">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    type="button"
                    key={star}
                    className={star <= rating ? 'active' : ''}
                    onClick={() => setRating(star)}
                  >
                    ★
                  </button>
                ))}
              </div>

              <label>Your Review</label>

              <textarea
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="Tell other students about your experience..."
                required
              />

              <button type="submit" disabled={submittingReview}>
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>

              {reviewMessage && <p>{reviewMessage}</p>}
            </form>
          )}

          {hasReviewed && (
            <p className="review-success-message">
              Thank you! You have already reviewed this course.
            </p>
          )}

          {reviewMessage && !hasReviewed && (
            <p className="review-error-message">{reviewMessage}</p>
          )}

          <div className="course-review-list">
            {reviews.length === 0 ? (
              <p>No reviews yet. Be the first to review this course!</p>
            ) : (
              reviews.map(review => (
                <div className="course-review-card" key={review._id}>
                  <div className="course-review-card-header">
                    <strong>{review.student?.name || 'Student'}</strong>
                    <span>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                  </div>

                  <p>{review.comment}</p>

                  <small>
                    {new Date(review.createdAt).toLocaleDateString()}
                  </small>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default CourseDetails
