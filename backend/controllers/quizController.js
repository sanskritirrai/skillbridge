
import Quiz from '../models/Quiz.js'
import Course from '../models/Course.js'
import QuizAttempt from '../models/QuizAttempt.js'

export const createQuiz = async (req, res) => {
  try {
    const { title, questions } = req.body
    const { courseId } = req.params

    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({
        message: 'Quiz title and questions are required'
      })
    }

    const course = await Course.findOne({
      _id: courseId,
      instructor: req.user._id
    })

    if (!course) {
      return res.status(404).json({
        message: 'Course not found or access denied'
      })
    }

    for (const question of questions) {
      if (
        !question.question ||
        !Array.isArray(question.options) ||
        question.options.length < 2 ||
        !Number.isInteger(question.correctAnswer) ||
        question.correctAnswer < 0 ||
        question.correctAnswer >= question.options.length
      ) {
        return res.status(400).json({
          message: 'Please provide valid questions, options and correct answers'
        })
      }
    }

    const quiz = await Quiz.create({
      course: courseId,
      instructor: req.user._id,
      title,
      questions
    })

    res.status(201).json({
      message: 'Quiz created successfully',
      quiz
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to create quiz',
      error: error.message
    })
  }
}

export const getCourseQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({
      course: req.params.courseId
    }).select('-questions.correctAnswer')

    res.status(200).json({
      count: quizzes.length,
      quizzes
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch quizzes',
      error: error.message
    })
  }
}

export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId)
      .select('-questions.correctAnswer')

    if (!quiz) {
      return res.status(404).json({
        message: 'Quiz not found'
      })
    }

    res.status(200).json({ quiz })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch quiz',
      error: error.message
    })
  }
}

export const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body

    if (req.user.role !== 'student') {
      return res.status(403).json({
        message: 'Only students can attempt quizzes'
      })
    }

    const quiz = await Quiz.findById(req.params.quizId)

    if (!quiz) {
      return res.status(404).json({
        message: 'Quiz not found'
      })
    }

    if (
      !Array.isArray(answers) ||
      answers.length !== quiz.questions.length
    ) {
      return res.status(400).json({
        message: 'Please answer all questions'
      })
    }

    const validAnswers = answers.every((answer, index) =>
      Number.isInteger(Number(answer)) &&
      Number(answer) >= 0 &&
      Number(answer) < quiz.questions[index].options.length
    )

    if (!validAnswers) {
      return res.status(400).json({
        message: 'Invalid quiz answers'
      })
    }

    const score = quiz.questions.reduce((total, question, index) => {
      return total + (
        Number(answers[index]) === question.correctAnswer ? 1 : 0
      )
    }, 0)

    const percentage = Math.round(
      (score / quiz.questions.length) * 100
    )

    const attempt = await QuizAttempt.create({
      student: req.user._id,
      quiz: quiz._id,
      course: quiz.course,
      totalQuestions: quiz.questions.length,
      correctAnswers: score,
      score: percentage,
      answers: answers.map(Number)
    })

    res.status(200).json({
      message: 'Quiz submitted and result saved successfully',
      attempt
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to submit quiz',
      error: error.message
    })
  }
}

export const getMyQuizAttempts = async (req, res) => {
  try {
    const attempts = await QuizAttempt.find({
      student: req.user._id
    })
      .populate('quiz', 'title')
      .populate('course', 'title')
      .sort({ createdAt: -1 })

    res.status(200).json({
      count: attempts.length,
      attempts
    })
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch quiz history',
      error: error.message
    })
  }
}
