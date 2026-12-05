
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Please login first'
      })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      return res.status(401).json({
        message: 'User not found'
      })
    }

    req.user = user
    next()
  } catch (error) {
    res.status(401).json({
      message: 'Invalid or expired token'
    })
  }
}

export const instructorOnly = (req, res, next) => {
  if (req.user && req.user.role === 'instructor') {
    next()
  } else {
    res.status(403).json({
      message: 'Access denied. Instructors only.'
    })
  }
}

export default protect
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next()
  } else {
    res.status(403).json({
      message: 'Access denied. Admins only.'
    })
  }
}