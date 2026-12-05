
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../services/api'

function Certificates() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const [certificates, setCertificates] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const headers = {
    Authorization: `Bearer ${token}`
  }

  const fetchData = async () => {
    try {
      const [certificateResponse, enrollmentResponse] = await Promise.all([
        API.get('/certificates/my-certificates', { headers }),
        API.get('/enrollments/my-enrollments', { headers })
      ])

      setCertificates(certificateResponse.data.certificates || [])
      setEnrollments(enrollmentResponse.data.enrollments || [])
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load certificates.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    if (!token || user?.role !== 'student') {
      navigate('/login')
      return
    }

    fetchData()
  }, [])

  const generateCertificate = async (courseId) => {
    try {
      setMessage('')

      await API.post(
        `/certificates/generate/${courseId}`,
        {},
        { headers }
      )

      setMessage('Certificate generated successfully!')
      await fetchData()
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to generate certificate.'
      )
    }
  }

  const completedCourses = enrollments.filter(
    enrollment => enrollment.completed && enrollment.course?._id
  )

  return (
    <div className="certificates-page">
      <header className="certificates-header">
        <h2>SkillBridge</h2>
        <button onClick={() => navigate('/student-dashboard')}>
          ← Dashboard
        </button>
      </header>

      <main className="certificates-container">
        <span>YOUR ACHIEVEMENTS</span>
        <h1>My Certificates</h1>
        <p>Celebrate your learning achievements.</p>

        {message && <p className="certificate-message">{message}</p>}

        {loading ? (
          <p>Loading certificates...</p>
        ) : (
          <>
            <section className="certificate-eligible">
              <h2>Completed Courses</h2>

              {completedCourses.length === 0 ? (
                <p>Complete a course to become eligible for a certificate.</p>
              ) : (
                completedCourses.map(enrollment => {
                  const alreadyGenerated = certificates.some(
                    certificate =>
                      certificate.course?._id === enrollment.course._id
                  )

                  return (
                    <div className="certificate-course" key={enrollment._id}>
                      <div>
                        <h3>{enrollment.course.title}</h3>
                        <span>100% Completed</span>
                      </div>

                      {alreadyGenerated ? (
                        <span className="certificate-issued">Issued ✓</span>
                      ) : (
                        <button
                          onClick={() =>
                            generateCertificate(enrollment.course._id)
                          }
                        >
                          Generate Certificate
                        </button>
                      )}
                    </div>
                  )
                })
              )}
            </section>

            <section className="certificate-list">
              <h2>Issued Certificates</h2>

              {certificates.length === 0 ? (
                <p>No certificates issued yet.</p>
              ) : (
                certificates.map(certificate => (
                  <div className="certificate-card" key={certificate._id}>
                    <div className="certificate-icon">🏆</div>
                    <div>
                      <h3>{certificate.course?.title || 'Completed Course'}</h3>
                      <p>Certificate ID: {certificate.certificateId}</p>
                      <p>
                        Issued on:{' '}
                        {new Date(certificate.issuedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default Certificates

