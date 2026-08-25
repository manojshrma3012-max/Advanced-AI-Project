import { Code2, FileText, Globe, ImageIcon, MessagesSquare, Mic, Paperclip, Presentation, Send, Zap } from 'lucide-react'
import { useState } from 'react'
import getairesp from '../features/getairesp'
import useChatStore from '../store/ChatStore';
import { createConversation } from '../features/Createconvo.js';
import UpdateConvo from '../features/UpdateConvo.js';


const ChatInput = () => {
    const selectConvo = useChatStore((state) => state.selectedConv );
    const setconvo = useChatStore((state) => state.selectConvo );
    const addconvo = useChatStore((state) => state.addConversation );
    const addmessages = useChatStore((state)=>state.addMessages )
    const settitle = useChatStore((state)=>state.setConvotitle  )
    const [selectedagent, setagent] = useState("auto")

    const [value, setvalue] = useState("")
    const handleaimessage = async ()=>{
        let conv = selectConvo
        if(!conv){
          const data =   await createConversation()
          setconvo(data.conversation)
          addconvo(data.conversation)
          conv=data.conversation
        }
        if(conv.title=="New Conversation"){
          const data =  await UpdateConvo({conversationId:conv._id , title:value})
          console.log(data)
          settitle({convoID:conv._d,title:value.slice(0,40)})
        }
        const payload = {
            input : value.trim(),
            conversationID: conv._id,
            agent:selectedagent.toLowerCase()
        }
        addmessages({role:"user",content:value})
        setvalue(" ")
        console.log(payload)
        const data = await getairesp(payload)
          addmessages({role:"assistant",content:data.message,images:data.images})
        console.log(data)
    }
    const agents = [
    {
      id: "auto",
      icon: Zap,
      label: "auto"
    },

    {
      id: "chat",
      icon: MessagesSquare,
      label: "Chat"
    },

    {
      id: "coding",
      icon: Code2,
      label: "Coding"
    },

    {
      id: "pdf",
      icon: FileText,
      label: "PDF"
    },

    {
      id: "ppt",
      icon: Presentation,
      label: "PPT"
    },

    {
      id: "vision",
      icon: ImageIcon,
      label: "Vision"
    },

    {
      id: "search",
      icon: Globe,
      label: "Search"
    }

  ]
  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]'>
        <div className='flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3'>
          <div className='flex w-[80%] gap-2 pr-2 flex-wrap'>
          {agents.map((agent) => {
            const isActive = selectedagent === agent.label
            const Icon = agent.icon
            return (
              <div
                onClick={() => setagent(agent.label)}
                className={`
            flex-shrink-0
            cursor-pointer
            inline-flex
            items-center
            gap-1.5
            px-3
            py-2
            rounded-full
            text-xs
            font-medium
            border
            transition-all

            ${isActive
                    ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]"
                    : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07]"
                  }
          `}>

                <Icon size={14}
                  className={
                    isActive
                      ? "text-white"
                      : "text-slate-500"
                  } />

                {agent.label}

              </div>
            )

          })}
        </div>
          <textarea
          onChange={(e)=>setvalue(e.target.value)}
          value={value}
          placeholder='Ask Anything...'
          className="w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
          rows={3}
        />
        <div  className='flex items-center justify-between'>
            <div className='flex items-center gap-1'>
                <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer'>
                    <Paperclip size={16}/>
                </button>
                <button className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer'>
                    <Mic size={16}/>
                </button>
            </div>
            <button
            onClick={handleaimessage}
            disabled={!value}
             className={`flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150 ${value.trim() ? "bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white" : "bg-white/[0.05] text-slate-600 cursor-not-allowed"}`}>
                <Send size={16}/>
            </button>
            

        </div>

        </div>

    </div>
  )
}

export default ChatInput