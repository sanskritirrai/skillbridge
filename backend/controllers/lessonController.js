
import Lesson from '../models/Lesson.js'
import Course from '../models/Course.js'

export const createLesson = async (req, res) => {
  try {
    const { title, description, videoUrl, content, order } = req.body

    if (!title) {
      return res.status(400).json({
        message: 'Lesson title is required'
      })
    }

    const course = await Course.findOne({
      _id: req.params.courseId,
      instructor: req.user._id
    })

    if (!course) {
      return res.status(404).json({
        message: 'Course not found or access denied'
      })
    }

    const lesson = await Lesson.create({
      course: course._id,
      title,
      description,
      videoUrl,
      content,
      order
    })

    res.status(201).json({
      message: 'Lesson created successfully',
      lesson
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to create lesson',
      error: error.message
    })
  }
}

export const getCourseLessons = async (req, res) => {
  try {
    const lessons = await Lesson.find({
      course: req.params.courseId
    }).sort({ order: 1 })

    res.status(200).json({
      count: lessons.length,
      lessons
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch lessons',
      error: error.message
    })
  }
}

export const updateLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.lessonId)

    if (!lesson) {
      return res.status(404).json({
        message: 'Lesson not found'
      })
    }

    const course = await Course.findOne({
      _id: lesson.course,
      instructor: req.user._id
    })

    if (!course) {
      return res.status(403).json({
        message: 'Access denied'
      })
    }

    const { title, description, videoUrl, content, order } = req.body

    if (title !== undefined) lesson.title = title
    if (description !== undefined) lesson.description = description
    if (videoUrl !== undefined) lesson.videoUrl = videoUrl
    if (content !== undefined) lesson.content = content
    if (order !== undefined) lesson.order = order

    await lesson.save()

    res.status(200).json({
      message: 'Lesson updated successfully',
      lesson
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to update lesson',
      error: error.message
    })
  }
}

export const deleteLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.lessonId)

    if (!lesson) {
      return res.status(404).json({
        message: 'Lesson not found'
      })
    }

    const course = await Course.findOne({
      _id: lesson.course,
      instructor: req.user._id
    })

    if (!course) {
      return res.status(403).json({
        message: 'Access denied'
      })
    }

    await lesson.deleteOne()

    res.status(200).json({
      message: 'Lesson deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete lesson',
      error: error.message
    })
  }
}
