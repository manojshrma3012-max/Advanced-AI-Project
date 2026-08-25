import { getmessages } from '../utils/getMessages.js';
import redis from '../../../../shared/redis/redis.js'

export async function getmemory(convoID){
    const key = `messages-${convoID}`
   const cached = await redis.get(key)
   if(cached){
    return JSON.parse(cached)
   }
   const data = await getmessages()
   await redis.set(key,JSON.stringify(data),"EX",24*60*60)
   return data
}

export const addMessage=async (conversationId,role, content)=>{ 
            const key=`messages-${conversationId}`
            const Rawmessages=await redis.get(key)
            const messages = Rawmessages? JSON.parse(Rawmessages):[]
            messages.push({role,content})
            if(messages.length>20){
                messages.shift()
            }
            await redis.set(key,JSON.stringify(messages))
}

