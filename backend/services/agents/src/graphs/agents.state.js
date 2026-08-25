import { Annotation } from "@langchain/langgraph";


export const state = Annotation.Root({
    prompt : Annotation(),
    aiResp : Annotation(),
    agent :  Annotation(),
    conversationID: Annotation(),
    searchresult:Annotation(),
    imageresult:Annotation()
})