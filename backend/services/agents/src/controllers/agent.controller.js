import { agenticgraph } from "../graphs/graph.js"
import axios from 'axios'
import dotenv from 'dotenv'
import { addMessage } from "../graphs/memory.js"
dotenv.config()



export async function genresponse(req,res){
    const {input,conversationID,agent} = req.body
    console.log(conversationID)
   try {
    
    await axios.post(`${process.env.CHAT_SERVICE_URL}/create-chat`,{
        convo:conversationID,role:"user",content:input
    } )
     const resp = await agenticgraph.invoke({
        prompt : input,conversationID:conversationID,agent:agent
    })
    console.log("resp is :",resp)
    await addMessage(conversationID,"user",input)
    await addMessage(conversationID,"assistant",resp.aiResp)
     await axios.post(`${process.env.CHAT_SERVICE_URL}/create-chat`,{
        convo:conversationID,role:"assistant",content:resp.aiResp,images:resp.imageresult
    } )
    console.log('chat created')
    res.status(200).json({
        message : resp.aiResp,
        images : resp.imageresult
    })
    
   } catch (error) {
    console.log(error)
    res.status(500).json({
        message : error.message
    })
    
   }
}