import { getmodel } from "../src/config/LLMModels.js"


export const chat = async (state)=>{
    const llm = getmodel("chat")
    const prompt = state.ptompt
    const result = await llm.invoke([
        {
            "role":"system",
            "content": "you are an intelligent ai system"
        },{
            "role":"human",
            "content": state.prompt
        }
    ])
    return {
        ...state,
        airesp:result.content
    }

}