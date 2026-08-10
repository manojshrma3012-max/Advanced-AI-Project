import api from "../../utils/axios"


export const getconversation = async ()=>{
    try {
        const {data} = api.get('/chat/get-convo')
        return data
    } catch (error) {
        return new Error(error)  
    }
}

