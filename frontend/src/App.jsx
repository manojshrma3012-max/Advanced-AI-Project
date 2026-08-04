import Home from "./pages/Home"
import { useEffect } from "react";
import { getCurrentUser } from "./features/GetCurrentUser";

const App = () => {
  useEffect(()=>{
    const checkAuth = async ()=>{
      try{
        const result = await getCurrentUser()
        console.log(result)
      }catch(err){
        console.log(err)
      }
    }
    checkAuth();
  }, []);

  return (
    <>
    <Home />
    </>
  )
}

export default App