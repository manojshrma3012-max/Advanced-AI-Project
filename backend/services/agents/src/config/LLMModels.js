import { ChatGroq } from "@langchain/groq"
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import dotenv from 'dotenv'
dotenv.config()
const groqllm = new ChatGroq({
    apiKey:process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b",
    temperature: 0,
    maxTokens: undefined,
    maxRetries: 2,
})
const geminillm = new ChatGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
  model: "gemini-1.5-flash",
  temperature: 0,
  maxRetries: 2,
  // apiKey: "...",
  // other params...
});
 export function getmodel(agent){
    switch (agent) {
        case "chat":
            return groqllm
         case "coding":
            return geminillm
         case "search":
            return geminillm      
        default:
            return groqllm;
    }
 }