import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import dotenv from 'dotenv'
dotenv.config()
const PORT = process.env.PORT
app.listen(PORT,()=>{
    connectDB()
    console.log(`auth service running on ${PORT}`)
})