
import express from 'express'
import {
  createLesson,
  getCourseLessons,
  updateLesson,
  deleteLesson
} from '../controllers/lessonController.js'
import protect, { instructorOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/course/:courseId', protect, getCourseLessons)

router.post('/course/:courseId', protect, instructorOnly, createLesson)

router.put('/:lessonId', protect, instructorOnly, updateLesson)

router.delete('/:lessonId', protect, instructorOnly, deleteLesson)

export default router
