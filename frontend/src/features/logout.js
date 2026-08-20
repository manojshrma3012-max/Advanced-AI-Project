import api from "../../utils/axios";

export async function logout(){
    try {
        const {data} = await api.post('/auth/logout')
        return data
    } catch (error) {
        const message = error?.response?.data?.message || error?.message || 'Unable to log out right now. Please try again.'
        throw new Error(message)
    }
}