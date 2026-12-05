
import express from 'express'
import {
  createCourse,
  getAllCourses,
  getMyCourses,
  getCourseById,
  updateCourse,
  deleteCourse
} from '../controllers/courseController.js'
import protect, { instructorOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', getAllCourses)
router.get('/my-courses', protect, instructorOnly, getMyCourses)
router.get('/:id', getCourseById)
router.post('/', protect, instructorOnly, createCourse)
router.put('/:id', protect, instructorOnly, updateCourse)
router.delete('/:id', protect, instructorOnly, deleteCourse)

export default router
