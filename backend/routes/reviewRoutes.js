
import express from 'express'
import {
  createReview,
  getCourseReviews
} from '../controllers/reviewController.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/course/:courseId', getCourseReviews)
router.post('/course/:courseId', protect, createReview)

export default router
