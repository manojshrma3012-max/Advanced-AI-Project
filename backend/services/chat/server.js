import app from './src/app.js'
import dotenv from 'dotenv'
import connectDB from './src/config/db.js'
dotenv.config()

const port = process.env.PORT || 8003
app.listen(port, () => {
  console.log(`Chat service listening on port ${port}`)
  connectDB()
})