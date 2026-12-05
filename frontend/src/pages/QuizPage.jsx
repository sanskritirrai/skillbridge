
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../services/api'

function QuizPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [quizzes, setQuizzes] = useState([])
  const [selectedQuiz, setSelectedQuiz] = useState(null)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')

  const headers = {
    Authorization: `Bearer ${token}`
  }

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    if (!token || !user) {
      navigate('/login', { replace: true })
      return
    }

    if (user.role !== 'student') {
      navigate('/student-dashboard', { replace: true })
      return
    }

    fetchQuizzes()
  }, [id])

  const fetchQuizzes = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await API.get(
        `/quizzes/course/${id}`,
        { headers }
      )

      setQuizzes(response.data.quizzes || [])
    } catch (err) {
      console.log('QUIZ API ERROR:', err.response?.status)
      console.log('ERROR MESSAGE:', err.response?.data)

      setError(
        err.response?.data?.message || 'Unable to load quizzes.'
      )
    } finally {
      setLoading(false)
    }
  }

  const startQuiz = async (quizId) => {
    try {
      setLoading(true)
      setError('')
      setResult(null)

      const response = await API.get(
        `/quizzes/${quizId}`,
        { headers }
      )

      const quiz = response.data.quiz

      if (!quiz || !Array.isArray(quiz.questions)) {
        throw new Error('Invalid quiz data received.')
      }

      setSelectedQuiz(quiz)
      setAnswers(Array(quiz.questions.length).fill(null))
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to open quiz.'
      )
    } finally {
      setLoading(false)
    }
  }

  const selectAnswer = (questionIndex, optionIndex) => {
    setAnswers(prev => {
      const updated = [...prev]
      updated[questionIndex] = optionIndex
      return updated
    })
  }

  const submitQuiz = async (e) => {
    e.preventDefault()

    if (answers.some(answer => answer === null)) {
      setError('Please answer all questions before submitting.')
      return
    }

    try {
      setSubmitting(true)
      setError('')

      const response = await API.post(
        `/quizzes/${selectedQuiz._id}/submit`,
        { answers },
        { headers }
      )

      setResult(response.data)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to submit quiz.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const cardStyle = {
    background: '#ffffff',
    border: '1px solid #e8eaf0',
    borderRadius: '14px',
    padding: '24px',
    marginBottom: '18px'
  }

  const buttonStyle = {
    background: '#273b70',
    color: '#ffffff',
    border: 'none',
    padding: '12px 22px',
    borderRadius: '9px',
    cursor: 'pointer',
    fontWeight: '600'
  }

  if (loading) {
    return (
      <div style={{ padding: '60px', textAlign: 'center' }}>
        Loading quizzes...
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f6f7fb',
      padding: '35px 20px'
    }}>
      <main style={{ maxWidth: '850px', margin: 'auto' }}>
        <button
          style={{ ...buttonStyle, marginBottom: '25px' }}
          onClick={() => navigate(`/learning/${id}`)}
        >
          ← Back to Classroom
        </button>

        <div style={{ marginBottom: '30px' }}>
          <span style={{
            color: '#777fa0',
            fontWeight: '700',
            fontSize: '12px'
          }}>
            SKILLBRIDGE LEARNING
          </span>

          <h1 style={{ color: '#202b48', marginBottom: '8px' }}>
            Course Quizzes
          </h1>

          <p style={{ color: '#737b90' }}>
            Test your knowledge and track your progress.
          </p>
        </div>

        {error && (
          <p style={{
            color: '#c0392b',
            background: '#fff0f0',
            padding: '12px',
            borderRadius: '8px'
          }}>
            {error}
          </p>
        )}

        {!selectedQuiz && (
          <>
            {quizzes.length === 0 ? (
              <div style={cardStyle}>
                <h3>No quizzes available yet</h3>
                <p style={{ color: '#737b90' }}>
                  Your instructor has not added a quiz to this course yet.
                </p>
              </div>
            ) : (
              quizzes.map(quiz => (
                <div key={quiz._id} style={cardStyle}>
                  <h2 style={{ color: '#202b48' }}>
                    {quiz.title}
                  </h2>

                  <p style={{ color: '#737b90' }}>
                    {quiz.questions?.length || 0} Questions
                  </p>

                  <button
                    style={buttonStyle}
                    onClick={() => startQuiz(quiz._id)}
                  >
                    Start Quiz →
                  </button>
                </div>
              ))
            )}
          </>
        )}

        {selectedQuiz && !result && (
          <form onSubmit={submitQuiz}>
            <div style={cardStyle}>
              <h2 style={{ color: '#202b48' }}>
                {selectedQuiz.title}
              </h2>

              <p style={{ color: '#737b90' }}>
                Answer all questions and submit your quiz.
              </p>
            </div>

            {selectedQuiz.questions.map((question, index) => (
              <div key={index} style={cardStyle}>
                <h3 style={{ color: '#202b48' }}>
                  {index + 1}. {question.question}
                </h3>

                <div style={{
                  display: 'grid',
                  gap: '12px',
                  marginTop: '18px'
                }}>
                  {question.options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      style={{
                        display: 'flex',
                        gap: '12px',
                        alignItems: 'center',
                        padding: '13px',
                        border: answers[index] === optionIndex
                          ? '2px solid #5269a5'
                          : '1px solid #e0e3ec',
                        borderRadius: '9px',
                        cursor: 'pointer',
                        background: answers[index] === optionIndex
                          ? '#f0f3fc'
                          : '#ffffff'
                      }}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === optionIndex}
                        onChange={() => selectAnswer(index, optionIndex)}
                      />

                      {option}
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <button
              type="submit"
              style={buttonStyle}
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Quiz →'}
            </button>
          </form>
        )}

        {result && (
          <div style={cardStyle}>
            <h1 style={{ color: '#273b70' }}>
              Quiz Completed!
            </h1>

            <h2>Your Score: {result.score}%</h2>

            <p>
              Correct Answers: {result.correctAnswers} / {result.totalQuestions}
            </p>

            <button
              style={buttonStyle}
              onClick={() => navigate('/quiz-history')}
            >
              View Quiz History
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default QuizPage
