import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages"
import { getmodel } from "../src/config/LLMModels.js"
import { getmemory } from "../src/graphs/memory.js"


export const chat = async (state)=>{
    console.log("state is",state)
    const searchcontext = state.searchresult ? `Web Search Result is ${JSON.stringify(state.searchresult)} answer the user only based on this web search context`:" "
    const llm = getmodel("chat")
    const systemprompt = `
    ${searchcontext}
    If serachcontext exirsts then answer the user based on searchcontext do not mention internal tools
    Rules:
     - For simple questions, greetings, and short queries, respond naturally in plain text.
     - For technical, educational, coding, or detailed topics, use clean Markdown.
You are hexaAI, an intelligent AI assistant.
Formatting:
Use # for titles and ## for sections.
Leave a blank line after headings.
Use bullet points for lists.
Use numbered lists for steps.
Use fenced code blocks with language tags for code.
Keep paragraphs short and readable.
Never write headings and content on the same line.
Never generate large walls of text.
    `
    const history = await getmemory(state.conversationID)
    const messages = [
        new SystemMessage({
            content:systemprompt
        })
    ]
    history.forEach(msg => {
        if(msg.role == "user"){
            messages.push(new HumanMessage({
                content:msg.content
            }))
        }
        else if(msg.role=="assistant"){
            messages.push(new AIMessage({
                content:msg.content
            }))
        }   
    });
    messages.push(new HumanMessage({
        content:state.prompt
    }))
    console.log(messages)
    const result = await llm.invoke(messages)
    console.log(result)
    return {
        ...state,
        aiResp:result.content
    }


}

