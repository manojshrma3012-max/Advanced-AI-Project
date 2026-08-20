import {Router} from 'express'
import * as aicontroller from '../controllers/agent.controller.js'
const agentroute = Router()

agentroute.post('/agent-resp',aicontroller.genresponse)
export default agentroute