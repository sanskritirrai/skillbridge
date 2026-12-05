
import express from 'express'

import {
  getAdminStats,
  getAllUsers,
  getAllAdminCourses,
  deleteUser,
  deleteAdminCourse
} from '../controllers/adminController.js'

import protect, { adminOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(protect, adminOnly)

router.get('/stats', getAdminStats)
router.get('/users', getAllUsers)
router.get('/courses', getAllAdminCourses)
router.delete('/users/:id', deleteUser)
router.delete('/courses/:id', deleteAdminCourse)

export default router
