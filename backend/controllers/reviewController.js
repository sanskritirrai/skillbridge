
import Review from '../models/Review.js'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'

export const createReview = async (req, res) => {
  try {
    const { rating, comment } = req.body
    const { courseId } = req.params

    if (!rating || rating < 1 || rating > 5 || !comment?.trim()) {
      return res.status(400).json({
        message: 'Please provide a valid rating and comment'
      })
    }

    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can review courses'
      })
    }

    const course = await Course.findById(courseId)

    if (!course) {
      return res.status(404).json({
        message: 'Course not found'
      })
    }

    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    })

    if (!enrollment) {
      return res.status(403).json({
        message: 'Enroll in this course before reviewing'
      })
    }

    const existingReview = await Review.findOne({
      student: req.user._id,
      course: courseId
    })

    if (existingReview) {
      return res.status(400).json({
        message: 'You have already reviewed this course'
      })
    }

    const review = await Review.create({
      student: req.user._id,
      course: courseId,
      rating,
      comment
    })

    const reviews = await Review.find({ course: courseId })
    const averageRating = reviews.reduce(
      (total, item) => total + item.rating, 0
    ) / reviews.length

    course.rating = Number(averageRating.toFixed(1))
    await course.save()

    res.status(201).json({
      message: 'Review submitted successfully',
      review
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to submit review',
      error: error.message
    })
  }
}

export const getCourseReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      course: req.params.courseId
    })
      .populate('student', 'name')
      .sort({ createdAt: -1 })

    res.status(200).json({
      count: reviews.length,
      reviews
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch reviews',
      error: error.message
    })
  }
}
