import express from 'express'
const app = express()
app.use(express.json())
app.get('/',(req,res)=>{
    res.send('Welcome to agent Service')
})
export default app