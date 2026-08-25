import { getmodel } from "../config/LLMModels.js"



export const router = async (state)=>{
    if( state.agent && state.agent != "auto"){
        return {
    ...state,
    agent : state.agent
}

    }
    const llm = getmodel("router")
    const routerPrompt = `
You are a router agent in a multi-agent workflow.

Your job is to classify the user's request and choose exactly ONE agent.

Available agents:

chat: General questions, explanations, conversation, brainstorming, and tasks that do not require a specialized agent.

image: Image generation, image editing, image transformation, or image analysis.

pdf: Creating, reading, analyzing, summarizing, or modifying PDF documents.

ppt: Creating or modifying PowerPoint presentations or slides.

coding: Writing, debugging, reviewing, explaining, or modifying code and software.

search: Requests that require current or external information from the internet.

Rules:
- Choose exactly ONE agent.
- Choose the most appropriate specialized agent.
- Use search when the user needs current or external information.
- Use coding for programming-related requests.
- Use image for image-related requests.
- Use pdf for PDF-related requests.
- Use ppt for PowerPoint-related requests.
- Use chat for general requests.
- Do not explain your choice.
- Do not return JSON.
- Do not return Markdown.
- Return ONLY the agent name.

Valid outputs:
chat
image
pdf
ppt
coding
search

user Query:
${state.prompt}
`;
const response = await llm.invoke(routerPrompt)
console.log("response is :",response)
return {
    ...state,
    agent : response.content.trim().toLowerCase()
}

    
}