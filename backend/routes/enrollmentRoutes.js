
import express from 'express'
import {
  enrollCourse,
  getMyEnrollments,
  completeLesson
} from '../controllers/enrollmentController.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', protect, enrollCourse)

router.get('/my-enrollments', protect, getMyEnrollments)

router.post('/complete-lesson', protect, completeLesson)

export default router
