import api from "../../utils/axios";
export async function logout(){
    try {
        const {data} = await api.get('/auth/logout')
        return data
        
    } catch (error) {
        console.log(error)     
    }
}