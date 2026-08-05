import app from './src/app.js'
import connectDB from './src/config/db.js'
import dotenv from 'dotenv'
dotenv.config()
const PORT = process.env.PORT || 8004
app.listen(PORT,()=>{
    console.log(`agent service running on port ${PORT}`)
    connectDB()
})