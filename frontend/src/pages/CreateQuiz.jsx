
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import API from '../services/api'

function CreateQuiz() {
  const { id } = useParams()
  const navigate = useNavigate()

  const token = localStorage.getItem('token')

  const [title, setTitle] = useState('')
  const [questions, setQuestions] = useState([
    {
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    }
  ])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    if (!token || user?.role !== 'instructor') {
      navigate('/login')
    }
  }, [])

  const updateQuestion = (index, value) => {
    const updated = [...questions]
    updated[index].question = value
    setQuestions(updated)
  }

  const updateOption = (questionIndex, optionIndex, value) => {
    const updated = [...questions]
    updated[questionIndex].options[optionIndex] = value
    setQuestions(updated)
  }

  const updateCorrectAnswer = (questionIndex, value) => {
    const updated = [...questions]
    updated[questionIndex].correctAnswer = Number(value)
    setQuestions(updated)
  }

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0
      }
    ])
  }

  const removeQuestion = (index) => {
    if (questions.length === 1) return

    setQuestions(questions.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    if (!title.trim()) {
      setMessage('Please enter a quiz title.')
      return
    }

    const invalidQuestion = questions.some(question =>
      !question.question.trim() ||
      question.options.some(option => !option.trim())
    )

    if (invalidQuestion) {
      setMessage('Please complete all questions and options.')
      return
    }

    try {
      setLoading(true)

      await API.post(
        `/quizzes/course/${id}`,
        { title, questions },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage('Quiz created successfully!')

      setTimeout(() => {
        navigate('/instructor-dashboard')
      }, 1200)
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to create quiz.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="quiz-create-page">
      <header className="quiz-create-header">
        <h2>SkillBridge</h2>
        <button onClick={() => navigate('/instructor-dashboard')}>
          Back to Dashboard
        </button>
      </header>

      <main className="quiz-create-container">
        <span>INSTRUCTOR TOOLS</span>
        <h1>Create a Quiz</h1>
        <p>Add questions to test your students' understanding.</p>

        <form onSubmit={handleSubmit}>
          <label>Quiz Title</label>

          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter quiz title"
            required
          />

          {questions.map((question, index) => (
            <div className="quiz-question-card" key={index}>
              <div className="quiz-question-heading">
                <h3>Question {index + 1}</h3>

                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(index)}
                  >
                    Remove
                  </button>
                )}
              </div>

              <label>Question</label>

              <textarea
                value={question.question}
                onChange={e => updateQuestion(index, e.target.value)}
                placeholder="Enter your question"
                required
              />

              <label>Answer Options</label>

              {question.options.map((option, optionIndex) => (
                <input
                  key={optionIndex}
                  value={option}
                  onChange={e =>
                    updateOption(index, optionIndex, e.target.value)
                  }
                  placeholder={`Option ${optionIndex + 1}`}
                  required
                />
              ))}

              <label>Correct Answer</label>

              <select
                value={question.correctAnswer}
                onChange={e =>
                  updateCorrectAnswer(index, e.target.value)
                }
              >
                {question.options.map((option, optionIndex) => (
                  <option key={optionIndex} value={optionIndex}>
                    Option {optionIndex + 1}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <button
            type="button"
            className="quiz-add-question"
            onClick={addQuestion}
          >
            + Add Another Question
          </button>

          {message && <p className="quiz-create-message">{message}</p>}

          <button
            type="submit"
            className="quiz-submit-button"
            disabled={loading}
          >
            {loading ? 'Creating Quiz...' : 'Create Quiz'}
          </button>
        </form>
      </main>
    </div>
  )
}

export default CreateQuiz
