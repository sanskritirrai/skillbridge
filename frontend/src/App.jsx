
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from './pages/StudentDashboard'
import InstructorDashboard from './pages/InstructorDashboard'
import CreateCourse from './pages/CreateCourse'
import EditCourse from './pages/EditCourse'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import ManageLessons from './pages/ManageLessons'
import LearningPage from './pages/LearningPage'
import CreateQuiz from './pages/CreateQuiz'
import QuizPage from './pages/QuizPage'
import QuizHistory from './pages/QuizHistory'
import Certificates from './pages/Certificates'
import AdminDashboard from './pages/AdminDashboard'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/instructor-dashboard"
          element={<InstructorDashboard />}
        />

        <Route
          path="/create-course"
          element={<CreateCourse />}
        />

        <Route
          path="/edit-course/:id"
          element={<EditCourse />}
        />

        <Route
          path="/manage-lessons/:id"
          element={<ManageLessons />}
        />

        <Route
          path="/learning/:id"
          element={<LearningPage />}
        />

        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/create-quiz/:id" element={<CreateQuiz />} />
        <Route path="/quizzes/:id" element={<QuizPage />} />
        <Route path="/quiz-history" element={<QuizHistory />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
