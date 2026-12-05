
import Certificate from '../models/Certificate.js'
import Enrollment from '../models/Enrollment.js'
import Course from '../models/Course.js'

export const generateCertificate = async (req, res) => {
  try {
    const { courseId } = req.params

    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can receive certificates'
      })
    }

    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    })

    if (!enrollment) {
      return res.status(404).json({
        message: 'Course enrollment not found'
      })
    }

    if (!enrollment.completed || enrollment.progress < 100) {
      return res.status(400).json({
        message: 'Complete the course before generating a certificate'
      })
    }

    const course = await Course.findById(courseId)

    if (!course) {
      return res.status(404).json({
        message: 'Course not found'
      })
    }

    let certificate = await Certificate.findOne({
      student: req.user._id,
      course: courseId
    })

    if (!certificate) {
      certificate = await Certificate.create({
        student: req.user._id,
        course: courseId,
        certificateId: `SB-${Date.now()}-${req.user._id.toString().slice(-5)}`
      })
    }

    res.status(200).json({
      message: 'Certificate generated successfully',
      certificate
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to generate certificate',
      error: error.message
    })
  }
}

export const getMyCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({
      student: req.user._id
    })
      .populate('course', 'title category')
      .sort({ issuedAt: -1 })

    res.status(200).json({
      count: certificates.length,
      certificates
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch certificates',
      error: error.message
    })
  }
}
