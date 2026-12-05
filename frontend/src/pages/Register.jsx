import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState('student')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const name = e.target.name.value
    const email = e.target.email.value
    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value

    if (password !== confirmPassword) {
      setError('Passwords do not match!')
      return
    }

    setLoading(true)

    try {
      const response = await API.post('/auth/register', {
        name,
        email,
        password,
        role
      })

      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user))

      if (response.data.user.role === 'instructor') {
        navigate('/instructor-dashboard')
      } else {
        navigate('/student-dashboard')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-brand">Skill<span>Bridge</span></div>
          <div className="auth-illustration">
            <div className="auth-art-icon">🚀</div>
            <h2>Invest in yourself. Build your future.</h2>
            <p>Discover new skills and unlock opportunities with SkillBridge.</p>
            <div className="auth-dots">● ● ●</div>
          </div>
          <p className="auth-left-bottom">Learn. Build. Grow.</p>
        </div>

        <div className="auth-right">
          <Link to="/" className="back-home">← Back to Home</Link>

          <div className="auth-form-wrapper">
            <span className="eyebrow">GET STARTED</span>
            <h1>Create your account</h1>
            <p className="auth-description">
              Join our learning community and start growing today.
            </p>

            <form onSubmit={handleSubmit}>
              <label>Full Name</label>
              <input
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
              />

              <label>Email Address</label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email address"
                required
              />

              <label>I want to join as</label>
              <div className="role-selector">
                <button
                  type="button"
                  className={role === 'student' ? 'role-active' : ''}
                  onClick={() => setRole('student')}
                >
                  🎓 Student
                </button>
                <button
                  type="button"
                  className={role === 'instructor' ? 'role-active' : ''}
                  onClick={() => setRole('instructor')}
                >
                  👨‍🏫 Instructor
                </button>
              </div>

              <label>Password</label>
              <div className="password-wrapper">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  minLength="6"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <label>Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                minLength="6"
                required
              />

              {error && <p className="auth-error">{error}</p>}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account →'}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register