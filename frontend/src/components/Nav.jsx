import { MessagesSquare } from "lucide-react";
import useChatStore from '../store/ChatStore.js';


function Nav() {
const selectConvo = useChatStore((state) => state.selectedConv );
const messages = useChatStore((state) => state.messages);
  return (
<>
    {selectConvo &&   <div className='h-14 flex items-center gap-2.5  px-5 border-b border-white/[0.06] bg-[#0d0f14]'>
      <div className='flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20'>
        <MessagesSquare size={13} className="text-indigo-400"/>
      </div>
      <div className='text-[14px] font-semibold text-slate-100 tracking-tight'>
{selectConvo?.title || "New Chat"}
      </div>
      <div className='text-[10px] font-medium text-slate-600 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-full'>
        {messages?.length} Messages
      </div>
    </div>}
  </>
  )
}

export default Nav
