import { StateGraph } from "@langchain/langgraph";
import { state } from "./agents.state.js";
import { router } from "./router.js";
import { search } from "../../agent/search.agent.js";
import { chat } from "../../agent/chat.agent.js";
import { image } from "../../agent/image.agent.js";
import { pdf } from "../../agent/pdf.agent.js";
import { ppt } from "../../agent/ppt.agent.js";
import { coding } from "../../agent/coding.agent.js";



const graph = new StateGraph(state)
graph.addNode("router",router)
graph.addNode("search",search)
graph.addNode("chat",chat)
graph.addNode("image",image)
graph.addNode("pdf",pdf)
graph.addNode("ppt",ppt)
graph.addNode("coding",coding)


graph.addEdge("__start__","router")
graph.addConditionalEdges("router",(state)=>{
    switch (state.agent) {
        case "chat":
            return "chat"
        case "search":
            return "search"
        case "image":
            return "image"
        case "pdf":
            return "pdf"
        case "ppt":
            return "ppt"
        case "coding":
            return "coding"
        default:
            return "chat";
    }
},{
    chat:"chat",
    search:"search",
    coding:"coding",
    image:"image",
    pdf:"pdf",
    ppt : "ppt",
    
})
graph.addEdge("search","chat")
graph.addEdge("chat","__end__")
graph.addEdge("pdf","__end__")
graph.addEdge("ppt","__end__")
graph.addEdge("image","__end__")
graph.addEdge("coding","__end__")

export const agenticgraph = graph.compile()