import { create } from "zustand";

const useChatStore = create((set) => ({
  conversations: [],
  selectedConv : null,
  isLoading: false,
  error: null,

  setConversations: (conversations) =>
    set({ conversations }),
  addConversation:(neWconversation)=>
    set((state)=>({
        conversations:[neWconversation,...state.conversations]
})),

  selectConvo: (selectedConv) =>
    set({ selectedConv }),
}));

export default useChatStore;