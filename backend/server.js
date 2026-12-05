
import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'

import authRoutes from './routes/authRoutes.js'
import courseRoutes from './routes/courseRoutes.js'
import enrollmentRoutes from './routes/enrollmentRoutes.js'
import lessonRoutes from './routes/lessonRoutes.js'
import quizRoutes from './routes/quizRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import certificateRoutes from './routes/certificateRoutes.js'
import adminRoutes from './routes/adminRoutes.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'SkillBridge API is running successfully'
  })
})

app.use(async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (error) {
    console.error('Database connection error:', error)
    res.status(500).json({
      message: 'Database connection failed'
    })
  }
})

app.use('/api/auth', authRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/enrollments', enrollmentRoutes)
app.use('/api/lessons', lessonRoutes)
app.use('/api/quizzes', quizRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/certificates', certificateRoutes)
app.use('/api/admin', adminRoutes)

export default app

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5001

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}
