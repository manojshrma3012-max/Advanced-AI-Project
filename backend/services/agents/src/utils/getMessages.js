import axios from 'axios'
import dotenv from 'dotenv'
dotenv.config()
export async function getmessages(convoID){
    console.log(convoID)
    try {
        const {data} = await axios.get(`${process.env.CHAT_SERVICE_URL}/get-chats/${convoID}`)
        console.log("data returned",data)
        return data.messages
    } catch (error) {
        console.log(error)
        return [] 
    }

}