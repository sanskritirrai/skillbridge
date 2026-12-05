
import User from '../models/User.js'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'
import Quiz from '../models/Quiz.js'
import Review from '../models/Review.js'

export const getAdminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalStudents,
      totalInstructors,
      totalCourses,
      totalEnrollments,
      totalQuizzes,
      totalReviews
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'instructor' }),
      Course.countDocuments(),
      Enrollment.countDocuments(),
      Quiz.countDocuments(),
      Review.countDocuments()
    ])

    res.status(200).json({
      totalUsers,
      totalStudents,
      totalInstructors,
      totalCourses,
      totalEnrollments,
      totalQuizzes,
      totalReviews
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch admin statistics'
    })
  }
}

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })

    res.status(200).json({ users })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch users'
    })
  }
}

export const getAllAdminCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('instructor', 'name email')
      .sort({ createdAt: -1 })

    res.status(200).json({ courses })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch courses'
    })
  }
}

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    if (user.role === 'admin') {
      return res.status(400).json({
        message: 'Admin accounts cannot be deleted here'
      })
    }

    await User.findByIdAndDelete(req.params.id)

    res.status(200).json({
      message: 'User deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete user'
    })
  }
}

export const deleteAdminCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id)

    if (!course) {
      return res.status(404).json({
        message: 'Course not found'
      })
    }

    res.status(200).json({
      message: 'Course deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete course'
    })
  }
}
