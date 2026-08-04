import express from 'express'
import { handleerror } from './middlewares/error.middleware.js'
import authrouter from './routes/auth.routes.js'
import cors from "cors";
const app = express()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json())


app.use('/',authrouter)
app.use(handleerror)

export default app