import { MessagesSquare, PanelLeftIcon, PenBoxIcon, Plus, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getconversation } from '../features/Getconversation.js'
import useChatStore from '../store/ChatStore.js'
import { createConversation } from '../features/Createconvo.js'
import UserStore from '../store/UserStore.js'
import { logout } from '../features/logout.js'

const Sidebar = () => {
    const setconversations = useChatStore((state)=>state.setConversations)
    const addconversations = useChatStore((state)=>state.addConversation)
    const conversations = useChatStore((state)=>state.conversations)
    const selectconv = useChatStore((state)=>state. selectConvo)
    const selected = useChatStore((state)=>state. selectedConv)
    const user = UserStore((state)=>state.user)
    const clearuser = UserStore((state)=>state.clearuser)
    const [error, seterror] = useState(false)
    const [logoutError, setLogoutError] = useState('')
    
   useEffect(()=>{
    const getconvo = async ()=>{
        console.log('getting data')
        const data = await getconversation()
        console.log(data)
        console.log(data.coversation)
        setconversations(data.conversation)
    }
    getconvo()
   },[setconversations])
   const createconvo = async ()=>{
    const data = await createConversation()
    console.log(data)
    addconversations(data.conversation)

   }
    return (
        <div className="fixed lg:static inset-y-0 left-0 z-50 w-67.5 h-screen shrink-0 bg-[#0d0f14] border-r border-white/6">
            <div className="flex flex-col h-full">
                <div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/12">
                    <div className='hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer '>
                        <PanelLeftIcon />
                    </div>
                    <span className='text-[16px] font-semibold text-slate-100 tracking-tight flex-1'>
                        CortexAI
                    </span>
                    <span className='text-[10px] font-medium bg-indigo-500/10 border text-indigo-400 border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide'>
                      free
                    </span>
                    <button className='flex items-center justify-center w-7 h-7 rounded-lg hover:text-slate-200 text-slate-500 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer'
                    onClick={()=>setcollapse(true)}>
                      <PenBoxIcon size={14}/>
                    </button>
                </div>

                <div className='px-4 pt-4 pb-1'>
                    <button className='w-full flex items-center justify-center text-white gap-2 text-sm font-medium  bg-linear-to-br from-indigo-500 to-violet-700 rounded-xl py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150' onClick={createconvo}>
                          <Plus size={15}/>
                          New Chat
                    </button>
                  

                </div>

                {conversations.length==0 ? 
               <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600'>
               NO RECENT CONVERSATIONS
                </div>
                :
                <div className='px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600'>
                    RECENT CONVERSATIONS
                </div>}


                <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [& ::- webkit-scrollbar]:hidden'>
                    {
                      conversations.map((conv)=>{
                        const isactive = conv?._id==selected?._id
                  
                        return (
                        <div 
                        onClick={()=>selectconv(conv)}
                        className={`flex items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 ${isactive} ? bg-indigo-500/10 border-indigo-500/[0.18] : bg-white/[0.05] border-transparent`}>
                            <MessagesSquare/>
                            <span>{conv.title || "Ne Chat"}</span>
                            
                        </div>
                        )
                        
                      })
                    }

                </div>

                <div className='h-px mx-2.5 bg-white/[0.6]'>
                 <div className='px-3.5 py-3.5'>
                    {
                        user ? (
                        <div className='flex items-center justify-between gap-2.5'>
                            <div className='flex items-center gap-2.5 cursor-pointer rounded-xl px-3 py-2.5 hover:bg-white/[0.05] transition-colors duration-150'>
                                <div className='relative shrink-0'>
                                    {
                                        (user?.avatar  || !error)
                                        ?
                                        <img src={user.avatar}  onError={()=>seterror(true)}/>
                                    
                                        :
                                        <User/>
                                    }

                                </div>
                                <div>
                                    {user.name}
                                </div>

                            </div>
                            <button onClick={async ()=>{ 
                                try{ 
                                    setLogoutError('')
                                    const response = await logout();
                                    if(response?.success){
                                        clearuser();
                                    } else {
                                        throw new Error(response?.message || 'Logout failed. Please try again.')
                                    }
                                }catch(err){
                                    setLogoutError(err?.message || 'Logout failed. Please try again.')
                                }
                            }} className='text-sm text-slate-300 hover:text-white px-3 py-1 rounded-md bg-transparent border border-white/6'>
                                Logout
                            </button>
                        </div>
                        ) :
                         (<button>
                            Login
                         </button>)
                    }
                    {logoutError && <p className='mt-2 text-xs text-red-400'>{logoutError}</p>}

                 </div>

                </div>

                

            </div>
        </div>
    )
}

export default Sidebar