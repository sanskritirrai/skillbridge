
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const email = e.target.email.value
      const password = e.target.password.value

      const response = await API.post('/auth/login', {
        email,
        password
      })

      const { token, user } = response.data

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))

      if (user.role === 'admin') {
        navigate('/admin-dashboard', { replace: true })
      } else if (user.role === 'instructor') {
        navigate('/instructor-dashboard', { replace: true })
      } else {
        navigate('/student-dashboard', { replace: true })
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.')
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
            <div className="auth-art-icon">🎓</div>
            <h2>Every expert was once a beginner.</h2>
            <p>Keep learning. Keep growing. Your journey starts here.</p>
            <div className="auth-dots">● ● ●</div>
          </div>
          <p className="auth-left-bottom">Learn. Build. Grow.</p>
        </div>

        <div className="auth-right">
          <Link to="/" className="back-home">← Back to Home</Link>

          <div className="auth-form-wrapper">
            <span className="eyebrow">WELCOME BACK</span>
            <h1>Sign in to SkillBridge</h1>
            <p className="auth-description">
              Continue your learning journey where you left off.
            </p>

            <form onSubmit={handleSubmit}>
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                placeholder="Enter your email address"
                required
              />

              <label>Password</label>
              <div className="password-wrapper">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              {error && <p className="auth-error">{error}</p>}

              <div className="auth-options">
                <label className="remember-label">
                  <input type="checkbox" />
                  Remember me
                </label>
                <a href="#forgot">Forgot password?</a>
              </div>

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? 'Signing In...' : 'Sign In →'}
              </button>
            </form>

            <p className="auth-switch">
              Don't have an account? <Link to="/register">Create account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
