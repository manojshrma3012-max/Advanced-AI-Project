import Home from "./pages/Home"
import { useEffect } from "react";
import { getCurrentUser } from "./features/GetCurrentUser";
import UserStore from "./store/UserStore";


const App = () => {
  const setUser = UserStore((state)=>state.setUser)
  useEffect(()=>{
    const checkAuth = async ()=>{
      try{    
        const result = await getCurrentUser()
        console.log(result)
        setUser(result.user)
      }catch(err){
        console.log(err)
      }
    }
    checkAuth();
  }, [setUser]);

  return (
    <>
    <Home />
    </>
  )
}

export default App