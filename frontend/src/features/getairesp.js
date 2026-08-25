import api from "../../utils/axios"


const getairesp = async (payload) => {
  try {
    const { data } = await api.post('/agent/agent-resp', payload)
    console.log('getAIResp response:', data)
    return data
  } catch (error) {
    // Log detailed error info for easier debugging
    console.error('getAIResp error:', error?.response?.data || error.message || error)
    // Re-throw so the caller can handle the error instead of receiving undefined
    throw error
  }
}

export default getairesp