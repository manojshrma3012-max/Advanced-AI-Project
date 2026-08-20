import api from "../../utils/axios"


const GetMessages = async (id) => {
    try {
        const{data} = await api.get(`/chat/get-chats/${id}`)
        return data   
    } catch (error) {
        console.log(error)  
    }
 
}

export default GetMessages