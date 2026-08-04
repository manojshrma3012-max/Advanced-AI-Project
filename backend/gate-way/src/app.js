import express from 'express'
import proxy from 'express-http-proxy'
import dotenv from 'dotenv'
import cors from "cors";
import { getUserProfile } from './controllers/user.controller.js'
import cookieParser from 'cookie-parser'
import {authmiddleware} from './middlewares/auth.middleware.js'
dotenv.config()
const app = express()
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json())
app.use(cookieParser())
app.use('/api/auth',proxy(process.env.AUTH_SERVICE_URL))
app.get('/api/me',authmiddleware,getUserProfile)

export default app