import express from 'express'
import agentroute from './routes/agent.route.js'
const app = express()

app.use(express.json())
app.get('/',(req,res)=>{
    res.send('Welcome to agent Service')
})
app.use('/',agentroute)
export default app