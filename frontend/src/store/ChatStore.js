import { create } from "zustand";

const useChatStore = create((set) => ({
  conversations: [],
  selectedConv : null,
  isLoading: false,
  error: null,
  messages : [],

  setConversations: (conversations) =>
    set({ conversations }),
  addConversation:(neWconversation)=>
    set((state)=>({
        conversations:[neWconversation,...state.conversations]
})),
  selectConvo: (selectedConv) =>
    set({ selectedConv }),
  setMessages : (messages)=>
  set({messages}),
  addMessages : (newmsg)=>
  set((state)=>({
    messages : [...state.messages,newmsg]
  })),

  setConvotitle : ({title,convoID})=>
  set((state) => ({
    conversations: state.conversations.map((conv) =>
      conv._id === convoID ? { ...conv, title } : conv
    ),
    selectedConv:
      state.selectedConv?._id === convoID
        ? { ...state.selectedConv, title }
        : state.selectedConv,
  }))

}));


export default useChatStore;