
import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import User from './models/User.js'

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    const existingAdmin = await User.findOne({
      email: 'admin@skillbridge.com'
    })

    if (existingAdmin) {
      console.log('Admin account already exists')
      process.exit(0)
    }

    const hashedPassword = await bcrypt.hash('Admin@12345', 12)

    await User.create({
      name: 'SkillBridge Admin',
      email: 'admin@skillbridge.com',
      password: hashedPassword,
      role: 'admin'
    })

    console.log('Admin account created successfully')
    process.exit(0)
  } catch (error) {
    console.log(error.message)
    process.exit(1)
  }
}

createAdmin()
