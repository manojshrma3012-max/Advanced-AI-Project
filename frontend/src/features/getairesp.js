import api from "../../utils/axios"


const getairesp = async (payload) => {
  try {
    const {data} = await api.post('/agent/agent-resp',payload)
    console.log(data)
    return data 
  } catch (error) {
    console.log(error)
  }
}

export default getairesp