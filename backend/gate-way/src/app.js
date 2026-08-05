import express from 'express'
import proxy from 'express-http-proxy'
import dotenv from 'dotenv'
import cors from "cors";
import { getUserProfile } from './controllers/user.controller.js'
import cookieParser from 'cookie-parser'
import {authmiddleware} from './middlewares/auth.middleware.js'
import { addheader  } from '../utils/proxyWithHeaders.js'
dotenv.config()
const app = express()
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json())
app.use(cookieParser())
app.use('/auth',proxy(process.env.AUTH_SERVICE_URL))
app.use('/agent',authmiddleware,proxy(process.env.AGENT_SERVICE_URL))
app.use('/chat',authmiddleware, addheader(process.env.CHAT_SERVICE_URL))
app.get('/me',authmiddleware,getUserProfile)

export default app