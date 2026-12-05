
import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      return
    }

    if (mongoose.connection.readyState === 2) {
      await mongoose.connection.asPromise()
      return
    }

    const connection = await mongoose.connect(process.env.MONGO_URI)

    console.log(`MongoDB Connected: ${connection.connection.host}`)
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`)
    throw error
  }
}

export default connectDB
