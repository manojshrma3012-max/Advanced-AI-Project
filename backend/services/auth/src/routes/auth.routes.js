import { Router} from 'express'
import *as authcontroller from '../controllers/auth.controller.js'
const authrouter = Router()
authrouter.post('/login',authcontroller.login)
authrouter.post('/logout',authcontroller.logout)
export default authrouter