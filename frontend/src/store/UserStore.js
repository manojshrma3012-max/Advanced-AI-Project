import {create} from 'zustand'
const UserStore = create((set)=>({
    user : null,
    loading : false,
    setUser: (user) =>set({user}),
    clearuser : ()=>set({user:null}),
    setLoading : (loading) => set({loading})
}))
export default UserStore