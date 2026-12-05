
import { Link } from 'react-router-dom'

const categories = [
  { icon: '💻', name: 'Web Development', count: '24 Courses' },
  { icon: '📊', name: 'Data Science', count: '18 Courses' },
  { icon: '🎨', name: 'UI/UX Design', count: '16 Courses' },
  { icon: '📱', name: 'App Development', count: '12 Courses' }
]

const courses = [
  {
    title: 'Complete Web Development Bootcamp',
    category: 'Development',
    instructor: 'Alex Morgan',
    rating: '4.9',
    students: '2.4k',
    price: '₹1,499',
    icon: '🌐',
    color: 'course-purple',
    level: 'Beginner'
  },
  {
    title: 'Python for Data Science',
    category: 'Data Science',
    instructor: 'Sarah Johnson',
    rating: '4.8',
    students: '1.8k',
    price: '₹1,299',
    icon: '🐍',
    color: 'course-blue',
    level: 'Intermediate'
  },
  {
    title: 'UI/UX Design Masterclass',
    category: 'Design',
    instructor: 'Emily Carter',
    rating: '4.9',
    students: '3.1k',
    price: '₹999',
    icon: '🎨',
    color: 'course-pink',
    level: 'Beginner'
  }
]

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-tag">✦ YOUR JOURNEY STARTS HERE</span>

            <h1>
              Unlock Your Potential.
              <span> Learn Without Limits.</span>
            </h1>

            <p>
              Discover expert-led courses, develop in-demand skills
              and take the next step towards your dream career.
            </p>

            <div className="hero-buttons">
              <Link to="/register" className="primary-btn">
                Start Learning →
              </Link>
              <a href="#courses" className="secondary-btn">
                Explore Courses
              </a>
            </div>

            <div className="hero-trust">
              <div className="avatar-stack">
                <span>👩🏻</span>
                <span>👨🏽</span>
                <span>👩🏽</span>
                <span>👨🏻</span>
              </div>
              <div>
                <strong>10,000+ learners</strong>
                <p>Growing their skills every day</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-art">
              <div className="art-circle"></div>
              <div className="art-main">
                <span className="art-icon">🎓</span>
                <h3>Your Future</h3>
                <h2>Starts Here.</h2>
                <p>Learn something new today.</p>
                <div className="art-progress">
                  <div></div>
                </div>
                <small>Keep growing, keep learning ✨</small>
              </div>

              <div className="floating-card floating-top">
                <span>⭐</span>
                <div>
                  <strong>4.9/5</strong>
                  <small>Student Rating</small>
                </div>
              </div>

              <div className="floating-card floating-bottom">
                <span>🚀</span>
                <div>
                  <strong>Career Ready</strong>
                  <small>Build real skills</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div><h2>10K+</h2><p>Active Learners</p></div>
          <div><h2>70+</h2><p>Expert Courses</p></div>
          <div><h2>25+</h2><p>Expert Instructors</p></div>
          <div><h2>95%</h2><p>Student Satisfaction</p></div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <div className="section-top">
            <div>
              <span className="eyebrow">EXPLORE YOUR INTERESTS</span>
              <h2 className="section-heading">Learn by Category</h2>
              <p className="section-subtitle">
                Find the right learning path for your goals.
              </p>
            </div>
            <a href="#courses" className="text-link">View all courses →</a>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <div className="category-card" key={category.name}>
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section courses-section" id="courses">
        <div className="container">
          <div className="section-top">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2 className="section-heading">Popular Courses</h2>
              <p className="section-subtitle">
                Learn from industry experts and build practical skills.
              </p>
            </div>
            <Link to="/register" className="text-link">Explore all →</Link>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <div className="course-card" key={course.title}>
                <div className={`course-image ${course.color}`}>
                  <span>{course.icon}</span>
                  <small>{course.category}</small>
                </div>

                <div className="course-info">
                  <div className="course-meta">
                    <span>{course.level}</span>
                    <span>⭐ {course.rating}</span>
                  </div>

                  <h3>{course.title}</h3>
                  <p className="instructor">By {course.instructor}</p>

                  <div className="course-bottom">
                    <strong>{course.price}</strong>
                    <span>{course.students} students</span>
                  </div>

                  <Link to="/register" className="course-btn">
                    View Course →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-emoji">📚</div>
            <div className="about-note">
              <strong>One step at a time.</strong>
              <p>Your growth matters.</p>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">WHY SKILLBRIDGE?</span>
            <h2 className="section-heading">
              Learning That Moves You Forward.
            </h2>
            <p>
              We believe everyone deserves access to quality learning.
              SkillBridge connects ambitious learners with practical
              knowledge and career-focused education.
            </p>

            <div className="benefit">
              <span>✓</span>
              <div>
                <h4>Learn at Your Own Pace</h4>
                <p>Access lessons whenever and wherever you want.</p>
              </div>
            </div>

            <div className="benefit">
              <span>✓</span>
              <div>
                <h4>Industry-Relevant Skills</h4>
                <p>Learn practical skills that matter in today's world.</p>
              </div>
            </div>

            <div className="benefit">
              <span>✓</span>
              <div>
                <h4>Track Your Progress</h4>
                <p>Stay motivated and monitor your learning journey.</p>
              </div>
            </div>

            <Link to="/register" className="primary-btn about-btn">
              Join SkillBridge →
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-content">
          <span>YOUR FUTURE IS WAITING</span>
          <h2>Ready to Build Your Future?</h2>
          <p>Start learning today and turn your ambitions into achievements.</p>
          <Link to="/register" className="cta-button">
            Get Started for Free →
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
