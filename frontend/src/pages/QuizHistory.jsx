
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'

function QuizHistory() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const [attempts, setAttempts] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    if (!token || user?.role !== 'student') {
      navigate('/login')
      return
    }

    const fetchHistory = async () => {
      try {
        const response = await API.get('/quizzes/my-attempts', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        setAttempts(response.data.attempts)
      } catch (error) {
        setMessage(
          error.response?.data?.message || 'Unable to load quiz history.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  return (
    <div className="quiz-history-page">
      <header className="quiz-history-header">
        <h2>SkillBridge</h2>
        <button onClick={() => navigate('/student-dashboard')}>
          ← Dashboard
        </button>
      </header>

      <main className="quiz-history-container">
        <div className="quiz-history-intro">
          <span>YOUR LEARNING JOURNEY</span>
          <h1>Quiz History</h1>
          <p>Track your quiz attempts and see how much you've learned.</p>
        </div>

        {loading ? (
          <div className="quiz-history-empty">Loading your results...</div>
        ) : message ? (
          <div className="quiz-history-empty">{message}</div>
        ) : attempts.length === 0 ? (
          <div className="quiz-history-empty">
            <h3>No quiz attempts yet</h3>
            <p>Complete a course quiz to see your results here.</p>
            <button onClick={() => navigate('/student-dashboard')}>
              Explore My Courses
            </button>
          </div>
        ) : (
          <>
            <div className="quiz-history-summary">
              <div>
                <span>Total Attempts</span>
                <h2>{attempts.length}</h2>
              </div>

              <div>
                <span>Average Score</span>
                <h2>
                  {Math.round(
                    attempts.reduce((total, item) => total + item.score, 0) /
                    attempts.length
                  )}%
                </h2>
              </div>
            </div>

            <div className="quiz-history-list">
              {attempts.map(attempt => (
                <div className="quiz-history-card" key={attempt._id}>
                  <div>
                    <h3>{attempt.quiz?.title || 'Quiz'}</h3>
                    <p>{attempt.course?.title || 'Course'}</p>
                    <span>
                      Attempted on {new Date(attempt.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="quiz-history-score">
                    <h2>{attempt.score}%</h2>
                    <p>
                      {attempt.correctAnswers} / {attempt.totalQuestions} correct
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default QuizHistory
