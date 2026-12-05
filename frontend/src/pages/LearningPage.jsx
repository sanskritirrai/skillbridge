
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../services/api'

function LearningPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [course, setCourse] = useState(null)
  const [lessons, setLessons] = useState([])
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [completedLessons, setCompletedLessons] = useState([])
  const [progress, setProgress] = useState(0)
  const [loading, setLoading] = useState(true)
  const [completing, setCompleting] = useState(false)
  const [message, setMessage] = useState('')

  const token = localStorage.getItem('token')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => {
    const fetchLearningData = async () => {
      if (!token) {
        navigate('/login', { replace: true })
        return
      }

      const user = JSON.parse(localStorage.getItem('user') || 'null')

      if (user?.role !== 'student') {
        navigate('/login', { replace: true })
        return
      }

      try {
        const enrollmentResponse = await API.get(
          '/enrollments/my-enrollments',
          { headers }
        )

        const enrollment = enrollmentResponse.data.enrollments.find(
          item => item.course?._id === id
        )

        if (!enrollment) {
          setMessage('You are not enrolled in this course.')
          return
        }

        setCourse(enrollment.course)
        setProgress(enrollment.progress || 0)
        setCompletedLessons(
          (enrollment.completedLessons || []).map(
            lesson => lesson._id || lesson
          )
        )

        const lessonResponse = await API.get(
          `/lessons/course/${id}`,
          { headers }
        )

        const courseLessons = lessonResponse.data.lessons || []

        setLessons(courseLessons)

        if (courseLessons.length > 0) {
          setSelectedLesson(courseLessons[0])
        }
      } catch (error) {
        setMessage(
          error.response?.data?.message || 'Unable to load course.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchLearningData()
  }, [id, navigate])

  const getYoutubeEmbedUrl = (url) => {
    if (!url) return ''

    try {
      const parsedUrl = new URL(url)

      if (parsedUrl.hostname.includes('youtu.be')) {
        return `https://www.youtube.com/embed/${parsedUrl.pathname.slice(1)}`
      }

      if (parsedUrl.hostname.includes('youtube.com')) {
        const videoId = parsedUrl.searchParams.get('v')

        if (videoId) {
          return `https://www.youtube.com/embed/${videoId}`
        }

        if (parsedUrl.pathname.startsWith('/embed/')) {
          return url
        }
      }

      return ''
    } catch {
      return ''
    }
  }

  const handleCompleteLesson = async () => {
    if (!selectedLesson || completedLessons.includes(selectedLesson._id)) {
      return
    }

    try {
      setCompleting(true)
      setMessage('')

      const response = await API.post(
        '/enrollments/complete-lesson',
        { lessonId: selectedLesson._id },
        { headers }
      )

      setCompletedLessons(
        (response.data.completedLessons || []).map(
          lesson => lesson._id || lesson
        )
      )

      setProgress(response.data.progress)
      setMessage('Lesson completed successfully!')
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to complete lesson.'
      )
    } finally {
      setCompleting(false)
    }
  }

  if (loading) {
    return <div className="learning-page">Loading your classroom...</div>
  }

  if (!course) {
    return (
      <div className="learning-page">
        <p>{message || 'Course not found.'}</p>
        <button onClick={() => navigate('/student-dashboard')}>
          Back to Dashboard
        </button>
      </div>
    )
  }

  const currentLessonCompleted =
    selectedLesson && completedLessons.includes(selectedLesson._id)

  return (
    <div className="learning-page">
      <header className="learning-header">
        <button onClick={() => navigate('/student-dashboard')}>
          ← My Dashboard
        </button>
        <h2>SkillBridge</h2>
        <span>My Classroom</span>
      </header>

      <div className="learning-layout">
        <main className="learning-main">
          <div className="learning-video">
            {selectedLesson?.videoUrl &&
            getYoutubeEmbedUrl(selectedLesson.videoUrl) ? (
              <iframe
                src={getYoutubeEmbedUrl(selectedLesson.videoUrl)}
                title={selectedLesson.title}
                allowFullScreen
              />
            ) : selectedLesson?.videoUrl ? (
              <video src={selectedLesson.videoUrl} controls />
            ) : (
              <div className="learning-video-placeholder">
                <span>▶</span>
                <p>No video available for this lesson</p>
              </div>
            )}
          </div>

          <div className="learning-content">
            <span>NOW LEARNING</span>
            <h1>{selectedLesson?.title || course.title}</h1>

            <p>
              {selectedLesson?.description ||
                'Select a lesson from the course curriculum to begin.'}
            </p>

            <div className="learning-progress">
              <div>
                <strong>Your Course Progress</strong>
                <span>{progress}%</span>
              </div>

              <div className="learning-progress-track">
                <div
                  className="learning-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="learning-lesson-content">
              <h2>Lesson Content</h2>
              <p>
                {selectedLesson?.content ||
                  'Your instructor has not added lesson content yet.'}
              </p>
            </div>

            <button
              className="learning-quiz-button"
              onClick={() => navigate(`/quizzes/${id}`)}
            >
              Take Course Quiz →
            </button>

            {selectedLesson && (
              <button
                className="learning-complete-button"
                onClick={handleCompleteLesson}
                disabled={completing || currentLessonCompleted}
              >
                {completing
                  ? 'Saving Progress...'
                  : currentLessonCompleted
                    ? '✓ Lesson Completed'
                    : 'Mark Lesson as Completed'}
              </button>
            )}

            {message && (
              <p className="learning-message">{message}</p>
            )}
          </div>
        </main>

        <aside className="learning-sidebar">
          <div className="learning-sidebar-header">
            <h2>Course Curriculum</h2>
            <p>
              {completedLessons.length} of {lessons.length} lessons completed
            </p>
          </div>

          {lessons.length === 0 ? (
            <p className="learning-empty">
              No lessons have been added yet.
            </p>
          ) : (
            <div className="learning-lesson-list">
              {lessons.map((lesson, index) => {
                const completed = completedLessons.includes(lesson._id)

                return (
                  <button
                    key={lesson._id}
                    className={`learning-lesson-item ${
                      selectedLesson?._id === lesson._id ? 'active' : ''
                    }`}
                    onClick={() => setSelectedLesson(lesson)}
                  >
                    <span>{completed ? '✓' : index + 1}</span>
                    <div>
                      <strong>{lesson.title}</strong>
                      <small>
                        {completed
                          ? 'Completed'
                          : `Lesson ${lesson.order || index + 1}`}
                      </small>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}

export default LearningPage
