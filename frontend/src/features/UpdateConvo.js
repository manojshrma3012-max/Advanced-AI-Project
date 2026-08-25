import api from "../../utils/axios.js"

const UpdateConvo = async (payload) => {
    try {
        const {data} = await api.put('/chat/update-convo',payload)
        return data
    } catch (error) {
        console.log("error is",error)
    }
}
export default UpdateConvo

