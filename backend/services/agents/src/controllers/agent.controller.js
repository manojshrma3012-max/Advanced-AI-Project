import { agenticgraph } from "../graphs/graph.js"
import axios from 'axios'
import dotenv from 'dotenv'
dotenv.config()



export async function genresponse(req,res){
    const {input,conversationID} = req.body
   try {
    
    await axios.post(`${process.env.CHAT_SERVICE_URL}/create-chat`,{
        conversationID,role:"user",content:input
    } )
     const resp = await agenticgraph.invoke({
        prompt : input,conversationID:conversationID
    })
    console.log(resp)
    res.status(200).json({
        aimessage : resp.aiResp
    })
    
   } catch (error) {
    res.status(500).json({
        message : error.message
    })
    
   }
}