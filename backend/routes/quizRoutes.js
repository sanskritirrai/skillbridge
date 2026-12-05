
import express from 'express'

import {
  createQuiz,
  getCourseQuizzes,
  getQuizById,
  submitQuiz,
  getMyQuizAttempts
} from '../controllers/quizController.js'

import protect, { instructorOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/my-attempts', protect, getMyQuizAttempts)
router.get('/course/:courseId', protect, getCourseQuizzes)
router.post('/course/:courseId', protect, instructorOnly, createQuiz)
router.get('/:quizId', protect, getQuizById)
router.post('/:quizId/submit', protect, submitQuiz)

export default router
