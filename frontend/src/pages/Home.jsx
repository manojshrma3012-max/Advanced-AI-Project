import {  signInWithPopup } from "firebase/auth";
import {auth, googleAuthProvider} from '../../utils/firebase.js';
import UserStore from "../store/UserStore.js";
import { FcGoogle } from "react-icons/fc";

import api from '../../utils/axios.js';
import Sidebar from "../components/Sidebar.jsx";
import Chatarea from "../components/Chatarea.jsx";
import Artifact from "../components/Artifact.jsx";

const Home = () => {
  const user = UserStore((state)=>state.user)
  const setUser = UserStore((state)=>state.setUser)
     const googleLogin = async ()=>{
    try{
      console.log('button clicked')
       const data =  await signInWithPopup(auth, googleAuthProvider)
       console.log('success')
        console.log(data.user)
        setUser(data.user)
        const token = await data.user.getIdToken()
        const result = await api.post('/auth/login',{token: token})
        console.log(result)
    }catch(err){
      console.log(err)
    }

  }
  return (
    <div className="flex h-screen bg-[#0d0f14] overflow-hidden text-white">
      <Sidebar/>
      <Chatarea/>
      <Artifact/>



     {!user && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur">
        <div className="w-85 bg-[#13151c] border border-white/8 rounded-2xl p-7 flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <h2 className="text-[17px] font-semibold text-slate-100 tracking-tight">
              Welcome to CortexAI
            </h2>
            <p className="text-[13px] text-slate-500">
              Please login to continue using the app.
            </p>
          </div>
          <button
            onClick={googleLogin}
            className="mt-4 rounded-lg bg-slate-700 px-4 py-2 text-sm text-white hover:bg-slate-600 cursor-pointer"
          >
            <FcGoogle size={15} className="inline text-white mr-2" />
            Sign in with Google
          </button>
        </div>
      </div>}
    </div>




  )
}

export default Home