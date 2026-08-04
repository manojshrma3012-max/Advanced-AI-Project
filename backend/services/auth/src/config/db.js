import mongoose from "mongoose";
import dotenv from 'dotenv'
const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log('db connected')
    }
    catch(err){
        console.log('error connecting to DB')
    }
}
export default connectDB