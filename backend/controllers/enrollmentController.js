
import Enrollment from '../models/Enrollment.js'
import Course from '../models/Course.js'
import Lesson from '../models/Lesson.js'

export const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body

    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can enroll in courses'
      })
    }

    if (!courseId) {
      return res.status(400).json({
        message: 'Course ID is required'
      })
    }

    const course = await Course.findOne({
      _id: courseId,
      status: 'Published'
    })

    if (!course) {
      return res.status(404).json({
        message: 'Course not found or not published'
      })
    }

    const existingEnrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    })

    if (existingEnrollment) {
      return res.status(400).json({
        message: 'You are already enrolled in this course'
      })
    }

    const enrollment = await Enrollment.create({
      student: req.user._id,
      course: courseId
    })

    await Course.findByIdAndUpdate(courseId, {
      $inc: { studentsEnrolled: 1 }
    })

    res.status(201).json({
      message: 'Enrolled successfully',
      enrollment
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'You are already enrolled in this course'
      })
    }

    res.status(500).json({
      message: 'Enrollment failed',
      error: error.message
    })
  }
}

export const getMyEnrollments = async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can view enrollments'
      })
    }

    const enrollments = await Enrollment.find({
      student: req.user._id
    }).populate({
      path: 'course',
      populate: {
        path: 'instructor',
        select: 'name'
      }
    })

    res.status(200).json({
      count: enrollments.length,
      enrollments
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch enrollments',
      error: error.message
    })
  }
}

export const completeLesson = async (req, res) => {
  try {
    const { lessonId } = req.body

    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can complete lessons'
      })
    }

    if (!lessonId) {
      return res.status(400).json({
        message: 'Lesson ID is required'
      })
    }

    const lesson = await Lesson.findById(lessonId)

    if (!lesson) {
      return res.status(404).json({
        message: 'Lesson not found'
      })
    }

    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: lesson.course
    })

    if (!enrollment) {
      return res.status(403).json({
        message: 'You are not enrolled in this course'
      })
    }

    const totalLessons = await Lesson.countDocuments({
      course: lesson.course
    })

    if (totalLessons === 0) {
      return res.status(400).json({
        message: 'This course has no lessons'
      })
    }

    if (!enrollment.completedLessons) {
      enrollment.completedLessons = []
    }

    const alreadyCompleted = enrollment.completedLessons.some(
      id => id.toString() === lessonId
    )

    if (!alreadyCompleted) {
      enrollment.completedLessons.push(lesson._id)
    }

    const completedCount = enrollment.completedLessons.length

    enrollment.progress = Math.min(
      100,
      Math.round((completedCount / totalLessons) * 100)
    )

    enrollment.completed = enrollment.progress === 100

    await enrollment.save()

    res.status(200).json({
      message: 'Lesson completed successfully',
      progress: enrollment.progress,
      completed: enrollment.completed,
      completedLessons: enrollment.completedLessons
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to complete lesson',
      error: error.message
    })
  }
}
