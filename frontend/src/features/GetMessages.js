import api from "../../utils/axios"


const GetMessages = async (id) => {
    try {
        const{data} = await api.get(`/chat/get-chats/${id}`)
        console.log(data)
        return data   
    } catch (error) {
        console.log(error)  
    }
 
}

export default GetMessages