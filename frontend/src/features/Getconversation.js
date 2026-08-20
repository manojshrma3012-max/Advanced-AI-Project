import api from "../../utils/axios";

export const getconversation = async () => {
  try {
    const { data } = await api.get('/chat/get-convo');
    return data;
  } catch (error) {
    console.error('getconversation failed:', error);
    return { conversation: [] };
  }
};

