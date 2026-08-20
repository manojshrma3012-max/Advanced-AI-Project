import api from "../../utils/axios";

export const createConversation = async () => {
  try {
    const { data } = await api.get('/chat/create-convo');
    return data;
  } catch (error) {
    console.error('createConversation failed:', error);
    return { conversation: null };
  }
};