
import Course from '../models/Course.js'

export const createCourse = async (req, res) => {
  try {
    const { title, description, category, price, thumbnail, level, status } = req.body

    if (!title || !description || !category || price === undefined) {
      return res.status(400).json({
        message: 'Please fill all required fields'
      })
    }

    const course = await Course.create({
      title,
      description,
      category,
      price,
      thumbnail,
      level,
      status,
      instructor: req.user._id
    })

    res.status(201).json({
      message: 'Course created successfully',
      course
    })
  } catch (error) {
    res.status(500).json({
      message: 'Course creation failed',
      error: error.message
    })
  }
}

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      status: 'Published'
    }).populate('instructor', 'name')

    res.status(200).json({
      count: courses.length,
      courses
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch courses',
      error: error.message
    })
  }
}

export const getMyCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      instructor: req.user._id
    })

    res.status(200).json({
      count: courses.length,
      courses
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch your courses',
      error: error.message
    })
  }
}

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name')

    if (!course) {
      return res.status(404).json({
        message: 'Course not found'
      })
    }

    res.status(200).json({ course })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch course',
      error: error.message
    })
  }
}

export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findOne({
      _id: req.params.id,
      instructor: req.user._id
    })

    if (!course) {
      return res.status(404).json({
        message: 'Course not found or access denied'
      })
    }

    const allowedFields = [
      'title',
      'description',
      'category',
      'price',
      'thumbnail',
      'level',
      'status'
    ]

    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        course[field] = req.body[field]
      }
    })

    await course.save()

    res.status(200).json({
      message: 'Course updated successfully',
      course
    })
  } catch (error) {
    res.status(500).json({
      message: 'Course update failed',
      error: error.message
    })
  }
}

export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findOneAndDelete({
      _id: req.params.id,
      instructor: req.user._id
    })

    if (!course) {
      return res.status(404).json({
        message: 'Course not found or access denied'
      })
    }

    res.status(200).json({
      message: 'Course deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Course deletion failed',
      error: error.message
    })
  }
}
