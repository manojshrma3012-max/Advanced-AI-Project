import { useEffect } from "react"
import ChatInput from "./ChatInput"
import MessageArea from "./MessageArea"
import Nav from "./Nav"
import useChatStore from "../store/ChatStore.js"
import GetMessages from "../features/GetMessages.js"


const Chatarea = () => {
  const selectConvo = useChatStore((state) => state.selectedConv );
  const setMessage = useChatStore((state) => state.setMessages );
  useEffect(()=>{
    const getmessage=async()=>{
     if(selectConvo){
      if(selectConvo.title=="New Conversation") return
      const data = await GetMessages(selectConvo._id)
     setMessage(data.messages)
     }
    }
    getmessage()
  },[selectConvo, setMessage])
  return (
    <div className="flex flex-col flex-1">
      <Nav/>
      <MessageArea/>
      <ChatInput/>
    </div>
  )
}

export default Chatarea